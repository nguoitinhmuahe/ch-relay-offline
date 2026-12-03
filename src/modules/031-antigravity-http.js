// 031-antigravity-http.js
// role: antigravity-http  |  bundle lines 16519-16767 (248 lines)
// require-group wrapper: var my = ee(() => { ... })

  ct();
  Gc = require("fs"), py = require("os"), es = require("path"), y_ = /GOCSPX-[A-Za-z0-9_-]{20,}/, hy = es.join("@bitkyc08", "opencodex", "src", "oauth", "google-antigravity.ts")

function Qc(e) {
  let t = AbortSignal.timeout(x_);
  return e ? AbortSignal.any([e, t]) : t
}

function fy(e) {
  let t = e?.split(".")[1];
  if (!t) return null;
  try {
    let n = JSON.parse(Buffer.from(t, "base64url").toString("utf8")).email;
    return typeof n === "string" && n ? n.toLowerCase() : null
  } catch {
    return null
  }
}
async function by(e, t) {
  let n = await fetch(Yg, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams(e).toString(),
    signal: Qc(t)
  });
  if (!n.ok) {
    let o = "";
    try {
      o = String((await n.json()).error ?? "")
    } catch {}
    throw new Yc(`Antigravity token request failed: ${n.status}${o?` ${o}`:""}`, n.status, o === "invalid_grant")
  }
  return await n.json()
}

function ky(e, t = "") {
  if (!e.access_token) throw Error("Antigravity token response did not include an access token");
  let n = e.refresh_token || t;
  if (!n) throw Error("Antigravity token response did not include a refresh token");
  let o = typeof e.expires_in === "number" && Number.isFinite(e.expires_in) ? e.expires_in : 3600;
  return {
    accessToken: e.access_token,
    refreshToken: n,
    expiresAt: Date.now() + o * 1000 - wy,
    email: fy(e.id_token) ?? fy(e.access_token)
  }
}
async function S_(e, t) {
  let n = await by({
      grant_type: "refresh_token",
      client_id: Bc,
      client_secret: Hc(),
      refresh_token: e
    }, t),
    {
      email: o,
      ...s
    } = ky(n, e);
  return s
}

function gy(e) {
  if (!e || typeof e !== "object") return;
  let t = e;
  for (let n of ["cloudaicompanionProject", "projectId", "project"]) {
    let o = t[n];
    if (typeof o === "string" && o) return o;
    if (o && typeof o === "object" && typeof o.id === "string" && o.id) return o.id
  }
  return
}

function yy(e) {
  return {
    Authorization: `Bearer ${e}`,
    Accept: "*/*",
    "Content-Type": "application/json",
    "User-Agent": ii()
  }
}
async function xy(e, t) {
  try {
    let n = await fetch(tr(Jg, "loadCodeAssist"), {
      method: "POST",
      headers: yy(e),
      body: JSON.stringify({
        metadata: {
          ideType: "ANTIGRAVITY"
        }
      }),
      signal: Qc(t)
    });
    if (n.ok) {
      let o = gy(await n.json().catch(() => {
        return
      }));
      if (o) return o
    }
  } catch (n) {
    if (t?.aborted) throw n
  }
  for (let n = 0; n < __; n++) {
    if (t?.aborted) throw Error("Antigravity onboarding aborted");
    let o = await fetch(tr(ri, "onboardUser"), {
      method: "POST",
      headers: yy(e),
      body: JSON.stringify({
        tier_id: "free-tier",
        metadata: {
          ide_type: "ANTIGRAVITY",
          ide_name: "antigravity",
          ide_version: ty
        }
      }),
      signal: Qc(t)
    });
    if (!o.ok) {
      if (o.status !== 429 && o.status < 500) return
    } else {
      let s = await o.json().catch(() => ({}));
      if (s.done === !0) return gy(s.response)
    }
    await Bun.sleep(W_)
  }
  return
}

