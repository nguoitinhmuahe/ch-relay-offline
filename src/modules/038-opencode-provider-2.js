// 038-opencode-provider-2.js
// role: opencode-provider-2  |  bundle lines 18158-18202 (44 lines)
// require-group wrapper: var nw = ee(() => { ... })

  Ms();
  kt();
  ct();
  dn();
  ze();
  jc();
  mp();
  kp();
  Cy();
  Yy();
  Vc();
  Jy();
  tW = ["quotafailure", "quota exceeded", "exceeded your current quota", "billing", "individual quota reached", "quota reached", "enable overages", "exhausted your capacity", "daily limit reached", "weekly limit reached"], nW = ["per minute", "per-minute", "rpm", "too many requests", "rate limit", "retry after", "retry-after", "concurrent request limit"];
  iW = ["stream", "Generate", "Content"].join("");
  ns = {
    ns: "agy.models",
    key: "available"
  };
  tw = {
    id: "antigravity",
    handle: cW,
    models: hW,
    login: bp,
    refreshQuota: Wp
  }

function ow(e) {
  return {
    id: e,
    displayName: e === "opencode-zen" ? "OpenCode Zen" : "OpenCode Go",
    aliases: [],
    catalog: () => [],
    async send(t) {
      return {
        ok: !1,
        status: 403,
        message: "Setup stub \u2014 activate license to download full agent.",
        accountId: ""
      }
    }
  }
}
var sw, rw;
