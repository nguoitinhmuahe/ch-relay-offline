// 045-telemetry-upload.js
// role: telemetry-upload  |  bundle lines 19013-19285 (272 lines)
// require-group wrapper: var Up = ee(() => { ... })

  ct();
  ze();
  Lp();
  $a();
  mi = new Map, Fp = new Map, PW = RW, fi = new Map;
  EW = ["./worker.ts", "./stats/worker.ts", "./stats/worker.js", "./worker.js"], qW = EW;
  Sw = "file:///D:/egg-gateway/egg-gatewaydist-1.2.28/public-build/src/stats/client.ts".includes("~BUN") || "file:///D:/egg-gateway/egg-gatewaydist-1.2.28/public-build/src/stats/client.ts".includes("%7EBUN") || process.execPath.toLowerCase().endsWith("ch-relay.exe") || !1
var Rw = {};
xl(Rw, {
  aggregateTelemetrySessions: () => za,
  normalizeClientFamily: () => Bp,
  reportTelemetry: () => Zn
});

function $W(e) {
  let t = (e ?? "").trim().toLowerCase();
  if (!t) return !1;
  return t === "codex-auto-review" || t === "openai/codex-auto-review" || t.startsWith("gpt-image") || t.startsWith("dall-e") || t.endsWith("-image") || t.includes("-image-")
}

function UW(e) {
  let t = (e ?? "").trim().toLowerCase();
  return t === "guardian_classifier" || t === "guardian_reviewer"
}

function Bp(e) {
  let t = (e ?? "").trim();
  if (!t) return null;
  let n = t.split(/\s+/)[0] ?? "";
  if (!n) return null;
  let o = n.indexOf("/");
  if (o > 0) {
    let r = n.slice(0, o).replace(/[^A-Za-z0-9._-]/g, "").slice(0, 24),
      l = n.slice(o + 1).replace(/[^0-9.A-Za-z_-]/g, "").split(".").slice(0, 2).filter(Boolean).join(".").slice(0, 10);
    if (!r) return null;
    return l ? `${r}/${l}` : r
  }
  return n.replace(/[^A-Za-z0-9._-]/g, "").slice(0, 32) || null
}

