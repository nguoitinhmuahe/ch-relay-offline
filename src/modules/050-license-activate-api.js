// 050-license-activate-api.js
// role: license-activate-api  |  bundle lines 20941-21150 (209 lines)
// require-group wrapper: var lh = ee(() => { ... })

  nb = require("child_process"), qo = require("fs"), rh = require("path"), ih = rh.join(process.env.SystemRoot ?? "C:\\Windows", "System32", "WindowsPowerShell", "v1.0", "powershell.exe")

function ab(e, t, n, o, s, r) {
  return `update:v1|${e}|${t}|${n??""}|${o}|${s.toLowerCase()}|${r}`
}

function vi(e, t) {
  let n = e.split(".").map((s) => parseInt(s, 10) || 0),
    o = t.split(".").map((s) => parseInt(s, 10) || 0);
  for (let s = 0; s < Math.max(n.length, o.length); s++) {
    let r = (n[s] ?? 0) - (o[s] ?? 0);
    if (r) return r
  }
  return 0
}

function lb() {
  if (process.env.CH_AUTO_UPDATE === "0" || On.basename(process.execPath).toLowerCase().includes("egg") || on.existsSync("D:/egg-gateway/src/providers/opencode/zero-quota.ts")) return !1;
  let e = De("update.auto", !1);
  return e === !0 || e === "1" || e === "true"
}

function cb(e) {
  je("update.auto", e)
}

function sb() {
  let e = ds?.v ?? null,
    t = ds?.min ?? null;
  return {
    current: st,
    latest: e,
    updateAvailable: !!e && vi(e, st) > 0,
    updateRequired: !!t && vi(t, st) > 0,
    auto: lb(),
    checkedAt: ds?.at ?? null,
    error: xu ?? kS(),
    applying: Za
  }
}