function vy(e) {
  return {
    accessToken: String(e.credential.accessToken ?? ""),
    refreshToken: String(e.credential.refreshToken ?? ""),
    expiresAt: Number(e.credential.expiresAt ?? 0)
  }
}

function wp(e, t) {
  let n = fp.get(e.id);
  if (n) return n;
  let o = (async () => {
    let s = vy(rt(e.id) ?? e);
    if (!s.refreshToken) throw new Yc("Antigravity account has no refresh token", 401, !0);
    try {
      let r = await S_(s.refreshToken, t);
      return Lr(e.id, {
        ...rt(e.id)?.credential ?? {},
        ...r
      }), r
    } catch (r) {
      if (r instanceof Yc && r.invalidGrant) mt(e.id, "needs_reauth", "refresh token rejected (invalid_grant)");
      throw r
    }
  })().finally(() => fp.delete(e.id));
  return fp.set(e.id, o), o
}
async function qa(e, t) {
  let n = vy(rt(e.id) ?? e);
  if (n.accessToken && n.expiresAt > Date.now() + wy) return n.accessToken;
  return (await wp(e, t)).accessToken
}
async function Oa(e, t, n) {
  let o = (rt(e.id) ?? e).meta.projectId;
  if (typeof o === "string" && o) return o;
  let s = await xy(t, n);
  if (!s) throw Error("no Cloud Code Assist project for this Antigravity account");
  return fo(e.id, {
    projectId: s
  }), s
}

function gp(e) {
  return e.toString("base64url")
}

function ai(e, t, n) {
  let s = `<!doctype html><html><head><meta charset="utf-8"><title>${e}</title>
<style>body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#f5f5f7;color:#1d1d1f;display:flex;align-items:center;justify-content:center;height:100vh;margin:0}
.card{background:#fff;border-radius:18px;padding:40px 48px;box-shadow:0 8px 30px rgba(0,0,0,.08);text-align:center;max-width:420px}
h1{font-size:22px;margin:0 0 8px;color:${n?"#1d9b50":"#c62828"}}p{margin:0;color:#6e6e73;font-size:15px}</style></head>
<body><div class="card"><h1>${e}</h1><p>${t}</p></div></body></html>`;
  return new Response(s, {
    status: n ? 200 : 400,
    headers: {
      "content-type": "text/html; charset=utf-8"
    }
  })
}

function yp(e) {
  return e.replace(/[&<>"']/g, (t) => `&#${t.charCodeAt(0)};`)
}

function Pa(e) {
  if (e.timer) clearTimeout(e.timer);
  e.timer = null;
  let t = e.server;
  if (e.server = null, t) setTimeout(() => t.stop(!0), 250)
}
async function T_(e, t) {
  let n = await by({
      grant_type: "authorization_code",
      client_id: Bc,
      client_secret: Hc(),
      code: t,
      redirect_uri: hp,
      code_verifier: e.verifier
    }),
    o = ky(n),
    s = o.email;
  if (!s) {
    let l = await fetch(Qg, {
      headers: {
        Authorization: `Bearer ${o.accessToken}`
      },
      signal: Qc()
    });
    if (l.ok) s = ((await l.json()).email ?? null)?.toLowerCase() ?? null
  }
  let r = await xy(o.accessToken);
  if (!r) throw Error("could not discover a Cloud Code Assist project for this Google account");
  return {
    accountId: _n({
      provider: "antigravity",
      label: s ?? "antigravity",
      email: s,
      credential: {
        accessToken: o.accessToken,
        refreshToken: o.refreshToken,
        expiresAt: o.expiresAt
      },
      meta: {
        projectId: r
      }
    }, {
      email: s
    }).id,
    email: s
  }
}
var Ea, wy = 300000,
  x_ = 30000,
  v_ = 600000,
  __ = 5,
  W_ = 2000,
  Yc, fp, Kc, bp;
