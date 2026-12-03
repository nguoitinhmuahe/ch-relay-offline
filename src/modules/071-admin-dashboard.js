// 071-admin-dashboard.js
// role: admin-dashboard  |  bundle lines 24000-26068 (2068 lines)
// require-group wrapper: var yk = ee(() => { ... })

  Ms();
  kt();
  _o();
  Hs();
  Wc();
  xo();
  ze()

function Lh(e) {
  if (!e) return null;
  return e
}

function pT(e) {
  let t = [e.email],
    n = new Map;
  n.set(e.email, Lh(e.licenseKey) ?? e.email);
  let o = !1,
    s = null;
  if (e.tenant && e.licenseKey === e.tenant) {
    o = !0, s = e.tenant;
    for (let r of nu(e.tenant))
      if (!n.has(r.email)) t.push(r.email), n.set(r.email, Lh(r.licenseKey) ?? r.email)
  }
  return {
    accountIds: t.map((r) => `share:${r}`),
    keyOf: n,
    ownerView: o,
    tenantTag: s,
    selfKeyShort: Lh(e.licenseKey) ?? e.email,
    selfKeyFull: e.licenseKey ?? e.email
  }
}

function Lo(e, t = "") {
  if (!e) return t;
  let n = String(e).trim();
  if (!n) return t;
  if (n.startsWith("dpapi1:") || n.startsWith("aes1:")) {
    try {
      let o = Lt(n);
      if (o && !o.startsWith("dpapi1:") && !o.startsWith("aes1:") && /^[\x20-\x7E\u00A0-\uFFFF]+$/.test(o)) return o.trim() || t
    } catch {}
    return t
  }
  return n
}

function wk(e) {
  if (typeof e !== "string" || !e.includes("eyJ")) return null;
  try {
    let t = /eyJ[A-Za-z0-9_-]+\.([A-Za-z0-9_-]+)\.[A-Za-z0-9_-]+/.exec(e);
    if (!t?.[1]) return null;
    return JSON.parse(Buffer.from(t[1], "base64url").toString("utf8"))?.["https://api.openai.com/auth"]?.user_id ?? null
  } catch {
    return null
  }
}

function _k() {
  let e = new Map;
  for (let t of Ie("chatgpt")) {
    let n = t.meta ?? {};
    if (n.borrowedFromLk === !0) continue;
    let o = t.credential,
      s = wk(o?.accessToken) ?? wk(o?.idToken);
    if (!s) continue;
    e.set(s, {
      id: t.id,
      label: Lo(t.label, "") || Lo(t.email, "") || t.id,
      email: Lo(t.email, "") || Lo(t.label, "") || t.id,
      plan: typeof n.plan === "string" ? n.plan : null,
      tenant: typeof n.tenant === "string" ? n.tenant : null
    })
  }
  return e
}

function Wk(e, t, n) {
  if (!e) return null;
  let o = t.get(e);
  if (o) {
    if (n.tenantTag && o.tenant === n.tenantTag) return {
      label: o.email,
      source: "tenant_pool"
    };
    if (o.tenant == null) return {
      label: "Pool d\xF9ng chung",
      source: "shared_pool"
    };
    return {
      label: "Pool kh\xE1c",
      source: "other_pool"
    }
  }
  return {
    label: `OAuth tr\u1EF1c ti\u1EBFp \xB7 ${e.slice(0,10)}`,
    source: "customer_oauth"
  }
}

function Sk(e, t, n, o, s) {
  let r = typeof s?._cut === "string" ? s._cut : null;
  if (r === "guardian" || t === "guardian" || o?.startsWith("guardian")) return {
    kind: "guardian",
    raw: "guardian"
  };
  if (e !== 200) return {
    kind: "error",
    raw: `http_${e}`
  };
  if (r) {
    if (r === "toolpad" || r === "codepad" || r === "argsize" || r === "callopen" || r === "postcall" || r === "argstall" || r === "argrate") return {
      kind: "toolpad",
      raw: r
    };
    if (r === "argpad" || r === "jsonpad") return {
      kind: "argpad",
      raw: r
    };
    if (r === "finalsever" || r === "sentinel" || r === "client-json") return {
      kind: "finalsever",
      raw: r
    };
    if (r === "terminal" || r.startsWith("terminal")) return {
      kind: "terminal",
      raw: r
    }
  }
  if (s?.status === "completed") return {
    kind: "terminal",
    raw: "terminal"
  };
  if (t === "call" || (n ?? 0) > 0) {
    if (o === "code_exec") return {
      kind: "toolpad",
      raw: "toolpad"
    };
    return {
      kind: "argpad",
      raw: "argpad"
    }
  }
  return {
    kind: "finalsever",
    raw: "finalsever"
  }
}

function hT(e) {
  if (!e) return "\u2014";
  let t = e.toLowerCase();
  if (t.includes("codex")) {
    let n = /codex(?:[-_]cli(?:_rs)?)?\/([0-9.]+)/i.exec(e);
    return n ? `Codex ${n[1]}` : "Codex"
  }
  if (t.includes("claude")) {
    let n = /claude-cli\/([0-9.]+)/i.exec(e);
    return n ? `Claude Code ${n[1]}` : "Claude Code"
  }
  if (t.includes("zcode")) {
    let n = /zcode\/([0-9.]+)/i.exec(e);
    return n ? `ZCode ${n[1]}` : "ZCode"
  }
  if (t.includes("go-http-client")) return "Sub2API (Go)";
  if (t.includes("new-api") || t.includes("newapi")) return "NewAPI";
  if (t.includes("bun/")) return "Bun HTTP";
  if (t.includes("curl/")) return "curl";
  return e.slice(0, 26)
}

function mT(e) {
  if (!e) return null;
  if (/__pad|PADTAIL|argpad|toolpad|larkPad|Grammar trailer/i.test(e)) return "Upstream request error";
  return re(e).replace(/lk_[A-Za-z0-9_\-]{8,}/g, "lk_\u2026").slice(0, 240)
}

function gT(e) {
  let t = e.get("tz");
  if (t == null || t === "") return xk;
  let n = Number(t);
  if (!Number.isFinite(n) || n < -840 || n > 840) return xk;
  return Math.round(n)
}

function Ju(e, t) {
  let n = t * 60000,
    o = e + n;
  return Math.floor(o / 86400000) * 86400000 - n
}

function vk(e, t) {
  let n = new Date(e + t * 60000),
    o = n.getUTCFullYear(),
    s = String(n.getUTCMonth() + 1).padStart(2, "0"),
    r = String(n.getUTCDate()).padStart(2, "0");
  return `${o}-${s}-${r}`
}

function Tk(e) {
  let t = Date.now(),
    n = gT(e),
    o = Number(e.get("since")),
    s = Number(e.get("until"));
  if (Number.isFinite(o) && o > 0) {
    let l = Number.isFinite(s) && s > o ? s : t;
    return {
      range: "custom",
      since: Math.max(t - bk, o),
      until: l,
      tzMin: n
    }
  }
  let r = (e.get("range") ?? "24h").toLowerCase(),
    a = Ju(t, n);
  switch (r) {
    case "1h":
      return {
        range: r, since: t - 3600000, until: t, tzMin: n
      };
    case "today":
      return {
        range: r, since: a, until: t, tzMin: n
      };
    case "yesterday":
      return {
        range: r, since: a - 86400000, until: a - 1, tzMin: n
      };
    case "7d":
      return {
        range: r, since: t - 604800000, until: t, tzMin: n
      };
    case "30d":
      return {
        range: r, since: t - bk, until: t, tzMin: n
      };
    default:
      return {
        range: "24h", since: t - 86400000, until: t, tzMin: n
      }
  }
}

function Ak(e, t) {
  let n = (t ?? "").trim();
  if (!n) return e;
  let o = n.startsWith("share:") ? n.slice(6) : n,
    s = e.keyOf.has(o) ? o : [...e.keyOf.entries()].find(([, a]) => a === n || a.startsWith(n))?.[0],
    r = s ? [`share:${s}`] : ["share:__none__"];
  return {
    ...e,
    accountIds: r
  }
}

function wT(e, t, n, o, s) {
  let r = e.accountIds.map(() => "?").join(","),
    a = "",
    l = [];
  if (o && o > 0) a += " AND id < ?", l.push(o);
  if (s?.status === "err") a += " AND (status < 200 OR status >= 400 OR (error IS NOT NULL AND error != '')) AND NOT (status = 499 AND (error IS NULL OR error = 'client cancelled'))";
  else if (s?.status === "ok") a += " AND ((status >= 200 AND status < 400 AND (error IS NULL OR error = '')) OR (status = 499 AND (error IS NULL OR error = 'client cancelled')))";
  if (s?.model) a += " AND requested_model = ?", l.push(s.model);
  let u = [...e.accountIds, t.since, t.until, ...l, n];
  try {
    return Y().query(`SELECT ${yT} FROM usage WHERE account_id IN (${r}) AND ts >= ? AND ts <= ?${a} ORDER BY ts DESC, id DESC LIMIT ?`).all(...u)
  } catch {
    return []
  }
}

function bT(e, t) {
  let n = Tk(t),
    o = Math.max(1, Math.min(500, Number(t.get("limit")) || 200)),
    s = Number(t.get("before")) || void 0,
    r = Ak(e, t.get("key")),
    a = (t.get("status") ?? "").trim().toLowerCase(),
    l = (t.get("model") ?? "").trim(),
    u = wT(r, n, o + 1, s, {
      status: a === "err" || a === "ok" ? a : void 0,
      model: l || void 0
    }),
    c = u.length > o;
  if (c) u.length = o;
  let d = _k(),
    h = u.map((p) => {
      let f = p.upstream_meta ? (() => {
          try {
            return JSON.parse(p.upstream_meta)
          } catch {
            return {}
          }
        })() : {},
        m = Sk(p.status, p.ended_in, p.call_count, p.turn_kind, f),
        g = m.kind === "toolpad" || m.kind === "argpad" || m.kind === "guardian",
        w = m.kind === "error" ? "error" : g ? "x40" : "standard",
        b = typeof f?.safety_identifier === "string" ? f.safety_identifier : null,
        _ = p.input_tokens ?? 0,
        k = p.cached_tokens ?? 0,
        y = (p.output_tokens ?? 0) + (p.reasoning_tokens ?? 0),
        S = p.account_id?.startsWith("share:") ? p.account_id.slice(6) : null;
      return {
        id: p.id,
        ts: p.ts,
        key: S ? e.keyOf.get(S) ?? "key?" : "key?",
        model: Lo(p.requested_model, "") || Lo(p.model, "") || "?",
        effort: p.effort ?? null,
        status: p.status,
        cut: m.kind,
        cutRaw: w,
        tierMode: w,
        inputTokens: _,
        cachedTokens: k,
        cachePct: _ > 0 ? Math.round(k / _ * 1000) / 10 : null,
        outputTokens: p.output_tokens ?? 0,
        reasoningTokens: p.reasoning_tokens ?? 0,
        totalTokens: _ + y,
        durationMs: p.duration_ms,
        ttfbMs: p.first_token_ms,
        client: hT(p.client),
        session: p.session_key ? p.session_key.slice(0, 8) : null,
        account: Wk(b, d, e),
        error: mT(p.error)
      }
    });
  return {
    window: n,
    truncated: c,
    nextBefore: c && h.length ? h[h.length - 1].id : null,
    items: h
  }
}

function kT(e, t, n) {
  let o = e.accountIds.map(() => "?").join(","),
    s = [...e.accountIds, t.since, t.until, n];
  try {
    return Y().query(`SELECT ts, account_id, COALESCE(NULLIF(requested_model, ''), '?') AS requested_model,
              status, duration_ms, first_token_ms,
              input_tokens, cached_tokens, output_tokens, reasoning_tokens,
              CASE WHEN error IS NOT NULL AND error != '' THEN (CASE WHEN error = 'client cancelled' THEN 1 ELSE 2 END) ELSE 0 END AS err_flag,
              turn_kind, ended_in, call_count,
              json_extract(upstream_meta, '$._cut') AS cut,
              json_extract(upstream_meta, '$.status') AS um_status,
              json_extract(upstream_meta, '$.safety_identifier') AS sid,
              json_extract(upstream_meta, '$.oauth_email') AS oauth_email,
              json_extract(upstream_meta, '$.oauth_plan') AS oauth_plan
       FROM usage
       WHERE account_id IN (${o}) AND ts >= ? AND ts <= ?
       ORDER BY ts DESC, id DESC LIMIT ?`).iterate(...s)
  } catch {
    return []
  }
}

function xT() {
  let e = new Map;
  try {
    let t = Y().query("SELECT email, short_percent, short_reset_at, weekly_percent, weekly_reset_at, plan, updated_at FROM share_quota").all();
    for (let n of t)
      if (n.email) e.set(n.email, n)
  } catch {}
  return e
}

function vT(e, t, n) {
  let o = Tk(t),
    s = !bt(),
    r = s ? `${e.selfKeyFull}|${o.range}|${t.get("since")??""}|${t.get("until")??""}|${t.get("key")??""}|${o.tzMin}` : "";
  if (s) {
    let l = hl.get(r);
    if (l && Date.now() - l.at <= fT) return l.value
  }
  let a = _T(e, t, o, n);
  if (s) {
    if (hl.set(r, {
        at: Date.now(),
        value: a
      }), hl.size > 32) {
      let l = hl.keys().next().value;
      if (l !== void 0) hl.delete(l)
    }
  }
  return a
}

