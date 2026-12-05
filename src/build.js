// Rebuild the ch-relay module from the split source in src-named/.
//
// The shipped binary is a Bun single-file build of one CommonJS module. src-named/
// holds that module's 81 lazy require-groups as separate files plus the prelude.
// This reassembles them into the original layout and writes dist/ch-relay.js.
//
//   bun build.js          -> dist/ch-relay.js
//   node dist/ch-relay.js -> run
const fs = require("fs");
const path = require("path");

const SRC = "src/modules";
const DIST = "dist";
const map = JSON.parse(fs.readFileSync(path.join(SRC, "RENAME-MAP.json"), "utf8"));

// header lines this repo adds to every file
const HEADER = [
  "// role:", "// bundle lines", "// require-group", "// NOTE:", "// wrapper",
];

const strip = (t) => {
  const out = t.split("\n").filter((l) =>
    !HEADER.some((h) => l.startsWith(h)) &&
    !/^\/\/ \d{3}-[a-z0-9-]+\.js$/.test(l)
  );
  // the header block is followed by one blank line that split.js inserted;
  // drop it so index 0 of the result is body line 0 (what wrapperCloseAt counts)
  while (out.length && out[0].trim() === "") out.shift();
  return out.join("\n");
};

// Indent a chunk for readability — but never touch a line that sits inside a
// template literal. The recovered fragments keep a multi-line template's
// continuation lines flush left (`let t = e.split(\`\n\`)` wrapped across two
// lines), and prefixing them turns the string's own newline into "\n  ". That
// silently changes behaviour: this bundle compares and splits config lines, so
// an extra two spaces made it split on "\n  ", miss the `[desktop]` table that
// was already in ~/.codex/config.toml and append a second one — which Codex
// rejects with "duplicate key". Track the backticks per line and skip anything
// that is inside an open template.
const ind = (a) => {
  let inTpl = false;
  const out = [];
  for (const l of a) {
    out.push(inTpl || l.trim() === "" ? l : "  " + l);
    const ticks = (l.match(/(^|[^\\])`/g) || []).length;
    if (ticks % 2 === 1) inTpl = !inTpl;
  }
  return out;
};

const preLines = fs.readFileSync(path.join(SRC, "00-prelude.js"), "utf8").split("\n");
let i = 0;
while (i < preLines.length && preLines[i].startsWith("//")) i++;
const prelude = preLines.slice(i).join("\n").replace(/\s+$/, "");

const parts = [prelude];

for (const m of map) {
  const lines = strip(fs.readFileSync(path.join(SRC, m.newFile), "utf8")).split("\n");
  while (lines.length && lines[lines.length - 1].trim() === "") lines.pop();

  parts.push(`  var ${m.name} = ee(() => {`);
  const at = m.wrapperCloseAt;
  if (typeof at === "number" && at >= 0) {
    parts.push(ind(lines.slice(0, at)).join("\n"));
    parts.push("  });");
    parts.push(ind(lines.slice(at)).join("\n"));
  } else {
    parts.push(ind(lines).join("\n"));
  }
}
parts.push("})");

fs.mkdirSync(DIST, { recursive: true });
const out = path.join(DIST, "ch-relay.js");
fs.writeFileSync(out, parts.join("\n"), "utf8");

const src = fs.readFileSync(out, "utf8");
try {
  new Function("exports", "require", "module", "__filename", "__dirname", src);
  console.log(`OK  ${out}  ${(src.length / 1024).toFixed(0)} KB  ${src.split("\n").length} lines`);
} catch (e) {
  console.error(`PARSE FAIL: ${e.message}`);
  process.exit(1);
}

// A plain IIFE `(function(...){...})` is never invoked on its own. The shipped
// binary carries Bun's `// @bun @bytecode @bun-cjs` pragma, which makes Bun treat
// the body as a CommonJS module and call it with a working `require`. Emit an
// entry that supplies the same arguments, so both bun and node run it.
const runnable = path.join(DIST, "run.cjs");
const body = src.replace(/\}\)\s*$/, "})");
fs.writeFileSync(
  runnable,
  [
    "#!/usr/bin/env node",
    "// ch-relay 1.2.28 - reassembled from src-named/ by build.js",
    "// Runs offline. License and policy fetches are disabled (see patches in build.js).",
    "",
    body + "(exports, require, module, __filename, __dirname);",
    "",
  ].join("\n"),
  "utf8"
);
console.log(`OK  ${runnable}   (executable entry)`);
