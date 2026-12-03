// 058-codex-sync-catalog.js
// role: codex-sync-catalog  |  bundle lines 22068-22234 (166 lines)
// require-group wrapper: var Mo = ee(() => { ... })

  Tb();
  Cb();
  Vt();
  Co();
  Jo();
  Dr();
  kt();
  Vi();
  Me = require("fs"), qu = require("path"), NS = {
    none: "No reasoning",
    minimal: "Minimal reasoning",
    low: "Fast responses with lighter reasoning",
    medium: "Balanced speed and reasoning depth",
    high: "Greater reasoning depth for complex problems",
    xhigh: "Extra high reasoning depth",
    max: "Maximum reasoning depth for the hardest problems"
  };
  Ib = ["openai_base_url", "model_catalog_json"]

function Du(e) {
  if (!Nu.existsSync(e)) return null;
  try {
    return JSON.parse(Nu.readFileSync(e, "utf8"))
  } catch {
    return null
  }
}

function vh(e) {
  if (!e) return {};
  let t = e.split(".")[1];
  if (!t) return {};
  try {
    return JSON.parse(Buffer.from(t, "base64url").toString("utf8"))
  } catch {
    return {}
  }
}

function Nb(...e) {
  for (let t of e) {
    let n = vh(t),
      o = n.email ?? n["https://api.openai.com/profile"]?.email;
    if (typeof o === "string") return o.toLowerCase()
  }
  return null
}

function Lb(...e) {
  for (let t of e) {
    let n = vh(t)["https://api.openai.com/auth"]?.chatgpt_plan_type;
    if (typeof n === "string") return n
  }
  return
}
async function Lu() {
  let e = {
      chatgpt: 0,
      antigravity: 0,
      opencodeZen: 0,
      opencodeGo: 0
    },
    t = Du(rl.join(Wl, "config.json")) ?? {},
    n = new Map;
  for (let c of t.codexAccounts ?? []) n.set(c.id, c);
  let o = Du(rl.join(Wl, "codex-accounts.json")) ?? {};
  for (let [c, d] of Object.entries(o)) {
    let h = d?.credential;
    if (!h || d.deletedAt || !h.refreshToken) continue;
    let p = (n.get(c)?.email ?? Nb(h.accessToken))?.toLowerCase() ?? null;
    _n({
      provider: "chatgpt",
      label: p ?? c,
      email: p,
      credential: {
        accessToken: h.accessToken,
        refreshToken: h.refreshToken,
        expiresAt: h.expiresAt ?? 0,
        chatgptAccountId: h.chatgptAccountId
      },
      meta: {
        plan: n.get(c)?.plan ?? Lb(h.accessToken),
        importedFrom: "opencodex"
      }
    }, {
      email: p
    }), e.chatgpt++
  }
  let r = Du(rl.join(_s, "auth.json"))?.tokens;
  if (r?.refresh_token && r?.access_token) {
    let c = Nb(r.id_token, r.access_token),
      d = Number(vh(r.access_token).exp ?? 0) * 1000;
    _n({
      provider: "chatgpt",
      label: c ?? "codex main",
      email: c,
      credential: {
        accessToken: r.access_token,
        refreshToken: r.refresh_token,
        idToken: r.id_token,
        expiresAt: d,
        chatgptAccountId: r.account_id
      },
      meta: {
        plan: Lb(r.id_token, r.access_token),
        importedFrom: "codex-auth"
      }
    }, {
      email: c
    }), e.chatgpt++
  }
  let a = Du(rl.join(Wl, "auth.json")) ?? {};
  for (let c of a["google-antigravity"]?.accounts ?? []) {
    let d = c?.credential;
    if (!d?.refresh) continue;
    let h = d.email?.toLowerCase() ?? null;
    _n({
      provider: "antigravity",
      label: h ?? c.id,
      email: h,
      credential: {
        accessToken: d.access,
        refreshToken: d.refresh,
        expiresAt: d.expires ?? 0
      },
      meta: {
        projectId: d.projectId,
        importedFrom: "opencodex"
      }
    }, {
      email: h
    }), e.antigravity++
  }
  let l = (c, d) => {
      if (!d) return 0;
      let h = [];
      if (typeof d.apiKey === "string") h.push({
        key: d.apiKey
      });
      for (let m of d.apiKeyPool ?? [])
        if (typeof m?.key === "string") h.push({
          key: m.key,
          label: m.label
        });
      let p = new Set(Ie(c).map((m) => m.credential.apiKey)),
        f = 0;
      for (let m of h) {
        if (p.has(m.key)) continue;
        p.add(m.key), _n({
          provider: c,
          label: m.label ?? `${c} \u2026${m.key.slice(-4)}`,
          credential: {
            apiKey: m.key
          },
          meta: {
            importedFrom: "opencodex"
          }
        }), f++
      }
      return f
    },
    u = t.providers ?? {};
  return e.opencodeZen = l("opencode-zen", u["opencode-zen"]) + l("opencode-zen", u["opencode-zen-muse"]), e.opencodeGo = l("opencode-go", u["opencode-go"]), e
}
var Nu, rl;