function _T(e, t, n, o) {
  let s = Ak(e, t.get("key")),
    r = kT(s, n, kk),
    a = _k(),
    l = xT(),
    u = Date.now(),
    c = 18000000,
    d = (W, L) => ({
      ts: W,
      label: L,
      requests: 0,
      ok: 0,
      errors: 0,
      unbilled: 0,
      input: 0,
      cached: 0,
      output: 0,
      reasoning: 0,
      durSum: 0,
      durCnt: 0,
      ttfbSum: 0,
      ttfbCnt: 0,
      models: new Map
    }),
    h = {
      requests: 0,
      ok: 0,
      errors: 0,
      unbilledCuts: 0,
      guardian: 0,
      finalsever: 0,
      terminal: 0,
      input: 0,
      cached: 0,
      output: 0,
      reasoning: 0,
      optimizedTokens: 0,
      durSum: 0,
      durCnt: 0,
      ttfbSum: 0,
      ttfbCnt: 0
    },
    p = new Map,
    f = new Map,
    m = new Map,
    g = new Map,
    w = new Map;
  if (Math.max(0, n.until - n.since) <= 172800000) {
    let W = Math.floor(n.since / 3600000) * 3600000,
      L = Math.floor(n.until / 3600000) * 3600000;
    for (let R = W; R <= L; R += 3600000) g.set(R, d(R, String(R)))
  }
  let _ = Ju(n.since, n.tzMin),
    k = Ju(n.until, n.tzMin);
  if (k >= _ && k - _ <= 2764800000)
    for (let W = _; W <= k; W += 86400000) w.set(W, d(W, vk(W, n.tzMin)));
  if (e.tenantTag)
    for (let W of Ie("chatgpt")) {
      let L = W.meta ?? {};
      if (L.tenant !== e.tenantTag) continue;
      let R = hn(W.id),
        J = Lo(W.email, "") || null;
      m.set(`pool:${W.id}`, {
        label: J || Lo(W.label, "") || W.id,
        email: J,
        safetyId: null,
        source: "tenant_pool",
        plan: typeof L.plan === "string" ? L.plan : typeof R?.plan === "string" ? R.plan : null,
        requests: 0,
        ok: 0,
        unbilled: 0,
        errors: 0,
        input: 0,
        cached: 0,
        output: 0,
        reasoning: 0,
        optimizedTokens: 0,
        requests5h: 0,
        tokens5h: 0,
        optimizedTokens5h: 0,
        hourly: new Map,
        quota: {
          shortPercent: typeof R?.shortPercent === "number" ? R.shortPercent : null,
          shortResetAt: typeof R?.shortResetAt === "number" ? R.shortResetAt : null,
          weeklyPercent: typeof R?.weeklyPercent === "number" ? R.weeklyPercent : null,
          weeklyResetAt: typeof R?.weeklyResetAt === "number" ? R.weeklyResetAt : null,
          plan: typeof R?.plan === "string" ? R.plan : null
        },
        lastSeenAt: W.updatedAt ?? null
      })
    }
  for (let W of r) {
    let L = Sk(W.status, W.ended_in, W.call_count, W.turn_kind, {
        _cut: W.cut,
        status: W.um_status
      }),
      R = W.status === 499 && W.err_flag <= 1,
      J = W.status >= 200 && W.status < 400 && W.err_flag === 0 || R,
      M = L.kind === "toolpad" || L.kind === "argpad" || L.kind === "guardian",
      F = W.input_tokens ?? 0,
      B = W.cached_tokens ?? 0,
      G = W.output_tokens ?? 0,
      D = W.reasoning_tokens ?? 0,
      le = G + D,
      z = F + le;
    if (h.requests++, J) h.ok++;
    else h.errors++;
    if (L.kind === "toolpad" || L.kind === "argpad") h.unbilledCuts++;
    else if (L.kind === "guardian") h.guardian++;
    else if (L.kind === "finalsever") h.finalsever++;
    else if (L.kind === "terminal") h.terminal++;
    if (h.input += F, h.cached += B, h.output += le, h.reasoning += D, M) h.optimizedTokens += z;
    if (W.duration_ms > 0) h.durSum += W.duration_ms, h.durCnt++;
    if (W.first_token_ms && W.first_token_ms > 0) h.ttfbSum += W.first_token_ms, h.ttfbCnt++;
    let P = Lo(W.requested_model, "") || "?",
      A = p.get(P);
    if (!A) A = {
      model: P,
      requests: 0,
      unbilled: 0,
      ok: 0,
      errors: 0,
      input: 0,
      cached: 0,
      output: 0,
      reasoning: 0,
      durSum: 0,
      durCnt: 0,
      ttfbSum: 0,
      ttfbCnt: 0
    }, p.set(P, A);
    if (A.requests++, M) A.unbilled++;
    if (J) A.ok++;
    else A.errors++;
    if (A.input += F, A.cached += B, A.output += le, A.reasoning += D, W.duration_ms > 0) A.durSum += W.duration_ms, A.durCnt++;
    if (W.first_token_ms && W.first_token_ms > 0) A.ttfbSum += W.first_token_ms, A.ttfbCnt++;
    let V = Math.floor(W.ts / 3600000) * 3600000,
      X = g.get(V);
    if (!X) X = d(V, String(V)), g.set(V, X);
    if (X.requests++, J) X.ok++;
    else X.errors++;
    if (M) X.unbilled++;
    if (X.input += F, X.cached += B, X.output += le, X.reasoning += D, W.duration_ms > 0) X.durSum += W.duration_ms, X.durCnt++;
    if (W.first_token_ms && W.first_token_ms > 0) X.ttfbSum += W.first_token_ms, X.ttfbCnt++;
    let U = X.models.get(P) ?? {
      requests: 0,
      tokens: 0,
      errors: 0
    };
    if (U.requests++, U.tokens += z, !J) U.errors++;
    X.models.set(P, U);
    let ke = Ju(W.ts, n.tzMin),
      fe = w.get(ke);
    if (!fe) fe = d(ke, vk(ke, n.tzMin)), w.set(ke, fe);
    if (fe.requests++, J) fe.ok++;
    else fe.errors++;
    if (M) fe.unbilled++;
    if (fe.input += F, fe.cached += B, fe.output += le, fe.reasoning += D, W.duration_ms > 0) fe.durSum += W.duration_ms, fe.durCnt++;
    if (W.first_token_ms && W.first_token_ms > 0) fe.ttfbSum += W.first_token_ms, fe.ttfbCnt++;
    let Be = fe.models.get(P) ?? {
      requests: 0,
      tokens: 0,
      errors: 0
    };
    if (Be.requests++, Be.tokens += z, !J) Be.errors++;
    fe.models.set(P, Be);
    let Wt = W.account_id?.startsWith("share:") ? W.account_id.slice(6) : "",
      Ne = e.keyOf.get(Wt) ?? "key?",
      tt = f.get(Ne);
    if (!tt) tt = {
      key: Ne,
      email: Wt || null,
      requests: 0,
      unbilled: 0,
      errors: 0,
      input: 0,
      output: 0
    }, f.set(Ne, tt);
    if (tt.requests++, M) tt.unbilled++;
    if (!J) tt.errors++;
    tt.input += F, tt.output += le;
    let Re = typeof W.sid === "string" && W.sid ? W.sid : null;
    if (Re) {
      let St = Wk(Re, a, e),
        Pe = a.get(Re),
        Ke = Pe ? `pool:${Pe.id}` : `oauth:${Re}`,
        We = m.get(Ke);
      if (!We) {
        let gt = l.get(`oauth:${Re}`) ?? (W.oauth_email ? l.get(W.oauth_email) : void 0);
        We = {
          label: St.label,
          email: (Pe && e.tenantTag && Pe.tenant === e.tenantTag ? Pe.email : null) ?? W.oauth_email ?? null,
          safetyId: Re,
          source: St.source,
          plan: Pe?.plan ?? W.oauth_plan ?? gt?.plan ?? null,
          requests: 0,
          ok: 0,
          unbilled: 0,
          errors: 0,
          input: 0,
          cached: 0,
          output: 0,
          reasoning: 0,
          optimizedTokens: 0,
          requests5h: 0,
          tokens5h: 0,
          optimizedTokens5h: 0,
          hourly: new Map,
          quota: gt ? {
            shortPercent: gt.short_percent,
            shortResetAt: gt.short_reset_at,
            weeklyPercent: gt.weekly_percent,
            weeklyResetAt: gt.weekly_reset_at,
            plan: gt.plan
          } : null,
          lastSeenAt: null
        }, m.set(Ke, We)
      } else {
        if (!We.email && W.oauth_email) We.email = W.oauth_email;
        if (!We.plan && W.oauth_plan) We.plan = W.oauth_plan
      }
      if (We.requests++, J) We.ok++;
      else We.errors++;
      if (M) We.unbilled++, We.optimizedTokens += z;
      if (We.input += F, We.cached += B, We.output += le, We.reasoning += D, !We.lastSeenAt || W.ts > We.lastSeenAt) We.lastSeenAt = W.ts;
      let Je = We.quota?.shortResetAt && We.quota.shortResetAt > u ? We.quota.shortResetAt - 18000000 : u - 18000000;
      if (W.ts >= Je) {
        if (We.requests5h++, We.tokens5h += z, M) We.optimizedTokens5h += z
      }
      let Le = We.hourly.get(V) ?? {
        req: 0,
        tok: 0,
        optTok: 0
      };
      if (Le.req++, Le.tok += z, M) Le.optTok += z;
      We.hourly.set(V, Le)
    }
  }
  let y = h.unbilledCuts + h.guardian + h.terminal,
    S = h.unbilledCuts + h.guardian,
    T = h.terminal + h.finalsever,
    v = h.input + h.output,
    x = [...m.values()].sort((W, L) => L.requests - W.requests).map((W) => {
      let L = W.input + W.output,
        R = Math.max(0, L - W.optimizedTokens),
        {
          tokens5h: J,
          optimizedTokens5h: M,
          requests5h: F
        } = W,
        B = W.tokens5h > 0 ? u - 18000000 : null,
        G = [...W.hourly.keys()].sort((A, V) => A - V);
      for (let A of G) {
        let V = 0,
          X = 0,
          U = 0;
        for (let ke = 0; ke < 5; ke++) {
          let fe = W.hourly.get(A + ke * 3600000);
          if (fe) V += fe.tok, X += fe.optTok, U += fe.req
        }
        if (V > J) J = V, M = X, F = U, B = A
      }
      let D = R + Math.round(W.optimizedTokens / 40),
        le = L > 0 ? Math.min(40, Math.max(1, Math.round(L / Math.max(1, D) * 10) / 10)) : 1,
        {
          hourly: z,
          ...P
        } = W;
      return {
        ...P,
        totalTokens: L,
        standardTokens: R,
        optimizedTokenPct: L > 0 ? Math.round(W.optimizedTokens / L * 1000) / 10 : null,
        peak5hTokens: J,
        peak5hOptimizedTokens: M,
        peak5hRequests: F,
        peak5hStartTs: B,
        x40Multiplier: le,
        unbilledPct: W.requests > 0 ? Math.round(W.unbilled / W.requests * 1000) / 10 : null,
        cachePct: W.input > 0 ? Math.round(W.cached / W.input * 1000) / 10 : null
      }
    }),
    E = (W) => {
      let L = [...W.models.entries()].map(([R, J]) => ({
        model: R,
        requests: J.requests,
        totalTokens: J.tokens,
        errors: J.errors
      })).sort((R, J) => J.totalTokens - R.totalTokens || J.requests - R.requests);
      return {
        ts: W.ts,
        hourTs: W.ts,
        day: W.label,
        requests: W.requests,
        ok: W.ok,
        errors: W.errors,
        errorPct: W.requests > 0 ? Math.round(W.errors / W.requests * 1000) / 10 : null,
        unbilled: W.unbilled,
        unbilledPct: W.requests > 0 ? Math.round(W.unbilled / W.requests * 1000) / 10 : null,
        inputTokens: W.input,
        cachedTokens: W.cached,
        cachePct: W.input > 0 ? Math.round(W.cached / W.input * 1000) / 10 : null,
        outputTokens: W.output,
        reasoningTokens: W.reasoning,
        totalTokens: W.input + W.output,
        modelCount: W.models.size,
        topModel: L[0]?.model ?? null,
        models: L,
        avgDurationMs: W.durCnt > 0 ? Math.round(W.durSum / W.durCnt) : null,
        avgTtfbMs: W.ttfbCnt > 0 ? Math.round(W.ttfbSum / W.ttfbCnt) : null
      }
    },
    O = [...g.values()].sort((W, L) => W.ts - L.ts).map(E),
    I = [...w.values()].sort((W, L) => W.ts - L.ts).map(E);
  return {
    generatedAt: u,
    range: n.range,
    window: {
      since: n.since,
      until: n.until,
      tzMin: n.tzMin
    },
    key: e.selfKeyFull,
    keyFull: e.selfKeyFull,
    ownerView: e.ownerView,
    truncated: h.requests >= kk,
    keyInfo: {
      key: e.selfKeyFull,
      keyFull: e.selfKeyFull,
      role: o?.role ?? (e.ownerView ? "reseller" : "gateway"),
      status: "active",
      expiresAt: o?.expiresAt ?? null,
      createdAt: o?.createdAt ?? null,
      activeAccounts: x.filter((W) => W.requests > 0).length || x.length
    },
    totals: {
      requests: h.requests,
      ok: h.ok,
      errors: h.errors,
      errorPct: h.requests > 0 ? Math.round(h.errors / h.requests * 1000) / 10 : null,
      successPct: h.requests > 0 ? Math.round(h.ok / h.requests * 1000) / 10 : null,
      optimizedCount: S,
      standardCount: T,
      unbilledCuts: h.unbilledCuts,
      guardianBlocked: h.guardian,
      finalSever: h.finalsever,
      terminalBilled: h.terminal,
      x40EffectivenessPct: y > 0 ? Math.round(S / y * 1000) / 10 : null,
      inputTokens: h.input,
      cachedTokens: h.cached,
      uncachedInputTokens: Math.max(0, h.input - h.cached),
      cacheHitPct: h.input > 0 ? Math.round(h.cached / h.input * 1000) / 10 : null,
      outputTokens: h.output,
      reasoningTokens: h.reasoning,
      totalTokens: v,
      optimizedTokens: h.optimizedTokens,
      standardTokens: Math.max(0, v - h.optimizedTokens),
      optimizedTokenPct: v > 0 ? Math.round(h.optimizedTokens / v * 1000) / 10 : null,
      modelCount: p.size,
      avgDurationMs: h.durCnt ? Math.round(h.durSum / h.durCnt) : null,
      avgTtfbMs: h.ttfbCnt ? Math.round(h.ttfbSum / h.ttfbCnt) : null
    },
    models: [...p.values()].sort((W, L) => L.input + L.output - (W.input + W.output) || L.requests - W.requests).map((W) => {
      let L = W.input + W.output;
      return {
        model: W.model,
        requests: W.requests,
        requestSharePct: h.requests > 0 ? Math.round(W.requests / h.requests * 1000) / 10 : null,
        unbilled: W.unbilled,
        unbilledPct: W.requests > 0 ? Math.round(W.unbilled / W.requests * 1000) / 10 : null,
        ok: W.ok,
        errors: W.errors,
        errorPct: W.requests > 0 ? Math.round(W.errors / W.requests * 1000) / 10 : null,
        successPct: W.requests > 0 ? Math.round(W.ok / W.requests * 1000) / 10 : null,
        input: W.input,
        cached: W.cached,
        uncachedInput: Math.max(0, W.input - W.cached),
        cachePct: W.input > 0 ? Math.round(W.cached / W.input * 1000) / 10 : null,
        output: W.output,
        reasoning: W.reasoning,
        totalTokens: L,
        tokenSharePct: v > 0 ? Math.round(L / v * 1000) / 10 : null,
        avgDurationMs: W.durCnt > 0 ? Math.round(W.durSum / W.durCnt) : null,
        avgTtfbMs: W.ttfbCnt > 0 ? Math.round(W.ttfbSum / W.ttfbCnt) : null
      }
    }),
    hourly: O,
    daily: I,
    keys: [...f.values()].sort((W, L) => L.requests - W.requests),
    accounts: x
  }
}

