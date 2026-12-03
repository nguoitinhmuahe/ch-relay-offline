// 046-usage-writer.js
// role: usage-writer  |  bundle lines 19286-19739 (453 lines)
// require-group wrapper: var eo = ee(() => { ... })

  ct();
  Zt();
  Xn();
  ru();
  ze();
  rs()
var Dw = {};
xl(Dw, {
  SPAN_MAX_MS: () => bi,
  displayModel: () => Ha,
  flushUsageQueue: () => Io,
  getActiveKeyTag: () => zW,
  getKeyUsageFloorMs: () => au,
  getLocalInputTokens24h: () => cu,
  getRamUsageSince: () => jp,
  hashLicenseKeyTag: () => iu,
  modelDisplayMap: () => Kp,
  nextVnMidnightMs: () => GW,
  onLicenseKeySwitched: () => ki,
  quantizeWindow: () => Mw,
  queryRequests: () => uu,
  recentRequests: () => QW,
  recordUsage: () => Po,
  setActiveKeyFloorMs: () => Ka,
  shareNames: () => Yp,
  startOfVnDayMs: () => yi,
  usageSummary: () => Qp
});

function jp(e, t) {
  return is.filter((n) => n.ts > e && (!t || !n.keyTag || n.keyTag === t))
}

function iu(e) {
  let t = (e ?? "").trim();
  if (!t) return null;
  return `lk:${qw.createHash("sha256").update(t).digest("hex").slice(0,16)}`
}

function zW() {
  return lr
}

function yi(e = Date.now()) {
  return Math.floor((e + Pw) / Gp) * Gp - Pw
}

function GW(e = Date.now()) {
  return yi(e) + Gp
}

function Ka(e) {
  lu = Math.max(0, Number(e) || 0)
}

function ki(e, t = Date.now()) {
  let n = (e ?? "").trim();
  if (!n) return;
  let o = iu(n);
  lr = o;
  try {
    let s = String(De("license_bound_key", "") ?? "").trim();
    if (s && s !== n) {
      je("license_bound_key", n);
      let r = `license_bound_at:${o}`,
        a = Number(De(r, 0)) || 0;
      if (!a) je(r, t);
      je("license_bound_at", a || t), Ga = 0
    } else if (!s) je("license_bound_key", n)
  } catch {}
}

function au(e = Date.now()) {
  let t = yi(e),
    n = 0;
  try {
    if (lr) n = Number(De(`license_bound_at:${lr}`, 0)) || 0;
    if (!n) n = Number(De("license_bound_at", 0)) || 0
  } catch {}
  let o = n > 0 && n <= e + 60000 ? n : 0,
    s = lu > 0 && lu <= e + 60000 ? lu : 0;
  return Math.max(t, o, s)
}

function cu(e = Date.now()) {
  let t = yi(e),
    n = au(e),
    o = lr,
    s = 0;
  for (let l of wi) {
    let u = l[0],
      c = l[25],
      d = o ? c === o || c === null && u > n : u > n;
    if (u > t && d) s += Math.max(0, Number(l[8]) || 0)
  }
  let r = 0;
  try {
    let l = o ? Y().query("SELECT COALESCE(SUM(input_tokens), 0) AS s FROM usage WHERE ts > ? AND (usage_source = ? OR (usage_source IS NULL AND ts > ?))").get(t, o, n) : Y().query("SELECT COALESCE(SUM(input_tokens), 0) AS s FROM usage WHERE ts > ?").get(n);
    r = Math.max(0, Number(l?.s) || 0)
  } catch {
    r = 0
  }
  let a = 0;
  for (let l of is) {
    let u = o ? l.keyTag === o || l.keyTag === null && l.ts > n : l.ts > n;
    if (l.ts > t && u) a += Math.max(0, l.inputTokens || 0)
  }
  return Math.max(r + s, a)
}

function Io() {
  if (ar) clearTimeout(ar), ar = null;
  if (wi.length === 0) return;
  let e = wi.splice(0, wi.length);
  try {
    let t = Y(),
      n = t.query(Ow);
    t.transaction((s) => {
      for (let r of s) n.run(...r)
    })(e)
  } catch {}
}

