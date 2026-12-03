// 032-antigravity-http-2.js
// role: antigravity-http-2  |  bundle lines 16768-17025 (257 lines)
// require-group wrapper: var kp = ee(() => { ... })

  kt();
  ze();
  jc();
  my();
  Ea = require("crypto");
  Yc = class Yc extends Error {
    status;
    invalidGrant;
    constructor(e, t, n) {
      super(e);
      this.status = t;
      this.invalidGrant = n
    }
  };
  fp = new Map;
  Kc = new Map;
  bp = {
    async start() {
      Hc();
      for (let [a, l] of Kc)
        if (l.status.state === "pending") bp.cancel(a);
      let e = crypto.randomUUID(),
        t = gp(Ea.randomBytes(32)),
        n = gp(Ea.createHash("sha256").update(t).digest()),
        o = gp(Ea.randomBytes(24)),
        s = {
          status: {
            state: "pending"
          },
          state: o,
          verifier: t,
          server: null,
          timer: null
        };
      s.server = Bun.serve({
        hostname: Xg,
        port: Zg,
        fetch: async (a) => {
          let l = new URL(a.url);
          if (l.pathname !== ey) return new Response("not found", {
            status: 404
          });
          if (s.status.state !== "pending") return ai("Already handled", "You can close this window.", s.status.state === "done");
          let u = l.searchParams.get("error");
          if (u) return s.status = {
            state: "error",
            message: `Google returned: ${u}`
          }, Pa(s), ai("Sign-in cancelled", yp(u), !1);
          if (l.searchParams.get("state") !== o) return ai("Invalid request", "State mismatch. Start the login again.", !1);
          let c = l.searchParams.get("code");
          if (!c) return ai("Invalid request", "Missing authorization code.", !1);
          try {
            let d = await T_(s, c);
            return s.status = {
              state: "done",
              accountId: d.accountId,
              email: d.email
            }, C.info(`antigravity login ok (${d.email??d.accountId})`), Pa(s), ai("Signed in to Antigravity", `${yp(d.email??"Account")} was added to ch-relay. You can close this window.`, !0)
          } catch (d) {
            let h = d instanceof Error ? d.message : String(d);
            return s.status = {
              state: "error",
              message: h
            }, Pa(s), ai("Sign-in failed", yp(h), !1)
          }
        }
      }), s.timer = setTimeout(() => {
        if (s.status.state === "pending") s.status = {
          state: "error",
          message: "login timed out after 10 minutes"
        };
        Pa(s)
      }, v_), Kc.set(e, s);
      let r = new URLSearchParams({
        response_type: "code",
        client_id: Bc,
        redirect_uri: hp,
        scope: Vg.join(" "),
        code_challenge: n,
        code_challenge_method: "S256",
        access_type: "offline",
        prompt: Ie("antigravity").length ? "consent select_account" : "consent",
        state: o
      });
      return {
        loginId: e,
        authUrl: `${Kg}?${r.toString()}`
      }
    },
    status(e) {
      return Kc.get(e)?.status ?? {
        state: "error",
        message: "unknown login id"
      }
    },
    cancel(e) {
      let t = Kc.get(e);
      if (!t) return;
      if (t.status.state === "pending") t.status = {
        state: "error",
        message: "cancelled"
      };
      Pa(t)
    }
  }

function xp(e) {
  let t = typeof e === "string" ? Number(e) : e;
  return typeof t === "number" && Number.isFinite(t) ? t : void 0
}

function _y(e) {
  let t = e.remaining && typeof e.remaining === "object" ? e.remaining : e,
    n = xp(t.remainingFraction);
  if (n !== void 0) return Math.max(0, Math.min(1, n));
  let o = xp(t.remainingPercentage);
  if (o !== void 0) return Math.max(0, Math.min(1, o > 1 ? o / 100 : o));
  return
}

function vp(e) {
  if (typeof e === "string") {
    let n = Date.parse(e);
    return Number.isFinite(n) ? n : void 0
  }
  let t = xp(e);
  if (t === void 0) return;
  return t < 1000000000000 ? t * 1000 : t
}

