// 021-quota-header-parse.js
// role: quota-header-parse  |  bundle lines 12326-12547 (221 lines)
// require-group wrapper: var Wc = ee(() => { ... })

  kt();
  ze();
  Ls();
  eg = [2000, 5000, 15000, 30000, 60000];
  wo = class wo extends Error {
    constructor(e) {
      super(e);
      this.name = "ReauthRequiredError"
    }
  };
  Yr = class Yr extends Error {
    constructor(e) {
      super(e);
      this.name = "TransientAuthError"
    }
  };
  Kd = new Map, Yd = new Map

function Kn(e) {
  if (e === null || e === void 0 || e === "") return;
  let t = Number(e);
  return Number.isFinite(t) ? t : void 0
}

function Qd(e) {
  let t = Kn(e);
  return t === void 0 ? void 0 : Math.max(0, Math.min(100, t))
}

function Gs(e) {
  let t = Kn(e);
  if (t === void 0 || t <= 0) return;
  return t < 10000000000 ? Math.round(t * 1000) : Math.round(t)
}

function Sc(e) {
  let t = Qd(e.get("x-codex-primary-used-percent")),
    n = Qd(e.get("x-codex-secondary-used-percent")),
    o = Gs(e.get("x-codex-primary-reset-at")),
    s = Gs(e.get("x-codex-secondary-reset-at")),
    r = Kn(e.get("x-codex-primary-window-minutes")),
    a = {};
  if (r !== void 0 && r > 0 && r < 1440) {
    if (t !== void 0) a.shortPercent = t;
    if (o !== void 0) a.shortResetAt = o;
    if (n !== void 0) a.weeklyPercent = n;
    if (s !== void 0) a.weeklyResetAt = s
  } else if (t !== void 0) {
    if (a.weeklyPercent = t, o !== void 0) a.weeklyResetAt = o
  } else if (n !== void 0) {
    if (a.weeklyPercent = n, s !== void 0) a.weeklyResetAt = s
  }
  let l = e.get("x-codex-plan-type");
  if (l) a.plan = l;
  return a.shortPercent !== void 0 || a.weeklyPercent !== void 0 ? a : null
}

function rg(e, t = Date.now()) {
  let n = ["primary", "secondary", "tertiary"].map((o) => Gs(e.get(`x-codex-${o}-reset-at`))).filter((o) => o !== void 0 && o > t);
  return n.length ? Math.min(...n) : void 0
}

function Jd(e) {
  let t = hn(e);
  if (!t) return {};
  let {
    updatedAt: n,
    ...o
  } = t;
  return o
}

function Yn(e, t) {
  let n = Jd(e),
    o = {
      ...n
    };
  for (let [l, u] of Object.entries(t))
    if (u !== void 0) o[l] = u;
  let s = !1,
    r = t.shortResetAt !== void 0 && typeof n.shortResetAt === "number" && t.shortResetAt - n.shortResetAt > sg.short || typeof t.shortPercent === "number" && typeof n.shortPercent === "number" && n.shortPercent - t.shortPercent >= 20,
    a = t.weeklyResetAt !== void 0 && typeof n.weeklyResetAt === "number" && t.weeklyResetAt - n.weeklyResetAt > sg.weekly || typeof t.weeklyPercent === "number" && typeof n.weeklyPercent === "number" && n.weeklyPercent - t.weeklyPercent >= 20;
  if (r) o.shortResets = Number(n.shortResets ?? 0) + 1, s = !0;
  if (a) o.weeklyResets = Number(n.weeklyResets ?? 0) + 1, s = !0;
  if (s) o.lastResetAt = Date.now();
  oa(e, o)
}

function bn(e, t) {
  let n = Sc(t);
  if (n) Yn(e, n)
}

function ig(e) {
  let t = Jd(e);
  oa(e, {
    ...t,
    shortPercent: 0,
    shortResetAt: void 0,
    weeklyPercent: 0,
    weeklyResetAt: void 0,
    lastResetAt: Date.now()
  })
}

function at(e, t = Date.now()) {
  let n = Jd(e),
    o = [],
    s = (r, a) => {
      let l = Kn(r);
      if (l === void 0) return;
      let u = Kn(a);
      o.push(u !== void 0 && u <= t ? 0 : l)
    };
  return s(n.shortPercent, n.shortResetAt), s(n.weeklyPercent, n.weeklyResetAt), o.length ? Math.max(...o) : void 0
}