function kS() {
  try {
    let e = JSON.parse(on.readFileSync(On.join(Ue, "update-status.json"), "utf8"));
    return e.phase === "failed" ? String(e.message) : null
  } catch {
    return null
  }
}
async function uh(e) {
  let t = e ?? $e(),
    n = await Oe(`${Ot()}/version?os=${us}`, {
      headers: t ? {
        "x-ch-license": t
      } : void 0,
      signal: AbortSignal.timeout(1e4)
    });
  if (!n.ok) throw Error(`update manifest fetch failed (${n.status})`);
  let o = await n.json();
  if (typeof o?.v !== "string" || !o.v.trim() || o.v.trim() === "0") throw Error("invalid update manifest version");
  let s = o.v.trim(),
    r = typeof o.os === "string" ? o.os.trim() : "";
  if (r !== us) throw Error(`update manifest platform mismatch (got ${r||"missing"}, expected ${us})`);
  let a = typeof o.min === "string" && o.min.trim() ? o.min.trim() : void 0,
    l = typeof o.size === "number" && Number.isSafeInteger(o.size) && o.size >= 1e6 ? o.size : 0;
  if (!l) throw Error("invalid update manifest binary size");
  let u = typeof o.sha256 === "string" && /^[0-9a-f]{64}$/i.test(o.sha256) ? o.sha256.toLowerCase() : "";
  if (!u) throw Error("invalid update manifest sha256");
  let c = typeof o.expiresAt === "number" && Number.isSafeInteger(o.expiresAt) && o.expiresAt > 0 ? o.expiresAt : 0,
    d = wu();
  if (!c || d > c) throw Error("update manifest expired or missing expiresAt");
  let h = typeof o.sig === "string" && o.sig.trim() ? o.sig.trim() : "";
  if (!h) throw Error("missing update manifest signature");
  let p = ab(us, s, a, l, u, c);
  if (!bu(p, h)) throw Error("update manifest signature invalid");
  if (vi(s, st) < 0) throw Error(`refusing downgrade (${st} -> ${s})`);
  if (a && vi(s, a) < 0) throw Error(`manifest version ${s} is below minimum floor ${a}`);
  let f = {
    v: s,
    os: r,
    at: d,
    min: a,
    size: l,
    sha256: u,
    expiresAt: c,
    sig: h
  };
  return ds = f, f
}
async function el(e = !1) {
  let t = wu();
  if (!e && ds && t - ds.at < ib && t <= ds.expiresAt) return sb();
  try {
    await uh(), xu = null
  } catch (n) {
    xu = n instanceof Error ? n.message : String(n)
  }
  return sb()
}
async function ub(e, t, n) {
  if (t.length < 1e6) throw Error("download looks truncated");
  let o = wu(),
    s = ds;
  if (!s || o - s.at >= ib || o > s.expiresAt) s = await uh(n);
  else {
    if (s.os !== us) throw Error(`update manifest platform mismatch (${s.os} !== ${us})`);
    if (vi(s.v, st) < 0) throw Error(`refusing downgrade (${st} -> ${s.v})`);
    if (s.min && vi(s.v, s.min) < 0) throw Error(`manifest version ${s.v} is below minimum floor ${s.min}`);
    let a = ab(us, s.v, s.min, s.size, s.sha256, s.expiresAt);
    if (!bu(a, s.sig)) throw Error("update manifest signature invalid")
  }
  if (t.length !== s.size) throw Error(`binary size mismatch (got ${t.length}, expected ${s.size})`);
  if (ch.createHash("sha256").update(t).digest("hex") !== s.sha256) throw Error("binary sha256 mismatch");
  on.writeFileSync(e, t)
}
async function dh() {
  if (Za) throw Error("update already in progress");
  Za = !0;
  try {
    return await xS()
  } catch (e) {
    throw Za = !1, xu = e instanceof Error ? e.message : String(e), e
  }
}
async function ph(e) {
  let t = $e(),
    n = await uh(t),
    o = await Oe(`${Ot()}/dl/agent?os=${us}`, {
      headers: t ? {
        "x-ch-license": t
      } : void 0,
      signal: AbortSignal.timeout(600000)
    });
  if (!o.ok) throw Error(`download failed (${o.status})`);
  let s = Buffer.from(await o.arrayBuffer());
  if (s.length !== n.size || ch.createHash("sha256").update(s).digest("hex") !== n.sha256) throw Error("Downloaded release changed or is incomplete; retry the update.");
  on.writeFileSync(e, s);
  try {
    let r = rb.spawnSync(e, ["version"], {
      encoding: "utf8",
      timeout: 15000,
      windowsHide: !0
    });
    if (r.error || r.status !== 0 || r.stdout.trim() !== n.v) throw Error(`Downloaded binary does not report expected version ${n.v}.`)
  } catch (r) {
    throw on.rmSync(e, {
      force: !0
    }), r
  }
  return n
}
async function hh(e, t, n, o, s = 0) {
  let r = process.pid;
  {
    let a = On.join(process.env.APPDATA ?? On.join(Ue, "..", "AppData", "Roaming"), "Microsoft", "Windows", "Start Menu", "Programs", "Startup", "ch-relay.vbs");
    await ob({
      parentPid: r,
      stopPid: s,
      exe: e,
      staged: t,
      sha256: n.sha256,
      args: o,
      ready: On.join(Ue, `update-${r}.ready`),
      status: On.join(Ue, "update-status.json"),
      startup: a,
      version: n.v
    }, On.join(Ue, `update-${r}.ps1`))
  }
  setTimeout(() => process.exit(0), 500).unref()
}
async function xS() {
  let e = process.execPath;
  if (/^(bun|node)(\.exe)?$/i.test(On.basename(e))) throw Error("Source installations must be updated by their service administrator.");
  je("update.lastAttemptAt", Date.now());
  let t = `${e}.update-${process.pid}.exe`,
    n = await ph(t),
    o = process.argv.slice(2);
  if (!o.length) o = ["start", "--admin-port", "11504"];
  return await hh(e, t, n, o), {
    ok: !0
  }
}

function db() {
  if (process.env.CH_AUTO_UPDATE === "0" || On.basename(process.execPath).toLowerCase().includes("egg") || on.existsSync("D:/egg-gateway/src/providers/opencode/zero-quota.ts")) return;
  let e = async () => {
    if (Za) return;
    if (!$e()) return;
    let t = await el(!0);
    if (!t.updateAvailable || !lb() && !t.updateRequired) return;
    let n = De("update.lastAttemptAt", 0);
    if (Date.now() - n < bS) return;
    C.info(`update: ${t.updateRequired?"force":"auto"}-applying ${t.current} -> ${t.latest}`);
    try {
      await dh()
    } catch (o) {
      C.info(`update: apply failed: ${o instanceof Error?o.message:o}`)
    }
  };
  setTimeout(e, 60000).unref(), setInterval(e, wS).unref()
}
var ch, rb, on, On, us = "win",
  ib = 300000,
  wS = 300000,
  bS = 900000,
  xu = null,
  ds = null,
  Za = !1;
