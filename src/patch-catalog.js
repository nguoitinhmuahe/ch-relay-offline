// Only advertise models the account can actually serve.
//
// The installed catalog tells the Codex app which models to show and which slug
// to send. This build's builtin catalog (module 013) carries the vendor's
// invented slugs — gpt-6-astra, gpt-6-sol, gpt-6.1-sol, gpt-6.2-astra, … — which
// the real ChatGPT backend does not know. The client picks the first visible one
// from that catalog and the upstream answers
//
//   400 model_not_found: The 'gpt-6-sol' model is not supported when using
//   Codex with a ChatGPT account. (subreason: model_not_in_accessible_catalog)
//
// so every fresh install dead-ends in the app until the model is picked by hand.
//
// The relay's `model_alias` table (seeded by patch-aliases.js) already holds the
// names the account really has, as identity rows: alias === wire. Anything whose
// slug is not one of those is not served upstream, so keep it out of every model
// listing the client can read — the installed catalog, GET /backend-api/codex/models
// and GET /v1/models all read `ro()`'s verdict, and all of them should only ever
// offer models that will not 400 upstream.
//
// Reads  dist/ch-relay.autosync.cjs
// Writes dist/ch-relay.catalog.cjs and dist/run.cjs
const fs = require("fs");

let src = fs.readFileSync("dist/ch-relay.autosync.cjs", "utf8");
const report = [];
const note = (l, ok, n) => report.push([l, ok ? "ok" : "MISS", n || 0]);

const sub = (label, from, to) => {
  const n = src.split(from).length - 1;
  note(label, n > 0, n);
  if (n > 0) src = src.split(from).join(to);
};

const HELPER = [
  "  // ---- seeded by patch-catalog.js (offline build) ----",
  "  // A slug is served when model_alias maps it to itself: the upstream's own",
  "  // name. Invented aliases map somewhere else and cannot be sent upstream.",
  "  var _servedWarned = !1;",
  "  function servedModel(e) {",
  "    try {",
  "      let r = Y().query(\"SELECT wire FROM model_alias WHERE alias = ?\").get(e);",
  "      return !!r && String(r.wire).toLowerCase() === e",
  "    } catch (a) {",
  "      // Fail closed: without the mapping table we cannot tell which slugs the",
  "      // upstream serves, and advertising the vendor's invented ones is exactly",
  "      // the 400 this step exists to prevent.",
  "      if (!_servedWarned) _servedWarned = !0, console.error(\"[ch-relay] model filter unavailable:\", a instanceof Error ? a.message : a);",
  "      return !1",
  "    }",
  "  }",
  "",
].join("\n");

sub("served-model helper", "  function ro(e) {", HELPER + "  function ro(e) {");

sub(
  "filter catalog by served models",
  "    return /^gpt-/.test(n) || /^kimi-k3(?:$|\\.1\\b|-)/.test(n) || /^qwen/.test(n) || /^deepseek/.test(n)\n  }",
  "    let o = /^gpt-/.test(n) || /^kimi-k3(?:$|\\.1\\b|-)/.test(n) || /^qwen/.test(n) || /^deepseek/.test(n);\n    return o && servedModel(n)\n  }"
);

const entry = [
  "#!/usr/bin/env node",
  "// ch-relay 1.2.28 - offline build: no licence, no vendor calls, installs into Codex on start",
  src.replace(/\}\)\s*$/, "})") + "(exports, require, module, __filename, __dirname);",
  "",
].join("\n");

try {
  new Function(
    "exports",
    "require",
    "module",
    "__filename",
    "__dirname",
    entry.replace(/^#![^\n]*\n/, "")
  );
  console.log("parse OK");
} catch (e) {
  console.error("PARSE FAIL:", e.message);
  process.exit(1);
}

// An anchor that matched zero times means it moved; one that matched more than
// once means the rewrite landed somewhere we did not intend. Both refuse.
const bad = report.filter(([, , n]) => n !== 1);
if (bad.length) {
  console.error(
    `\n${bad.length} anchor(s) not matched exactly once: ` +
      bad.map(([l, , n]) => `${l} (${n})`).join(", ")
  );
  console.error("refusing to write dist/run.cjs");
  process.exit(1);
}

fs.writeFileSync("dist/ch-relay.catalog.cjs", src, "utf8");
fs.writeFileSync("dist/run.cjs", entry, "utf8");

console.log("\npatch report");
for (const [l, st, n] of report) {
  console.log("  " + (st === "ok" ? "ok  " : "MISS") + "  " + l + (n > 1 ? "  x" + n : ""));
}
console.log("\nwrote dist/ch-relay.catalog.cjs and dist/run.cjs");
