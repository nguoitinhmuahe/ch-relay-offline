// 027-oauth-antigravity.js
// role: oauth-antigravity  |  bundle lines 16267-16318 (51 lines)
// require-group wrapper: var _o = ee(() => { ... })

  Ms();
  kt();
  dn();
  Zt();
  ze();
  Zl();
  Jo();
  aa();
  Og();
  Hs();
  Wc();
  zs();
  Et();
  Xn();
  $s();
  Fc();
  fa();
  ko();
  Ra = new Set(["workspace_access_denied", "entitlement_missing"]);
  u_ = new Set(["response.completed", "response.incomplete", "response.failed"]);
  vo = {
    id: "chatgpt",
    handle: r_,
    compact: p_,
    async models() {
      return hf()
    },
    login: qg,
    refreshQuota: er
  }

function ii() {
  let e = process.env.GOOGLE_ANTIGRAVITY_USER_AGENT?.trim();
  if (e) return e;
  return "antigravity/ide/2.5.5 (os_type=windows; arch=amd64; aidev_client; auth_method=oauth)"
}

function tr(e, t) {
  return `${e}/v1internal:${t}`
}
var Bc, Kg = "https://accounts.google.com/o/oauth2/v2/auth",
  Yg = "https://oauth2.googleapis.com/token",
  Qg = "https://www.googleapis.com/oauth2/v2/userinfo",
  Jg = "https://cloudcode-pa.googleapis.com",
  ri = "https://daily-cloudcode-pa.googleapis.com",
  Vg, Xg = "127.0.0.1",
  Zg = 51121,
  ey = "/callback",
  hp = "http://127.0.0.1:51121/callback",
  ty = "2.5.5";
