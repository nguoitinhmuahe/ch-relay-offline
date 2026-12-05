// Install the relay into Codex when `start` runs.
//
// The shipped build only ever writes ~/.codex/config.toml from inside `io()`
// when it is called with a loaded licence policy (`io(Boolean(s))`). With `e`
// false and a fresh config (no `model_catalog_json`, no ch-relay marker) `io`
// returns early:
//
//   if (!o) { if (!a) return }        // o = catalog path in config, a = marker
//
// The offline build has no licence, so nothing ever loads a policy and the
// config is never written: AGENTS.md gets its managed block but Codex and the
// ChatGPT/Codex desktop app keep talking to chatgpt.com. The relay is never
// used. `ch-relay sync` and POST /api/codex/sync work, but nobody clicks them
// on a double-clicked exe.
//
// Two changes on `start`:
//   1. run the real install (`Ou`) when the Codex config is not managed yet —
//      backup, `openai_base_url`, `model_catalog_json`, catalog, AGENTS.md.
//      When it is already managed the existing 5 s `io()` refresh keeps it up
//      to date.
//   2. when the account pool is empty, import the local Codex login
//      (`~/.codex/auth.json`) once, so the relay can actually serve. Without
//      it the config points at a relay that has no upstream account.
//      Opt out: CH_NO_AUTO_IMPORT=1 / CH_NO_CODEX_SYNC=1.
//
// Reads  dist/ch-relay.dashboard.cjs
// Writes dist/ch-relay.autosync.cjs and dist/run.cjs
const fs = require("fs");

let src = fs.readFileSync("dist/ch-relay.dashboard.cjs", "utf8");
const report = [];
const note = (l, ok, n) => report.push([l, ok ? "ok" : "MISS", n || 0]);

const sub = (label, from, to) => {
  const n = src.split(from).length - 1;
  note(label, n > 0, n);
  if (n > 0) src = src.split(from).join(to);
};

const HELPER = [
  "  // ---- seeded by patch-autosync.js (offline build) ----",
  "  async function autoCodexInstall(port) {",
  "    if (process.env.CH_NO_CODEX_SYNC === \"1\") return;",
  "    try {",
  "      Me.mkdirSync(require(\"path\").dirname(Qt), { recursive: !0 });",
  "      let cur = Me.existsSync(Qt) ? Me.readFileSync(Qt, \"utf8\") : \"\";",
  "      let managed = cur.includes(so) || cur.includes(Eb) || /openai_base_url\\s*=\\s*\"http:\\/\\/127\\.0\\.0\\.1:\\d+\\/v1\"/.test(cur);",
  "      if (managed) {",
  "        await io(!1);",
  "        return;",
  "      }",
  "      let r = await Ou(port),",
  "        list = Ie(\"chatgpt\").filter((a) => a.enabled).length;",
  "      console.log(`[ch-relay] codex: installed ${r.configPath} (${r.models} models, base http://127.0.0.1:${port}/v1)` +",
  "        (list ? \"\" : \" — no enabled chatgpt account yet\"));",
  "    } catch (e) {",
  "      console.error(\"[ch-relay] codex install failed:\", e instanceof Error ? e.message : e);",
  "    }",
  "  }",
  "",
  "  async function autoImportAccounts() {",
  "    if (process.env.CH_NO_AUTO_IMPORT === \"1\") return;",
  "    try {",
  "      if (Ie(\"chatgpt\").length || Ie(\"antigravity\").length) return;",
  "      if (!Me.existsSync(require(\"path\").join(_s, \"auth.json\"))) return;",
  "      await Promise.resolve().then(() => _h());",
  "      let r = await Lu();",
  "      if (r.chatgpt || r.antigravity) console.log(`[ch-relay] imported ${r.chatgpt} chatgpt / ${r.antigravity} antigravity account(s) from the local Codex login`);",
  "    } catch (e) {",
  "      console.error(\"[ch-relay] account import failed:\", e instanceof Error ? e.message : e);",
  "    }",
  "  }",
  "",
].join("\n");

sub("install helpers", "async function kA() {", HELPER + "async function kA() {");

// hook into `case "start"`: install once, then keep the existing refresh loop
sub(
  "install on start",
  "await io(Boolean(s)), setInterval(() => {",
  "await autoCodexInstall(n > 0 ? n : o > 0 ? o : ln > 0 ? ln : co || 11500), setInterval(() => {"
);

// the import needs the account pool, so run it next to the codex install
sub(
  "import on start",
  "await autoCodexInstall(n > 0 ? n : o > 0 ? o : ln > 0 ? ln : co || 11500), setInterval(() => {",
  "await autoImportAccounts(), await autoCodexInstall(n > 0 ? n : o > 0 ? o : ln > 0 ? ln : co || 11500), setInterval(() => {"
);

const body = src.replace(/\}\)\s*$/, "})");
const entry = [
  "#!/usr/bin/env node",
  "// ch-relay 1.2.28 - offline build: no licence, no vendor calls, installs into Codex on start",
  body + "(exports, require, module, __filename, __dirname);",
  "",
].join("\n");

// Parse-check the artifact we actually ship, not the pre-entry source: the
// trailing `})` rewrite and the appended invocation are part of the risk.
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

// A MISS means an anchor moved: the bundle shipped would keep working but with
// the behaviour this step exists to add silently absent. Fail loudly instead.
const missed = report.filter(([, st]) => st === "MISS");
if (missed.length) {
  console.error(`\n${missed.length} anchor(s) not found: ${missed.map(([l]) => l).join(", ")}`);
  console.error("refusing to write dist/run.cjs");
  process.exit(1);
}

fs.writeFileSync("dist/ch-relay.autosync.cjs", src, "utf8");
fs.writeFileSync("dist/run.cjs", entry, "utf8");

console.log("\npatch report");
for (const [l, st, n] of report) {
  console.log("  " + (st === "ok" ? "ok  " : "MISS") + "  " + l + (n > 1 ? "  x" + n : ""));
}
console.log("\nwrote dist/ch-relay.autosync.cjs and dist/run.cjs");