function ag(e, t = Date.now()) {
  if (!e.enabled || e.status === "needs_reauth") return !1;
  let n = hn(e.id);
  if (!n) return !0;
  let o = rf(e.id),
    s = o > 0 ? o : typeof n.updatedAt === "number" ? n.updatedAt : 0,
    r = typeof n.shortResetAt === "number" && n.shortResetAt <= t && s < n.shortResetAt && (n.shortPercent ?? 0) > 0,
    a = typeof n.weeklyResetAt === "number" && n.weeklyResetAt <= t && s < n.weeklyResetAt && (n.weeklyPercent ?? 0) > 0;
  if (r || a) return !0;
  let l = Vl(e),
    u = Number(process.env.CH_QUOTA_ACTIVE_MIN_MS ?? 300000);
  if (l > s && t - o >= u) return !0;
  return !1
}

function lg(e, t = Date.now()) {
  let n = {};
  if (typeof e?.plan_type === "string") n.plan = e.plan_type;
  if (typeof e?.email === "string") n.email = e.email.toLowerCase();
  let o = e?.rate_limit ?? {};
  for (let r of [o.primary_window, o.secondary_window]) {
    if (!r || typeof r !== "object") continue;
    let a = Qd(r.used_percent);
    if (a === void 0) continue;
    let l = Gs(r.reset_at) ?? (Kn(r.reset_after_seconds) !== void 0 ? t + Kn(r.reset_after_seconds) * 1000 : void 0),
      u = Kn(r.limit_window_seconds);
    if (u !== void 0 && u < 86400) {
      if (n.shortPercent = a, l !== void 0) n.shortResetAt = l
    } else if (n.weeklyPercent = a, l !== void 0) n.weeklyResetAt = l
  }
  let s = Kn(e?.rate_limit_reset_credits?.available_count);
  if (s !== void 0 && s >= 0) n.resetCredits = Math.floor(s);
  return n
}

function Vd(e) {
  let n = (Array.isArray(e?.credits) ? e.credits : []).filter((l) => l && typeof l === "object" && (l.status === "available" || l.status === void 0) && typeof l.id === "string" && l.id),
    o = Kn(e?.available_count),
    s = o !== void 0 && o >= 0 ? Math.floor(o) : n.length,
    r = n[0],
    a = typeof r?.expires_at === "string" ? Date.parse(r.expires_at) : Gs(r?.expires_at);
  return {
    availableCount: s,
    ...typeof r?.id === "string" ? {
      creditId: r.id
    } : {},
    ...typeof r?.title === "string" && r.title.trim() ? {
      title: r.title.trim()
    } : {},
    ...a !== void 0 && Number.isFinite(a) ? {
      expiresAt: a
    } : {}
  }
}

function Xd(e, t, n) {
  let o = ka(t, e),
    s = {
      authorization: `Bearer ${e}`,
      accept: "application/json",
      originator: o.originator,
      "user-agent": o.userAgent,
      version: o.version,
      "x-codex-installation-id": o.installationId,
      ...n
    };
  if (t) s["chatgpt-account-id"] = t;
  return s
}
async function Zd(e, t) {
  let n = Xd(e, t);
  return Oe(W0, {
    headers: n,
    signal: AbortSignal.timeout(8000)
  })
}
async function Tc(e, t) {
  let n = Xd(e, t);
  return Oe(S0, {
    headers: n,
    signal: AbortSignal.timeout(8000)
  })
}
async function ep(e, t, n, o) {
  let s = Xd(e, t, {
    "content-type": "application/json"
  });
  return Oe(T0, {
    method: "POST",
    headers: s,
    body: JSON.stringify({
      ...n ? {
        credit_id: n
      } : {},
      redeem_request_id: o
    }),
    signal: AbortSignal.timeout(12000)
  })
}
var W0 = "https://chatgpt.com/backend-api/wham/usage",
  S0 = "https://chatgpt.com/backend-api/wham/rate-limit-reset-credits",
  T0 = "https://chatgpt.com/backend-api/wham/rate-limit-reset-credits/consume",
  sg;