function Po(e) {
  let t = Date.now(),
    n = Math.max(0, t - e.startedAt),
    o = Math.max(0, e.usage?.inputTokens ?? 0);
  if (is.push({
      ts: e.startedAt,
      requestedModel: e.requestedModel,
      status: e.status,
      error: e.error ?? null,
      durationMs: n,
      sessionKey: e.sessionKey ?? null,
      inputTokens: o,
      keyTag: lr,
      turnKind: e.turnKind ?? null,
      isSubagent: Boolean(e.isSubagent),
      client: e.client ?? null
    }), o > 0) {
    if (Ga += o, Promise.resolve().then(() => (Et(), {})).then(({}) => {
        if (Ki(t), typeof Z.limits.tokensUsed24h === "number") Z.limits.tokensUsed24h += o;
        let c = Z.limits.tokenLimit;
        if (typeof c === "number" && c > 0) {
          if (Math.max(Z.limits.tokensUsed24h ?? 0, cu(t)) >= c && !Z.limits.tokenCapReached) Z.limits.tokenCapReached = !0, Go("daily_token_limit_exceeded", Math.min(3600000, Math.max(1000, Hi(t) - t))), Ga = 0, Promise.resolve().then(() => (eo(), {})).then((h) => Zn(!0)).catch(() => {})
        }
      }).catch(() => {}), Ga >= jW) Ga = 0, Promise.resolve().then(() => (eo(), {})).then((r) => Zn(!0)).catch(() => {})
  }
  if (is.length > Iw) {
    let r = t - BW;
    while (is.length > 0 && (is[0].ts < r || is.length > Iw)) is.shift()
  }
  let s = [e.startedAt, e.provider, e.accountId, e.servedModel ? Xt(e.servedModel) : "", e.requestedModel, e.status, n, e.firstTokenMs ?? null, e.usage?.inputTokens ?? 0, e.usage?.cachedInputTokens ?? 0, e.usage?.outputTokens ?? 0, e.usage?.reasoningOutputTokens ?? 0, e.effort ?? null, e.error ?? null, e.client ?? null, e.sessionKey ?? null, e.ipHash ?? null, e.device ?? null, e.turnKind ?? null, e.reasoningItems ?? null, e.callCount ?? null, e.callArgsChars ?? null, e.endedIn ?? null, e.upstreamMeta ? JSON.stringify(e.upstreamMeta).slice(0, 4000) : null, e.reasoningDurationMs ?? null, lr, e.isSubagent ? 1 : 0];
  if (bt()) {
    Y().query(Ow).run(...s);
    return
  }
  if (!Ew) Ew = !0, process.on("exit", Io), process.on("beforeExit", Io), process.on("SIGTERM", Io), process.on("SIGINT", Io);
  if (wi.push(s), wi.length >= KW) Io();
  else if (!ar) {
    if (ar = setTimeout(Io, HW), typeof ar?.unref === "function") ar.unref()
  }
}
async function Kp() {
  if (zp) return zp;
  let e = new Map;
  for (let t of Object.keys(Qe)) {
    let n = await Qe[t].models().catch(() => []);
    for (let o of n) e.set(`${t}|${o.slug}`, o.displayName), e.set(`${t}|${vn(o.slug).model}`, o.displayName)
  }
  return zp = e, e
}

function Ha(e, t, n) {
  let o = Rs(n);
  if (o) return e.get(`${o.provider}|${o.wire}`) ?? o.wire;
  let s = e.get(`${t}|${n}`);
  if (s) return s;
  let r = vn(n);
  return e.get(`${r.provider}|${r.model}`) ?? n
}

function Yp() {
  let e = null;
  return (t) => {
    if (!t?.startsWith("share:")) return null;
    e ??= new Map(qp().map((o) => [o.email, o.label || o.email]));
    let n = t.slice(6);
    return e.get(n) ?? n
  }
}