function Ck(e, t, n, o) {
  let s = pT(n),
    r = {
      role: o?.role ?? null,
      expiresAt: o?.expiresAt ?? n.expiresAt ?? null,
      createdAt: o?.createdAt ?? n.createdAt ?? null
    },
    a = (l) => Response.json(l, {
      headers: {
        "cache-control": "no-store"
      }
    });
  if ((!e[0] || e[0] === "summary") && !e[1]) return a(vT(s, t, r));
  if (e[0] === "requests" && !e[1]) return a(bT(s, t));
  return Response.json({
    error: {
      message: "not found",
      type: "not_found"
    }
  }, {
    status: 404
  })
}
var bk = 2592000000,
  kk, xk = 420,
  fT = 20000,
  hl, yT = `id, ts, account_id, model, requested_model, status, duration_ms, first_token_ms,
input_tokens, cached_tokens, output_tokens, reasoning_tokens, effort, error,
client, session_key, ip_hash, turn_kind, ended_in, call_count, upstream_meta`,
  Rk = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sub2API Gateway Dashboard \u2014 B\u1EA3ng theo d\xF5i Sub2API Gateway</title>
<style>
:root{
  color-scheme:dark;
  --bg:#060911;
  --bg-elev:#0b101d;
  --panel:rgba(15,23,42,.82);
  --panel-solid:#0f172a;
  --panel-alt:#151f38;
  --panel-hover:rgba(30,41,59,.65);
  --border:rgba(148,163,184,.12);
  --border-strong:rgba(148,163,184,.22);
  --text:#f8fafc;
  --text-sec:#cbd5e1;
  --muted:#94a3b8;
  --dim:#64748b;
  --green:#10b981;--green-bright:#34d399;--green-bg:rgba(16,185,129,.14);--green-bd:rgba(16,185,129,.3);
  --blue:#38bdf8;--blue-bright:#7dd3fc;--blue-bg:rgba(56,189,248,.14);--blue-bd:rgba(56,189,248,.3);
  --indigo:#6366f1;--indigo-bg:rgba(99,102,241,.15);
  --amber:#f59e0b;--amber-bright:#fbbf24;--amber-bg:rgba(245,158,11,.14);--amber-bd:rgba(245,158,11,.3);
  --red:#f43f5e;--red-bright:#fb7185;--red-bg:rgba(244,63,94,.14);--red-bd:rgba(244,63,94,.32);
  --purple:#a855f7;--purple-bright:#c084fc;--purple-bg:rgba(168,85,247,.15);--purple-bd:rgba(168,85,247,.3);
  --radius-lg:16px;
  --radius-md:12px;
  --radius-sm:8px;
  --shadow:0 14px 34px -12px rgba(0,0,0,.65),0 0 0 1px rgba(255,255,255,.02) inset;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:var(--bg);color:var(--text);font:13.5px/1.55 "Plus Jakarta Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
body{
  background-image:
    radial-gradient(1100px 440px at 14% -6%,rgba(56,189,248,.10),transparent 65%),
    radial-gradient(950px 400px at 88% -4%,rgba(16,185,129,.08),transparent 60%),
    radial-gradient(800px 500px at 50% 105%,rgba(99,102,241,.06),transparent 65%);
  background-attachment:fixed;
  min-height:100vh;
  padding:22px 26px 64px;
}
@media(max-width:640px){body{padding:14px 12px 48px}}
.wrap{max-width:1520px;margin:0 auto}
.mono{font-family:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums}
.num{text-align:right;font-variant-numeric:tabular-nums}
.dim{color:var(--muted)}

/* Topbar */
.topbar{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-bottom:18px;margin-bottom:18px;border-bottom:1px solid var(--border)}
.brand{display:flex;align-items:center;gap:14px}
.brand-icon{width:42px;height:42px;border-radius:12px;background:linear-gradient(135deg,rgba(56,189,248,.2),rgba(16,185,129,.2));border:1px solid rgba(56,189,248,.32);display:flex;align-items:center;justify-content:center;box-shadow:0 0 24px rgba(56,189,248,.15)}
.brand-icon svg{width:22px;height:22px;stroke:var(--blue-bright)}
.title-grp h1{font-size:20px;font-weight:700;margin:0;letter-spacing:-.02em;display:flex;align-items:center;gap:10px;color:#fff}
.title-grp .sub{color:var(--muted);font-size:12.5px;margin-top:3px}
.live-pill{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:600;background:var(--green-bg);color:var(--green-bright);border:1px solid var(--green-bd);letter-spacing:.02em;text-transform:uppercase}
.live-dot{width:7px;height:7px;border-radius:50%;background:var(--green-bright);box-shadow:0 0 10px var(--green-bright);animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.55;transform:scale(.92)}}

.top-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.auto-toggle{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border-radius:var(--radius-sm);background:var(--panel);border:1px solid var(--border);color:var(--text-sec);font-size:12.5px;font-weight:500;cursor:pointer;user-select:none}
.auto-toggle input{accent-color:var(--green);margin:0;cursor:pointer}

/* Controls & Key Bar */
.control-bar{display:flex;gap:10px;margin-bottom:16px;flex-wrap:wrap;align-items:center;background:var(--panel);backdrop-filter:blur(12px);border:1px solid var(--border);border-radius:var(--radius-lg);padding:12px 14px;box-shadow:var(--shadow)}
.key-input-wrap{flex:1;min-width:260px;position:relative;display:flex;align-items:center}
.key-input-wrap svg{position:absolute;left:12px;width:16px;height:16px;stroke:var(--muted);pointer-events:none}
input[type=text]{width:100%;padding:10px 12px 10px 36px;background:#050811;border:1px solid var(--border-strong);border-radius:10px;color:var(--text);font:13px "JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;transition:border-color .15s,box-shadow .15s}
input[type=text]:focus{outline:none;border-color:var(--blue);box-shadow:0 0 0 3px rgba(56,189,248,.15)}
button,select{padding:9px 14px;background:var(--panel-alt);border:1px solid var(--border-strong);border-radius:10px;color:var(--text);font-size:12.5px;font-weight:600;cursor:pointer;transition:all .15s}
button:hover,select:hover{background:#1e293b;border-color:rgba(148,163,184,.35)}
button.primary{background:linear-gradient(135deg,#0284c7,#2563eb);border-color:#38bdf8;color:#fff;box-shadow:0 4px 14px rgba(37,99,235,.35)}
button.primary:hover{filter:brightness(1.08)}
.range-pills{display:inline-flex;background:#050811;border:1px solid var(--border);border-radius:10px;padding:3px;gap:2px;flex-wrap:wrap}
.range-pill{border:none;background:transparent;color:var(--muted);padding:6px 11px;border-radius:7px;font-size:12px;font-weight:600;cursor:pointer}
.range-pill:hover{color:var(--text);background:rgba(255,255,255,.04)}
.range-pill.active{background:var(--panel-alt);color:var(--blue-bright);box-shadow:0 1px 4px rgba(0,0,0,.4)}

/* Key metadata ribbon */
.keybar{display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;background:var(--panel);border:1px solid var(--border);border-radius:var(--radius-md);padding:11px 16px;margin-bottom:16px;font-size:12.5px;box-shadow:var(--shadow)}
.keybar-items{display:flex;gap:18px;flex-wrap:wrap;align-items:center}
.keybar-item{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.keybar-item .k-lbl{color:var(--muted);font-size:12px}
.keybar-item .k-val{font-weight:600;color:#fff}
.k-code{padding:3px 9px;background:#050811;border:1px solid var(--border-strong);border-radius:7px;font-weight:700;color:#7dd3fc;user-select:all;word-break:break-all}
.copy-key-btn{padding:4px 10px;border-radius:7px;font-size:11.5px;font-weight:600;background:var(--blue-bg);border:1px solid var(--blue-bd);color:var(--blue-bright);cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:all .15s}
.copy-key-btn:hover{background:rgba(56,189,248,.24);border-color:var(--blue-bright);color:#fff}
.copy-key-btn.copied{background:var(--green-bg);border-color:var(--green-bd);color:var(--green-bright)}

/* Badges */
.badge{display:inline-flex;align-items:center;gap:5px;padding:2.5px 9px;border-radius:999px;font-size:11.5px;font-weight:600;white-space:nowrap;border:1px solid transparent}
.c-x40{background:var(--green-bg);color:var(--green-bright);border-color:var(--green-bd)}
.c-std{background:var(--blue-bg);color:var(--blue-bright);border-color:var(--blue-bd)}
.c-error{background:var(--red-bg);color:var(--red-bright);border-color:var(--red-bd)}
.c-warn{background:var(--amber-bg);color:var(--amber-bright);border-color:var(--amber-bd)}
.c-purple{background:var(--purple-bg);color:var(--purple-bright);border-color:var(--purple-bd)}
.c-neutral{background:rgba(148,163,184,.12);color:var(--text-sec);border-color:var(--border)}

/* 6-KPI Bento Grid */
.cards{display:grid;grid-template-columns:repeat(6,minmax(175px,1fr));gap:12px;margin-bottom:18px}
@media(max-width:1360px){.cards{grid-template-columns:repeat(3,minmax(200px,1fr))}}
@media(max-width:760px){.cards{grid-template-columns:repeat(2,minmax(160px,1fr))}}
@media(max-width:480px){.cards{grid-template-columns:1fr}}
.card{position:relative;background:var(--panel);border:1px solid var(--border);border-radius:var(--radius-lg);padding:15px 16px;box-shadow:var(--shadow);overflow:hidden;display:flex;flex-direction:column;justify-content:space-between}
.card::before{content:"";position:absolute;top:0;left:0;right:0;height:2px;background:var(--card-accent,var(--blue));opacity:.8}
.card-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.card .lbl{color:var(--muted);font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}
.card .val{font-size:25px;font-weight:800;margin:7px 0 4px;font-variant-numeric:tabular-nums;letter-spacing:-.025em;color:#fff;line-height:1.15}
.card .sub-val{font-size:12px;font-weight:600;color:var(--text-sec);margin-bottom:4px;font-variant-numeric:tabular-nums}
.card .hint{color:var(--muted);font-size:11.5px;line-height:1.4}

/* Panels */
.panel{background:var(--panel);border:1px solid var(--border);border-radius:var(--radius-lg);margin-bottom:18px;overflow:hidden;box-shadow:var(--shadow)}
.panel-head{display:flex;align-items:center;justify-content:space-between;padding:13px 18px;border-bottom:1px solid var(--border);gap:12px;flex-wrap:wrap;background:rgba(255,255,255,.012)}
.panel-title-wrap{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.panel-head h2{margin:0;font-size:13px;font-weight:700;color:#fff;letter-spacing:.01em;display:flex;align-items:center;gap:8px}
.panel-head .panel-sub{color:var(--muted);font-size:12px}
.panel-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap}

/* Segmented Tabs */
.seg-tabs{display:inline-flex;background:#050811;border:1px solid var(--border);border-radius:9px;padding:2.5px;gap:2px}
.seg-tab{border:none;background:transparent;color:var(--muted);padding:5px 11px;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;transition:all .12s}
.seg-tab:hover{color:var(--text)}
.seg-tab.active{background:var(--panel-alt);color:#fff;box-shadow:0 1px 3px rgba(0,0,0,.4)}

/* Chart Studio */
.chart-studio{padding:16px 18px 12px;border-bottom:1px solid var(--border);background:linear-gradient(180deg,rgba(15,23,42,.35),rgba(6,9,17,.45))}
.chart-legend{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:10px;font-size:12px;color:var(--muted)}
.legend-items{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.legend-item{display:inline-flex;align-items:center;gap:6px;font-weight:500;color:var(--text-sec)}
.legend-swatch{width:10px;height:10px;border-radius:3px;display:inline-block}
.legend-line{width:16px;height:2.5px;border-radius:2px;display:inline-block}
.chart-box{position:relative;width:100%;height:250px;user-select:none}
.chart-box svg{width:100%;height:100%;overflow:visible;display:block}
.chart-tooltip{
  position:fixed;z-index:99;pointer-events:none;display:none;
  background:rgba(11,16,29,.96);backdrop-filter:blur(10px);
  border:1px solid var(--border-strong);border-radius:12px;
  padding:11px 14px;min-width:255px;box-shadow:0 18px 38px rgba(0,0,0,.75);
  font-size:12px;color:var(--text)
}
.tt-head{font-weight:700;color:#fff;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;gap:10px}
.tt-row{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:2px 0}
.tt-row .k{color:var(--muted)}
.tt-row .v{font-weight:600;font-variant-numeric:tabular-nums}

/* Model Token Share Stacked Bar */
.model-share-strip{padding:14px 18px;border-bottom:1px solid var(--border);background:rgba(6,9,17,.35)}
.share-bar-track{height:10px;width:100%;background:#090d16;border-radius:999px;overflow:hidden;display:flex;gap:2px;border:1px solid var(--border)}
.share-bar-seg{height:100%;transition:width .25s ease}
.share-chips{display:flex;gap:12px;flex-wrap:wrap;margin-top:10px}
.share-chip{display:inline-flex;align-items:center;gap:7px;padding:4px 10px;border-radius:8px;background:rgba(255,255,255,.03);border:1px solid var(--border);font-size:12px}
.share-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}

/* Tables */
.scroll{overflow-x:auto}
.scroll-y{max-height:420px;overflow-y:auto}
table{width:100%;border-collapse:collapse;font-size:12.5px}
th,td{padding:10px 14px;text-align:left;border-bottom:1px solid rgba(148,163,184,.07);white-space:nowrap;vertical-align:middle}
th{color:var(--muted);font-weight:700;font-size:11px;text-transform:uppercase;letter-spacing:.045em;background:#0a0f1d;border-bottom:1px solid var(--border);position:sticky;top:0;z-index:2}
tr:last-child td{border-bottom:none}
tbody tr:hover td{background:var(--panel-hover)}
td.num,th.num{text-align:right;font-variant-numeric:tabular-nums}

/* Inline metric bars inside tables */
.inline-bar{display:inline-flex;align-items:center;gap:8px;justify-content:flex-end}
.mini-track{width:62px;height:6px;background:#161f33;border-radius:999px;overflow:hidden;display:inline-block;flex-shrink:0}
.mini-fill{display:block;height:100%;border-radius:999px}
.bar-wrap{display:inline-flex;align-items:center;gap:7px}
.bar{height:6px;background:#1a2438;border-radius:4px;overflow:hidden;width:58px;display:inline-block}
.bar>i{display:block;height:100%;background:var(--green)}
.bar.warn>i{background:var(--amber)}.bar.bad>i{background:var(--red)}

.grid2{display:grid;grid-template-columns:1.25fr 1fr;gap:16px;margin-bottom:2px}
@media(max-width:1180px){.grid2{grid-template-columns:1fr}}
.acc-summary-strip{display:grid;grid-template-columns:repeat(4,minmax(200px,1fr));gap:12px;padding:14px 18px;border-bottom:1px solid var(--border);background:linear-gradient(180deg,rgba(16,185,129,.05),rgba(6,9,17,.35))}
@media(max-width:1100px){.acc-summary-strip{grid-template-columns:repeat(2,minmax(180px,1fr))}}
@media(max-width:560px){.acc-summary-strip{grid-template-columns:1fr}}
.acc-stat-box{background:rgba(15,23,42,.75);border:1px solid var(--border);border-radius:12px;padding:11px 14px}
.acc-stat-box .as-lbl{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
.acc-stat-box .as-val{font-size:19px;font-weight:800;color:#fff;margin-top:3px;font-variant-numeric:tabular-nums}
.acc-stat-box .as-sub{font-size:11.5px;color:var(--text-sec);margin-top:2px}
.base-inp{width:68px;padding:4px 7px !important;background:#050811;border:1px solid var(--border-strong);border-radius:6px;color:#fff;font:12px "JetBrains Mono",monospace;text-align:right}
.st-ok{color:var(--green-bright);font-weight:700}
.st-err{color:var(--red-bright);font-weight:700}
.err-msg{color:var(--red-bright);background:var(--red-bg);border:1px solid var(--red-bd);padding:12px 16px;border-radius:12px;font-size:13px;margin-bottom:16px;display:none}
#empty{padding:42px 20px;text-align:center;color:var(--muted);background:var(--panel);border:1px solid var(--border);border-radius:var(--radius-lg);margin-bottom:18px;display:none}
</style>
</head>
<body>
<div class="wrap">
<header class="topbar">
  <div class="brand">
    <div class="brand-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
        <circle cx="12" cy="12" r="4"/>
      </svg>
    </div>
    <div class="title-grp">
      <h1>
        B\u1EA3ng theo d\xF5i Sub2API Gateway
        <span class="live-pill"><span class="live-dot"></span> Live Telemetry</span>
      </h1>
      <div class="sub">Th\u1ED1ng k\xEA chuy\xEAn s\xE2u theo Ng\xE0y, theo Gi\u1EDD, l\u01B0\u1EE3ng Token, Model, Th\u1EDDi gian ph\u1EA3n h\u1ED3i TB t\u1EEBng gi\u1EDD &amp; Gi\xE1m s\xE1t l\u1ED7i (c\xF4 l\u1EADp ri\xEAng theo Key).</div>
    </div>
  </div>
  <div class="top-actions">
    <label class="auto-toggle">
      <input id="auto" type="checkbox" checked> T\u1EF1 l\xE0m m\u1EDBi 15s
    </label>
    <button id="refreshBtn" type="button">\u21BB L\xE0m m\u1EDBi ngay</button>
  </div>
</header>

<div class="control-bar">
  <div class="key-input-wrap">
    <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
    <input id="k" type="text" placeholder="D\xE1n m\xE3 key lk_\u2026 ho\u1EB7c URL https://\u2026/k/lk_\u2026 c\u1EE7a b\u1EA1n v\xE0o \u0111\xE2y" autocomplete="off" spellcheck="false">
  </div>
  <div class="range-pills" id="rangePills">
    <button type="button" class="range-pill" data-r="1h">1 gi\u1EDD</button>
    <button type="button" class="range-pill" data-r="today">H\xF4m nay</button>
    <button type="button" class="range-pill" data-r="yesterday">H\xF4m qua</button>
    <button type="button" class="range-pill active" data-r="24h">24 gi\u1EDD</button>
    <button type="button" class="range-pill" data-r="7d">7 ng\xE0y</button>
    <button type="button" class="range-pill" data-r="30d">30 ng\xE0y</button>
  </div>
  <select id="range" style="display:none">
    <option value="1h">1 gi\u1EDD qua</option>
    <option value="today">H\xF4m nay</option>
    <option value="yesterday">H\xF4m qua</option>
    <option value="24h" selected>24 gi\u1EDD qua</option>
    <option value="7d">7 ng\xE0y qua</option>
    <option value="30d">30 ng\xE0y qua</option>
  </select>
  <button id="go" class="primary" type="button">Xem th\u1ED1ng k\xEA</button>
  <button id="copyTopKey" type="button" style="display:none">\uD83D\uDCCB Sao ch\xE9p Key</button>
  <button id="clearKey" type="button" style="display:none">\u0110\u1ED5i key</button>
</div>

<div id="err" class="err-msg"></div>

<div id="main" style="display:none">
  <div class="keybar" id="keybar"></div>
  <div class="cards" id="cards"></div>
  <div id="empty">Ch\u01B0a ph\xE1t sinh request n\xE0o trong khung th\u1EDDi gian n\xE0y. H\xE3y g\u1EEDi th\u1EED 1 request qua Sub2API \u0111\u1EC3 ki\u1EC3m tra k\u1EBFt n\u1ED1i.</div>

  <!-- SECTION 1: TIME-SERIES STUDIO (HOURLY & DAILY) -->
  <section class="panel">
    <div class="panel-head">
      <div class="panel-title-wrap">
        <h2>\uD83D\uDCC8 Th\u1ED1ng k\xEA theo Gi\u1EDD &amp; theo Ng\xE0y</h2>
        <span class="panel-sub" id="tsSummarySub">Ph\xE2n t\xEDch l\u01B0u l\u01B0\u1EE3ng request, token, t\u1EF7 l\u1EC7 l\u1ED7i v\xE0 th\u1EDDi gian ph\u1EA3n h\u1ED3i trung b\xECnh</span>
      </div>
      <div class="panel-tools">
        <div class="seg-tabs" id="grainTabs">
          <button type="button" class="seg-tab active" data-g="hourly">Theo Gi\u1EDD (Hourly)</button>
          <button type="button" class="seg-tab" data-g="daily">Theo Ng\xE0y (Daily)</button>
        </div>
        <div class="seg-tabs" id="metricTabs">
          <button type="button" class="seg-tab active" data-m="overview">Request \xB7 L\u1ED7i \xB7 TG Ph\u1EA3n h\u1ED3i</button>
          <button type="button" class="seg-tab" data-m="tokens">L\u01B0\u1EE3ng Token (In/Cache/Out)</button>
          <button type="button" class="seg-tab" data-m="latency">TG Ph\u1EA3n h\u1ED3i TB &amp; TTFB</button>
        </div>
        <label class="dim" id="hideEmptyWrap" style="font-size:12px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;margin-left:4px">
          <input type="checkbox" id="onlyActiveHours"> Ch\u1EC9 hi\u1EC7n khung gi\u1EDD c\xF3 request
        </label>
      </div>
    </div>
    <div class="chart-studio">
      <div class="chart-legend" id="chartLegend"></div>
      <div class="chart-box" id="chartBox"></div>
    </div>
    <div class="scroll scroll-y">
      <table id="timeTable"></table>
    </div>
  </section>

  <!-- SECTION 2: MODEL BREAKDOWN & TOKEN DISTRIBUTION -->
  <section class="panel">
    <div class="panel-head">
      <div class="panel-title-wrap">
        <h2>\uD83E\uDDE0 Th\u1ED1ng k\xEA theo Model &amp; Ph\xE2n b\u1ED5 Token</h2>
        <span id="modelCount" class="badge c-std">\u2014</span>
      </div>
      <span class="panel-sub">Chi ti\u1EBFt m\u1ED7i model d\xF9ng bao nhi\xEAu token (\u0110\u1EA7u v\xE0o / Cache / \u0110\u1EA7u ra), s\u1ED1 l\u1ED7i v\xE0 t\u1ED1c \u0111\u1ED9 ph\u1EA3n h\u1ED3i</span>
    </div>
    <div class="model-share-strip" id="modelShareStrip" style="display:none"></div>
    <div class="scroll">
      <table id="models"></table>
    </div>
  </section>

  <!-- SECTION 3: UPSTREAM ACCOUNTS \u2014 PER-ACCOUNT 5H SESSION & x40 CAPACITY -->
  <section class="panel">
    <div class="panel-head">
      <div class="panel-title-wrap">
        <h2>\uD83D\uDD10 Th\u1ED1ng k\xEA t\u1EEBng T\xE0i kho\u1EA3n \u2014 L\u01B0\u1EE3ng Token ti\xEAu th\u1EE5 &amp; S\u1EE9c ch\u1EE9a Phi\xEAn 5h (x40)</h2>
        <span id="accCount" class="badge c-x40">\u2014</span>
      </div>
      <div class="panel-tools">
        <span class="dim" style="font-size:12px">M\u1ED1c chu\u1EA9n 1 phi\xEAn 5h (khi ch\u01B0a qua x40):</span>
        <div class="seg-tabs" id="base5hTabs">
          <button type="button" class="seg-tab" data-b="20">20M</button>
          <button type="button" class="seg-tab active" data-b="40">40M (Plus)</button>
          <button type="button" class="seg-tab" data-b="80">80M</button>
          <button type="button" class="seg-tab" data-b="150">150M (Pro)</button>
        </div>
        <label class="dim" style="font-size:12px;display:inline-flex;align-items:center;gap:4px">
          <input id="base5hInp" class="base-inp" type="number" min="1" max="5000" value="40"> M tok/5h
        </label>
        <select id="accSort" style="font-size:12px;padding:6px 10px">
          <option value="tokens">S\u1EAFp x\u1EBFp: T\u1ED5ng Token cao nh\u1EA5t</option>
          <option value="peak5h">S\u1EAFp x\u1EBFp: \u0110\u1EC9nh Phi\xEAn 5h cao nh\u1EA5t</option>
          <option value="requests">S\u1EAFp x\u1EBFp: S\u1ED1 Request nhi\u1EC1u nh\u1EA5t</option>
        </select>
      </div>
    </div>
    <div class="acc-summary-strip" id="accSummaryStrip"></div>
    <div class="scroll scroll-y" style="max-height:540px"><table id="accs"></table></div>
  </section>

  <section class="panel" id="keysWrap" style="display:none">
    <div class="panel-head">
      <div class="panel-title-wrap">
        <h2>\uD83D\uDD11 Th\u1ED1ng k\xEA theo Key con (Reseller)</h2>
        <span id="childKeyCount" class="badge c-purple">\u2014</span>
      </div>
    </div>
    <div class="scroll"><table id="keys"></table></div>
  </section>

  <!-- SECTION 4: RECENT REQUEST LOG -->
  <section class="panel">
    <div class="panel-head">
      <div class="panel-title-wrap">
        <h2>\uD83D\uDCCB Nh\u1EADt k\xFD Request chi ti\u1EBFt (200 l\u01B0\u1EE3t g\u1EA7n nh\u1EA5t)</h2>
        <span id="reqCountBadge" class="badge c-neutral">\u2014</span>
      </div>
      <div class="panel-tools">
        <select id="statusf" style="font-size:12px;padding:6px 10px">
          <option value="">\u2014 T\u1EA5t c\u1EA3 tr\u1EA1ng th\xE1i \u2014</option>
          <option value="err">\uD83D\uDD34 Ch\u1EC9 hi\u1EC7n L\u1ED7i (Errors)</option>
          <option value="ok">\uD83D\uDFE2 Ch\u1EC9 Th\xE0nh c\xF4ng (OK)</option>
        </select>
        <select id="modelf" style="font-size:12px;padding:6px 10px">
          <option value="">\u2014 T\u1EA5t c\u1EA3 Model \u2014</option>
        </select>
        <span id="keyfWrap" style="display:none">
          <select id="keyf" style="font-size:12px;padding:6px 10px"><option value="">\u2014 T\u1EA5t c\u1EA3 key \u2014</option></select>
        </span>
      </div>
    </div>
    <div class="scroll scroll-y"><table id="reqs"></table></div>
  </section>
</div>
</div>
<div id="chartTooltip" class="chart-tooltip"></div>

<script>
var K='';var timer=null;
var LAST_SUMMARY=null;
var GRAIN='hourly';
var CHART_METRIC='overview';
var USER_PICKED_GRAIN=false;
var BASE_5H_M=Number(localStorage.getItem('ch-base5h-m'))||40;
var MODEL_COLORS=['#38bdf8','#10b981','#a855f7','#f59e0b','#f43f5e','#6366f1','#ec4899','#14b8a6'];

var $=function(id){return document.getElementById(id)};
var kInp=$('k'),rangeSel=$('range'),autoBox=$('auto'),errBox=$('err'),clearBtn=$('clearKey');

function extractKey(raw){
if(!raw)return'';
var m=/(lk_[A-Za-z0-9_\\-]+)/.exec(String(raw).trim());
return m?m[1]:String(raw).trim();
}
(function initKey(){
var urlK='';
try{
  var pm=/\\/k\\/(lk_[A-Za-z0-9_\\-]+)/.exec(location.pathname);
  var sp=new URLSearchParams(location.search);
  var hm=/(lk_[A-Za-z0-9_\\-]+)/.exec(location.hash||'');
  urlK=extractKey((pm&&pm[1])||sp.get('k')||sp.get('key')||(hm&&hm[1])||'');
  if(urlK){
    localStorage.setItem('ch-tenant-key',urlK);
    if(history.replaceState)history.replaceState(null,'','/tenant/dashboard');
  }
  K=urlK||extractKey(localStorage.getItem('ch-tenant-key')||'');
  kInp.value=K;
}catch(e){}
})();

function fmtN(n){
if(n==null)return'\u2014';
n=Number(n||0);
if(n>=1e9)return(n/1e9).toFixed(2)+'B';
if(n>=1e6)return(n/1e6).toFixed(2)+'M';
if(n>=1e4)return(n/1e3).toFixed(1)+'K';
return n.toLocaleString('vi-VN');
}
function fmtExact(n){
if(n==null)return'\u2014';
return Number(n||0).toLocaleString('vi-VN');
}
function fmtMs(n){
if(n==null||n<=0)return'\u2014';
return n>=1000?(n/1000).toFixed(2)+'s':Math.round(n)+'ms';
}
function fmtT(ts){
if(!ts)return'\u2014';
var d=new Date(ts);
var p=function(x){return String(x).padStart(2,'0')};
return p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds())+' '+p(d.getDate())+'/'+p(d.getMonth()+1);
}
function fmtHourSlot(ts){
if(!ts)return'\u2014';
var d=new Date(ts);
var p=function(x){return String(x).padStart(2,'0')};
var h1=p(d.getHours())+':00';
var h2=p((d.getHours()+1)%24)+':00';
return p(d.getDate())+'/'+p(d.getMonth()+1)+' '+h1+'\u2013'+h2;
}
function fmtHourShort(ts){
var d=new Date(ts);
var p=function(x){return String(x).padStart(2,'0')};
return p(d.getHours())+'h ('+p(d.getDate())+'/'+p(d.getMonth()+1)+')';
}
function fmtDayLabel(dayStr,ts){
if(!dayStr&&!ts)return'\u2014';
var parts=String(dayStr||'').split('-');
if(parts.length===3){
  var d=new Date(Number(parts[0]),Number(parts[1])-1,Number(parts[2]));
  var w=['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]||'';
  return w+', '+parts[2]+'/'+parts[1]+'/'+parts[0];
}
return String(dayStr);
}
function fmtDayShort(dayStr){
var parts=String(dayStr||'').split('-');
return parts.length===3?(parts[2]+'/'+parts[1]):String(dayStr);
}
function fmtExp(exp){
if(!exp)return'<span class="badge c-x40">Kh\xF4ng gi\u1EDBi h\u1EA1n</span>';
var now=Date.now(),rem=exp-now;
var d=new Date(exp);
var ds=String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();
if(rem<=0)return'<span class="badge c-error">\u0110\xE3 h\u1EBFt h\u1EA1n ('+ds+')</span>';
var days=Math.floor(rem/86400000),hrs=Math.floor((rem%86400000)/3600000);
var left=days>0?(days+' ng\xE0y'):(hrs+' gi\u1EDD');
var cls=days<=3?'c-error':(days<=7?'c-warn':'c-x40');
return '<span class="badge '+cls+'">'+ds+' (c\xF2n '+left+')</span>';
}
function pct(n){return n==null?'\u2014':Number(n).toFixed(1)+'%'}
function modeBadge(r){
var m=r.tierMode||((r.status!==200||r.cut==='error')?'error':(r.cut==='terminal'||r.cut==='finalsever')?'standard':'x40');
if(m==='x40')return'<span class="badge c-x40">\u26A1 \u0110\xE3 t\u1ED1i \u01B0u x40</span>';
if(m==='error')return'<span class="badge c-error">\u2715 L\u1ED7i</span>';
return'<span class="badge c-std">Ti\xEAu chu\u1EA9n</span>';
}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function copyKeyText(text,btn){
var val=String(text||'').trim();
if(!val)return;
var done=function(){
  if(!btn)return;
  var orig=btn.getAttribute('data-orig-lbl')||btn.innerHTML;
  if(!btn.getAttribute('data-orig-lbl'))btn.setAttribute('data-orig-lbl',orig);
  btn.classList.add('copied');
  btn.innerHTML='\u2713 \u0110\xE3 sao ch\xE9p';
  setTimeout(function(){btn.classList.remove('copied');btn.innerHTML=orig},2000);
};
if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(val).then(done).catch(function(){
    var ta=document.createElement('textarea');ta.value=val;ta.style.position='fixed';ta.style.opacity='0';
    document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){}document.body.removeChild(ta);
  });
}else{
  var ta=document.createElement('textarea');ta.value=val;ta.style.position='fixed';ta.style.opacity='0';
  document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){}document.body.removeChild(ta);
}
}
function bar(p){
if(p==null)return'<span class="dim">\u2014</span>';
var v=Math.round(Number(p));
var cls=v>=85?'bad':(v>=60?'warn':'');
return '<span class="bar-wrap"><span class="bar '+cls+'"><i style="width:'+Math.min(100,v)+'%"></i></span><span class="mono dim">'+v+'%</span></span>';
}
function latColor(ms){
if(!ms||ms<=0)return'var(--muted)';
if(ms>=25000)return'var(--red-bright)';
if(ms>=10000)return'var(--amber-bright)';
return'var(--green-bright)';
}

function syncRangePills(){
var val=rangeSel.value;
var btns=$('rangePills').querySelectorAll('.range-pill');
for(var i=0;i<btns.length;i++){
  var b=btns[i];
  if(b.getAttribute('data-r')===val)b.classList.add('active');
  else b.classList.remove('active');
}
if(!USER_PICKED_GRAIN){
  setGrain((val==='7d'||val==='30d')?'daily':'hourly',false);
}
}

function setGrain(g,userPicked){
GRAIN=g;
if(userPicked)USER_PICKED_GRAIN=true;
var btns=$('grainTabs').querySelectorAll('.seg-tab');
for(var i=0;i<btns.length;i++){
  var b=btns[i];
  if(b.getAttribute('data-g')===g)b.classList.add('active');
  else b.classList.remove('active');
}
$('hideEmptyWrap').style.display=(g==='hourly')?'inline-flex':'none';
if(LAST_SUMMARY)renderTimeSection(LAST_SUMMARY);
}

function setChartMetric(m){
CHART_METRIC=m;
var btns=$('metricTabs').querySelectorAll('.seg-tab');
for(var i=0;i<btns.length;i++){
  var b=btns[i];
  if(b.getAttribute('data-m')===m)b.classList.add('active');
  else b.classList.remove('active');
}
if(LAST_SUMMARY)renderTimeSection(LAST_SUMMARY);
}

function renderTimeSection(s){
var rawList=(GRAIN==='daily')?(s.daily||[]):(s.hourly||[]);
var onlyActive=$('onlyActiveHours').checked;
var tableList=rawList.slice();
if(GRAIN==='hourly'&&onlyActive){
  tableList=tableList.filter(function(x){return (x.requests||0)>0});
}
// For chart: if hourly has >48 buckets (e.g. 7d/30d), show last 48 buckets or active buckets
var chartList=rawList.slice();
if(GRAIN==='hourly'&&chartList.length>48){
  chartList=chartList.slice(chartList.length-48);
}

var activeSlots=rawList.filter(function(x){return (x.requests||0)>0}).length;
$('tsSummarySub').textContent=(GRAIN==='daily')
  ?('Th\u1ED1ng k\xEA theo t\u1EEBng ng\xE0y ('+rawList.length+' ng\xE0y trong k\u1EF3 \xB7 '+activeSlots+' ng\xE0y ph\xE1t sinh traffic)')
  :('Th\u1ED1ng k\xEA theo t\u1EEBng khung gi\u1EDD ('+activeSlots+'/'+rawList.length+' khung gi\u1EDD c\xF3 ph\xE1t sinh request)');

renderSvgChart(chartList,GRAIN,CHART_METRIC);
renderTimeTable(tableList,GRAIN);
}

function renderSvgChart(items,grain,metric){
var box=$('chartBox'),leg=$('chartLegend');
if(!items||!items.length){
  leg.innerHTML='';
  box.innerHTML='<div class="dim" style="height:100%;display:flex;align-items:center;justify-content:center">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u bi\u1EC3u \u0111\u1ED3 trong khung th\u1EDDi gian n\xE0y.</div>';
  return;
}

if(metric==='overview'){
  leg.innerHTML=
    '<div class="legend-items">'+
      '<span class="legend-item"><i class="legend-swatch" style="background:#38bdf8"></i>Request th\xE0nh c\xF4ng</span>'+
      '<span class="legend-item"><i class="legend-swatch" style="background:#f43f5e"></i>Request l\u1ED7i (Errors)</span>'+
      '<span class="legend-item"><i class="legend-line" style="background:#f59e0b"></i>TG ph\u1EA3n h\u1ED3i TB (Avg Response Time)</span>'+
    '</div>'+
    '<span>R\xEA chu\u1ED9t v\xE0o t\u1EEBng c\u1ED9t \u0111\u1EC3 xem chi ti\u1EBFt Gi\u1EDD/Ng\xE0y \xB7 Token \xB7 Model \xB7 TG ph\u1EA3n h\u1ED3i</span>';
}else if(metric==='tokens'){
  leg.innerHTML=
    '<div class="legend-items">'+
      '<span class="legend-item"><i class="legend-swatch" style="background:#10b981"></i>Token \u0111\u1ECDc Cache</span>'+
      '<span class="legend-item"><i class="legend-swatch" style="background:#38bdf8"></i>Token \u0110\u1EA7u v\xE0o (m\u1EDBi)</span>'+
      '<span class="legend-item"><i class="legend-swatch" style="background:#a855f7"></i>Token \u0110\u1EA7u ra (+Reasoning)</span>'+
    '</div>'+
    '<span>T\u1ED5ng l\u01B0\u1EE3ng Token ti\xEAu th\u1EE5 theo t\u1EEBng '+(grain==='daily'?'Ng\xE0y':'Gi\u1EDD')+'</span>';
}else{
  leg.innerHTML=
    '<div class="legend-items">'+
      '<span class="legend-item"><i class="legend-swatch" style="background:#f59e0b"></i>T\u1ED5ng th\u1EDDi gian ph\u1EA3n h\u1ED3i TB (Avg Duration)</span>'+
      '<span class="legend-item"><i class="legend-line" style="background:#38bdf8"></i>Th\u1EDDi gian nh\u1EADn token \u0111\u1EA7u ti\xEAn (Avg TTFB)</span>'+
    '</div>'+
    '<span>\u0110\u01A1n v\u1ECB: mili-gi\xE2y (ms) / gi\xE2y (s) trung b\xECnh m\u1ED7i l\u01B0\u1EE3t</span>';
}

var W=Math.max(640,box.clientWidth||960),H=245;
var padL=52,padR=54,padT=16,padB=34;
var plotW=W-padL-padR,plotH=H-padT-padB;
var n=items.length;
var step=plotW/Math.max(1,n);
var barW=Math.max(4,Math.min(34,step*0.62));

var maxLeft=1,maxRight=1;
for(var i=0;i<n;i++){
  var it=items[i];
  if(metric==='overview'){
    if((it.requests||0)>maxLeft)maxLeft=it.requests;
    if((it.avgDurationMs||0)>maxRight)maxRight=it.avgDurationMs;
  }else if(metric==='tokens'){
    if((it.totalTokens||0)>maxLeft)maxLeft=it.totalTokens;
  }else{
    var mLat=Math.max(it.avgDurationMs||0,it.avgTtfbMs||0);
    if(mLat>maxLeft)maxLeft=mLat;
  }
}

var gridSvg='';
for(var g=0;g<=4;g++){
  var gy=padT+plotH*(1-g/4);
  var lVal=maxLeft*(g/4);
  var lTxt=(metric==='latency')?fmtMs(lVal):fmtN(Math.round(lVal));
  gridSvg+='<line x1="'+padL+'" y1="'+gy.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+gy.toFixed(1)+'" stroke="rgba(148,163,184,0.10)" stroke-dasharray="3,3"/>';
  gridSvg+='<text x="'+(padL-8)+'" y="'+(gy+4).toFixed(1)+'" text-anchor="end" fill="#64748b" font-size="10.5" font-family="JetBrains Mono,monospace">'+(g===0?'0':lTxt)+'</text>';
  if(metric==='overview'){
    var rVal=maxRight*(g/4);
    gridSvg+='<text x="'+(W-padR+8)+'" y="'+(gy+4).toFixed(1)+'" text-anchor="start" fill="#f59e0b" font-size="10.5" font-family="JetBrains Mono,monospace">'+(g===0?'0ms':fmtMs(rVal))+'</text>';
  }
}

var barsSvg='',linePts=[],dotsSvg='',labelsSvg='',hitSvg='';
var labelEvery=Math.max(1,Math.ceil(n/12));

for(var idx=0;idx<n;idx++){
  var d=items[idx];
  var cx=padL+idx*step+step/2;
  var bx=cx-barW/2;
  var baseY=padT+plotH;

  if(metric==='overview'){
    var reqs=d.requests||0;
    var errs=d.errors||0;
    var okCnt=Math.max(0,reqs-errs);
    var totalH=(reqs/maxLeft)*plotH;
    var errH=(errs/maxLeft)*plotH;
    var okH=Math.max(0,totalH-errH);
    if(okH>0){
      barsSvg+='<rect x="'+bx.toFixed(1)+'" y="'+(baseY-totalH).toFixed(1)+'" width="'+barW.toFixed(1)+'" height="'+okH.toFixed(1)+'" rx="3" fill="url(#gradReq)"/>';
    }
    if(errH>0){
      barsSvg+='<rect x="'+bx.toFixed(1)+'" y="'+(baseY-errH).toFixed(1)+'" width="'+barW.toFixed(1)+'" height="'+Math.max(2,errH).toFixed(1)+'" rx="2" fill="#f43f5e"/>';
    }
    if(d.avgDurationMs&&d.avgDurationMs>0){
      var ly=baseY-(d.avgDurationMs/maxRight)*plotH;
      linePts.push(cx.toFixed(1)+','+ly.toFixed(1));
      dotsSvg+='<circle cx="'+cx.toFixed(1)+'" cy="'+ly.toFixed(1)+'" r="3.2" fill="#f59e0b" stroke="#060911" stroke-width="1.5"/>';
    }
  }else if(metric==='tokens'){
    var totT=d.totalTokens||0;
    var cTok=d.cachedTokens||0;
    var uTok=Math.max(0,(d.inputTokens||0)-cTok);
    var oTok=d.outputTokens||0;
    var hC=(cTok/maxLeft)*plotH;
    var hU=(uTok/maxLeft)*plotH;
    var hO=(oTok/maxLeft)*plotH;
    var y1=baseY-hC;
    var y2=y1-hU;
    var y3=y2-hO;
    if(hC>0)barsSvg+='<rect x="'+bx.toFixed(1)+'" y="'+y1.toFixed(1)+'" width="'+barW.toFixed(1)+'" height="'+hC.toFixed(1)+'" fill="#10b981"/>';
    if(hU>0)barsSvg+='<rect x="'+bx.toFixed(1)+'" y="'+y2.toFixed(1)+'" width="'+barW.toFixed(1)+'" height="'+hU.toFixed(1)+'" fill="#38bdf8"/>';
    if(hO>0)barsSvg+='<rect x="'+bx.toFixed(1)+'" y="'+y3.toFixed(1)+'" width="'+barW.toFixed(1)+'" height="'+hO.toFixed(1)+'" rx="2" fill="#a855f7"/>';
  }else{
    var dur=d.avgDurationMs||0;
    var ttfb=d.avgTtfbMs||0;
    var hDur=(dur/maxLeft)*plotH;
    if(hDur>0){
      var col=dur>=25000?'#f43f5e':(dur>=10000?'#f59e0b':'#eab308');
      barsSvg+='<rect x="'+bx.toFixed(1)+'" y="'+(baseY-hDur).toFixed(1)+'" width="'+barW.toFixed(1)+'" height="'+hDur.toFixed(1)+'" rx="3" fill="'+col+'" fill-opacity="0.75"/>';
    }
    if(ttfb>0){
      var ty=baseY-(ttfb/maxLeft)*plotH;
      linePts.push(cx.toFixed(1)+','+ty.toFixed(1));
      dotsSvg+='<circle cx="'+cx.toFixed(1)+'" cy="'+ty.toFixed(1)+'" r="3.2" fill="#38bdf8" stroke="#060911" stroke-width="1.5"/>';
    }
  }

  if(idx%labelEvery===0||idx===n-1){
    var lbl=(grain==='daily')?fmtDayShort(d.day):fmtHourShort(d.hourTs||d.ts);
    labelsSvg+='<text x="'+cx.toFixed(1)+'" y="'+(H-10)+'" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono,monospace">'+esc(lbl)+'</text>';
  }

  hitSvg+='<rect class="chart-hit" data-idx="'+idx+'" x="'+(padL+idx*step).toFixed(1)+'" y="'+padT+'" width="'+step.toFixed(1)+'" height="'+plotH+'" fill="transparent" style="cursor:crosshair"/>';
}

var lineColor=(metric==='latency')?'#38bdf8':'#f59e0b';
var polySvg=linePts.length>1?'<polyline fill="none" stroke="'+lineColor+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="'+linePts.join(' ')+'"/>':'';

box.innerHTML=
  '<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none">'+
    '<defs>'+
      '<linearGradient id="gradReq" x1="0" y1="0" x2="0" y2="1">'+
        '<stop offset="0%" stop-color="#38bdf8" stop-opacity="0.95"/>'+
        '<stop offset="100%" stop-color="#0284c7" stop-opacity="0.55"/>'+
      '</linearGradient>'+
    '</defs>'+
    gridSvg+barsSvg+polySvg+dotsSvg+labelsSvg+hitSvg+
  '</svg>';

var hits=box.querySelectorAll('.chart-hit');
var tt=$('chartTooltip');
for(var hIdx=0;hIdx<hits.length;hIdx++){
  hits[hIdx].addEventListener('mouseenter',function(ev){
    var i=Number(this.getAttribute('data-idx'));
    var row=items[i];
    if(!row)return;
    var title=(grain==='daily')?fmtDayLabel(row.day,row.ts):fmtHourSlot(row.hourTs||row.ts);
    var errP=row.errorPct!=null?pct(row.errorPct):'0.0%';
    var cP=row.cachePct!=null?pct(row.cachePct):'0.0%';
    tt.innerHTML=
      '<div class="tt-head"><span>'+esc(title)+'</span><span class="badge '+(row.errors>0?'c-error':'c-x40')+'">'+(row.errors>0?(row.errors+' l\u1ED7i'):'0 l\u1ED7i')+'</span></div>'+
      '<div class="tt-row"><span class="k">T\u1ED5ng Request:</span><span class="v">'+fmtExact(row.requests)+' ('+fmtExact(row.ok)+' OK)</span></div>'+
      '<div class="tt-row"><span class="k">S\u1ED1 l\u1ED7i (Errors):</span><span class="v" style="color:'+(row.errors>0?'#fb7185':'#94a3b8')+'">'+fmtExact(row.errors)+' ('+errP+')</span></div>'+
      '<div class="tt-row"><span class="k">T\u1ED5ng Token:</span><span class="v" style="color:#7dd3fc">'+fmtN(row.totalTokens)+'</span></div>'+
      '<div class="tt-row"><span class="k">\u21B3 \u0110\u1EA7u v\xE0o / Cache / Ra:</span><span class="v mono">'+fmtN(row.inputTokens)+' / '+cP+' / '+fmtN(row.outputTokens)+'</span></div>'+
      '<div class="tt-row"><span class="k">S\u1ED1 Model ho\u1EA1t \u0111\u1ED9ng:</span><span class="v">'+(row.modelCount||0)+' model'+(row.topModel?' ('+esc(row.topModel)+')':'')+'</span></div>'+
      '<div class="tt-row"><span class="k">TG ph\u1EA3n h\u1ED3i TB:</span><span class="v" style="color:#fbbf24">'+fmtMs(row.avgDurationMs)+'</span></div>'+
      '<div class="tt-row"><span class="k">TTFB trung b\xECnh:</span><span class="v">'+fmtMs(row.avgTtfbMs)+'</span></div>';
    tt.style.display='block';
  });
  hits[hIdx].addEventListener('mousemove',function(ev){
    var x=ev.clientX+16,y=ev.clientY-20;
    if(x+280>window.innerWidth)x=ev.clientX-285;
    if(y+210>window.innerHeight)y=window.innerHeight-215;
    tt.style.left=Math.max(8,x)+'px';
    tt.style.top=Math.max(8,y)+'px';
  });
  hits[hIdx].addEventListener('mouseleave',function(){
    tt.style.display='none';
  });
}
}

function renderTimeTable(list,grain){
var tbl=$('timeTable');
// Show newest first in table for quick operational scanning
var rows=list.slice().reverse();
var maxReq=1,maxTok=1;
for(var i=0;i<rows.length;i++){
  if((rows[i].requests||0)>maxReq)maxReq=rows[i].requests;
  if((rows[i].totalTokens||0)>maxTok)maxTok=rows[i].totalTokens;
}
var col1=(grain==='daily')?'Ng\xE0y (UTC+7)':'Khung gi\u1EDD';
var head='<thead><tr>'+
  '<th>'+col1+'</th>'+
  '<th class="num">Request</th>'+
  '<th class="num">Th\xE0nh c\xF4ng</th>'+
  '<th class="num">S\u1ED1 l\u1ED7i (% l\u1ED7i)</th>'+
  '<th class="num">S\u1ED1 Model</th>'+
  '<th class="num">T\u1ED5ng Token</th>'+
  '<th class="num">Token \u0110\u1EA7u v\xE0o (Cache)</th>'+
  '<th class="num">Token \u0110\u1EA7u ra</th>'+
  '<th class="num">TTFB TB</th>'+
  '<th class="num">TG Ph\u1EA3n h\u1ED3i TB</th>'+
  '<th class="num">T\u1ED1i \u01B0u x40</th>'+
'</tr></thead>';

if(!rows.length){
  tbl.innerHTML=head+'<tbody><tr><td colspan="11" class="dim" style="text-align:center;padding:26px">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u trong khung th\u1EDDi gian n\xE0y.</td></tr></tbody>';
  return;
}

var body=rows.map(function(r){
  var timeLbl=(grain==='daily')?fmtDayLabel(r.day,r.ts):fmtHourSlot(r.hourTs||r.ts);
  var reqW=Math.round(((r.requests||0)/maxReq)*100);
  var tokW=Math.round(((r.totalTokens||0)/maxTok)*100);
  var errHtml=(r.errors>0)
    ?'<span class="badge c-error">'+fmtExact(r.errors)+' l\u1ED7i ('+pct(r.errorPct)+')</span>'
    :'<span class="dim">0 (0%)</span>';
  var mdlHtml=(r.modelCount>0)
    ?'<span class="mono" style="font-weight:700">'+r.modelCount+'</span>'+(r.topModel?' <span class="dim" style="font-size:11.5px">\xB7 '+esc(r.topModel)+'</span>':'')
    :'<span class="dim">0</span>';
  var cPct=r.cachePct!=null?' <span class="dim">('+pct(r.cachePct)+')</span>':'';
  var durCol=latColor(r.avgDurationMs);
  return '<tr>'+
    '<td class="mono" style="font-weight:600;color:#fff">'+esc(timeLbl)+'</td>'+
    '<td class="num"><div class="inline-bar"><span class="mono" style="font-weight:700">'+fmtExact(r.requests)+'</span><span class="mini-track"><i class="mini-fill" style="width:'+reqW+'%;background:var(--blue)"></i></span></div></td>'+
    '<td class="num mono st-ok">'+fmtExact(r.ok)+'</td>'+
    '<td class="num">'+errHtml+'</td>'+
    '<td class="num">'+mdlHtml+'</td>'+
    '<td class="num"><div class="inline-bar"><span class="mono" style="font-weight:700;color:var(--blue-bright)">'+fmtN(r.totalTokens)+'</span><span class="mini-track"><i class="mini-fill" style="width:'+tokW+'%;background:var(--purple)"></i></span></div></td>'+
    '<td class="num mono">'+fmtN(r.inputTokens)+cPct+'</td>'+
    '<td class="num mono">'+fmtN(r.outputTokens)+'</td>'+
    '<td class="num mono">'+fmtMs(r.avgTtfbMs)+'</td>'+
    '<td class="num mono" style="font-weight:700;color:'+durCol+'">'+fmtMs(r.avgDurationMs)+'</td>'+
    '<td class="num mono" style="color:var(--green-bright);font-weight:600">'+fmtExact(r.unbilled||0)+(r.unbilledPct!=null?' <span class="dim">('+pct(r.unbilledPct)+')</span>':'')+'</td>'+
  '</tr>';
}).join('');
tbl.innerHTML=head+'<tbody>'+body+'</tbody>';
}

function load(){
K=extractKey(kInp.value||K);
if(!K)return;
kInp.value=K;
clearBtn.style.display='inline-block';
if($('copyTopKey'))$('copyTopKey').style.display='inline-block';
syncRangePills();
var range=rangeSel.value;
var tzMin=-new Date().getTimezoneOffset();
var h={authorization:'Bearer '+K};
errBox.style.display='none';errBox.textContent='';
var kf=$('keyf').value;
var sf=$('statusf').value;
var mf=$('modelf').value;
var sumUrl='/tenant/stats?range='+range+'&tz='+tzMin+(kf?'&key='+encodeURIComponent(kf):'');
var reqUrl='/tenant/stats/requests?range='+range+'&tz='+tzMin+'&limit=200'+(kf?'&key='+encodeURIComponent(kf):'')+(sf?'&status='+encodeURIComponent(sf):'')+(mf?'&model='+encodeURIComponent(mf):'');
var jget=function(u){return fetch(u,{headers:h,cache:'no-store'}).then(function(r){return r.text().then(function(t){var j;try{j=JSON.parse(t)}catch(x){throw{error:{message:'HTTP '+r.status+' \u2014 ph\u1EA3n h\u1ED3i kh\xF4ng h\u1EE3p l\u1EC7'}}}if(!r.ok)throw j;return j})})};
Promise.all([
  jget(sumUrl),
  jget(reqUrl)
]).then(function(rs){
  var s=rs[0],rq=rs[1];
  LAST_SUMMARY=s;
  var ki=s.keyInfo||{};
  var t=s.totals||{};
  var models=s.models||[];
  var accs=s.accounts||[];
  var roleLbl=(ki.role==='reseller'||s.ownerView)?'Sub2API Reseller':'Sub2API Gateway';
  var accActive=accs.filter(function(a){return a.requests>0}).length||accs.length;
  var fullKeyStr=s.keyFull||K||s.key||'';
  $('keybar').innerHTML=
    '<div class="keybar-items">'+
      '<div class="keybar-item"><span class="k-lbl">Key \u0111\u1EA7y \u0111\u1EE7:</span><code class="k-val mono k-code">'+esc(fullKeyStr)+'</code><button type="button" class="copy-key-btn" data-copy-key="'+esc(fullKeyStr)+'">\uD83D\uDCCB Sao ch\xE9p Key</button></div>'+
      '<div class="keybar-item"><span class="k-lbl">Lo\u1EA1i:</span><span class="badge c-purple">'+esc(roleLbl)+'</span></div>'+
      '<div class="keybar-item"><span class="k-lbl">Tr\u1EA1ng th\xE1i:</span><span class="badge c-x40">\u25CF \u0110ang ho\u1EA1t \u0111\u1ED9ng</span></div>'+
      '<div class="keybar-item"><span class="k-lbl">H\u1EA1n d\xF9ng:</span>'+fmtExp(ki.expiresAt)+'</div>'+
      '<div class="keybar-item"><span class="k-lbl">T\xE0i kho\u1EA3n:</span><span class="k-val">'+accActive+' t\xE0i kho\u1EA3n</span></div>'+
      '<div class="keybar-item"><span class="k-lbl">S\u1ED1 Model:</span><span class="k-val">'+(t.modelCount!=null?t.modelCount:models.length)+' model</span></div>'+
    '</div>'+
    '<div class="dim mono" style="font-size:12px">C\u1EADp nh\u1EADt: '+fmtT(s.generatedAt)+(s.truncated?' \xB7 (\u0111\u1EA1t gi\u1EDBi h\u1EA1n hi\u1EC3n th\u1ECB)':'')+'</div>';
  var copyBarBtns=$('keybar').querySelectorAll('[data-copy-key]');
  for(var cbi=0;cbi<copyBarBtns.length;cbi++){
    copyBarBtns[cbi].onclick=function(){copyKeyText(this.getAttribute('data-copy-key'),this)};
  }

  var optCnt=t.optimizedCount!=null?t.optimizedCount:((t.unbilledCuts||0)+(t.guardianBlocked||0));
  var okPct=t.successPct!=null?pct(t.successPct):(t.requests>0?pct(Math.round((t.ok/t.requests)*1000)/10):'\u2014');
  var errPct=t.errorPct!=null?pct(t.errorPct):(t.requests>0?pct(Math.round(((t.errors||0)/t.requests)*1000)/10):'0.0%');
  var totalTok=t.totalTokens!=null?t.totalTokens:((t.inputTokens||0)+(t.outputTokens||0));
  var topM=models[0]?models[0].model:'Ch\u01B0a c\xF3';
  var topMShare=models[0]&&models[0].tokenSharePct!=null?(models[0].tokenSharePct+'% token'):'\u2014';
  var spanHrs=Math.max(1,((s.window&&s.window.until?s.window.until:Date.now())-(s.window&&s.window.since?s.window.since:Date.now()-86400000))/3600000);
  var reqPerHr=(t.requests||0)/spanHrs;

  var kpis=[
    {
      lbl:'T\u1ED5ng y\xEAu c\u1EA7u (Requests)',
      val:fmtExact(t.requests||0),
      sub:fmtExact(t.ok||0)+' th\xE0nh c\xF4ng ('+okPct+')',
      hint:'Trung b\xECnh ~'+(reqPerHr>=10?Math.round(reqPerHr):reqPerHr.toFixed(1))+' request / gi\u1EDD',
      accent:'#38bdf8',
      badge:'<span class="badge c-std">Traffic</span>'
    },
    {
      lbl:'T\u1ED5ng s\u1ED1 L\u1ED7i (Errors)',
      val:fmtExact(t.errors||0),
      sub:'T\u1EF7 l\u1EC7 l\u1ED7i: '+errPct,
      hint:(t.errors>0)?'C\xF3 l\u1ED7i HTTP 4xx/5xx c\u1EA7n ki\u1EC3m tra b\xEAn d\u01B0\u1EDBi':'H\u1EC7 th\u1ED1ng v\u1EADn h\xE0nh \u1ED5n \u0111\u1ECBnh 100%',
      accent:(t.errors>0)?'#f43f5e':'#10b981',
      badge:(t.errors>0)?'<span class="badge c-error">C\u1EA7n ch\xFA \xFD</span>':'<span class="badge c-x40">0 l\u1ED7i</span>'
    },
    {
      lbl:'T\u1ED5ng Token ti\xEAu th\u1EE5',
      val:fmtN(totalTok),
      sub:'In '+fmtN(t.inputTokens)+' \xB7 Out '+fmtN(t.outputTokens),
      hint:'\u0110\u1ECDc Cache: '+fmtN(t.cachedTokens)+' ('+pct(t.cacheHitPct)+')',
      accent:'#6366f1',
      badge:'<span class="badge c-purple">Cache '+pct(t.cacheHitPct)+'</span>'
    },
    {
      lbl:'S\u1ED1 Model s\u1EED d\u1EE5ng',
      val:String(t.modelCount!=null?t.modelCount:models.length)+' model',
      sub:'Ch\xEDnh: '+topM,
      hint:'Model \u0111\u1EA7u b\u1EA3ng chi\u1EBFm '+topMShare,
      accent:'#a855f7',
      badge:'<span class="badge c-neutral">Models</span>'
    },
    {
      lbl:'Th\u1EDDi gian ph\u1EA3n h\u1ED3i TB',
      val:fmtMs(t.avgDurationMs),
      sub:'TTFB trung b\xECnh: '+fmtMs(t.avgTtfbMs),
      hint:'T\u1ED5ng th\u1EDDi gian ho\xE0n t\u1EA5t TB / Token \u0111\u1EA7u ti\xEAn',
      accent:'#f59e0b',
      badge:'<span class="badge c-warn">Latency</span>'
    },
    {
      lbl:'Hi\u1EC7u su\u1EA5t t\u1ED1i \u01B0u x40',
      val:pct(t.x40EffectivenessPct),
      sub:fmtExact(optCnt)+' / '+fmtExact(t.requests||0)+' l\u01B0\u1EE3t t\u1ED1i \u01B0u',
      hint:'B\u1EA3o to\xE0n h\u1EA1n m\u1EE9c quota t\xE0i kho\u1EA3n',
      accent:'#10b981',
      badge:'<span class="badge c-x40">\u26A1 x40</span>'
    }
  ];

  $('cards').innerHTML=kpis.map(function(c){
    return '<div class="card" style="--card-accent:'+c.accent+'">'+
      '<div class="card-top"><div class="lbl">'+esc(c.lbl)+'</div>'+c.badge+'</div>'+
      '<div class="val mono">'+esc(c.val)+'</div>'+
      '<div class="sub-val">'+esc(c.sub)+'</div>'+
      '<div class="hint">'+esc(c.hint)+'</div>'+
    '</div>';
  }).join('');

  // Render Hourly & Daily studio
  renderTimeSection(s);

  // Render Model Token Distribution Strip & Table
  $('modelCount').textContent=models.length+' model \u0111ang ho\u1EA1t \u0111\u1ED9ng';
  var strip=$('modelShareStrip');
  if(models.length>0&&totalTok>0){
    strip.style.display='block';
    var segs='',chips='';
    for(var mi=0;mi<models.length;mi++){
      var mObj=models[mi];
      var mTot=mObj.totalTokens!=null?mObj.totalTokens:((mObj.input||0)+(mObj.output||0));
      var mPct=mObj.tokenSharePct!=null?mObj.tokenSharePct:(totalTok>0?Math.round((mTot/totalTok)*1000)/10:0);
      var col=MODEL_COLORS[mi%MODEL_COLORS.length];
      if(mPct>0){
        segs+='<div class="share-bar-seg" style="width:'+Math.max(1,mPct)+'%;background:'+col+'" title="'+esc(mObj.model)+': '+fmtN(mTot)+' token ('+mPct+'%)"></div>';
      }
      chips+='<div class="share-chip">'+
        '<span class="share-dot" style="background:'+col+'"></span>'+
        '<span class="mono" style="font-weight:700;color:#fff">'+esc(mObj.model)+'</span>'+
        '<span class="mono" style="color:var(--blue-bright)">'+fmtN(mTot)+' tok</span>'+
        '<span class="dim">('+pct(mPct)+' \xB7 '+fmtExact(mObj.requests)+' req)</span>'+
      '</div>';
    }
    strip.innerHTML=
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;font-size:12px">'+
        '<span class="dim">T\u1EF7 tr\u1ECDng s\u1EED d\u1EE5ng Token theo t\u1EEBng Model</span>'+
        '<span class="mono" style="font-weight:700;color:#fff">T\u1ED5ng: '+fmtN(totalTok)+' token ('+fmtExact(totalTok)+')</span>'+
      '</div>'+
      '<div class="share-bar-track">'+segs+'</div>'+
      '<div class="share-chips">'+chips+'</div>';
  }else{
    strip.style.display='none';
  }

  $('models').innerHTML='<thead><tr>'+
    '<th>Model</th>'+
    '<th class="num">S\u1ED1 Request (% t\u1EF7 tr\u1ECDng)</th>'+
    '<th class="num">S\u1ED1 l\u1ED7i</th>'+
    '<th class="num">Th\xE0nh c\xF4ng</th>'+
    '<th class="num">T\u1ED5ng Token (% t\u1EF7 tr\u1ECDng)</th>'+
    '<th class="num">Token \u0110\u1EA7u v\xE0o</th>'+
    '<th class="num">\u0110\u1ECDc Cache (%)</th>'+
    '<th class="num">Token \u0110\u1EA7u ra</th>'+
    '<th class="num">TTFB TB</th>'+
    '<th class="num">TG Ph\u1EA3n h\u1ED3i TB</th>'+
    '<th class="num">T\u1ED1i \u01B0u x40</th>'+
  '</tr></thead><tbody>'+
    (models.length?models.map(function(m,idx){
      var col=MODEL_COLORS[idx%MODEL_COLORS.length];
      var sPct=m.successPct!=null?m.successPct:(m.requests>0?Math.round(((m.ok||0)/m.requests)*1000)/10:null);
      var cPct=m.cachePct!=null?m.cachePct:(m.input>0?Math.round(((m.cached||0)/m.input)*1000)/10:null);
      var mTot=m.totalTokens!=null?m.totalTokens:((m.input||0)+(m.output||0));
      var tShare=m.tokenSharePct!=null?m.tokenSharePct:(totalTok>0?Math.round((mTot/totalTok)*1000)/10:0);
      var rShare=m.requestSharePct!=null?m.requestSharePct:(t.requests>0?Math.round((m.requests/t.requests)*1000)/10:0);
      var mErr=m.errors!=null?m.errors:Math.max(0,(m.requests||0)-(m.ok||0));
      var errCell=mErr>0?'<span class="badge c-error">'+fmtExact(mErr)+' l\u1ED7i</span>':'<span class="dim">0</span>';
      return '<tr>'+
        '<td><span style="display:inline-flex;align-items:center;gap:8px"><span class="share-dot" style="background:'+col+'"></span><span class="mono" style="font-weight:700;color:#fff">'+esc(m.model)+'</span></span></td>'+
        '<td class="num mono"><b>'+fmtExact(m.requests)+'</b> <span class="dim">('+pct(rShare)+')</span></td>'+
        '<td class="num">'+errCell+'</td>'+
        '<td class="num mono st-ok">'+pct(sPct)+'</td>'+
        '<td class="num"><div class="inline-bar"><span class="mono" style="font-weight:700;color:var(--blue-bright)">'+fmtN(mTot)+'</span><span class="dim mono" style="min-width:46px">('+pct(tShare)+')</span><span class="mini-track"><i class="mini-fill" style="width:'+Math.min(100,Math.round(tShare))+'%;background:'+col+'"></i></span></div></td>'+
        '<td class="num mono">'+fmtN(m.input)+'</td>'+
        '<td class="num mono">'+fmtN(m.cached||0)+(cPct!=null?' <span class="dim">('+pct(cPct)+')</span>':'')+'</td>'+
        '<td class="num mono">'+fmtN(m.output)+'</td>'+
        '<td class="num mono">'+fmtMs(m.avgTtfbMs)+'</td>'+
        '<td class="num mono" style="font-weight:700;color:'+latColor(m.avgDurationMs)+'">'+fmtMs(m.avgDurationMs)+'</td>'+
        '<td class="num mono" style="color:var(--green-bright);font-weight:600">'+fmtExact(m.unbilled)+' <span class="dim">('+pct(m.unbilledPct)+')</span></td>'+
      '</tr>';
    }).join(''):'<tr><td colspan="11" class="dim" style="text-align:center;padding:24px">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u model trong k\u1EF3 n\xE0y.</td></tr>')+'</tbody>';

  // Populate model filter dropdown
  var mfSel=$('modelf'),prevMf=mfSel.value;
  mfSel.innerHTML='<option value="">\u2014 T\u1EA5t c\u1EA3 Model \u2014</option>'+models.map(function(m){return '<option value="'+esc(m.model)+'">'+esc(m.model)+' ('+fmtExact(m.requests)+')</option>'}).join('');
  mfSel.value=prevMf;

  // Accounts section (Per-account 5h Session & x40 Capacity)
  renderAccountsSection(s);

  // Child keys (reseller)
  var kl=s.keys||[];
  var showKeys=kl.length>1;
  $('keysWrap').style.display=showKeys?'block':'none';
  if(showKeys){
    $('childKeyCount').textContent=kl.length+' key';
    $('keys').innerHTML='<thead><tr><th>Key \u0111\u1EA7y \u0111\u1EE7</th><th class="num">Y\xEAu c\u1EA7u</th><th class="num">T\u1ED1i \u01B0u x40</th><th class="num">L\u1ED7i</th><th class="num">Token \u0110\u1EA7u v\xE0o</th><th class="num">Token \u0110\u1EA7u ra</th></tr></thead><tbody>'+
      kl.map(function(k){return '<tr><td class="mono" style="font-weight:600"><span style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap"><code class="k-code">'+esc(k.key)+'</code><button type="button" class="copy-key-btn" data-copy-key="'+esc(k.key)+'">\uD83D\uDCCB Copy</button></span></td><td class="num mono"><b>'+fmtExact(k.requests)+'</b></td><td class="num mono" style="color:var(--green-bright)">'+fmtExact(k.unbilled||0)+'</td><td class="num mono" style="color:'+(k.errors>0?'var(--red-bright)':'var(--muted)')+'">'+fmtExact(k.errors)+'</td><td class="num mono">'+fmtN(k.input)+'</td><td class="num mono">'+fmtN(k.output)+'</td></tr>'}).join('')+'</tbody>';
    var ckBtns=$('keys').querySelectorAll('[data-copy-key]');
    for(var cki=0;cki<ckBtns.length;cki++){
      ckBtns[cki].onclick=function(){copyKeyText(this.getAttribute('data-copy-key'),this)};
    }
  }
  var kfSel=$('keyf'),prevKf=kfSel.value;
  kfSel.innerHTML='<option value="">\u2014 T\u1EA5t c\u1EA3 key \u2014</option>'+kl.map(function(k){return '<option value="'+esc(k.email||'')+'">'+esc(k.key)+'</option>'}).join('');
  kfSel.value=prevKf;
  $('keyfWrap').style.display=showKeys?'inline-block':'none';

  // Recent Requests table
  var rItems=rq.items||[];
  $('reqCountBadge').textContent=rItems.length+' d\xF2ng hi\u1EC3n th\u1ECB';
  $('reqs').innerHTML='<thead><tr>'+
    '<th>Th\u1EDDi gian</th>'+
    '<th>Model</th>'+
    '<th>HTTP</th>'+
    '<th>Tr\u1EA1ng th\xE1i t\u1ED1i \u01B0u</th>'+
    '<th class="num">T\u1ED5ng Token</th>'+
    '<th class="num">In \u2192 Cache \u2192 Out</th>'+
    '<th class="num">TTFB</th>'+
    '<th class="num">TG Ph\u1EA3n h\u1ED3i</th>'+
    '<th>Client</th>'+
    '<th>T\xE0i kho\u1EA3n \u0111\xEDch</th>'+
    (showKeys?'<th>Key</th>':'')+
    '<th>Chi ti\u1EBFt l\u1ED7i / Ghi ch\xFA</th>'+
  '</tr></thead><tbody>'+
    (rItems.length?rItems.map(function(r){
      var acc=r.account?r.account.label:'\u2014';
      var rTot=r.totalTokens!=null?r.totalTokens:((r.inputTokens||0)+(r.outputTokens||0));
      return '<tr>'+
        '<td class="dim mono">'+fmtT(r.ts)+'</td>'+
        '<td class="mono" style="font-weight:600;color:#fff">'+esc(r.model)+'</td>'+
        '<td class="mono '+(r.status===200?'st-ok':'st-err')+'">'+r.status+'</td>'+
        '<td>'+modeBadge(r)+'</td>'+
        '<td class="num mono" style="font-weight:600;color:var(--blue-bright)">'+fmtN(rTot)+'</td>'+
        '<td class="num mono dim">'+fmtN(r.inputTokens)+(r.cachePct!=null?' \u2192 '+r.cachePct+'%':'')+' \u2192 '+fmtN(r.outputTokens)+'</td>'+
        '<td class="num mono">'+fmtMs(r.ttfbMs)+'</td>'+
        '<td class="num mono" style="font-weight:600;color:'+latColor(r.durationMs)+'">'+fmtMs(r.durationMs)+'</td>'+
        '<td class="dim">'+esc(r.client)+'</td>'+
        '<td class="dim mono">'+esc(acc)+'</td>'+
        (showKeys?'<td class="dim mono">'+esc(r.key)+'</td>':'')+
        '<td style="max-width:260px;overflow:hidden;text-overflow:ellipsis;color:'+(r.error?'var(--red-bright)':'var(--muted)')+'" title="'+esc(r.error||'')+'">'+esc(r.error||'\u2014')+'</td>'+
      '</tr>';
    }).join(''):'<tr><td colspan="'+(showKeys?12:11)+'" class="dim" style="text-align:center;padding:26px">Kh\xF4ng c\xF3 request n\xE0o kh\u1EDBp b\u1ED9 l\u1ECDc trong khung th\u1EDDi gian n\xE0y.</td></tr>')+'</tbody>';

  var has=(t.requests>0)||accs.length>0;
  $('main').style.display='block';
  $('empty').style.display=has?'none':'block';
}).catch(function(e){
  var msg=(e&&e.error&&e.error.message)?e.error.message:(typeof e==='object'?'Kh\xF4ng th\u1EC3 x\xE1c th\u1EF1c Key (vui l\xF2ng ki\u1EC3m tra l\u1EA1i m\xE3 lk_\u2026)':String(e));
  errBox.textContent=msg;
  errBox.style.display='block';
  $('main').style.display='none';
});
}

function renderAccountsSection(s){
var rawAccs=(s&&s.accounts)?s.accounts.slice():[];
var sortBy=$('accSort')?$('accSort').value:'tokens';
var baseM=Math.max(1,Number($('base5hInp')?$('base5hInp').value:BASE_5H_M)||40);
BASE_5H_M=baseM;
var baseTokens=baseM*1000000;

rawAccs.sort(function(a,b){
  var aTot=a.totalTokens!=null?a.totalTokens:((a.input||0)+(a.output||0));
  var bTot=b.totalTokens!=null?b.totalTokens:((b.input||0)+(b.output||0));
  if(sortBy==='peak5h')return((b.peak5hTokens||0)-(a.peak5hTokens||0))||(bTot-aTot);
  if(sortBy==='requests')return((b.requests||0)-(a.requests||0))||(bTot-aTot);
  return(bTot-aTot)||((b.requests||0)-(a.requests||0));
});

$('accCount').textContent=rawAccs.length+' t\xE0i kho\u1EA3n';

// Compute fleet-wide summary metrics
var activeAccs=rawAccs.filter(function(a){return(a.requests||0)>0});
var cnt=activeAccs.length||1;
var sumTok=0,sumOptTok=0,maxPeak5h=0,maxAccTok=0,sumEst5h=0;
for(var i=0;i<activeAccs.length;i++){
  var ac=activeAccs[i];
  var tot=ac.totalTokens!=null?ac.totalTokens:((ac.input||0)+(ac.output||0));
  var optT=ac.optimizedTokens!=null?ac.optimizedTokens:0;
  var pk5=ac.peak5hTokens!=null?ac.peak5hTokens:0;
  var mult=ac.x40Multiplier||1;
  var est5=Math.max(pk5,Math.round(baseTokens*mult));
  sumTok+=tot;
  sumOptTok+=optT;
  sumEst5h+=est5;
  if(pk5>maxPeak5h)maxPeak5h=pk5;
  if(tot>maxAccTok)maxAccTok=tot;
}
var avgTokPerAcc=activeAccs.length?Math.round(sumTok/cnt):0;
var avgEst5h=activeAccs.length?Math.round(sumEst5h/cnt):baseTokens;
var avgExtra5h=Math.max(0,avgEst5h-baseTokens);
var avgMult=(avgEst5h/baseTokens).toFixed(1)+'x';
var peakMult=maxPeak5h>baseTokens?((maxPeak5h/baseTokens).toFixed(1)+'x'):null;

$('accSummaryStrip').innerHTML=
  '<div class="acc-stat-box">'+
    '<div class="as-lbl">T\u1ED5ng s\u1ED1 Acc ho\u1EA1t \u0111\u1ED9ng</div>'+
    '<div class="as-val mono">'+activeAccs.length+' <span class="dim" style="font-size:13px;font-weight:600">/ '+rawAccs.length+' acc</span></div>'+
    '<div class="as-sub">Trung b\xECnh <b class="mono" style="color:#7dd3fc">'+fmtN(avgTokPerAcc)+' tok</b> / 1 acc (Cao nh\u1EA5t: <b class="mono">'+fmtN(maxAccTok)+'</b>)</div>'+
  '</div>'+
  '<div class="acc-stat-box">'+
    '<div class="as-lbl">\u0110\u1EC9nh 1 Phi\xEAn 5h th\u1EF1c t\u1EBF \u0111\u1EA1t \u0111\u01B0\u1EE3c</div>'+
    '<div class="as-val mono" style="color:var(--blue-bright)">'+fmtN(maxPeak5h)+' <span style="font-size:12px;font-weight:600">tok / 5h</span></div>'+
    '<div class="as-sub">'+(maxPeak5h>baseTokens?('V\u01B0\u1EE3t m\u1ED1c '+baseM+'M chu\u1EA9n: <b style="color:var(--green-bright)">+'+fmtN(maxPeak5h-baseTokens)+' tok ('+peakMult+')</b>'):('L\u01B0\u1EE3ng token cao nh\u1EA5t 1 acc t\u1EA3i trong 5h li\u1EC1n k\u1EC1'))+'</div>'+
  '</div>'+
  '<div class="acc-stat-box">'+
    '<div class="as-lbl">T\u1ED5ng Token l\u1EDDi th\xEAm nh\u1EDD x40</div>'+
    '<div class="as-val mono" style="color:var(--green-bright)">+'+fmtN(sumOptTok)+'</div>'+
    '<div class="as-sub">\u0110\xE3 g\xE1nh \u0111\u1EE1 <b class="mono">'+(sumTok>0?((sumOptTok/sumTok)*100).toFixed(1)+'%':'0%')+'</b> t\u1ED5ng l\u01B0\u1EE3ng token to\xE0n d\xE0n acc</div>'+
  '</div>'+
  '<div class="acc-stat-box">'+
    '<div class="as-lbl">Quy \u0111\u1ED5i 1 Phi\xEAn 5h (M\u1ED1c '+baseM+'M \u2794 C\xF3 x40)</div>'+
    '<div class="as-val mono" style="color:var(--amber-bright)">'+baseM+'M \u2794 ~'+fmtN(avgEst5h)+'</div>'+
    '<div class="as-sub">T\u0103ng th\xEAm TB <b style="color:var(--green-bright)">+'+fmtN(avgExtra5h)+' tok / phi\xEAn 5h</b> (G\u1EA5p <b>'+avgMult+'</b>)</div>'+
  '</div>';

var SRC={tenant_pool:'Pool ri\xEAng',shared_pool:'Pool h\u1EC7 th\u1ED1ng',other_pool:'Pool ph\u1EE5',customer_oauth:'OAuth Sub2API',unknown:'\u2014'};
var head='<thead><tr>'+
  '<th>#</th>'+
  '<th>T\xE0i kho\u1EA3n (Email / M\xE3 Acc) &amp; G\xF3i</th>'+
  '<th class="num">Request \xB7 T\u1ED1i \u01B0u x40</th>'+
  '<th class="num">T\u1ED5ng Token \u0111\xE3 ti\xEAu th\u1EE5 (Trong k\u1EF3)</th>'+
  '<th class="num">Token l\u1EE3i th\xEAm nh\u1EDD x40 (Kh\xF4ng t\u1ED1n Quota)</th>'+
  '<th class="num">Th\u1EF1c ch\u1EA1y trong 1 Phi\xEAn 5h (\u0110\u1EC9nh 5h / 5h qua)</th>'+
  '<th class="num">So v\u1EDBi M\u1ED1c 5h chu\u1EA9n ('+baseM+'M \u2794 T\u0103ng l\xEAn)</th>'+
  '<th>Quota 5h / Tu\u1EA7n</th>'+
'</tr></thead>';

if(!rawAccs.length){
  $('accs').innerHTML=head+'<tbody><tr><td colspan="8" class="dim" style="text-align:center;padding:24px">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u t\xE0i kho\u1EA3n trong k\u1EF3 n\xE0y.</td></tr></tbody>';
  return;
}

var maxRowTok=Math.max(1,maxAccTok);
var body=rawAccs.map(function(a,idx){
  var q=a.quota||{};
  var tot=a.totalTokens!=null?a.totalTokens:((a.input||0)+(a.output||0));
  var optTok=a.optimizedTokens!=null?a.optimizedTokens:0;
  var stdTok=a.standardTokens!=null?a.standardTokens:Math.max(0,tot-optTok);
  var optTokPct=a.optimizedTokenPct!=null?a.optimizedTokenPct:(tot>0?Math.round((optTok/tot)*1000)/10:0);
  var aPct=a.unbilledPct!=null?a.unbilledPct:(a.requests>0?Math.round((a.unbilled/a.requests)*1000)/10:null);
  var pk5=a.peak5hTokens!=null?a.peak5hTokens:0;
  var cur5=a.tokens5h!=null?a.tokens5h:0;
  var mult=a.x40Multiplier||1;
  var est5h=Math.max(pk5,Math.round(baseTokens*mult));
  var extra5h=Math.max(0,est5h-baseTokens);
  var effMult=(est5h/baseTokens).toFixed(1)+'x';
  var tokBarW=Math.round((tot/maxRowTok)*100);

  var planStr=(a.plan||(q&&q.plan)||'').toUpperCase();
  var planBadge=planStr?' <span class="badge c-purple" style="font-size:10.5px;padding:1.5px 7px">'+esc(planStr)+'</span>':'';
  var srcBadge='<span class="badge c-neutral" style="font-size:10.5px;padding:1.5px 7px">'+esc(SRC[a.source]||a.source)+'</span>';

  var primaryIdent=a.email?a.email:(a.safetyId?a.safetyId:a.label);
  var subIdent=(a.email&&a.safetyId)?a.safetyId:a.label;

  var errTag=(a.errors>0)?' \xB7 <span style="color:var(--red-bright);font-weight:700">'+fmtExact(a.errors)+' l\u1ED7i</span>':'';

  return '<tr>'+
    '<td class="mono dim">'+(idx+1)+'</td>'+
    '<td>'+
      '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">'+
        '<span class="mono" style="font-weight:700;color:#fff">'+esc(primaryIdent)+'</span>'+
        planBadge+srcBadge+
      '</div>'+
      '<div class="dim mono" style="font-size:11px;margin-top:2px">'+esc(subIdent)+'</div>'+
    '</td>'+
    '<td class="num">'+
      '<div class="mono"><b>'+fmtExact(a.requests)+'</b> req'+errTag+'</div>'+
      '<div class="mono" style="font-size:11.5px;color:var(--green-bright)">\u26A1 '+fmtExact(a.unbilled)+' t\u1ED1i \u01B0u ('+pct(aPct)+')</div>'+
    '</td>'+
    '<td class="num">'+
      '<div class="inline-bar"><span class="mono" style="font-size:14px;font-weight:800;color:var(--blue-bright)">'+fmtN(tot)+'</span><span class="mini-track"><i class="mini-fill" style="width:'+tokBarW+'%;background:var(--blue)"></i></span></div>'+
      '<div class="dim mono" style="font-size:11px;margin-top:2px">In '+fmtN(a.input||0)+' ('+pct(a.cachePct)+') \u2192 Out '+fmtN(a.output||0)+'</div>'+
    '</td>'+
    '<td class="num">'+
      '<div class="mono" style="font-size:13.5px;font-weight:800;color:var(--green-bright)">+'+fmtN(optTok)+' tok <span style="font-size:11.5px">('+pct(optTokPct)+')</span></div>'+
      '<div class="dim mono" style="font-size:11px;margin-top:2px">Ch\u1EC9 t\u1ED1n chu\u1EA9n: '+fmtN(stdTok)+' tok</div>'+
    '</td>'+
    '<td class="num">'+
      '<div class="mono" style="font-weight:700;color:#fff">\u0110\u1EC9nh 5h: <span style="color:var(--blue-bright)">'+fmtN(pk5)+'</span> <span class="dim" style="font-size:11px">('+fmtExact(a.peak5hRequests||0)+' req)</span></div>'+
      '<div class="dim mono" style="font-size:11px;margin-top:2px">5h v\u1EEBa qua: '+fmtN(cur5)+' tok ('+fmtExact(a.requests5h||0)+' req)</div>'+
    '</td>'+
    '<td class="num">'+
      '<div class="mono" style="font-size:13px"><span class="dim">'+baseM+'M \u2794</span> <b style="color:var(--amber-bright)">~'+fmtN(est5h)+' / 5h</b></div>'+
      '<div style="margin-top:3px"><span class="badge c-x40">+'+fmtN(extra5h)+' tok (G\u1EA5p '+effMult+')</span></div>'+
    '</td>'+
    '<td>'+
      '<div style="display:flex;align-items:center;gap:6px;font-size:11.5px"><span class="dim" style="width:32px">5h:</span>'+bar(q.shortPercent)+'</div>'+
      '<div style="display:flex;align-items:center;gap:6px;font-size:11.5px;margin-top:3px"><span class="dim" style="width:32px">Tu\u1EA7n:</span>'+bar(q.weeklyPercent)+'</div>'+
    '</td>'+
  '</tr>';
}).join('');

$('accs').innerHTML=head+'<tbody>'+body+'</tbody>';
}

function schedule(){if(timer)clearInterval(timer);if(autoBox.checked&&K)timer=setInterval(load,15000)}
$('go').onclick=function(){K=extractKey(kInp.value);try{localStorage.setItem('ch-tenant-key',K)}catch(e){}load();schedule()};
$('refreshBtn').onclick=function(){load()};
if($('copyTopKey'))$('copyTopKey').onclick=function(){copyKeyText(extractKey(kInp.value)||K,this)};
clearBtn.onclick=function(){K='';kInp.value='';clearBtn.style.display='none';if($('copyTopKey'))$('copyTopKey').style.display='none';$('main').style.display='none';errBox.style.display='none';try{localStorage.removeItem('ch-tenant-key')}catch(e){}kInp.focus()};
rangeSel.onchange=function(){USER_PICKED_GRAIN=false;syncRangePills();load()};
autoBox.onchange=schedule;
$('keyf').onchange=load;
$('statusf').onchange=load;
$('modelf').onchange=load;
$('onlyActiveHours').onchange=function(){if(LAST_SUMMARY)renderTimeSection(LAST_SUMMARY)};
if($('accSort'))$('accSort').onchange=function(){if(LAST_SUMMARY)renderAccountsSection(LAST_SUMMARY)};
if($('base5hInp')){
$('base5hInp').value=String(BASE_5H_M);
$('base5hInp').onchange=function(){
  var v=Math.max(1,Number(this.value)||40);
  BASE_5H_M=v;
  try{localStorage.setItem('ch-base5h-m',String(v))}catch(e){}
  var bBtns=$('base5hTabs').querySelectorAll('.seg-tab');
  for(var bi=0;bi<bBtns.length;bi++){
    if(Number(bBtns[bi].getAttribute('data-b'))===v)bBtns[bi].classList.add('active');
    else bBtns[bi].classList.remove('active');
  }
  if(LAST_SUMMARY)renderAccountsSection(LAST_SUMMARY);
};
}
if($('base5hTabs')){
var bBtns=$('base5hTabs').querySelectorAll('.seg-tab');
for(var bi=0;bi<bBtns.length;bi++){
  if(Number(bBtns[bi].getAttribute('data-b'))===BASE_5H_M)bBtns[bi].classList.add('active');
  else bBtns[bi].classList.remove('active');
  bBtns[bi].addEventListener('click',function(){
    var v=Number(this.getAttribute('data-b'))||40;
    BASE_5H_M=v;
    if($('base5hInp'))$('base5hInp').value=String(v);
    try{localStorage.setItem('ch-base5h-m',String(v))}catch(e){}
    var allB=$('base5hTabs').querySelectorAll('.seg-tab');
    for(var k=0;k<allB.length;k++)allB[k].classList.remove('active');
    this.classList.add('active');
    if(LAST_SUMMARY)renderAccountsSection(LAST_SUMMARY);
  });
}
}

var rBtns=$('rangePills').querySelectorAll('.range-pill');
for(var i=0;i<rBtns.length;i++){
rBtns[i].addEventListener('click',function(){
  rangeSel.value=this.getAttribute('data-r');
  USER_PICKED_GRAIN=false;
  syncRangePills();
  load();
});
}
var gBtns=$('grainTabs').querySelectorAll('.seg-tab');
for(var j=0;j<gBtns.length;j++){
gBtns[j].addEventListener('click',function(){
  setGrain(this.getAttribute('data-g'),true);
});
}
var mBtns=$('metricTabs').querySelectorAll('.seg-tab');
for(var m=0;m<mBtns.length;m++){
mBtns[m].addEventListener('click',function(){
  setChartMetric(this.getAttribute('data-m'));
});
}
window.addEventListener('resize',function(){if(LAST_SUMMARY)renderTimeSection(LAST_SUMMARY)});
kInp.addEventListener('keydown',function(e){if(e.key==='Enter')$('go').click()});
if(K){load();schedule()}
</script></body></html>`;
