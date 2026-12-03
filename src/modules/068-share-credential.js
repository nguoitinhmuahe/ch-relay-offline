// 068-share-credential.js
// role: share-credential  |  bundle lines 23371-23547 (176 lines)
// require-group wrapper: var ok = ee(() => { ... })

  sk = require("B:/~BUN/root/share-uninstall-2kx8tghv.sh")

function rk(e) {
  let t = e.now ?? Date.now,
    n = e.ttlMs ?? 21600000,
    o = e.minRefreshMs ?? 60000,
    s = e.failRefreshMs ?? o,
    r, a = -1 / 0,
    l = !1,
    u, c = 0,
    d = new Map,
    h = () => {
      if (u) return u;
      let f = c;
      a = t();
      let g = Promise.resolve().then(e.fetchKeys).then((w) => {
        if (c !== f) return;
        if (!Array.isArray(w) || w.length === 0) throw Error("jwks empty");
        r = {
          keys: w,
          fetchedAt: t()
        }, l = !1, d.clear(), c++
      }).catch((w) => {
        if (c === f) l = !0;
        throw w
      }).finally(() => {
        if (u === g) u = void 0
      });
      return u = g, g
    },
    p = async (f) => {
      let m = !r || t() - r.fetchedAt >= n,
        g = !r?.keys.some((v) => v.kid === f),
        w = l ? s : o;
      if (u) await u;
      else if ((m || g) && t() - a >= w) await h();
      if (!r || t() - r.fetchedAt >= n) throw Error("jwks expired");
      let b = d.get(f);
      if (b) return b;
      let _ = r.keys.find((v) => v.kid === f);
      if (!_) return null;
      let k = c,
        {
          kid: y,
          ...S
        } = _,
        T = await crypto.subtle.importKey("jwk", S, {
          name: "RSASSA-PKCS1-v1_5",
          hash: "SHA-256"
        }, !1, ["verify"]);
      if (k !== c) return p(f);
      return d.set(f, T), T
    };
  return {
    get: p,
    reset(f) {
      c++, r = f ? {
        keys: f,
        fetchedAt: t()
      } : void 0, d.clear(), a = -1 / 0, l = !1, u = void 0
    }
  }
}

function Hu(e) {
  try {
    let t = JSON.parse(Buffer.from(e, "base64url").toString("utf8"));
    return t && typeof t === "object" ? t : null
  } catch {
    return null
  }
}

function Do(e) {
  let t = /^Bearer\s+(\S+)$/i.exec(e.get("authorization") ?? "");
  return t ? t[1] : null
}

function ak(e, t = {}) {
  let n = Array.isArray(e.aud) ? e.aud : [e.aud];
  if (e.iss !== aT || !n.includes(lT)) return {
    ok: !1,
    reason: "bad_claims"
  };
  let o = Date.now() / 1000;
  if (typeof e.nbf === "number" && e.nbf > o + ik) return {
    ok: !1,
    reason: "bad_claims"
  };
  let s = Number(e.exp);
  if (!Number.isFinite(s)) return {
    ok: !1,
    reason: "bad_claims"
  };
  let r = s < o - ik;
  if (r && !t.allowExpired) return {
    ok: !1,
    reason: "expired"
  };
  let a = e["https://api.openai.com/profile"] ?? {},
    l = e["https://api.openai.com/auth"] ?? {},
    u = typeof a.email === "string" ? a.email.trim().toLowerCase() : "";
  if (!u || a.email_verified === !1) return {
    ok: !1,
    reason: "bad_claims"
  };
  return {
    ok: !0,
    expired: r,
    identity: {
      email: u,
      chatgptAccountId: typeof l.chatgpt_account_id === "string" ? l.chatgpt_account_id : void 0,
      userId: typeof l.user_id === "string" ? l.user_id : void 0,
      plan: typeof l.chatgpt_plan_type === "string" ? l.chatgpt_plan_type.trim().toLowerCase() : void 0,
      exp: s
    }
  }
}

function qh(e, t = {}) {
  if (!e) return {
    ok: !1,
    reason: "missing"
  };
  let n = e.split(".");
  if (n.length !== 3) return {
    ok: !1,
    reason: "malformed"
  };
  let [o, s] = n, r = Hu(o), a = Hu(s);
  if (!r || !a || r.alg !== "RS256" || typeof r.kid !== "string") return {
    ok: !1,
    reason: "malformed"
  };
  return ak(a, t)
}
async function Ii(e, t = {}) {
  if (!e) return {
    ok: !1,
    reason: "missing"
  };
  let n = e.split(".");
  if (n.length !== 3) return {
    ok: !1,
    reason: "malformed"
  };
  let [o, s, r] = n, a = Hu(o), l = Hu(s);
  if (!a || !l || a.alg !== "RS256" || typeof a.kid !== "string") return {
    ok: !1,
    reason: "malformed"
  };
  let u;
  try {
    u = await cT.get(a.kid)
  } catch {
    return {
      ok: !1,
      reason: "jwks_unavailable"
    }
  }
  if (!u) return {
    ok: !1,
    reason: "bad_signature"
  };
  if (!await crypto.subtle.verify("RSASSA-PKCS1-v1_5", u, Buffer.from(r, "base64url"), new TextEncoder().encode(`${o}.${s}`))) return {
    ok: !1,
    reason: "bad_signature"
  };
  return ak(l, t)
}
var iT = "https://auth.openai.com/.well-known/jwks.json",
  aT = "https://auth.openai.com",
  lT = "https://api.openai.com/v1",
  ik = 60,
  cT;
