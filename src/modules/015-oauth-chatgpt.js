// 015-oauth-chatgpt.js
// role: oauth-chatgpt  |  bundle lines 10204-10374 (170 lines)
// require-group wrapper: var aa = ee(() => { ... })

  ze();
  ct();
  Bl();
  Et();
  Ds = new Map, sc = new Map, yf = new WeakMap;
  Fv = /overload|timeout|temporar|unavailable|internal|server_error/i

function Sf(e) {
  if (!e) return {};
  let t = e.split(".")[1];
  if (!t) return {};
  try {
    let n = JSON.parse(Buffer.from(t, "base64url").toString("utf8"));
    return n && typeof n === "object" ? n : {}
  } catch {
    return {}
  }
}

function zn(e, t) {
  let n = {};
  for (let o of [e, t]) {
    let s = Sf(o),
      r = s[Dd] && typeof s[Dd] === "object" ? s[Dd] : {};
    if (!n.accountId) {
      let a = typeof s.chatgpt_account_id === "string" && s.chatgpt_account_id || typeof r.chatgpt_account_id === "string" && r.chatgpt_account_id || Array.isArray(s.organizations) && typeof s.organizations[0]?.id === "string" && s.organizations[0].id || void 0;
      if (a) n.accountId = a
    }
    if (!n.email) {
      let a = s.email ?? s["https://api.openai.com/profile"]?.email;
      if (typeof a === "string" && a) n.email = a.toLowerCase()
    }
    if (!n.plan && typeof r.chatgpt_plan_type === "string") n.plan = r.chatgpt_plan_type
  }
  return n
}

function Tf(e) {
  let t = Number(Sf(e).exp);
  return Number.isFinite(t) && t > 0 ? t * 1000 : 0
}
async function Af() {
  let e = new Uint8Array(96);
  crypto.getRandomValues(e);
  let t = Buffer.from(e).toString("base64url"),
    n = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return {
    verifier: t,
    challenge: Buffer.from(n).toString("base64url")
  }
}

function Cf() {
  let e = new Uint8Array(16);
  return crypto.getRandomValues(e), Buffer.from(e).toString("hex")
}

function Rf(e, t, n = {}) {
  let o = new URLSearchParams;
  if (o.set("response_type", "code"), o.set("client_id", "app_EMoamEEZ73f0CkXaXp7hrann"), o.set("redirect_uri", Ld), o.set("scope", Uv), o.set("code_challenge", e), o.set("code_challenge_method", "S256"), o.set("state", t), o.set("codex_cli_simplified_flow", "true"), o.set("originator", Sn), o.set("id_token_add_organizations", "true"), n.forceLogin) o.set("prompt", "login");
  return `${$v}?${o}`
}

function Vo(e, t) {
  let n = typeof e.access_token === "string" ? e.access_token : "";
  if (!n) throw Error("ChatGPT token response missing access_token");
  let o = typeof e.id_token === "string" && e.id_token ? e.id_token : t?.idToken,
    s = typeof e.expires_in === "number" && Number.isFinite(e.expires_in) && e.expires_in >= 0 ? e.expires_in : 3600,
    r = zn(o, n),
    a = {
      accessToken: n,
      refreshToken: typeof e.refresh_token === "string" && e.refresh_token ? e.refresh_token : String(t?.refreshToken ?? ""),
      expiresAt: Date.now() + s * 1000,
      chatgptAccountId: r.accountId ?? t?.chatgptAccountId
    };
  if (o) a.idToken = o;
  return a
}
async function If(e) {
  let t = await e.text().catch(() => ""),
    n = "";
  try {
    let o = JSON.parse(t),
      s = o?.error;
    if (typeof s === "string") n = s;
    else if (s && typeof s === "object") n = String(s.code ?? s.type ?? "");
    if (!n && typeof o?.code === "string") n = o.code;
    let r = typeof o?.error_description === "string" ? o.error_description : typeof s?.message === "string" ? s.message : "";
    return {
      code: n,
      text: [n, r].filter(Boolean).join(": ") || `HTTP ${e.status}`
    }
  } catch {
    return {
      code: n,
      text: `HTTP ${e.status}`
    }
  }
}
async function Fd(e, t, n, o) {
  let s = await Oe(kf, {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      originator: Sn,
      "user-agent": Ns
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: "app_EMoamEEZ73f0CkXaXp7hrann",
      code: e,
      redirect_uri: n,
      code_verifier: t
    }).toString(),
    signal: o ?? AbortSignal.timeout(30000)
  });
  if (!s.ok) {
    let r = await If(s);
    throw Error(`ChatGPT token exchange failed: ${s.status} ${r.text}`)
  }
  return await s.json()
}

function Bv(e) {
  let t = e.toLowerCase();
  if (t === "invalid_grant" || t === "refresh_token_invalidated" || t === "refresh_token_reused") return "revoked";
  if (t === "refresh_token_expired") return "expired";
  return "transient"
}
async function Br(e) {
  let t;
  try {
    t = await Oe(kf, {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
        originator: Sn,
        "user-agent": Ns
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        client_id: "app_EMoamEEZ73f0CkXaXp7hrann",
        refresh_token: e
      }).toString(),
      signal: AbortSignal.timeout(30000)
    })
  } catch (n) {
    throw new la("transient", `ChatGPT refresh network error: ${n instanceof Error?n.message:String(n)}`)
  }
  if (!t.ok) {
    let n = await If(t);
    throw new la(Bv(n.code), `ChatGPT refresh failed: ${t.status} ${n.text}`, t.status)
  }
  return await t.json()
}
var bf = "app_EMoamEEZ73f0CkXaXp7hrann",
  $v = "https://auth.openai.com/oauth/authorize",
  kf = "https://auth.openai.com/oauth/token",
  Uv = "openid profile email offline_access api.connectors.read api.connectors.invoke",
  cc = 1455,
  Nd = "/auth/callback",
  Ld, Sn = "codex_cli_rs",
  Ns = "codex_cli_rs/0.163.0 (Windows 10.0.26100; x86_64) WindowsTerminal",
  xf = "https://auth.openai.com/api/accounts/deviceauth/usercode",
  vf = "https://auth.openai.com/api/accounts/deviceauth/token",
  _f = "https://auth.openai.com/deviceauth/callback",
  Wf = "https://auth.openai.com/codex/device",
  Dd = "https://api.openai.com/auth",
  la;
