// 079-windows-launcher-2.js
// role: windows-launcher-2  |  bundle lines 30743-30820 (77 lines)
// require-group wrapper: var Px = ee(() => { ... })

  Ph();
  fx();
  Th();
  dn();
  ze();
  em();
  Rx = /^(?:127\.\d+\.\d+\.\d+|localhost|\[::1\])(?::\d+)?$/i

function fA(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
}
async function Mi(e) {
  let t = Bun.spawn(e, {
      stdout: "pipe",
      stderr: "pipe"
    }),
    n = await new Response(t.stdout).text() + await new Response(t.stderr).text();
  return {
    code: await t.exited,
    out: n.trim()
  }
}
async function gA() {
  let e = await Mi([Dt.join(Di, "whoami.exe"), "/user", "/fo", "csv", "/nh"]),
    t = e.out.split(",").pop()?.replace(/"/g, "").trim();
  if (!t?.startsWith("S-")) throw Error(`cannot read user SID: ${e.out}`);
  return t
}
async function yA(e) {
  Wr();
  let t = process.execPath,
    n = !/bun[^\\\/]*\.exe$/i.test(t),
    o = n ? Dt.dirname(t) : Ex,
    s = n ? `"${t}" start --port ${e}` : `"${t}" "${Dt.join(Ex,"src","cli.ts")}" start --port ${e}`;
  Oi.writeFileSync(qx, ["@echo off", "setlocal", `set CH_HOME=${Ue}`, `cd /d "${o}"`, ":loop", `echo [service] %DATE% %TIME% starting >> "${$i}"`, `${s} >> "${$i}" 2>&1`, "if %ERRORLEVEL%==0 goto end", `echo [service] exited %ERRORLEVEL%, restarting in 5s >> "${$i}"`, "ping -n 6 127.0.0.1 >nul", "goto loop", ":end", ""].join(`\r
`)), Oi.writeFileSync(Ox, `CreateObject("WScript.Shell").Run """${qx}""", 0, True\r
`);
  let r = await gA(),
    a = `<?xml version="1.0" encoding="UTF-16"?>
<Task version="1.4" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task">
<RegistrationInfo><Description>ch-relay proxy for Codex</Description></RegistrationInfo>
<Triggers>
  <LogonTrigger><Enabled>true</Enabled><UserId>${r}</UserId></LogonTrigger>
  <SessionStateChangeTrigger><Enabled>true</Enabled><StateChange>SessionUnlock</StateChange><UserId>${r}</UserId></SessionStateChangeTrigger>
</Triggers>
<Principals><Principal id="Author"><UserId>${r}</UserId><LogonType>InteractiveToken</LogonType><RunLevel>LeastPrivilege</RunLevel></Principal></Principals>
<Settings>
  <MultipleInstancesPolicy>IgnoreNew</MultipleInstancesPolicy>
  <DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries>
  <StopIfGoingOnBatteries>false</StopIfGoingOnBatteries>
  <ExecutionTimeLimit>PT0S</ExecutionTimeLimit>
  <StartWhenAvailable>true</StartWhenAvailable>
  <RestartOnFailure><Interval>PT1M</Interval><Count>3</Count></RestartOnFailure>
</Settings>
<Actions Context="Author">
  <Exec><Command>C:\\Windows\\System32\\wscript.exe</Command><Arguments>/b /nologo "${fA(Ox)}"</Arguments></Exec>
</Actions>
</Task>`;
  Oi.writeFileSync(sm, Buffer.concat([Buffer.from([255, 254]), Buffer.from(a, "utf16le")]));
  let l = await Mi([Dt.join(Di, "schtasks.exe"), "/create", "/tn", vr, "/xml", sm, "/f"]);
  if (l.code !== 0) throw Error(`schtasks /create failed: ${l.out}`);
  let u = await Mi([Dt.join(Di, "schtasks.exe"), "/run", "/tn", vr]);
  if (u.code !== 0) throw Error(`schtasks /run failed: ${u.out}`);
  return `installed task ${vr} (port ${e}); log: ${$i}`
}
async function wA() {
  await Mi([Dt.join(Di, "schtasks.exe"), "/end", "/tn", vr]);
  let e = await Mi([Dt.join(Di, "schtasks.exe"), "/delete", "/tn", vr, "/f"]);
  return e.code === 0 ? `removed task ${vr}` : `schtasks /delete: ${e.out}`
}
async function bA() {
  let e = await Mi([Dt.join(Di, "schtasks.exe"), "/query", "/tn", vr, "/fo", "list"]);
  return e.code === 0 ? e.out : Oi.existsSync(sm) ? "task files exist but task not registered" : "not installed"
}
var Oi, Dt, vr = "ch-relay-agent",
  Ex, qx, Ox, sm, Di;
