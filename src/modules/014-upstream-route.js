// 014-upstream-route.js
// role: upstream-route  |  bundle lines 10107-10203 (96 lines)
// require-group wrapper: var Jo = ee(() => { ... })

  qd();
  qv = /^(?:openai\/)?gpt-6(?:\.\d+)?-astra(?=$|-)/i, Ov = /^(?:openai\/)?gpt-6(?:\.\d+)?-sol(?=$|-)/i;
  Mv = ["opencodex_capability_provenance", "opencodex_catalog_kind", "availability_nux", "upgrade", "prefer_websockets"], Dv = new Set(["gpt-5.5"])

function Od() {
  if (pt()) return "local";
  try {
    let e = "".trim();
    if (e === "vps" || e === "local") return e;
    return De("upstreamMode", "local") === "vps" ? "vps" : "local"
  } catch {
    return "local"
  }
}

function gf() {
  let e = (Z.upstreamVps ?? "").trim();
  if (!e) return "";
  try {
    return new URL(e).origin
  } catch {
    return ""
  }
}

function rc() {
  return Z.upstreamKey ?? ""
}

function ic(e) {
  if (!e || e === oc) return !1;
  if (pt()) {
    let t = gf();
    return Boolean(t && e === t && e.startsWith("https://"))
  }
  return !0
}

function Md() {
  let e = "".split(",").map((t) => t.trim().replace(/\/+$/, "")).filter(Boolean);
  if (e.length) return e;
  if (Od() === "vps") {
    let t = gf();
    if (t) return [t]
  }
  return [oc]
}

function ac(e) {
  let t = Md(),
    n = Date.now(),
    o = t.find((s) => (Ds.get(s) ?? 0) <= n);
  if (!o) o = t.reduce((s, r) => (Ds.get(s) ?? 0) <= (Ds.get(r) ?? 0) ? s : r);
  return {
    url: e.startsWith(oc) ? o + e.slice(oc.length) : e,
    origin: o
  }
}

function fn(e, t) {
  if (!Md().includes(e)) return;
  let n = (sc.get(e) ?? 0) + 1;
  if (sc.set(e, n), n < ff()) {
    C.info(`upstream route fail ${n}/${ff()} origin=${e} why=${t}`);
    return
  }
  let o = Lv() * (0.75 + Math.random() * 0.5),
    s = Date.now() + o;
  if ((Ds.get(e) ?? 0) >= s) return;
  Ds.set(e, s), C.warn(`upstream route down ${Math.round(o/1000)}s origin=${e} why=${t}`)
}

function go(e) {
  sc.delete(e), Ds.delete(e)
}

function lc(e, t) {
  if (Md().length > 1) yf.set(e, t)
}

function gn(e) {
  return yf.get(e)
}

function yo(e) {
  return !!e && Fv.test(e)
}

function wf() {
  Ds.clear(), sc.clear()
}
var oc = "https://chatgpt.com",
  Lv = () => Math.max(1000, Number(process.env.CH_ROUTE_COOLDOWN_MS) || 60000),
  ff = () => Math.max(1, Number(process.env.CH_ROUTE_FAIL_THRESHOLD) || 2),
  Ds, sc, yf, Fv;
