#!/usr/bin/env node
// Build the offline ch-relay server.
//
//   node src/build.js
//
// Input : src/modules/            (81 recovered require-groups + prelude)
// Output: dist/ch-relay.cjs       (reassembled module, byte-identical layout)
//         dist/offline.cjs        (assets stubbed, stub flag cleared)
//         dist/server.cjs         (provider registry fixed, aliases seeded)
//         dist/run.cjs            (executable entry)
//
// Pipeline: reassemble -> make offline -> seed fallbacks -> emit entry.
const { spawnSync } = require("child_process");
const path = require("path");

const steps = ["build.js", "patch-offline.js", "patch-aliases.js", "patch-dashboard.js", "patch-autosync.js", "patch-catalog.js"];
const root = __dirname;
for (const s of steps) {
  process.stdout.write(`\n== ${s} ==\n`);
  const r = spawnSync(process.execPath, [path.join(root, "src", s)], {
    cwd: root,
    stdio: "inherit",
    timeout: 120000,
  });
  if (r.status !== 0) {
    console.error(`step failed: ${s} (exit ${r.status})`);
    process.exit(1);
  }
}

// Final gate: nothing credential-shaped may reach the shipped bundle. The
// recovered vendor source carried the reseller's own licence key (it made their
// build report role:"operator"); that literal is redacted, and this stops the
// next one from being published by accident.
const fs = require("fs");
const SECRET_PATTERNS = [
  /\blk_[A-Za-z0-9_-]{6,}/,
  /\bsk[-_][A-Za-z0-9_-]{10,}/,
  /eyJ[A-Za-z0-9_-]{20,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY/,
];
const bundle = fs.readFileSync(path.join(root, "dist", "run.cjs"), "utf8");
const exposed = [...new Set(SECRET_PATTERNS.flatMap((rx) => bundle.match(rx) || []))];
if (exposed.length) {
  console.error(`\nrefusing to build: credential-like literal in dist/run.cjs: ${exposed.join(", ")}`);
  process.exit(1);
}

// compile the entry into a standalone .exe
process.stdout.write("\n== bun build --compile ==\n");
const exe = spawnSync("bun", [
  "build", "--compile",
  "--outfile", path.join(root, "dist", "ch-relay.exe"),
  path.join(root, "dist", "run.cjs"),
], { cwd: root, stdio: "inherit", timeout: 600000 });

if (exe.error) {
  console.error("could not run bun:", exe.error.message);
  if (exe.stdout) process.stdout.write(exe.stdout);
  if (exe.stderr) process.stderr.write(exe.stderr);
  process.exit(1);
}
if (exe.status !== 0) {
  console.error("compile failed; dist/run.cjs still works with `bun dist/run.cjs`");
  process.exit(1);
}
console.log("\nbuild complete -> dist/ch-relay.exe");
