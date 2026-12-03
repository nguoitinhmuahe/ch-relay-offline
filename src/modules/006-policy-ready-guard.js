// 006-policy-ready-guard.js
// role: policy-ready-guard  |  bundle lines 1772-1812 (40 lines)
// require-group wrapper: var dn = ee(() => { ... })

  ze();
  Qi();
  gv = new TextEncoder

function pt() {
  return bd
}

function Ul(e = process.env) {
  if (bd) return "";
  return ""
}

function Ze(e = process.env) {
  if (bd) return !1;
  return Ul(e) !== ""
}

function jm() {
  if (!Ze() || Xe()) return null;
  return q(503, "Hosted policy is not ready. Try again shortly.", "policy_unavailable")
}

function kd() {
  let e = Ze(),
    t = Xe(),
    n = !e || t;
  return Response.json({
    ready: n,
    hosted: e,
    policyLoaded: t
  }, {
    status: n ? 200 : 503,
    headers: {
      "cache-control": "no-store"
    }
  })
}
var bd = !0;
