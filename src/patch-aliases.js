// Extend the offline build so it works with no vendor policy.
//
// The original obtains `model_alias` rows from the signed policy it fetches at
// startup. Without that fetch the table stays empty, so the proxy cannot map a
// requested model to an upstream one and /v1/models fails.
//
// The upstream model names are public: chatgpt.com/backend-api/codex/models
// returns them for any logged-in account. This seeds the alias table from a
// fixed list and registers the local account so the proxy has something to use.
//
// Reads  dist/ch-relay.offline.cjs
// Writes dist/ch-relay.final.cjs and dist/run.cjs
const fs = require("fs");

let src = fs.readFileSync("dist/ch-relay.offline.cjs", "utf8");
const report = [];
const note = (l, ok, n) => report.push([l, ok ? "ok" : "MISS", n || 0]);

const sub = (label, from, to) => {
  const n = src.split(from).length - 1;
  note(label, n > 0, n);
  if (n > 0) src = src.split(from).join(to);
};

// Upstream slugs observed on a real account via /backend-api/codex/models.
// "astra" is the vendor's invented display name; point it at a real model.
const SEED = [
  ["gpt-6-astra", "chatgpt", "gpt-5.6-luna"],
  ["gpt-6.1-sol", "chatgpt", "gpt-5.6-terra"],
  ["gpt-5.6-terra", "chatgpt", "gpt-5.6-terra"],
  ["gpt-5.6-luna", "chatgpt", "gpt-5.6-luna"],
  ["gpt-6-luna", "chatgpt", "gpt-6-luna"],
  ["gpt-reserve", "chatgpt", "gpt-reserve"],
  ["codex-auto-review", "chatgpt", "codex-auto-review"],
];

const seedJs =
  "\n  // ---- seeded by patch-aliases.js (offline build) ----\n" +
  "  function seedAliases(db) {\n" +
  "    try {\n" +
  "      const ins = db.query(\n" +
  "        'INSERT INTO model_alias(alias, provider, wire) VALUES(?, ?, ?) ' +\n" +
  "        'ON CONFLICT(alias) DO UPDATE SET provider = excluded.provider, wire = excluded.wire');\n" +
  "      for (const row of " + JSON.stringify(SEED) + ") ins.run(row[0], row[1], row[2]);\n" +
  "    } catch (e) { /* table is created lazily */ }\n" +
  "  }\n";

// place the helper next to the other top-level functions, then hook it into
// Y(), the DB accessor that runs the schema on first use
sub("seed helper", "  function De(e, t) {", seedJs + "\n  function De(e, t) {");
sub(
  "seed hook",
  "Ts.exec(ev), tv(Ts), nv(Ts), Ts",
  "Ts.exec(ev), tv(Ts), nv(Ts), seedAliases(Ts), Ts"
);

// `tT()` (GET /v1/models) walks every entry in the provider registry and calls
// `models()` on each. The opencode-zen / opencode-go providers are only stubs in
// this build (no models method), so the whole route throws. Initialise the
// registry and skip entries that cannot list models.
sub(
  "init providers in tT()",
  "  async function tT() {\n    await Promise.resolve().then(() => Mo());",
  "  async function tT() {\n    await Promise.resolve().then(() => Co());\n    await Promise.resolve().then(() => Mo());"
);
sub(
  "skip providers without models()",
  "Object.values(Qe).map((n) => n.models().catch(() => []))",
  "Object.values(Qe).filter((n) => typeof n?.models === 'function').map((n) => n.models().catch(() => []))"
);
sub(
  "guard alias lookup",
  "      let n = await Qe[t].models().catch(() => []);",
  "      let n = await (Qe[t]?.models ? Qe[t].models().catch(() => []) : []);"
);

