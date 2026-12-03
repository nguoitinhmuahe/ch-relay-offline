// 034-antigravity-thinking.js
// role: antigravity-thinking  |  bundle lines 17179-17255 (76 lines)
// require-group wrapper: var Py = ee(() => { ... })

  Ry = require("crypto"), R_ = /^[A-Za-z_][A-Za-z0-9_-]{0,63}$/, I_ = new Set(["string", "integer", "number", "boolean", "array", "object"])

function Ao(e) {
  if (typeof e !== "string" || e.length < 16) return !1;
  if (e === Ap) return !1;
  if (/^(fc|ctc|tsc|call|msg|rs|resp|reasoning|item|ws|toolu|tool|func|function)[-_]/i.test(e)) return !1;
  return /^[A-Za-z0-9+/_=-]+$/.test(e)
}

function My(e) {
  let t = e.thoughtSignature ?? e.thought_signature;
  if (typeof t === "string" && t) return t;
  let n = e.extra_content?.google?.thought_signature;
  return typeof n === "string" && n ? n : void 0
}

function Dy(...e) {
  let t = Oy.createHash("sha256");
  for (let n of e) t.update(`${n.length}\x00${n}`);
  return t.digest("hex")
}

function Tp(e) {
  if (e === null || typeof e !== "object") return JSON.stringify(e ?? null);
  if (Array.isArray(e)) return `[${e.map(Tp).join(",")}]`;
  return `{${Object.keys(e).sort().map((n)=>`${JSON.stringify(n)}:${Tp(e[n])}`).join(",")}}`
}

function Ip(e, t) {
  return Dy(e, t).slice(0, 32)
}

function Ny(e, t, n) {
  return `${e}:${Dy(t,Tp(n??{}))}`
}

function Ly(e) {
  if (!Ao(e.sig)) return;
  let t = JSON.stringify({
    sig: e.sig,
    model: e.wireModel
  });
  jo(Cp, e.callId, t, Ey), jo(Rp, Ny(Ip(e.wireModel, e.sessionId), e.name, e.args), t, Ey)
}

function qy(e, t) {
  let n = As(e, t);
  if (!n) return null;
  try {
    let o = JSON.parse(n);
    return Ao(o.sig) ? o : null
  } catch {
    return null
  }
}

function Fy(e) {
  let t = qy(Cp, e.callId);
  if (t && (e.useSessionCache || t.model === e.wireModel)) return t.sig;
  if (!e.useSessionCache) return;
  return qy(Rp, Ny(Ip(e.wireModel, e.sessionId), e.name, e.args))?.sig
}

function Jc(e, t, n = []) {
  Y().query("DELETE FROM kv WHERE ns = ? AND key LIKE ?").run(Rp, `${Ip(e,t)}:%`);
  for (let o of n) Y().query("DELETE FROM kv WHERE ns = ? AND key = ?").run(Cp, o)
}

function Ma(e) {
  return /signature|thought_signature|thoughtSignature/i.test(e)
}
var Oy, Ey = 3600000,
  Ap = "skip_thought_signature_validator",
  Cp = "agy.sig.call",
  Rp = "agy.sig.fc";
