// 043-sql-label-translate-2.js
// role: sql-label-translate-2  |  bundle lines 18740-18882 (142 lines)
// require-group wrapper: var Np = ee(() => { ... })

  ru();
  $a()

function WW(e, t) {
  let n = e.query(`SELECT id, ts, provider, requested_model AS requestedModel, status, duration_ms AS durationMs, first_token_ms AS firstTokenMs,
      input_tokens AS input, cached_tokens AS cached, output_tokens AS output, reasoning_tokens AS reasoning, effort, error,
      client, session_key AS sessionKey, ip_hash AS ipHash, device
     FROM usage WHERE ts BETWEEN ? AND ? AND account_id = ? ORDER BY ts`).iterate(t.since, t.until, t.account),
    o = {
      n: 0,
      err: 0,
      i: 0,
      c: 0,
      o: 0,
      r: 0,
      d: 0,
      ft: 0,
      ftn: 0
    },
    s = new Map,
    r = new Map,
    a = new Map,
    l = new Map,
    u = new Map,
    c = new Map,
    d = new Map,
    h = new Set,
    p = new Set,
    f = new Set,
    m = new Set,
    g = null,
    w = null,
    b = [],
    _ = su;
  for (let y of n) {
    let S = y.status >= 400 || !!y.error;
    if (o.n++, S) o.err++;
    if (o.i += y.input, o.c += y.cached, o.o += y.output, o.r += y.reasoning, o.d += y.durationMs, y.firstTokenMs != null) o.ft += y.firstTokenMs, o.ftn++;
    let T = Math.floor(y.ts / qn) * qn,
      v = s.get(T) ?? {
        t: T,
        n: 0,
        err: 0,
        i: 0,
        o: 0
      };
    if (v.n++, S) v.err++;
    v.i += y.input, v.o += y.output, s.set(T, v);
    let x = r.get(y.requestedModel) ?? {
      model: y.requestedModel,
      n: 0,
      err: 0,
      i: 0,
      o: 0
    };
    if (x.n++, S) x.err++;
    x.i += y.input, x.o += y.output, r.set(y.requestedModel, x);
    let E = y.effort ?? "",
      O = a.get(E) ?? {
        effort: y.effort,
        n: 0,
        o: 0,
        r: 0
      };
    if (O.n++, O.o += y.output, O.r += y.reasoning, a.set(E, O), S) {
      let I = y.error ? y.error.slice(0, 120) : null,
        W = `${y.status}|${I}`,
        L = l.get(W) ?? {
          status: y.status,
          e: I,
          n: 0
        };
      L.n++, l.set(W, L)
    } else if (u.set(_(y.durationMs), (u.get(_(y.durationMs)) ?? 0) + 1), y.firstTokenMs != null) c.set(_(y.firstTokenMs), (c.get(_(y.firstTokenMs)) ?? 0) + 1);
    if (y.client) d.set(y.client, (d.get(y.client) ?? 0) + 1);
    if (y.sessionKey && h.size < 20000) h.add(y.sessionKey);
    if (y.ipHash && p.size < 1000) p.add(y.ipHash);
    if (y.device && f.size < 1000) f.add(y.device);
    if (m.add(Math.floor((y.ts + t.tzOffsetMs) / vW)), g === null || y.ts < g) g = y.ts;
    if (w === null || y.ts > w) w = y.ts;
    if (b.push(y), b.length > 50) b.shift()
  }
  let k = (y) => [...y].map(([S, T]) => ({
    b: S,
    c: T
  }));
  return {
    totals: o,
    hourly: [...s.values()].sort((y, S) => y.t - S.t),
    byModel: [...r.values()].sort((y, S) => S.n - y.n).slice(0, 12),
    byEffort: [...a.values()].sort((y, S) => S.n - y.n),
    errors: [...l.values()].sort((y, S) => S.n - y.n).slice(0, 40),
    durHist: k(u),
    ttftHist: k(c),
    clients: [...d].map(([y, S]) => ({
      client: y,
      n: S
    })).sort((y, S) => S.n - y.n).slice(0, 5),
    sessions: h.size,
    ips: p.size,
    devices: f.size,
    activeDays: m.size,
    firstAt: g,
    lastAt: w,
    recent: b.reverse()
  }
}

function TW(e, t) {
  let n = e.query("SELECT max(id) AS m FROM usage").get().m ?? 0,
    o = ["u.id > ?"],
    s = [n - _W];
  if (t.before !== void 0) o.push("u.id < ?"), s.push(t.before);
  if (t.provider) o.push("u.provider = ?"), s.push(t.provider);
  if (t.source === "share") o.push("u.account_id LIKE 'share:%'");
  else if (t.source === "pool") o.push("(u.account_id IS NULL OR u.account_id NOT LIKE 'share:%')");
  if (t.account) o.push("u.account_id = ?"), s.push(t.account);
  if (t.status === "err") o.push("(u.status >= 400 OR (u.error IS NOT NULL AND u.error != ''))");
  else if (t.status === "ok") o.push("(u.status < 400 AND (u.error IS NULL OR u.error = ''))");
  if (t.models)
    if (t.models.length === 0) o.push("0");
    else o.push(`u.requested_model IN (${t.models.map(()=>"?").join(",")})`), s.push(...t.models);
  if (t.effort)
    if (t.effort === "none") o.push("u.effort IS NULL");
    else o.push("u.effort = ?"), s.push(t.effort);
  if (t.minMs !== void 0) o.push("u.duration_ms >= ?"), s.push(t.minMs);
  if (t.q) o.push("u.error LIKE ? ESCAPE '\\'"), s.push(`%${SW(t.q)}%`);
  return s.push(t.limit), e.query(`SELECT u.id, u.ts, u.provider, u.account_id AS accountId, a.label AS accountLabel, u.model, u.requested_model AS requestedModel,
      u.status, u.duration_ms AS durationMs, u.first_token_ms AS firstTokenMs, u.input_tokens AS input, u.cached_tokens AS cached,
      u.output_tokens AS output, u.reasoning_tokens AS reasoning, u.rs_ms AS reasoningMs, u.effort, u.error, u.client, u.session_key AS sessionKey, u.ip_hash AS ipHash, u.device
     FROM usage u LEFT JOIN accounts a ON a.id = u.account_id WHERE ${o.join(" AND ")} ORDER BY u.id DESC LIMIT ?`).all(...s)
}

function vw(e, t, n) {
  let o = AW[t];
  return o(e, n)
}
var vW = 86400000,
  _W = 2000000,
  SW = (e) => e.replace(/[\\%_]/g, (t) => `\\${t}`),
  AW;
