// Produce the offline, license-free build.
//
// Reads  dist/ch-relay.js   (reassembled from src-named/ by build.js)
// Writes dist/ch-relay.offline.cjs and dist/run.cjs
//
// Changes, and only these:
//   1. compiled-in assets (B:/~BUN/root/*) become stubs on disk. Bun compressed
//      them, so they cannot be recovered byte-for-byte.
//   2. `ll`, the GUI manifest served at "/", becomes a small HTML handler.
//      Bun.serve needs a function there and the compiled GUI chunks are gone.
//   3. the stub flag `Ks` is cleared, so `start` boots the local engine instead
//      of downloading the paid binary from the vendor.
const fs = require("fs");
const path = require("path");

let src = fs.readFileSync("dist/ch-relay.js", "utf8");
const report = [];
const note = (label, ok, n) => report.push([label, ok ? "ok" : "MISS", n || 0]);

const sub = (label, from, to) => {
  const n = src.split(from).length - 1;
  note(label, n > 0, n);
  if (n > 0) src = src.split(from).join(to);
};

const replaceLine = (label, marker, replacement) => {
  const i = src.indexOf(marker);
  if (i < 0) { note(label, false, 0); return; }
  const eol = src.indexOf("\n", i);
  src = src.slice(0, i) + replacement + (eol < 0 ? "" : src.slice(eol));
  note(label, true, 1);
};

// --- 1. assets -> stubs ---
const ASSETS = [
  ["B:/~BUN/root/house-rules-6094jsex.md", "EMPTY\n"],
  ["B:/~BUN/root/share-install-n3xw65bq.ps1", "# share install stub\n"],
  ["B:/~BUN/root/share-uninstall-e627c9f9.ps1", "# share uninstall stub\n"],
  ["B:/~BUN/root/share-install-5089j8p7.sh", "#!/bin/sh\n# share install stub\n"],
  ["B:/~BUN/root/share-uninstall-2kx8tghv.sh", "#!/bin/sh\n# share uninstall stub\n"],
  ["B:/~BUN/root/customer-guide-s3zrbxjy.html", "<!doctype html><title>ch-relay</title>\n"],
];
fs.mkdirSync("dist/assets", { recursive: true });
for (const [ref, body] of ASSETS) {
  // Bun runs require()d files as JavaScript whatever the extension, so emit the
  // stub as a CommonJS module exporting the payload as a string.
  const out = path.join("dist/assets", path.basename(ref) + ".cjs");
  fs.writeFileSync(out, "module.exports = " + JSON.stringify(body) + ";\n", "utf8");
  sub(
    "asset " + path.basename(ref),
    'require("' + ref + '")',
    "require(" + JSON.stringify(path.resolve(out).replace(/\\/g, "/")) + ")"
  );
}

// --- 2. GUI route -> static handler ---
replaceLine(
  "gui route",
  "ll = dm(",
  "  ll = () => new Response(" +
    '"<!doctype html><title>ch-relay</title>' +
    '<p>Offline build. Admin API under /api/.</p>", ' +
    '{ headers: { "content-type": "text/html; charset=utf-8" } })'
);

// --- 3. clear the stub flag ---
sub("stub flag Ks", "var Ks = !0,", "var Ks = !1,");

fs.writeFileSync("dist/ch-relay.offline.cjs", src, "utf8");

try {
  new Function("exports", "require", "module", "__filename", "__dirname", src);
  console.log("parse OK");
} catch (e) {
  console.error("PARSE FAIL:", e.message);
  process.exit(1);
}

const body = src.replace(/\}\)\s*$/, "})");
fs.writeFileSync(
  "dist/run.cjs",
  [
    "#!/usr/bin/env node",
    "// ch-relay 1.2.28 - offline build: no license gate, no vendor calls",
    body + "(exports, require, module, __filename, __dirname);",
    "",
  ].join("\n"),
  "utf8"
);

console.log("\npatch report");
for (const [label, st, n] of report) {
  console.log("  " + (st === "ok" ? "ok  " : "MISS") + "  " + label + (n > 1 ? "  x" + n : ""));
}
console.log("\nwrote dist/ch-relay.offline.cjs and dist/run.cjs");