function Wy(e) {
  let t = e.toLowerCase();
  if (t.includes("gemini")) return "gem";
  if (t.includes("claude") || t.includes("3p") || t.includes("gpt") || t.includes("opus") || t.includes("sonnet")) return "cla";
  return null
}

function Sy(e, t) {
  if (!e.length) return null;
  let n = {};
  for (let o of e) {
    if (!o.family) continue;
    let s = n[o.family];
    if (!s || o.remainingFraction < s.remainingFraction) n[o.family] = {
      remainingFraction: o.remainingFraction,
      usedPercent: o.usedPercent,
      ...o.resetAt ? {
        resetAt: o.resetAt
      } : {}
    }
  }
  return {
    source: t,
    families: n,
    windows: e
  }
}

function A_(e) {
  let t = Array.isArray(e?.groups) ? e.groups : [],
    n = [];
  for (let o of t) {
    if (!o || typeof o !== "object") continue;
    let s = o,
      r = `${String(s.displayName??"")} ${String(s.description??"")}`.trim(),
      a = Wy(r);
    for (let l of Array.isArray(s.buckets) ? s.buckets : []) {
      if (!l || typeof l !== "object") continue;
      let u = l,
        c = _y(u);
      if (c === void 0) continue;
      let d = `${String(u.window??"")} ${String(u.bucketId??"")} ${String(u.displayName??"")}`.toLowerCase(),
        h = d.includes("week") ? "weekly" : d.includes("5h") || d.includes("five") ? "5h" : "other";
      n.push({
        label: `${String(s.displayName??"").trim()||"Quota"}${h==="other"?"":` (${h})`}`,
        family: a,
        window: h,
        remainingFraction: c,
        usedPercent: Math.round((1 - c) * 1000) / 10,
        ...vp(u.resetTime) ? {
          resetAt: vp(u.resetTime)
        } : {}
      })
    }
  }
  return Sy(n, "retrieveUserQuotaSummary")
}

function C_(e) {
  let t = e?.models;
  if (!t || typeof t !== "object") return null;
  let n = [],
    o = new Set;
  for (let [s, r] of Object.entries(t)) {
    let a = r ?? {},
      l = Wy(`${s} ${String(a.displayName??"")}`);
    if (!l || o.has(l)) continue;
    let u = Array.isArray(a.quotaInfo) ? a.quotaInfo[0] : a.quotaInfo;
    if (!u || typeof u !== "object") continue;
    let c = _y(u);
    if (c === void 0) continue;
    o.add(l);
    let d = vp(u.resetTime);
    n.push({
      label: l === "gem" ? "Gemini" : "Claude / GPT-OSS",
      family: l,
      window: "other",
      remainingFraction: c,
      usedPercent: Math.round((1 - c) * 1000) / 10,
      ...d ? {
        resetAt: d
      } : {}
    })
  }
  return Sy(n, "fetchAvailableModels")
}
async function _p(e, t, n) {
  let o = await fetch(tr(ri, e), {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "User-Agent": ii(),
      Authorization: `Bearer ${t}`
    },
    body: JSON.stringify({
      project: n
    }),
    signal: AbortSignal.timeout(30000)
  });
  if (!o.ok) throw Error(`Antigravity ${e} failed: ${o.status}`);
  return o.json()
}
async function Ty(e) {
  let t = await qa(e),
    n = await Oa(e, t);
  return _p("fetchAvailableModels", t, n)
}
async function Wp(e) {
  let t = await qa(e),
    n = await Oa(e, t),
    o = null;
  try {
    o = A_(await _p("retrieveUserQuotaSummary", t, n))
  } catch {}
  if (!o) o = C_(await _p("fetchAvailableModels", t, n));
  if (!o) throw Error("Antigravity quota response had no usable windows");
  oa(e.id, o)
}

function Ay(e, t) {
  let o = hn(e)?.families?.[t];
  if (!o) return;
  if (o.resetAt && o.resetAt < Date.now()) return;
  return o.usedPercent
}
