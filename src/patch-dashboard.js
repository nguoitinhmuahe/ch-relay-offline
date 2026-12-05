// Dashboard: drop the licence-key gate so the page opens and shows statistics.
//
// The dashboard is a reseller console. It asks for an `lk_...` key, sends it as a
// bearer token, and the server scopes every figure to that key's tenant. With the
// licence check gone there is no key, so the UI dead-ends on "enter your key".
//
// Two changes:
//   1. `eA()` stops demanding a key and reports a local operator.
//   2. the key box and its buttons are hidden, and the page loads on open.
//
// The figures themselves already work: `/tenant/stats` runs through `Ck()` with
// the local account, which is the same path `/api/usage` uses.
//
// Reads  dist/ch-relay.final.cjs
// Writes dist/ch-relay.dashboard.cjs and dist/run.cjs
const fs = require("fs");

let src = fs.readFileSync("dist/ch-relay.final.cjs", "utf8");
const report = [];
const note = (l, ok, n) => report.push([l, ok ? "ok" : "MISS", n || 0]);

const sub = (label, from, to) => {
  const n = src.split(from).length - 1;
  note(label, n > 0, n);
  if (n > 0) src = src.split(from).join(to);
};

// --- 1. tenant auth: no key required ---
sub(
  "auth without key",
  `async function eA(e) {
  let t = Do(e.headers) ?? bs.get(e) ?? null;
  if (!t?.startsWith("lk_")) return {
    ok: !1,
    response: q(401, "License key required.", "invalid_token")
  };`,
  `async function eA(e) {
  // offline build: no licence keys. Report the local operator, identified by the
  // account this relay actually serves with, so the dashboard's per-key view —
  // usage rows are written as account_id = "share:<email>" — matches them.
  if (!process.env.CH_DASHBOARD_KEY) {
    let a = null;
    try { a = Ie("chatgpt")[0] ?? Ie("antigravity")[0] ?? null } catch {}
    let b = a?.email ?? "local@ch-relay";
    return {
      ok: !0,
      user: { email: b, label: "Local", licenseKey: "local", enabled: !0, tenant: "local" },
      role: "admin",
      expiresAt: null
    };
  }
  let t = Do(e.headers) ?? bs.get(e) ?? null;
  if (!t?.startsWith("lk_")) return {
    ok: !1,
    response: q(401, "License key required.", "invalid_token")
  };`
);

// The pool-account list only includes accounts whose meta.tenant is set, which
// no locally imported account has — the dashboard showed "0 account" while the
// relay was serving. The offline operator owns no tenant rows, so its "local"
// tag means "every account on this machine".
sub(
  "local operator sees the pool",
  '    if (e.tenantTag)\n      for (let W of Ie("chatgpt")) {\n        let L = W.meta ?? {};\n        if (L.tenant !== e.tenantTag) continue;',
  '    if (e.tenantTag)\n      for (let W of Ie("chatgpt")) {\n        let L = W.meta ?? {};\n        if (e.tenantTag !== "local" && L.tenant !== e.tenantTag) continue;'
);

// --- 2. hide the key UI ---
sub("hide key box", `<div class="key-input-wrap">`, `<div class="key-input-wrap" style="display:none">`);
sub(
  "hide go btn",
  `<button id="go" class="primary" type="button">Xem th\\u1ED1ng k\\xEA</button>`,
  `<button id="go" class="primary" type="button" style="display:none">Xem th\\u1ED1ng k\\xEA</button>`
);
sub(
  "hide copy key",
  `<button id="copyTopKey" type="button" style="display:none">`,
  `<button id="copyTopKey" type="button" style="display:none" hidden>`
);

// the page refuses to go further while `clearBtn` is touched before assignment
sub(
  "load without key",
  `function load(){
K=extractKey(kInp.value||K);
if(!K)return;
kInp.value=K;
clearBtn.style.display='inline-block';
if($('copyTopKey'))$('copyTopKey').style.display='inline-block';`,
  `function load(){
K=extractKey(kInp.value||K);
if(!K){K='local';}
kInp.value=K;`
);

sub("auto load", `if(K){load();schedule()}`, `load();schedule()`);

// The key box is hidden, but its wording still ships: the input's placeholder and
// the message printed when the stats call fails. Neither belongs in a build that
// never takes a key. Regexes because the HTML carries the vendor's \xNN escapes,
// which are easy to miscount in a literal; the MISS guard in build.js catches a
// drift either way.
const swap = (label, rx, to) => {
  const before = src;
  src = src.replace(rx, to);
  note(label, src !== before, src === before ? 0 : 1);
};
swap(
  "drop key placeholder",
  /<input id="k" type="text" placeholder="[^"]*"[^>]*>/,
  '<input id="k" type="text" autocomplete="off" spellcheck="false">'
);
swap(
  "drop key error wording",
  /'Kh[^']*Key[^']*lk_[^']*'/,
  "'Không tải được số liệu — thử tải lại trang'"
);

fs.writeFileSync("dist/ch-relay.dashboard.cjs", src, "utf8");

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
    "// ch-relay 1.2.28 - offline build: no licence, no vendor calls",
    body + "(exports, require, module, __filename, __dirname);",
    "",
  ].join("\n"),
  "utf8"
);

console.log("\npatch report");
for (const [l, st, n] of report) {
  console.log("  " + (st === "ok" ? "ok  " : "MISS") + "  " + l + (n > 1 ? "  x" + n : ""));
}
console.log("\nwrote dist/ch-relay.dashboard.cjs and dist/run.cjs");
