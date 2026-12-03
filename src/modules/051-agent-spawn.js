// 051-agent-spawn.js
// role: agent-spawn  |  bundle lines 21151-21189 (38 lines)
// require-group wrapper: var _i = ee(() => { ... })

  ct();
  Xn();
  Vt();
  ze();
  Zt();
  lh();
  ch = require("crypto"), rb = require("child_process"), on = require("fs"), On = require("path")
async function _u(e = []) {
  let t = Oo.join(Ue, vu.existsSync(Oo.join(Ue, "agent.exe")) ? "agent.exe" : "ch-relay.exe"),
    n = 0;
  try {
    n = Number(vu.readFileSync(Ui, "utf8"))
  } catch {}
  if (Number.isSafeInteger(n) && n > 0 && n !== process.pid) {
    let a = `[Console]::OutputEncoding = [Text.Encoding]::UTF8; $p = Get-Process -Id ${n} -ErrorAction SilentlyContinue; if ($p) { $p.Path }`,
      l = pb.spawnSync(ih, ["-NoProfile", "-NonInteractive", "-EncodedCommand", Buffer.from(a, "utf16le").toString("base64")], {
        encoding: "utf8",
        windowsHide: !0,
        timeout: 1e4,
        env: ah()
      });
    if (l.error || l.status !== 0) throw Error("Cannot inspect the existing application; it has been left running.");
    let u = l.stdout.trim();
    if (!u) n = 0;
    else {
      if (![Oo.join(Ue, "agent.exe"), Oo.join(Ue, "ch-relay.exe")].map((d) => Oo.resolve(d).toLowerCase()).includes(Oo.resolve(u).toLowerCase())) throw Error("The PID file points outside this installation; no process was stopped.");
      t = u
    }
  } else n = 0;
  let o = Oo.join(Ue, `repair-${process.pid}.exe`);
  console.log("Downloading and verifying ch-relay update. The current application stays running until verification completes.");
  let s = await ph(o),
    r = e.length ? [...e] : ["start"];
  if (!r.includes("--admin-port")) r.push("--admin-port", "11504");
  await hh(t, o, s, r, n), console.log(`Verified v${s.v}. Completing installation; license and settings are preserved.`)
}
var pb, vu, Oo;