function za(e, t = 1500) {
  let n = new Map,
    o = new Map;
  for (let d of e) {
    let h = typeof d.sessionKey === "string" ? d.sessionKey.trim() : "",
      p = Math.max(0, Math.round(Number(d.count) || 0));
    if (!h || p <= 0) continue;
    if ($W(d.requestedModel)) continue;
    if (Boolean(d.isSubagent) || UW(d.turnKind)) o.set(h, (o.get(h) ?? 0) + p);
    else n.set(h, (n.get(h) ?? 0) + p)
  }
  let s = 0,
    r = null,
    a = 0;
  for (let [d, h] of o)
    if (n.has(d)) n.set(d, (n.get(d) ?? 0) + h);
    else if (s += h, h > a) a = h, r = d;
  if (s > 0) {
    if (n.size > 0) {
      let d = null,
        h = -1;
      for (let [p, f] of n)
        if (f > h) h = f, d = p;
      if (d) n.set(d, (n.get(d) ?? 0) + s)
    } else if (r) n.set(r, s)
  }
  let l = [...n.entries()].sort((d, h) => h[1] - d[1]),
    u = {},
    c = Math.max(1, t);
  for (let d = 0; d < l.length && d < c; d++) {
    let [h, p] = l[d];
    u[h] = p
  }
  return {
    sessions: u,
    sessionCount: n.size
  }
}
async function Zn(e = !1, t) {
  if (process.env.CH_TELEMETRY === "0") return;
  let n = (t ?? $e() ?? "").trim(),
    o = Ot();
  if (!n || !o) return;
  let s = iu(n),
    r = s ? `${ir}:${s}` : ir,
    a = Number(De(r, 0)) || Number(De(ir, 0)) || 0,
    l = Date.now();
  if (!e && l - a < Cw) return;
  let u = yi(l),
    c = au(l),
    d = a > 0 && a < u ? u : a,
    h = d > 0 && l > d ? l - d : Math.min(l - d, 3600000),
    p = () => {
      if (String(De(r, "")) === String(l)) je(r, d);
      if (r !== ir && String(De(ir, "")) === String(l)) je(ir, d)
    };
  try {
    let f = Number(De(r, 0)) || 0;
    if (!e && l - f < Cw) return;
    je(r, l), je(ir, l), Io();
    let m = s ? Y().query(`SELECT requested_model m, status s, error e, COUNT(*) n, AVG(duration_ms) d, COALESCE(SUM(input_tokens), 0) inp
             FROM usage WHERE ts > ? AND (usage_source = ? OR (usage_source IS NULL AND ts > ?)) GROUP BY m, s, e`).all(d, s, Math.max(d, c)) : Y().query(`SELECT requested_model m, status s, error e, COUNT(*) n, AVG(duration_ms) d, COALESCE(SUM(input_tokens), 0) inp
             FROM usage WHERE ts > ? GROUP BY m, s, e`).all(d),
      g = {},
      w = 0;
    try {
      let M;
      try {
        M = (s ? Y().query(`SELECT session_key sk, requested_model m, turn_kind tk, COALESCE(is_subagent, 0) sub, COUNT(*) n FROM usage
                 WHERE ts > ? AND (usage_source = ? OR (usage_source IS NULL AND ts > ?)) AND session_key IS NOT NULL AND session_key != ''
                 GROUP BY sk, m, tk, sub`).all(d, s, Math.max(d, c)) : Y().query(`SELECT session_key sk, requested_model m, turn_kind tk, COALESCE(is_subagent, 0) sub, COUNT(*) n FROM usage
                 WHERE ts > ? AND session_key IS NOT NULL AND session_key != ''
                 GROUP BY sk, m, tk, sub`).all(d)).map((G) => ({
          sessionKey: G.sk,
          requestedModel: G.m,
          turnKind: G.tk,
          isSubagent: G.sub,
          count: G.n
        }))
      } catch {
        M = (s ? Y().query(`SELECT session_key sk, requested_model m, turn_kind tk, COUNT(*) n FROM usage
                 WHERE ts > ? AND (usage_source = ? OR (usage_source IS NULL AND ts > ?)) AND session_key IS NOT NULL AND session_key != ''
                 GROUP BY sk, m, tk`).all(d, s, Math.max(d, c)) : Y().query(`SELECT session_key sk, requested_model m, turn_kind tk, COUNT(*) n FROM usage
                 WHERE ts > ? AND session_key IS NOT NULL AND session_key != ''
                 GROUP BY sk, m, tk`).all(d)).map((G) => ({
          sessionKey: G.sk,
          requestedModel: G.m,
          turnKind: G.tk,
          isSubagent: 0,
          count: G.n
        }))
      }
      let F = za(M, 1500);
      g = F.sessions, w = F.sessionCount
    } catch {
      g = {}, w = 0
    }
    let b = 0,
      _ = 0,
      k = 0,
      y = 0,
      S = {},
      T = {},
      v = {},
      x = new Map;
    try {
      let M = s ? Y().query(`SELECT client c, COUNT(*) n FROM usage
               WHERE ts > ? AND (usage_source = ? OR (usage_source IS NULL AND ts > ?)) AND client IS NOT NULL AND client != ''
               GROUP BY c ORDER BY n DESC LIMIT 20`).all(d, s, Math.max(d, c)) : Y().query(`SELECT client c, COUNT(*) n FROM usage
               WHERE ts > ? AND client IS NOT NULL AND client != ''
               GROUP BY c ORDER BY n DESC LIMIT 20`).all(d);
      for (let F of M) {
        let B = Bp(F.c);
        if (B) x.set(B, (x.get(B) ?? 0) + F.n)
      }
    } catch {}
    for (let M of m) {
      b += M.n, k += (M.d ?? 0) * M.n, y += Math.max(0, Number(M.inp) || 0), S[M.m || "?"] = (S[M.m || "?"] ?? 0) + M.n, T[String(M.s)] = (T[String(M.s)] ?? 0) + M.n;
      let F = rr(M.s, M.e);
      if (F !== "ok") _ += M.n, v[F] = (v[F] ?? 0) + M.n
    }
    let E = jp(d, s);
    if (E.length > b) {
      b = 0, _ = 0, k = 0, y = 0;
      for (let B of Object.keys(S)) delete S[B];
      for (let B of Object.keys(T)) delete T[B];
      for (let B of Object.keys(v)) delete v[B];
      x.clear();
      let M = [];
      for (let B of E) {
        b++, k += B.durationMs, y += Math.max(0, B.inputTokens || 0), S[B.requestedModel || "?"] = (S[B.requestedModel || "?"] ?? 0) + 1, T[String(B.status)] = (T[String(B.status)] ?? 0) + 1;
        let G = rr(B.status, B.error);
        if (G !== "ok") _++, v[G] = (v[G] ?? 0) + 1;
        let D = Bp(B.client);
        if (D) x.set(D, (x.get(D) ?? 0) + 1);
        if (B.sessionKey) M.push({
          sessionKey: B.sessionKey,
          requestedModel: B.requestedModel,
          turnKind: B.turnKind,
          isSubagent: B.isSubagent,
          count: 1
        })
      }
      let F = za(M, 1500);
      if (M.length > 0) w = F.sessionCount, g = F.sessions;
      else w = 0, g = {}
    }
    let O = {};
    for (let [M, F] of [...x.entries()].sort((B, G) => G[1] - B[1]).slice(0, 6)) O[M] = F;
    let I;
    try {
      await Promise.resolve().then(() => xo());
      let B = Nc(24).accounts[0],
        G = Y().query(`SELECT
           SUM(CASE WHEN (cached_tokens IS NULL OR cached_tokens = 0) AND input_tokens >= 15000 AND call_count >= 1 AND (reasoning_tokens IS NULL OR reasoning_tokens = 0) AND (rs_items IS NULL OR rs_items = 0) THEN 1 ELSE 0 END) AS t1_msg,
           SUM(CASE WHEN (cached_tokens IS NULL OR cached_tokens = 0) AND input_tokens >= 15000 AND call_count >= 1 AND (reasoning_tokens > 0 OR rs_items > 0) THEN 1 ELSE 0 END) AS t1_rs,
           MAX(CASE WHEN turn_kind = 'code_exec' THEN call_args_chars ELSE 0 END) AS max_write,
           SUM(CASE WHEN turn_kind = 'code_exec' AND call_args_chars >= 50000 THEN 1 ELSE 0 END) AS writes_50k,
           SUM(CASE WHEN turn_kind = 'code_exec' AND call_args_chars >= 20000 AND call_args_chars < 48000 THEN 1 ELSE 0 END) AS writes_20_48k
         FROM usage WHERE ts > ? AND status = 200`).get(d);
      I = {
        verdict: B?.pool?.verdict ?? "unknown",
        cohort: B?.pool?.cohort ?? null,
        p50Chars: B?.pool?.p50Chars ?? 0,
        maxChars: B?.pool?.maxChars ?? 0,
        samples: B?.pool?.samples ?? 0,
        stale: B?.pool?.stale ?? !1,
        accVerdict: B?.verdict ?? "insufficient",
        plan: B?.plan ?? null,
        shortPct: B?.shortPct ?? null,
        weeklyPct: B?.weeklyPct ?? null,
        probePool: B?.lastProbe?.pool ?? null,
        probeTurn1: B?.lastProbe?.turn1FirstItem ?? null,
        probeEncKB: B?.lastProbe?.encKB ?? null,
        probeAt: B?.lastProbe?.ts ?? null,
        winTurn1Msg: Number(G?.t1_msg ?? 0),
        winTurn1Rs: Number(G?.t1_rs ?? 0),
        winMaxWrite: Number(G?.max_write ?? 0),
        winWrites50k: Number(G?.writes_50k ?? 0),
        winWrites20to48k: Number(G?.writes_20_48k ?? 0),
        ...Object.keys(O).length > 0 ? {
          clients: O
        } : {}
      }
    } catch {
      I = Object.keys(O).length > 0 ? {
        clients: O
      } : void 0
    }
    let W = Ut(),
      L = Cm(),
      R = {
        "content-type": "application/json",
        authorization: `Bearer ${n}`,
        ...L ? {
          "x-ch-wt": L,
          ...Rm("tel", n, W)
        } : {}
      },
      J = await Oe(`${o}/v1/telemetry`, {
        method: "POST",
        headers: R,
        body: JSON.stringify({
          license: n,
          device: W,
          platform: "win32",
          appVersion: st,
          at: l,
          spanMs: h,
          requests: b,
          errors: _,
          inputTokens: y,
          avgMs: b ? Math.round(k / b) : 0,
          models: S,
          statuses: T,
          kinds: v,
          sessions: g,
          sessionCount: w,
          ...I ? {
            pool: I
          } : {}
        }),
        signal: AbortSignal.timeout(8000)
      });
    if (!J.ok) p(), C.info(`telemetry upload status=${J.status}`)
  } catch (f) {
    p(), C.info(`telemetry upload failed: ${f instanceof Error?f.message:f}`)
  }
}
var ir = "telemetry_last_at",
  Cw = 900000;