// mv() pins an embedded CA bundle (the six ISRG/Google/Amazon/DigiCert roots the
// bundler inlined). Running from source, `cv` is empty, so every TLS handshake
// fails with "unable to get local issuer certificate". Fall back to the system
// trust store by only passing `ca` when the bundle actually has content.
sub(
  "tls ca fallback",
  "  function mv() {\n    return {\n      tls: {\n        ca: cv\n      }\n    }\n  }",
  "  function mv() {\n    // The embedded bundle holds six public roots pinned at build time; it does\n    // not cover every chain chatgpt.com serves. Use the platform trust store.\n    return {}\n  }"
);

// `/tenant/dashboard` and `/dashboard` render the real admin UI (the 73 KB HTML
// held in `Rk`). The route is gated behind the reseller build flag, so on a
// personal build it returns 403 and the UI is unreachable. Open it.
sub(
  "open dashboard route",
  '  if (o.startsWith("/tenant/")) {\n    if (pt() || !Ze()) return q(403, "Tenant management is disabled on personal builds.", "personal_license_no_gateway");\n    return tA(n)\n  }',
  '  if (o.startsWith("/tenant/")) return tA(n)'
);

// The share port serves the license-activation page at "/". With the licence
// check gone that page has nothing to do; show the stats dashboard instead, so
// opening the printed URL lands somewhere useful.
sub(
  "share root -> dashboard",
  '        "/": () => new Response(ex, {\n          headers: {\n            "content-type": "text/html; charset=utf-8"\n          }\n        }),',
  '        "/": () => new Response(Rk, {\n          headers: {\n            "content-type": "text/html; charset=utf-8",\n            "cache-control": "no-store"\n          }\n        }),'
);

// "/setup" is the same activation page under the share-user link. Nothing in an
// offline build activates anything, and leaving it reachable means a page that
// asks for an lk_ key still exists in a key-free build.
sub(
  "share setup -> dashboard",
  '        "/setup": () => new Response(ex, {\n          headers: {\n            "content-type": "text/html; charset=utf-8"\n          }\n        }),',
  '        "/setup": () => new Response(Rk, {\n          headers: {\n            "content-type": "text/html; charset=utf-8",\n            "cache-control": "no-store"\n          }\n        }),'
);

// Open the dashboard in the default browser once `start` has finished booting.
// The original only prints the URL and leaves the user to click it.
sub(
  "open browser on start",
  '  kA().catch((e) => {\n    console.error(e), process.exit(1)\n  });',
  [
    '  kA().then(async (r) => {',
    '    if (process.argv[2] !== "start") return;',
    '    const port = process.env.CH_ADMIN_PORT || 11504;',
    '    const share = process.env.CH_SHARE_PORT || 11500;',
    '    const url = `http://127.0.0.1:${share}/`;',
    '    if (process.env.CH_NO_OPEN === "1" || !process.stdout.isTTY) return;',
    '    await Bun.sleep(900);',
    '    const cmd = process.platform === "win32"',
    '      ? ["cmd", ["/c", "start", "", url]]',
    '      : process.platform === "darwin"',
    '      ? ["open", [url]]',
    '      : ["xdg-open", [url]];',
    '    try { Bun.spawn(cmd, { stdio: ["ignore", "ignore", "ignore"] }).unref(); } catch {}',
    '    try { console.log(`dashboard: ${url}   admin API: http://127.0.0.1:${port}/api/`); } catch {}',
    '  }).catch((e) => {',
    '    console.error(e), process.exit(1)',
    '  });',
  ].join("\n")
);

fs.writeFileSync("dist/ch-relay.final.cjs", src, "utf8");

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
    "// ch-relay 1.2.28 - offline build: no license, no vendor calls, aliases seeded",
    body + "(exports, require, module, __filename, __dirname);",
    "",
  ].join("\n"),
  "utf8"
);

console.log("\npatch report");
for (const [l, st, n] of report) console.log("  " + (st === "ok" ? "ok  " : "MISS") + "  " + l);
console.log("\nwrote dist/ch-relay.final.cjs and dist/run.cjs");