function Mw(e, t) {
  let n = Math.max(60000, Math.min(bi, t - e)),
    o = n <= 93600000,
    s = o ? 30000 : 300000,
    r = Math.ceil(t / s) * s,
    a = r - Math.floor(n / s) * s;
  if (r - a > yw) {
    if (a = Math.floor(a / qn) * qn, r - a > bi) a += qn
  }
  return {
    since: a,
    until: r,
    ttl: o ? 20000 : 120000
  }
}
async function Qp(e) {
  let t = Mw(e.since, e.until ?? Date.now()),
    n = {
      since: t.since,
      until: t.until,
      provider: e.provider,
      source: e.source
    },
    o = await gi("overview", n, t.ttl),
    s = o.groups,
    r = 0,
    a = 0,
    l = 0,
    u = 0,
    c = 0,
    d = 0,
    h = 0,
    p = 0,
    f = 0,
    m = 0,
    g = 0,
    w = new Map,
    b = new Map,
    _ = new Map,
    k = {
      pool: {
        requests: 0,
        errors: 0,
        tokens: 0
      },
      share: {
        requests: 0,
        errors: 0,
        tokens: 0
      }
    };
  for (let R of s) {
    r += R.n, a += R.err, l += R.i, u += R.c, c += R.o, d += R.r, h += R.d, p += R.ft, f += R.ftn, m += R.tpsOut, g += R.tpsMs;
    let J = `${R.provider}|${R.model}`,
      M = w.get(J) ?? {
        model: R.model,
        provider: R.provider,
        requests: 0,
        errors: 0,
        input: 0,
        cached: 0,
        output: 0,
        reasoning: 0
      };
    M.requests += R.n, M.errors += R.err, M.input += R.i, M.cached += R.c, M.output += R.o, M.reasoning += R.r, w.set(J, M);
    let F = `${R.account_id??""}|${R.provider}`,
      B = b.get(F) ?? {
        accountId: R.account_id,
        provider: R.provider,
        requests: 0,
        errors: 0,
        input: 0,
        cached: 0,
        output: 0,
        ms: 0
      };
    B.requests += R.n, B.errors += R.err, B.input += R.i, B.cached += R.c, B.output += R.o, B.ms += R.d, b.set(F, B);
    let G = R.effort ?? "",
      D = _.get(G) ?? {
        effort: R.effort,
        requests: 0,
        output: 0,
        reasoning: 0
      };
    D.requests += R.n, D.output += R.o, D.reasoning += R.r, _.set(G, D);
    let le = R.account_id?.startsWith("share:") ? k.share : k.pool;
    le.requests += R.n, le.errors += R.err, le.tokens += R.i + R.o
  }
  let y = await Kp(),
    S = new Map;
  for (let R of w.values()) {
    let J = {
        ...R,
        model: Ha(y, R.provider, R.model)
      },
      M = `${J.provider}|${J.model}`,
      F = S.get(M);
    if (!F) {
      S.set(M, J);
      continue
    }
    F.requests += J.requests, F.errors += J.errors, F.input += J.input, F.cached += J.cached, F.output += J.output, F.reasoning += J.reasoning
  }
  let T = [...S.values()].sort((R, J) => J.requests - R.requests),
    v = new Map(Y().query("SELECT id, label, email FROM accounts").all().map((R) => [R.id, R])),
    x = Yp(),
    E = [...b.values()].sort((R, J) => J.requests - R.requests).slice(0, 100).map((R) => {
      let J = R.accountId ? v.get(R.accountId) : void 0,
        M = x(R.accountId);
      return {
        accountId: R.accountId,
        label: M ?? J?.label ?? null,
        email: M ? R.accountId.slice(6) : J?.email ?? null,
        provider: R.provider,
        requests: R.requests,
        input: R.input,
        cached: R.cached,
        output: R.output,
        errors: R.errors,
        avgMs: R.requests ? R.ms / R.requests : 0,
        ...M ? {
          shared: !0
        } : {}
      }
    }),
    {
      durHist: O,
      ttftHist: I
    } = o,
    W = t.until - t.since <= 2 * Hp ? 3600000 : Hp,
    L = new Map;
  for (let R of o.hourly) {
    let J = Math.floor(R.t / W) * W,
      M = L.get(J) ?? {
        t: J,
        requests: 0,
        input: 0,
        output: 0
      };
    M.requests += R.n, M.input += R.i, M.output += R.o, L.set(J, M)
  }
  return {
    range: {
      since: t.since,
      until: t.until
    },
    totals: {
      requests: r,
      errors: a,
      input: l,
      cached: u,
      output: c,
      reasoning: d,
      avgMs: r ? h / r : 0,
      avgFirstTokenMs: f ? p / f : null
    },
    prev: o.prev ? {
      requests: o.prev.n,
      errors: o.prev.err,
      input: o.prev.i,
      cached: o.prev.c,
      output: o.prev.o,
      avgMs: o.prev.d / o.prev.n
    } : null,
    latency: {
      p50: ss(O, 0.5),
      p95: ss(O, 0.95),
      p99: ss(O, 0.99),
      ttftP50: ss(I, 0.5),
      ttftP95: ss(I, 0.95),
      ttftP99: ss(I, 0.99)
    },
    tokensPerSec: g > 0 ? m / (g / 1000) : null,
    byModel: T,
    byAccount: E,
    accountsTotal: b.size,
    byEffort: [..._.values()].sort((R, J) => J.requests - R.requests),
    errorKinds: Dp(o.errors),
    sources: k,
    hourly: o.hourly.map((R) => ({
      t: R.t,
      requests: R.n,
      errors: R.err,
      input: R.i,
      output: R.o
    })),
    timeline: [...L.values()].sort((R, J) => R.t - J.t),
    bucketMs: W
  }
}
async function YW(e, t) {
  let n = Math.ceil(Date.now() / 3600000) * 3600000,
    o = await gi("models", {
      since: n - 7 * Hp,
      until: n
    }, 600000);
  return [...new Set(o.filter((s) => Ha(t, s.provider, s.m) === e).map((s) => s.m))]
}
async function uu(e = {}) {
  let t = await Kp(),
    n = {
      limit: Math.max(1, Math.min(500, e.limit ?? 100)),
      before: e.before,
      provider: e.provider,
      source: e.source,
      account: e.account,
      status: e.status,
      effort: e.effort,
      minMs: e.minMs,
      q: e.q,
      models: e.model ? await YW(e.model, t) : void 0
    },
    o = await gi("requests", n, 2000),
    s = Yp();
  return o.map((r) => {
    let a = s(r.accountId),
      {
        sessionKey: l,
        ipHash: u,
        device: c,
        error: d,
        ...h
      } = r;
    return {
      ...h,
      error: d ? re(d) : d,
      model: Ha(t, r.provider, Lt(r.model)),
      requestedModel: Ha(t, r.provider, r.requestedModel),
      accountLabel: a ?? r.accountLabel,
      ...a ? {
        shared: !0
      } : {},
      kind: rr(r.status, d),
      session: l ? l.slice(0, 8) : null,
      ip: u ? u.slice(0, 6) : null,
      device: c ? c.slice(0, 6) : null
    }
  })
}
async function QW(e = 100) {
  return uu({
    limit: e
  })
}
var qw, Iw = 25000,
  BW = 7200000,
  is, Ga = 0,
  jW = 40000000,
  Pw = 25200000,
  Gp = 86400000,
  lu = 0,
  lr = null,
  Ow = "INSERT INTO usage(ts, provider, account_id, model, requested_model, status, duration_ms, first_token_ms, input_tokens, cached_tokens, output_tokens, reasoning_tokens, effort, error, client, session_key, ip_hash, device, turn_kind, rs_items, call_count, call_args_chars, ended_in, upstream_meta, rs_ms, usage_source, is_subagent) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
  HW = 2500,
  KW = 100,
  wi, ar = null,
  Ew = !1,
  zp = null,
  bi = 7776000000,
  Hp = 86400000;
