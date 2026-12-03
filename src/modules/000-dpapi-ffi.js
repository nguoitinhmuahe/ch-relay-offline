// 000-dpapi-ffi.js
// role: dpapi-ffi  |  bundle lines 79-188 (109 lines)
// require-group wrapper: var Vt = ee(() => { ... })

  vl = require("os"), xn = require("path"), _l = require("fs"), Ue = process.env.CH_HOME ?? xn.join(vl.homedir(), ".ch-relay"), id = xn.join(Ue, "ch-relay.sqlite"), $i = xn.join(Ue, "service.log"), Ui = xn.join(Ue, "ch-relay.pid"), Bi = xn.join(Ue, "agent.exe"), _s = process.env.CODEX_HOME ?? xn.join(vl.homedir(), ".codex"), Qt = xn.join(_s, "config.toml"), Ln = xn.join(_s, "ch-relay-catalog.json"), Jt = xn.join(_s, "AGENTS.md"), Wl = xn.join(vl.homedir(), ".opencodex"), ln = Number(process.env.CH_PORT ?? 0), co = Number(process.env.CH_SHARE_PORT ?? 11500), pm = Number(process.env.CH_ADMIN_PORT ?? 0)

function Al() {
  if (!mm) return !1;
  if (Tl) return !0;
  let e = {
    args: [dt.FFIType.ptr, dt.FFIType.ptr, dt.FFIType.ptr, dt.FFIType.ptr, dt.FFIType.ptr, dt.FFIType.u32, dt.FFIType.ptr],
    returns: dt.FFIType.i32
  };
  return Tl = dt.dlopen("crypt32.dll", {
    CryptProtectData: e,
    CryptUnprotectData: e
  }).symbols, ld = dt.dlopen("kernel32.dll", {
    LocalFree: {
      args: [dt.FFIType.ptr],
      returns: dt.FFIType.ptr
    }
  }).symbols, !0
}

function Yx(e) {
  let t = new Uint8Array(fm),
    n = new DataView(t.buffer);
  return n.setUint32(0, e.byteLength, !0), n.setBigUint64(8, BigInt(dt.ptr(e)), !0), t
}

function Qx(e) {
  let t = new DataView(e.buffer, e.byteOffset);
  return {
    len: t.getUint32(0, !0),
    p: t.getBigUint64(8, !0)
  }
}

function gm(e, t) {
  if (!Al() || !Tl || !ld) throw Error("dpapi unavailable");
  let n = Yx(t),
    o = new Uint8Array(fm);
  if (!Tl[e](dt.ptr(n), 0, 0, 0, 0, Kx, dt.ptr(o))) throw Error(`${e} failed`);
  let {
    len: r,
    p: a
  } = Qx(o), l = new Uint8Array(dt.toArrayBuffer(Number(a), 0, r)).slice();
  return ld.LocalFree(Number(a)), l
}

function Jx(e) {
  if (!Al()) return e;
  return gm("CryptProtectData", e)
}

function Vx(e) {
  if (!Al()) return e;
  return gm("CryptUnprotectData", e)
}

function ym() {
  return mm ? void 0 : process.env.CH_KEY_FILE
}

function wm() {
  if (ad) return ad;
  let e = ym();
  if (!e) throw Error("CH_KEY_FILE not set");
  if (!Sr.existsSync(e)) Sr.writeFileSync(e, Ws.randomBytes(32).toString("base64"), {
    mode: 384
  });
  let t = Buffer.from(Sr.readFileSync(e, "utf8").trim(), "base64");
  if (t.length !== 32) throw Error(`bad key length in ${e}`);
  return ad = t, t
}

function Xx(e) {
  let t = Ws.randomBytes(12),
    n = Ws.createCipheriv("aes-256-gcm", wm(), t),
    o = Buffer.concat([n.update(e, "utf8"), n.final()]);
  return Cl + Buffer.concat([t, n.getAuthTag(), o]).toString("base64url")
}

function Zx(e) {
  let t = Buffer.from(e.slice(Cl.length), "base64url"),
    n = Ws.createDecipheriv("aes-256-gcm", wm(), t.subarray(0, 12));
  return n.setAuthTag(t.subarray(12, 28)), Buffer.concat([n.update(t.subarray(28)), n.final()]).toString("utf8")
}

function Rl(e) {
  return e.startsWith(Sl) || e.startsWith(Cl)
}

function Xt(e) {
  if (ym()) return Xx(e);
  if (!Al()) return e;
  return Sl + Buffer.from(Jx(new TextEncoder().encode(e))).toString("base64url")
}

function Lt(e) {
  if (e.startsWith(Cl)) return Zx(e);
  if (!e.startsWith(Sl)) return e;
  return new TextDecoder().decode(Vx(Buffer.from(e.slice(Sl.length), "base64url")))
}
var dt, Ws, Sr, Sl = "dpapi1:",
  mm = !0,
  fm = 16,
  Kx = 1,
  Tl = null,
  ld = null,
  Cl = "aes1:",
  ad = null;
