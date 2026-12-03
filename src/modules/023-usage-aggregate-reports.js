// 023-usage-aggregate-reports.js
// role: usage-aggregate-reports  |  bundle lines 12901-14329 (1428 lines)
// require-group wrapper: var ko = ee(() => { ... })

  Jo();
  Et();
  C0 = /\x1b\[[0-9;?]*[ -/]*[@-~]|\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)|\x1b[@-Z\\-_]|\r/g, R0 = /\n{3,}/g;
  I0 = new Set(["send_message", "followup_task", "interrupt_agent", "list_agents", "wait_agent", "spawn_agent", "resume_agent", "close_agent"]);
  ug = ["none", "minimal", "low", "medium", "high", "xhigh", "max", "ultra"]

function _g(e, t) {
  let n = e.filter((m) => m.fromProbe || m.cohort ? m.chars > 0 || !!m.cohort : m.chars >= cp).sort((m, g) => m.at - g.at),
    o = n.length ? n[n.length - 1].at : 0,
    s = n.filter((m) => t - m.at <= Zr).slice(-E0),
    r = n.length > 0 && s.length === 0,
    a = s.length ? Math.max(...s.map((m) => m.chars)) : n.length ? Math.max(...n.map((m) => m.chars)) : 0;
  if (s.length === 0) {
    let m = n.length ? n[n.length - 1] : void 0;
    return {
      verdict: "unknown",
      p50Chars: 0,
      maxChars: a,
      samples: 0,
      lastAt: o,
      stale: r,
      ...m?.cohort ? {
        cohort: m.cohort
      } : {}
    }
  }
  let l = [...s.map((m) => m.chars)].sort((m, g) => m - g),
    u = l[Math.floor(l.length * 0.5)],
    c = s[s.length - 1];
  if (c.cohort === "good" || c.cohort === "bad") return {
    verdict: c.cohort,
    p50Chars: u,
    maxChars: a,
    samples: s.length,
    lastAt: o,
    stale: r,
    cohort: c.cohort
  };
  if ([...s].reverse().find((m) => m.cohort === "good" || m.cohort === "bad")?.cohort === "good" && c.chars < In && !c.fromProbe) return {
    verdict: "good",
    p50Chars: u,
    maxChars: a,
    samples: s.length,
    lastAt: o,
    stale: r,
    cohort: "good"
  };
  let h = c.chars,
    p = s.length > 1 ? s[s.length - 2].chars : null;
  return {
    verdict: h >= In || h >= ti && u >= In ? "good" : h < ti && (c.fromProbe || p !== null && p < ti) ? "bad" : "flat",
    p50Chars: u,
    maxChars: a,
    samples: s.length,
    lastAt: o,
    stale: r
  }
}

function Sa(e) {
  return e === "good" ? 3 : e === "unknown" ? 2 : e === "flat" ? 1 : 0
}

function Dc() {
  try {
    let e = Wg();
    if (!vt.existsSync(e)) return {};
    let t = JSON.parse(vt.readFileSync(e, "utf8")),
      n = {};
    for (let [o, s] of Object.entries(t))
      if (s && typeof s === "object") {
        if (s.turn1FirstItem === "reasoning" && (s.encKB ?? 0) === 0 && (s.reasoningItems ?? 0) === 0) continue;
        n[(s.email || o).toLowerCase()] = s
      } return n
  } catch {
    return {}
  }
}

function q0(e) {
  try {
    let t = Dc();
    t[e.email.toLowerCase()] = e, vt.writeFileSync(Wg(), JSON.stringify(t, null, 2)), ei = null
  } catch {}
}

function Sg() {
  try {
    if (process.env.CH_LOCAL_POOL !== "0") {
      let l = Y(),
        u = Date.now(),
        c = l.query(`SELECT id, email, credential, meta FROM accounts
         WHERE provider = 'chatgpt' AND enabled = 1 AND status != 'needs_reauth'
           AND json_extract(meta, '$.tenant') IS NULL
         ORDER BY priority DESC, created_at ASC`).all();
      for (let d of c) {
        if (l.query("SELECT 1 FROM cooldowns WHERE account_id = ? AND until > ? LIMIT 1").get(d.id, u)) continue;
        try {
          let p = JSON.parse(Lt(d.credential)),
            f = d.meta ? JSON.parse(d.meta) : {};
          if (typeof p?.accessToken === "string" && p.accessToken) return {
            email: d.email ?? null,
            token: p.accessToken,
            refreshToken: p.refreshToken ?? null,
            accountId: p.chatgptAccountId ?? null,
            plan: typeof f?.plan === "string" ? f.plan.toLowerCase() : null
          }
        } catch {}
      }
    }
    let e = Mc.join(vg.homedir(), ".codex", "auth.json");
    if (!vt.existsSync(e)) return {
      email: null,
      token: null,
      refreshToken: null,
      accountId: null,
      plan: null
    };
    let t = JSON.parse(vt.readFileSync(e, "utf8")),
      n = t?.tokens?.access_token || t?.OPENAI_API_KEY || null,
      o = t?.tokens?.refresh_token || null,
      s = t?.tokens?.account_id || null,
      r = null,
      a = null;
    if (n && n.includes(".")) {
      let l = n.split(".")[1],
        u = l + "=".repeat((4 - l.length % 4) % 4),
        c = JSON.parse(Buffer.from(u, "base64url").toString("utf8"));
      r = c?.["https://api.openai.com/profile"]?.email ?? null;
      let d = c?.["https://api.openai.com/auth"];
      s = s || d?.chatgpt_account_id || null, a = typeof d?.chatgpt_plan_type === "string" ? d.chatgpt_plan_type.toLowerCase() : null
    }
    return {
      email: r,
      token: n,
      refreshToken: o,
      accountId: s,
      plan: a
    }
  } catch {
    return {
      email: null,
      token: null,
      refreshToken: null,
      accountId: null,
      plan: null
    }
  }
}

function Nc(e = 24) {
  let t = Date.now(),
    n = e > 0 ? t - e * 3600000 : 0,
    o = Y(),
    s = Dc(),
    r = Sg(),
    a = new Map;
  if (r.email && r.plan) a.set(r.email.toLowerCase(), {
    plan: r.plan,
    shortPct: null,
    weeklyPct: null
  });
  try {
    let T = o.query("SELECT email, plan, short_percent, weekly_percent FROM share_quota").all();
    for (let v of T) a.set(v.email.toLowerCase(), {
      plan: v.plan || a.get(v.email.toLowerCase())?.plan || "plus",
      shortPct: v.short_percent,
      weeklyPct: v.weekly_percent
    })
  } catch {}
  let l = new Map,
    u = (T) => {
      let v = T.toLowerCase(),
        x = l.get(v);
      if (!x) x = {
        firstAt: t,
        lastAt: 0,
        totalTurns: 0,
        codingTurns: 0,
        uiAuxTurns: 0,
        telemetryCodingTurns: 0,
        zeroRsTurns: 0,
        telemetryRows: 0,
        ttfbs: [],
        codingOuts: [],
        turn1Bytes: [],
        codingRsBytes: [],
        demandingRsBytes: [],
        rsRates: [],
        convergeCalls: 0,
        convergeTotal: 0,
        noCallLongRs: 0,
        callArgsArr: [],
        writeSamples: [],
        lastReasoningAt: 0
      }, l.set(v, x);
      return x
    };
  if (r.email && r.email.includes("@")) {
    let T = u(r.email);
    if (T.lastAt === 0) T.lastAt = t
  }
  let c = new Map;
  try {
    let T = o.query("SELECT id, email, meta FROM accounts WHERE email IS NOT NULL").all();
    for (let v of T)
      if (v.id && v.email && v.email.includes("@")) {
        let x = v.email.toLowerCase();
        if (c.set(v.id, x), !a.has(x) && v.meta) try {
          let E = JSON.parse(v.meta);
          if (typeof E?.plan === "string") a.set(x, {
            plan: E.plan,
            shortPct: null,
            weeklyPct: null
          })
        } catch {}
      }
  } catch {}
  let d = new Map;
  try {
    let T = o.query(`SELECT account_id, requested_model, effort, input_tokens, cached_tokens, output_tokens, reasoning_tokens, first_token_ms, session_key, turn_kind,
              rs_items, call_count, call_args_chars, ended_in, ts
       FROM usage WHERE status = 200 AND ts > ? ORDER BY ts ASC`).iterate(n),
      v = new Set;
    for (let x of T) {
      if (!x.account_id) continue;
      let O = (c.get(x.account_id) ?? (x.account_id.includes(":") ? x.account_id.split(":", 2)[1] : x.account_id)).toLowerCase();
      if (!O.includes("@")) continue;
      let I = u(O);
      I.totalTurns++, I.firstAt = Math.min(I.firstAt, x.ts), I.lastAt = Math.max(I.lastAt, x.ts);
      let W = x.effort === "high" || x.effort === "xhigh" || x.effort === "max",
        L = (x.requested_model ?? "").includes("luna") || (x.requested_model ?? "").includes("terra");
      if (!W || L) {
        I.uiAuxTurns++;
        continue
      }
      if (x.first_token_ms && x.first_token_ms > 0) I.ttfbs.push(x.first_token_ms);
      let R = x.session_key || `${O}#default`,
        J = !v.has(R);
      if (v.add(R), x.session_key && (x.requested_model ?? "").includes("astra")) {
        let B = d.get(x.session_key);
        if (!B) {
          let G = x.cached_tokens === 0 && x.input_tokens >= 18000 && x.input_tokens <= 50000;
          B = {
            email: O,
            firstAt: x.ts,
            lastAt: x.ts,
            coldStartKind: G ? x.turn_kind ?? null : null,
            coldStartRsTokens: G ? x.reasoning_tokens || 0 : -1,
            coldStartArgs: G ? x.call_args_chars || 0 : 0,
            codeExecCount: 0,
            substantialExecCount: 0,
            maxExecChars: 0
          }, d.set(x.session_key, B)
        }
        if (B.lastAt = Math.max(B.lastAt, x.ts), x.turn_kind === "code_exec") {
          B.codeExecCount++;
          let G = x.call_args_chars || 0;
          if (G >= 1800) B.substantialExecCount++;
          if (G > B.maxExecChars) B.maxExecChars = G
        }
      }
      let M = x.turn_kind !== null && x.turn_kind !== void 0;
      if (M) I.telemetryRows++;
      let F = M ? x.turn_kind === "plan_turn1" || x.turn_kind === "code_exec" : J || x.output_tokens >= 180;
      if (M && x.turn_kind === "ui_aux") {
        I.uiAuxTurns++;
        continue
      }
      if (!F) I.uiAuxTurns++;
      else {
        I.codingTurns++, I.codingOuts.push(x.output_tokens || 0);
        let B = M && x.turn_kind === "plan_turn1" || !M && J || x.output_tokens >= 1500;
        if (M) {
          if (I.telemetryCodingTurns++, x.reasoning_tokens >= 150) {
            let G = x.reasoning_tokens * 4;
            if (I.codingRsBytes.push(G), I.lastReasoningAt = Math.max(I.lastReasoningAt, x.ts), B) I.demandingRsBytes.push(G);
            if (x.turn_kind === "plan_turn1") I.turn1Bytes.push(G)
          } else I.zeroRsTurns++;
          if (x.ended_in !== null && x.ended_in !== void 0) {
            if (I.convergeTotal++, x.ended_in === "call") I.convergeCalls++;
            if ((x.call_count ?? 0) === 0 && x.reasoning_tokens * 4 >= 8000) I.noCallLongRs++
          }
          if (x.call_args_chars !== null && x.call_args_chars !== void 0) {
            if (I.callArgsArr.push(x.call_args_chars), x.turn_kind === "code_exec" && x.call_args_chars >= cp && (x.requested_model ?? "").includes("astra")) I.writeSamples.push({
              chars: x.call_args_chars,
              at: x.ts
            })
          }
        }
      }
      if (!M && x.reasoning_tokens && x.reasoning_tokens >= 250) {
        let B = x.reasoning_tokens * 4;
        if (I.lastReasoningAt = Math.max(I.lastReasoningAt, x.ts), J) I.turn1Bytes.push(B), I.demandingRsBytes.push(B);
        if (J || x.output_tokens >= 150) I.codingRsBytes.push(B);
        if (x.output_tokens >= 1500) I.demandingRsBytes.push(B)
      }
    }
  } catch {}
  for (let T of d.values()) {
    let v = l.get(T.email);
    if (!v) continue;
    if (T.substantialExecCount >= 6) v.writeSamples.push({
      chars: Math.max(T.maxExecChars, In),
      at: T.lastAt,
      cohort: "good"
    });
    else if (T.coldStartKind === "code_exec" && T.coldStartRsTokens === 0 && T.coldStartArgs >= 150) v.writeSamples.push({
      chars: Math.max(T.maxExecChars, In),
      at: T.lastAt,
      cohort: "good"
    });
    else if (T.coldStartKind === "plan_turn1" && T.coldStartRsTokens >= 500 && T.codeExecCount >= 1 && T.substantialExecCount <= 2 && T.maxExecChars >= 8000 && T.maxExecChars < ti) v.writeSamples.push({
      chars: T.maxExecChars,
      at: T.lastAt,
      cohort: "bad"
    })
  }
  let h = new Set([...l.entries()].filter(([, T]) => T.telemetryRows > 0).map(([T]) => T)),
    p = new Map,
    f = ["input", "audit"].join(""),
    m = new RegExp("(?:(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d+Z)\\s+)?INFO " + f + ' (\\{.*"stage":"done".*\\})'),
    g = ["agent.out.log.pre-ws", "agent.out.log.pre-cont", "agent.out.log"],
    w = new RegExp("INFO " + f + ' \\{"id":"([^"]+)".*?"stage":"before".*?"reasoning_json_bytes":(\\d+).*?"reasoning_items":(\\d+)'),
    b = /INFO share item: (\S+) name=(\S*)/,
    _ = /INFO share autocut how=(\S+) segs=\d+ delivered=(\d+) model=(\S+)(?: rs_chars=(\d+) rs_ms=(\d+) kind=(\S+))?/,
    k = /(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d+Z)\s+INFO share 200 (\S+) user=(\S+) (\d+)ms ttfb=(\d+)ms cut=(\S+) in=(\d+) cached=(\d+) out=(\d+)/;
  for (let T of g) {
    let v = Mc.join(Ue, T);
    if (!vt.existsSync(v)) continue;
    let x = "";
    try {
      let L = vt.statSync(v).size;
      if (L <= Ec) x = vt.readFileSync(v, "utf8");
      else {
        let R = vt.openSync(v, "r");
        try {
          let J = Buffer.alloc(Ec);
          vt.readSync(R, J, 0, Ec, L - Ec), x = J.toString("utf8");
          let M = x.indexOf(`
`);
          if (M >= 0) x = x.slice(M + 1)
        } finally {
          vt.closeSync(R)
        }
      }
    } catch {
      continue
    }
    let E = null,
      O = null,
      I = null,
      W = new Map;
    for (let L of x.split(`
`)) {
      let R = m.exec(L);
      if (R) {
        try {
          let G = R[1] ? Date.parse(R[1]) : NaN;
          if (n > 0 && Number.isFinite(G) && G < n) continue;
          let D = JSON.parse(R[2]),
            le = typeof D.email === "string" ? D.email.toLowerCase() : "";
          if (le.includes("@")) {
            let z = u(le);
            if (Number.isFinite(G)) z.firstAt = Math.min(z.firstAt, G), z.lastAt = Math.max(z.lastAt, G);
            if (!h.has(le)) {
              let V = typeof D.turn_kind === "string" ? D.turn_kind : "other",
                X = typeof D.rs_chars === "number" ? D.rs_chars : 0,
                U = typeof D.output_tokens === "number" ? D.output_tokens : 0;
              if (V === "ui_aux") z.uiAuxTurns++;
              else if (V === "plan_turn1" || V === "code_exec") {
                if (z.telemetryCodingTurns++, z.codingOuts.push(U), X >= 600) {
                  if (z.codingRsBytes.push(X), Number.isFinite(G)) z.lastReasoningAt = Math.max(z.lastReasoningAt, G);
                  if (V === "plan_turn1" || U >= 1500) z.demandingRsBytes.push(X);
                  if (V === "plan_turn1") z.turn1Bytes.push(X)
                } else z.zeroRsTurns++;
                let ke = typeof D.ended_in === "string" ? D.ended_in : null;
                if (ke !== null) {
                  if (z.convergeTotal++, ke === "call") z.convergeCalls++;
                  if ((typeof D.call_count === "number" ? D.call_count : 0) === 0 && X >= 8000) z.noCallLongRs++
                }
                if (typeof D.call_args_chars === "number") {
                  if (z.callArgsArr.push(D.call_args_chars), V === "code_exec" && D.call_args_chars >= cp) {
                    let fe = typeof D.ts === "number" ? D.ts : Number.isFinite(G) ? G : 0;
                    if (fe > 0) z.writeSamples.push({
                      chars: D.call_args_chars,
                      at: fe
                    })
                  }
                }
              }
            }
            let P = typeof D.rs_ms === "number" ? D.rs_ms : 0,
              A = typeof D.rs_chars === "number" ? D.rs_chars : 0;
            if (P > 200 && A > 0) z.rsRates.push(Math.round(A / (P / 1000)))
          }
        } catch {}
        continue
      }
      let J = w.exec(L);
      if (J) {
        E = {
          rsBytes: Number(J[2]),
          rsItems: Number(J[3])
        }, O = null, I = null;
        continue
      }
      let M = b.exec(L);
      if (M) {
        O = {
          type: M[1],
          name: M[2] || ""
        };
        continue
      }
      let F = _.exec(L);
      if (F && F[4]) {
        I = {
          rsChars: Number(F[4]),
          rsMs: Number(F[5] || 0),
          kind: F[6] || "other"
        };
        continue
      }
      let B = k.exec(L);
      if (B) {
        let G = Date.parse(B[1]);
        if (n > 0 && Number.isFinite(G) && G < n) {
          E = null, O = null, I = null;
          continue
        }
        let D = B[2],
          le = B[3].toLowerCase(),
          z = B[6],
          P = Number(B[9]),
          A = u(le);
        if (I && I.rsMs > 200 && I.rsChars > 0) {
          if (A.rsRates.push(Math.round(I.rsChars / (I.rsMs / 1000))), Number.isFinite(G) && I.rsChars >= 600) A.lastReasoningAt = Math.max(A.lastReasoningAt, G)
        }
        if (!h.has(le) && E && !D.includes("luna") && !D.includes("terra")) {
          let {
            rsBytes: V,
            rsItems: X
          } = E, U = W.get(le), ke = p.get(le) ?? {
            turn1: [],
            rs: [],
            dem: []
          };
          if (X === 1 && (!U || U.rsItems === 0 || V < U.rsBytes)) ke.turn1.push(V), ke.rs.push(V), ke.dem.push(V);
          else if (U && X > U.rsItems && V > U.rsBytes) {
            let Be = Math.round((V - U.rsBytes) / (X - U.rsItems));
            if (!U.lastWasUi) {
              if (ke.rs.push(Be), P >= 1500) ke.dem.push(Be)
            }
          }
          p.set(le, ke);
          let fe = O?.name === "js" || O?.name === "wait" || O?.name === "sleep" || z === "argpad" && P < 220;
          W.set(le, {
            rsBytes: V,
            rsItems: X,
            lastWasUi: fe
          })
        }
        E = null, O = null, I = null
      }
    }
  }
  for (let [T, v] of p) {
    let x = u(T);
    if (x.telemetryRows > 0 || x.codingRsBytes.length > 0) continue;
    x.turn1Bytes.push(...v.turn1), x.codingRsBytes.push(...v.rs), x.demandingRsBytes.push(...v.dem)
  }
  for (let [T, v] of Object.entries(s)) {
    if (!v || n > 0 && v.ts < n) continue;
    if (!T.includes("@")) continue;
    let x = u(T);
    x.firstAt = Math.min(x.firstAt, v.ts), x.lastAt = Math.max(x.lastAt, v.ts)
  }
  let y = [];
  for (let [T, v] of l.entries()) {
    let x = a.get(T) ?? {
        plan: "plus",
        shortPct: null,
        weeklyPct: null
      },
      E = [...v.codingOuts].sort((Te, Ge) => Te - Ge),
      O = E.length ? Math.round(E.reduce((Te, Ge) => Te + Ge, 0) / E.length) : 0,
      I = E.length ? E[E.length - 1] : 0,
      W = E.length ? E[Math.min(E.length - 1, Math.floor(E.length * 0.9))] : 0,
      L = E.filter((Te) => Te >= 4500).length,
      R = v.ttfbs.length ? Math.round(v.ttfbs.reduce((Te, Ge) => Te + Ge, 0) / v.ttfbs.length) : 0,
      J = v.turn1Bytes.length ? Math.round(v.turn1Bytes[v.turn1Bytes.length - 1] / 1024 * 10) / 10 : 0,
      M = [...v.codingRsBytes].sort((Te, Ge) => Te - Ge),
      F = [...v.demandingRsBytes].sort((Te, Ge) => Te - Ge),
      B = M.length ? Math.round(M[Math.floor(M.length * 0.5)] / 1024 * 10) / 10 : 0,
      G = M.length ? Math.round(M.reduce((Te, Ge) => Te + Ge, 0) / M.length / 1024 * 10) / 10 : 0,
      D = M.length ? Math.round(M[M.length - 1] / 1024 * 10) / 10 : 0,
      le = v.codingRsBytes.slice(-12),
      z = le.filter((Te) => Te < 2400).length,
      P = le.length ? Math.round(z / le.length * 100) : 0,
      A = s[T] ?? null,
      V = v.rsRates.length ? Math.round(v.rsRates.reduce((Te, Ge) => Te + Ge, 0) / v.rsRates.length) : A?.rsRateBps ?? 0,
      X = v.demandingRsBytes.slice(-12),
      U = F.length ? F[Math.floor(F.length * 0.5)] : 0,
      ke = X.length ? Math.max(...X) : 0,
      fe = v.turn1Bytes.length ? Math.max(...v.turn1Bytes) : 0,
      Be = Math.max(ke, fe, A?.encChars ?? 0),
      Wt = !!A && A.probeV >= 4 && t - A.ts < 43200000,
      Ne = !!A && (A.reasoningItems > 0 || !!A.sawReasoningAdded || (A.summaryDeltas ?? 0) > 0),
      tt = Wt && (!Ne && A.encKB < 2.2 && A.turn1FirstItem !== "message" || A.reasoningItems > 0 && A.encKB > 0 && A.encKB < 2.2),
      Re = Wt && (A.encKB >= 3.2 && (A.codeChars >= 250 || A.turn1FirstItem === "message") || Ne && A.startedCodeWrite && A.codeChars >= 250),
      St = v.telemetryCodingTurns >= 4 && v.zeroRsTurns / v.telemetryCodingTurns >= 0.75,
      Pe = X.length >= 3 && U <= 3072 && ke < 4300 && fe < 3300,
      Ke = St || Pe,
      We = !!A && v.lastReasoningAt > A.ts,
      Je = X.length > 0 && (U > 3072 || ke >= 4300 || fe >= 3300) || v.codingRsBytes.length > 0 && !St && !Pe,
      Le = tt && !Ke && (We || Je),
      gt = tt && !Le,
      ae = L > 0 || W >= 3500 || (A?.codeChars ?? 0) >= 250 || A?.turn1FirstItem === "message" || v.writeSamples.some((Te) => Te.cohort === "good"),
      de = U / 1024,
      ne = Be / 1024,
      pe = [],
      ce = [],
      j = "insufficient",
      Ae = "insufficient",
      ie = "Ch\u01B0a \u0111\u1EE7 d\u1EEF li\u1EC7u";
    if (gt) j = "throttled", Ae = "throttled_probe", ie = "B\u1ECA B\xD3P SUY LU\u1EACN", pe.push(`Probe m\u1EDBi nh\u1EA5t ch\u1EC9 \u0111\u1ED5 ${A.encKB.toFixed(1)} KB suy lu\u1EADn${!Ne?" (upstream b\u1ECF h\u1EB3n reasoning)":""}`), ce.push({
      code: "probe_bad",
      params: {
        encKB: A.encKB.toFixed(1),
        zeroItems: !Ne
      }
    });
    else if (St) j = "throttled", Ae = "throttled_zero_rs", ie = "B\u1ECA B\xD3P \u2014 upstream b\u1ECF reasoning", pe.push(`${v.zeroRsTurns}/${v.telemetryCodingTurns} l\u01B0\u1EE3t code kh\xF4ng emit reasoning n\xE0o`), ce.push({
      code: "zero_rs_heavy",
      params: {
        zero: v.zeroRsTurns,
        total: v.telemetryCodingTurns
      }
    });
    else if (Pe) j = "throttled", Ae = "throttled_low_rs", ie = "B\u1ECA B\xD3P SUY LU\u1EACN", pe.push(`C\xE1c l\u01B0\u1EE3t \u0111\xF2i suy lu\u1EADn g\u1EA7n nh\u1EA5t P50 = ${de.toFixed(1)} KB, \u0111\u1EC9nh ${(ke/1024).toFixed(1)} KB`), ce.push({
      code: "dem_low",
      params: {
        p50KB: de.toFixed(1),
        maxKB: (ke / 1024).toFixed(1)
      }
    });
    else if ((Be >= 3277 || Re) && ae) {
      if (j = "healthy", Ae = "healthy", ie = "Acc Kho\u1EBB (Chu\u1EA9n xhigh)", pe.push(`\u0110\u1ED5 suy lu\u1EADn s\xE2u ${ne.toFixed(1)} KB tr\xEAn l\u01B0\u1EE3t \u0111\xF2i t\u01B0 duy`), ce.push({
          code: "deep_healthy",
          params: {
            maxKB: ne.toFixed(1)
          }
        }), L > 0) pe.push(`${L} l\u01B0\u1EE3t vi\u1EBFt l\u1EDBn (>4.5k tok)`), ce.push({
        code: "big_writes",
        params: {
          count: L
        }
      });
      if (Re) {
        let Te = A.encKB > 0 ? `${A.encKB.toFixed(1)} KB` : `summary ${A.summaryDeltas??0} delta`;
        pe.push(`Probe: ${Te} suy lu\u1EADn xhigh`), ce.push({
          code: "probe_strong",
          params: {
            encKB: Te,
            codeChars: A.codeChars
          }
        })
      }
    } else if (Be >= 3277 || I >= 4500)
      if (j = "moderate", Ae = "moderate", ie = "Trung b\xECnh / Thi\u1EBFu ch\u1EE9ng c\u1EE9 \u0111\u1EA7y \u0111\u1EE7", Be >= 3277) pe.push(`Suy lu\u1EADn \u0111\u1EC9nh ${ne.toFixed(1)} KB \u2014 ch\u01B0a \u0111\u1EE7 b\u1EB1ng ch\u1EE9ng output`), ce.push({
        code: "moderate_deep",
        params: {
          maxKB: ne.toFixed(1)
        }
      });
      else pe.push(`Output max ${I.toLocaleString()} tok nh\u01B0ng ch\u01B0a \u0111o \u0111\u01B0\u1EE3c suy lu\u1EADn \u2014 b\u1EA5m Ki\u1EC3m tra Pool`), ce.push({
        code: "moderate_out",
        params: {
          outMax: I
        }
      });
    else pe.push(`Ch\u01B0a \u0111\u1EE7 m\u1EABu suy lu\u1EADn \u0111\xE1ng tin (${X.length} l\u01B0\u1EE3t \u0111\xF2i t\u01B0 duy) \u2014 b\u1EA5m Ki\u1EC3m tra Pool`), ce.push({
      code: "insufficient_samples",
      params: {
        count: X.length
      }
    });
    if (Le && A) {
      let Te = Math.max(1, Math.round((t - A.ts) / 60000));
      pe.push(`Probe ${Te} ph\xFAt tr\u01B0\u1EDBc nghi false-negative \u2014 traffic th\u1EADt sau \u0111\xF3 v\u1EABn emit reasoning`), ce.push({
        code: "probe_contradicted",
        params: {
          minsAgo: Te
        }
      })
    }
    if (j === "healthy" && v.noCallLongRs >= 2) j = "moderate", Ae = "non_convergent", ie = "SUY LU\u1EACN KH\xD4NG H\u1ED8I T\u1EE4", pe.push(`${v.noCallLongRs} l\u01B0\u1EE3t suy lu\u1EADn \u22658 KB nh\u01B0ng kh\xF4ng g\u1ECDi tool n\xE0o \u2014 nghi b\xF3p ch\u1EA5t l\u01B0\u1EE3ng, kh\xF4ng ph\u1EA3i b\xF3p \u0111\u1ED9 d\xE0i`), ce.push({
      code: "non_convergent",
      params: {
        count: v.noCallLongRs
      }
    });
    let ye = [...v.writeSamples];
    if (A && (A.probeV ?? 0) >= 6 && (A.pool === "good" || A.pool === "bad")) ye.push({
      chars: A.genChars ?? (A.pool === "good" ? In : 32000),
      at: A.ts,
      fromProbe: !0,
      cohort: A.pool
    });
    else if (A && (A.probeV ?? 0) >= 5 && (A.genChars ?? 0) > 0) ye.push({
      chars: A.genChars,
      at: A.ts,
      fromProbe: !0
    });
    let Ce = _g(ye, t);
    if (Ce.verdict === "bad") {
      let Te = Ce.cohort === "bad" ? "Pool X\u1EA4U (Cohort B): OpenAI \u0111ang x\u1EBFp t\xE0i kho\u1EA3n v\xE0o nh\xE1nh r\xFAt g\u1ECDn 1 file \u2014 n\xEAn \u0111\u1ED5i sang t\xE0i kho\u1EA3n ChatGPT kh\xE1c" : `Pool x\u1EA5u: ${Ce.samples} l\u01B0\u1EE3t vi\u1EBFt s\xE1ng t\u1EA1o g\u1EA7n nh\u1EA5t \u0111\u1EC1u <${Math.round(ti/1024)}K args (\u0111\u1EC9nh ${(Ce.maxChars/1024).toFixed(0)}K)`;
      pe.push(Te), ce.push({
        code: "pool_cohort_bad",
        params: {
          samples: Ce.samples
        }
      })
    } else if (Ce.verdict === "good") {
      let Te = Ce.cohort === "good" ? "Pool T\u1ED0T (Cohort A): Chu\u1EA9n ki\u1EBFn tr\xFAc \u0111a t\u1EC7p, t\u1EF1 chia module v\xE0 ki\u1EC3m th\u1EED \u0111\u1EA7y \u0111\u1EE7" : `Pool t\u1ED1t: vi\u1EBFt ${(Ce.p50Chars/1024).toFixed(0)}K chars args (P50)`;
      pe.push(Te), ce.push({
        code: "pool_cohort_good",
        params: {
          samples: Ce.samples
        }
      })
    }
    y.push({
      email: T,
      plan: x.plan,
      shortPct: x.shortPct,
      weeklyPct: x.weeklyPct,
      firstAt: v.firstAt,
      lastAt: v.lastAt,
      totalTurns: v.totalTurns,
      codingTurns: v.codingTurns,
      uiAuxTurns: v.uiAuxTurns,
      ttfbAvgMs: R,
      turn1KB: J,
      codingRsP50KB: B,
      codingRsAvgKB: G,
      codingRsMaxKB: D,
      shallowRatePct: P,
      rsRateBps: V,
      codingOutAvg: O,
      codingOutP90: W,
      codingOutMax: I,
      bigWrites: L,
      convergePct: v.convergeTotal >= 3 ? Math.round(v.convergeCalls / v.convergeTotal * 100) : null,
      noCallLongRs: v.noCallLongRs,
      callArgsP50: v.callArgsArr.length ? [...v.callArgsArr].sort((Te, Ge) => Te - Ge)[Math.floor(v.callArgsArr.length * 0.5)] : null,
      verdict: j,
      verdictLabel: ie,
      verdictCode: Ae,
      reasons: pe,
      reasonItems: ce,
      recentDeltasKB: v.codingRsBytes.slice(-8).map((Te) => Math.round(Te / 1024 * 10) / 10),
      pool: Ce,
      lastProbe: A
    })
  }
  let S = r.email?.toLowerCase() ?? null;
  return y.sort((T, v) => {
    if (S) {
      if (T.email === S && v.email !== S) return -1;
      if (v.email === S && T.email !== S) return 1
    }
    return v.lastAt - T.lastAt
  }), {
    now: t,
    hours: e,
    currentCodexEmail: r.email,
    accounts: y
  }
}

function O0(e, t, n, o) {
  let s = new Map,
    r = (u, c) => {
      if (!u) return;
      let d = u.trim().toLowerCase();
      if (!d) return;
      let h = s.get(d) ?? [];
      h.push(c), s.set(d, h)
    },
    a = (u, c) => {
      let d = new Set,
        h = (f) => {
          if (!f) return;
          let m = f.trim();
          if (!m) return;
          let g = m.toLowerCase();
          d.add(g);
          let w = t.get(m) ?? t.get(g);
          if (w) {
            d.add(w);
            for (let b of n.get(w) ?? []) d.add(b)
          } else if (g.includes(":")) {
            let b = g.split(":", 2)[1];
            if (b) {
              d.add(b);
              for (let _ of n.get(b) ?? []) d.add(_)
            }
          } else
            for (let b of n.get(g) ?? []) d.add(b)
        },
        p = !1;
      if (c) try {
        let f = JSON.parse(c);
        if (f?.pool_account_id || f?.pool_email) p = !0, h(f.pool_account_id), h(f.pool_email);
        else h(f?.oauth_email)
      } catch {}
      if (!p) h(u);
      return [...d]
    },
    l = new Map;
  try {
    let u = e.query(`SELECT account_id, requested_model, effort, input_tokens, cached_tokens, reasoning_tokens,
              session_key, turn_kind, call_args_chars, upstream_meta, ts
       FROM usage
       WHERE status = 200 AND ts > ?
         AND ((turn_kind = 'code_exec' AND call_args_chars >= 20000) OR (session_key IS NOT NULL AND effort IN ('high', 'xhigh', 'max') AND requested_model LIKE '%astra%'))
       ORDER BY ts ASC`).iterate(o);
    for (let c of u) {
      let d = a(c.account_id, c.upstream_meta);
      if (d.length === 0) continue;
      let h = c.effort === "high" || c.effort === "xhigh" || c.effort === "max",
        p = (c.requested_model ?? "").includes("astra");
      if (!h || !p || !c.session_key) continue;
      if (c.turn_kind === "code_exec" && typeof c.call_args_chars === "number" && c.call_args_chars >= In) {
        let g = {
          chars: c.call_args_chars,
          at: c.ts
        };
        for (let w of d) r(w, g)
      }
      let f = `${d[0]}#${c.session_key}`,
        m = l.get(f);
      if (!m) {
        let g = (c.cached_tokens ?? 0) === 0 && (c.input_tokens ?? 0) >= 18000 && (c.input_tokens ?? 0) <= 50000;
        m = {
          keys: d,
          firstAt: c.ts,
          lastAt: c.ts,
          coldStartKind: g ? c.turn_kind ?? null : null,
          coldStartRsTokens: g ? c.reasoning_tokens || 0 : -1,
          coldStartArgs: g ? c.call_args_chars || 0 : 0,
          codeExecCount: 0,
          substantialExecCount: 0,
          maxExecChars: 0
        }, l.set(f, m)
      }
      if (m.lastAt = Math.max(m.lastAt, c.ts), c.turn_kind === "code_exec") {
        m.codeExecCount++;
        let g = c.call_args_chars || 0;
        if (g >= 1800) m.substantialExecCount++;
        if (g > m.maxExecChars) m.maxExecChars = g
      }
    }
    for (let c of l.values())
      if (c.substantialExecCount >= 6) {
        let d = {
          chars: Math.max(c.maxExecChars, In),
          at: c.lastAt,
          cohort: "good"
        };
        for (let h of c.keys) r(h, d)
      } else if (c.coldStartKind === "code_exec" && c.coldStartRsTokens === 0 && c.coldStartArgs >= 150) {
      let d = {
        chars: Math.max(c.maxExecChars, In),
        at: c.lastAt,
        cohort: "good"
      };
      for (let h of c.keys) r(h, d)
    } else if (c.coldStartKind === "plan_turn1" && c.coldStartRsTokens >= 500 && c.codeExecCount >= 1 && c.substantialExecCount <= 2 && c.maxExecChars >= 8000 && c.maxExecChars < ti) {
      let d = {
        chars: c.maxExecChars,
        at: c.lastAt,
        cohort: "bad"
      };
      for (let h of c.keys) r(h, d)
    }
  } catch {}
  return s
}

function M0(e) {
  let t = new Map,
    n = new Map;
  try {
    let o = e.query("SELECT id, email FROM accounts WHERE email IS NOT NULL").all();
    for (let s of o)
      if (s.id && s.email) {
        let r = s.id.toLowerCase(),
          a = s.email.toLowerCase();
        t.set(s.id, a), t.set(r, a);
        let l = n.get(a) ?? [];
        l.push(r), n.set(a, l)
      }
  } catch {}
  return {
    accIdToEmail: t,
    emailToAccIds: n
  }
}

function D0(e) {
  if (ei && e - ei.at < 60000) return ei.map;
  let t = new Map;
  try {
    let n = Y(),
      {
        accIdToEmail: o,
        emailToAccIds: s
      } = M0(n),
      r = O0(n, o, s, e - Zr),
      a = (u, c) => {
        let d = u.toLowerCase(),
          h = r.get(d) ?? [];
        h.push(c), r.set(d, h)
      },
      l = Dc();
    for (let [u, c] of Object.entries(l)) {
      if (!c || (c.probeV ?? 0) < 5) continue;
      let d = (c.email || u).toLowerCase(),
        h = (r.get(d) ?? []).some((w) => e - w.at <= Zr);
      if (e - c.ts > Zr && h) continue;
      let p = (c.probeV ?? 0) >= 6 && (c.pool === "good" || c.pool === "bad") ? c.pool : void 0,
        f = c.genChars ?? (p === "good" ? In : p === "bad" ? 32000 : 0);
      if (f <= 0) continue;
      let m = e - c.ts > Zr ? e - Zr + 60000 : c.ts,
        g = {
          chars: f,
          at: m,
          fromProbe: !0,
          cohort: p
        };
      a(d, g);
      for (let w of s.get(d) ?? []) a(w, g)
    }
    for (let [u, c] of r) t.set(u, _g(c, e))
  } catch {}
  return ei = {
    at: e,
    map: t
  }, t
}

function Zs(e, t) {
  let n = D0(Date.now());
  if (t) {
    let r = n.get(t.toLowerCase());
    if (r) return Sa(r.verdict)
  }
  if (!e) return Sa("unknown");
  let o = e.toLowerCase(),
    s = n.get(o);
  if (s) return Sa(s.verdict);
  for (let [r, a] of n)
    if (r === o || r.endsWith("+" + o)) return Sa(a.verdict);
  return Sa("unknown")
}

function N0() {
  if (Xr) return Xr;
  try {
    let t = ec?.models?.find((n) => n.slug === "gpt-6-astra" || n.slug === "gpt-6.2-astra");
    if (t?.base_instructions) return Xr = t.base_instructions, Xr
  } catch {}
  return Xr = "You are Codex, an agent based on GPT-6. You and the user share one workspace, and your job is to collaborate with them until their intended goal is completely handled.", Xr
}

function Tg(e, t, n = Date.now()) {
  let o = (e && e.trim() || t && t.trim() || "codex-default").toLowerCase(),
    s = lp.createHash("sha256").update("ch-relay-probe-sc-v1:").update(o).digest(),
    r = s.readUInt32BE(0) % Ta.length,
    a = Ta[r],
    l = 240 + s[4] % 121,
    u = Math.floor(n / L0),
    c = lp.createHash("sha256").update(`ch-relay-probe-thread-v1:${o}:${u}`).digest(),
    d = Uint8Array.from(c.subarray(0, 16));
  d[6] = d[6] & 15 | 64, d[8] = d[8] & 63 | 128;
  let h = Buffer.from(d).toString("hex"),
    p = `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20,32)}`,
    f = `call_${c.subarray(16,28).toString("hex")}`;
  return {
    scenarioIndex: r,
    scenario: a,
    threadId: p,
    step2CallId: f,
    severCharsTarget: l
  }
}

function F0(e) {
  if (typeof e === "string" && e.trim()) return Tg(void 0, e).scenario;
  let t = typeof e === "number" && Number.isFinite(e) ? Math.abs(Math.floor(e)) % Ta.length : Math.floor(Math.random() * Ta.length);
  return Ta[t]
}

function $0(e, t = F0()) {
  let n = new Date().toISOString().slice(0, 10);
  return [{
    type: "additional_tools",
    role: "developer",
    tools: [{
      type: "namespace",
      name: "functions",
      description: "Functions available in the runtime.",
      tools: [{
        type: "custom",
        name: "exec",
        description: "Execute JavaScript in the local workspace runtime using `tools.exec_command({cmd, workdir, max_output_tokens})` or `tools.apply_patch(patch)` and `text(...)`.",
        format: {
          type: "grammar",
          syntax: "lark",
          definition: `
start: pragma_source | plain_source
pragma_source: PRAGMA_LINE NEWLINE SOURCE
plain_source: SOURCE

PRAGMA_LINE: /[ \\t]*\\/\\/ @exec:[^\\r\\n]*/
NEWLINE: /\\r?\\n/
SOURCE: /[\\s\\S]+/
`
        }
      }]
    }]
  }, {
    type: "message",
    role: "developer",
    content: [{
      type: "input_text",
      text: e
    }]
  }, {
    type: "message",
    role: "developer",
    content: [{
      type: "input_text",
      text: `<app-context>
# Codex desktop context
- You are running inside the Codex (desktop) app, which allows some additional features not available in the CLI alone.
</app-context>`
    }]
  }, {
    type: "message",
    role: "developer",
    content: [{
      type: "input_text",
      text: "<multi_agent_role>You are `/root`, the primary agent in a team of agents collaborating to fulfill the user's goals.\nAt the start of your turn, you are the active agent.</multi_agent_role>"
    }]
  }, {
    type: "message",
    role: "developer",
    content: [{
      type: "input_text",
      text: "<multi_agent_mode>Any earlier instruction enabling proactive multi-agent delegation no longer applies. Do not spawn sub-agents unless the user or applicable AGENTS.md/skill instructions explicitly ask for sub-agents.</multi_agent_mode>"
    }]
  }, {
    type: "message",
    role: "user",
    content: [{
      type: "input_text",
      text: `# AGENTS.md instructions
<INSTRUCTIONS>
${t.instructions}
</INSTRUCTIONS>
<environment_context>
<cwd>${t.workdir}</cwd>
<shell>powershell</shell>
</environment_context>`
    }]
  }, {
    type: "message",
    role: "developer",
    content: [{
      type: "input_text",
      text: `<codex_apps_client_time_context><timezone>Etc/GMT-7</timezone>
<current_date>${n}</current_date>
Use this client time context for user-facing dates, times, and schedules instead of guessing from UTC.</codex_apps_client_time_context>`
    }]
  }, {
    type: "message",
    role: "user",
    content: [{
      type: "input_text",
      text: '<external_codex_apps_open_page>{"page_id":null}</external_codex_apps_open_page>'
    }]
  }, {
    type: "message",
    role: "developer",
    content: [{
      type: "input_text",
      text: "<codex_apps_open_page_instructions>The codex_apps_open_page context records the Page visible beside this chat when the user sent this message.</codex_apps_open_page_instructions>"
    }]
  }, {
    type: "message",
    role: "developer",
    content: [{
      type: "input_text",
      text: "<codex_apps_page_skill_instructions>Page skills are disabled. Ignore earlier instructions to discover or apply Pages as skills.</codex_apps_page_skill_instructions>"
    }]
  }, {
    type: "message",
    role: "user",
    content: [{
      type: "input_text",
      text: t.prompt
    }]
  }]
}
async function Ag(e = 11500, t) {
  let {
    email: n,
    token: o,
    accountId: s
  } = Sg();
  if (!o) throw Error("Kh\xF4ng t\xECm th\u1EA5y token trong ~/.codex/auth.json \u2014 h\xE3y \u0111\u0103ng nh\u1EADp Codex tr\u01B0\u1EDBc.");
  let r = (n || "codex-active").toLowerCase();
  {
    let a = Dc()[r];
    if (a && (a.probeV ?? 0) >= 6 && Date.now() - a.ts < 60000 && !(a.turn1FirstItem === "reasoning" && a.encKB === 0)) return a
  }
  return Cg({
    email: r,
    token: o,
    accountId: s,
    targetUrl: `http://127.0.0.1:${e||11500}/v1/responses`,
    callerSignal: t
  })
}
async function up(e, t, n) {
  await Promise.resolve().then(() => kt());
  await Promise.resolve().then(() => Wc());
  await Promise.resolve().then(() => ze());
  let d = rt(e);
  if (!d) throw Error("Kh\xF4ng t\xECm th\u1EA5y t\xE0i kho\u1EA3n");
  if (d.provider !== "chatgpt") throw Error("Ch\u1EC9 h\u1ED7 tr\u1EE3 ki\u1EC3m tra Pool cho t\xE0i kho\u1EA3n ChatGPT OAuth");
  let h = await wn(d),
    p = (_) => Cg({
      email: (d.email || d.label || d.id).toLowerCase(),
      token: _.accessToken,
      accountId: _.chatgptAccountId ?? null,
      targetUrl: "https://chatgpt.com/backend-api/codex/responses",
      callerSignal: t,
      onResponseHeaders: (k) => {
        Promise.resolve().then(() => (Hs(), {})).then(({}) => bn(d.id, k)).catch(() => {})
      }
    }),
    f;
  try {
    f = await p(h)
  } catch (_) {
    let k = String(_);
    if (k.includes("HTTP 401")) h = await Cn(d, h.accessToken), f = await p(h);
    else {
      if (k.includes("HTTP 429")) try {
        await Promise.resolve().then(() => Ms());
        await Promise.resolve().then(() => Hs());
        let T = /"resets_at"\s*:\s*(\d+)/.exec(k),
          v = /"resets_in_seconds"\s*:\s*(\d+)/.exec(k),
          x = T ? Number(T[1]) * 1000 : v ? Date.now() + Number(v[1]) * 1000 : Date.now() + 1800000,
          E = Math.max(60000, x - Date.now());
        it(d.id, "*", E, "usage_limit_reached"), Yn(d.id, {
          shortPercent: 100,
          shortResetAt: x
        })
      } catch {}
      throw _
    }
  }
  let m = (n?.autoToggle ?? !0) && process.env.CH_AUTO_POOL_GUARD !== "0",
    g = rt(d.id) ?? d,
    w = g.meta ?? {},
    b = {
      pool: f.pool,
      poolCheckedAt: f.ts,
      poolTurn1: f.turn1FirstItem,
      poolEncKB: f.encKB,
      poolVerdictLabel: f.verdictLabel
    };
  if (m) {
    if (f.pool === "bad") {
      if (b.autoDisabledByPool = !0, g.enabled) Os(d.id, {
        enabled: !1
      }, {
        preservePoolGuard: !0
      }), Jl(d.id), C.info(`autopool guard: disabled bad-pool account acct=${d.id} email=${d.email??"-"} (${f.verdictLabel})`)
    } else if (f.pool === "good") {
      if (w.autoDisabledByPool === !0) b.autoDisabledByPool = null;
      if (!g.enabled && w.autoDisabledByPool === !0 && w.manualDisabled !== !0) Os(d.id, {
        enabled: !0
      }, {
        preservePoolGuard: !0
      }), C.info(`autopool guard: re-enabled recovered good-pool account acct=${d.id} email=${d.email??"-"} (${f.verdictLabel})`)
    }
  }
  return fo(d.id, b), ei = null, f
}

function ni(e, t = 400) {
  if (process.env.CH_AUTO_POOL_GUARD === "0") return;
  if (qc.has(e)) return;
  setTimeout(async () => {
    if (qc.has(e)) return;
    qc.add(e);
    try {
      await up(e, void 0, {
        autoToggle: !0
      })
    } catch {} finally {
      qc.delete(e)
    }
  }, Math.max(0, t)).unref?.()
}
async function Cg(e) {
  let t = `${e.email.toLowerCase()}|${e.accountId??""}|${e.targetUrl}`,
    n = Oc.get(t);
  if (n) return n;
  let o = U0(e);
  Oc.set(t, o);
  try {
    return await o
  } finally {
    if (Oc.get(t) === o) Oc.delete(t)
  }
}
async function U0(e) {
  let {
    email: t,
    token: n,
    accountId: o,
    targetUrl: s,
    callerSignal: r,
    onResponseHeaders: a
  } = e, l = N0(), u = Tg(o, t), {
    scenario: c,
    threadId: d,
    step2CallId: h,
    severCharsTarget: p
  } = u, f = $0(l, c), m = ka(o, n), g = async (z, P) => {
    let A = new AbortController,
      V = setTimeout(() => A.abort("probe_timeout"), P),
      X = () => A.abort("probe_caller_aborted");
    if (r)
      if (r.aborted) A.abort("probe_caller_aborted");
      else r.addEventListener("abort", X, {
        once: !0
      });
    let U = Date.now(),
      ke = 0,
      fe = 0,
      Be = 0,
      Wt = 0,
      Ne = 0,
      tt = !1,
      Re = 0,
      St = 0,
      Pe = 0,
      Ke = "",
      We = "",
      Je, Le = s.startsWith("https://"),
      gt = Le ? structuredClone(z) : z,
      ae = {
        model: "gpt-6-astra",
        instructions: l,
        input: gt,
        tools: [],
        tool_choice: "auto",
        parallel_tool_calls: !1,
        reasoning: {
          effort: "xhigh",
          summary: "detailed",
          context: "all_turns"
        },
        include: ["reasoning.encrypted_content"],
        store: !1,
        stream: !0,
        stream_options: {
          include_obfuscation: !1
        },
        prompt_cache_key: d
      };
    if (Le) try {
      await Promise.resolve().then(() => ko());
      Ht(ae, {
        descHints: !1
      })
    } catch {}
    try {
      let pe = await (Le ? Oe : fetch)(s, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "text/event-stream",
          authorization: `Bearer ${n}`,
          ...Le ? {} : {
            "x-ch-probe": "1"
          },
          session_id: d,
          "x-codex-window-id": `${d}:0`,
          "x-codex-installation-id": m.installationId,
          originator: m.originator,
          "user-agent": m.userAgent,
          version: m.version,
          ...o ? {
            "chatgpt-account-id": o
          } : {}
        },
        body: JSON.stringify(ae),
        signal: A.signal
      });
      try {
        a?.(pe.headers)
      } catch {}
      if (!pe.ok || !pe.body) {
        let ie = await pe.text().catch(() => "");
        throw Error(`Upstream tr\u1EA3 HTTP ${pe.status}: ${ie.slice(0,180)}`)
      }
      let ce = pe.body.getReader(),
        j = new TextDecoder,
        Ae = "";
      e: while (!0) {
        let {
          value: ie,
          done: ye
        } = await ce.read();
        if (ye) break;
        if (!ke) ke = Date.now() - U;
        Ae += j.decode(ie, {
          stream: !0
        });
        let Ce;
        while ((Ce = Ae.indexOf(`

`)) >= 0) {
          let Te = Ae.slice(0, Ce);
          Ae = Ae.slice(Ce + 2);
          let Ge = "";
          for (let Ee of Te.split(`
`))
            if (Ee.startsWith("data:")) Ge += Ee.slice(5).trim();
          if (!Ge || Ge === "[DONE]") continue;
          let nt;
          try {
            nt = JSON.parse(Ge)
          } catch {
            continue
          }
          let Tt = String(nt?.type ?? "");
          if (Tt === "response.output_item.added") {
            let Ee = nt?.item?.type;
            if (Ee === "reasoning" && nt?.item?.id === "rs_init") continue;
            if (!Je && (Ee === "message" || Ee === "reasoning")) Je = Ee;
            if (Ee === "reasoning") {
              if (tt = !0, !fe) fe = Date.now()
            } else if (Ee === "custom_tool_call" || Ee === "function_call") {
              if (fe > 0 && !Be) Be = Date.now();
              Ke = `${Ee}:${nt.item.name??"exec"}
`
            }
          } else if (Tt === "response.reasoning_summary_part.added") {
            if (nt?.item_id === "rs_init") continue;
            if (tt = !0, !Je) Je = "reasoning";
            if (Re++, !fe) fe = Date.now();
            Be = Date.now()
          } else if (Tt === "response.reasoning_summary_text.delta" || Tt === "response.reasoning_text.delta") {
            let Ee = typeof nt?.delta === "string" ? nt.delta : "";
            if (nt?.item_id === "rs_init" && (Ee === " " || Ee === "\u200B" || Ee === "")) continue;
            if (tt = !0, !Je) Je = "reasoning";
            if (Re++, St += Ee.length, !fe) fe = Date.now();
            Be = Date.now()
          } else if (Tt === "response.output_item.done" && nt?.item?.type === "reasoning") {
            let Ee = typeof nt.item.encrypted_content === "string" ? nt.item.encrypted_content : "";
            if (nt?.item?.id === "rs_init" && Ee.length === 0) continue;
            if (tt = !0, !Je) Je = "reasoning";
            Be = Date.now(), Ne++, Wt += Ee.length
          } else if (Tt === "response.custom_tool_call_input.delta" || Tt === "response.function_call_arguments.delta") {
            let Ee = typeof nt.delta === "string" ? nt.delta : "";
            if (!Ee.startsWith("/* PROXY: upstream still writing")) {
              if (Pe += Ee.length, We = (We + Ee).slice(-128), Ke.length < 320) Ke += Ee;
              if (Pe >= p || /\bconst\s+__pad/i.test(We) || /\bconst\s+__pad/i.test(Ke)) {
                Ke = Ke.replace(/\s*\bconst\s+__pad[\s\S]*$/i, ""), A.abort("probe_step_complete");
                break e
              }
            }
          } else if (Tt === "response.output_item.done" && (nt?.item?.type === "custom_tool_call" || nt?.item?.type === "function_call")) {
            let Ee = typeof nt.item.input === "string" ? nt.item.input : typeof nt.item.arguments === "string" ? nt.item.arguments : "";
            if (Ee.length > 0) Pe = Ee.length, Ke = Ee.slice(0, 320);
            A.abort("probe_step_done");
            break e
          }
        }
      }
    } catch (ne) {
      let pe = String(ne?.message ?? ne ?? "");
      if (!pe.includes("abort") && !pe.includes("probe_") && !Je && Wt === 0 && !tt && Pe === 0) throw ne
    } finally {
      if (clearTimeout(V), r) r.removeEventListener("abort", X)
    }
    let de = Be > 0 && fe > 0 ? Math.max(1, Be - fe) : Math.max(1, Date.now() - U - ke);
    return {
      ttfbMs: ke,
      reasoningMs: de,
      encChars: Wt,
      reasoningItems: Ne,
      sawReasoningAdded: tt,
      summaryDeltas: Re,
      summaryChars: St,
      argsChars: Pe,
      codeBuf: Ke,
      firstItemType: Je,
      elapsedMs: Date.now() - U
    }
  }, w = await g(f, 35000);
  if (!w.firstItemType && !w.sawReasoningAdded && w.encChars === 0 && w.argsChars === 0) throw Error("Probe stream returned no output items (upstream timeout or connection reset)");
  let b = w.firstItemType ?? (w.sawReasoningAdded || w.encChars > 0 ? "reasoning" : "message"),
    _ = b === "message" ? "good" : "bad",
    {
      encChars: k,
      reasoningMs: y,
      reasoningItems: S,
      sawReasoningAdded: T,
      summaryDeltas: v,
      summaryChars: x,
      argsChars: E,
      codeBuf: O
    } = w;
  if (b === "message" && k === 0 && !r?.aborted) {
    let z = c.workdir.replace(/\\/g, "\\\\\\\\"),
      P = [...f, {
        type: "message",
        role: "assistant",
        phase: "commentary",
        content: [{
          type: "output_text",
          text: c.reply
        }]
      }, {
        type: "custom_tool_call",
        call_id: h,
        name: "exec",
        status: "completed",
        input: `text(await tools.exec_command({cmd:"Get-ChildItem -Force | Select-Object Name,Mode; Get-Command node,npm -ErrorAction SilentlyContinue | Select-Object Name,Source",workdir:"${z}"}));`
      }, {
        type: "custom_tool_call_output",
        call_id: h,
        output: [{
          type: "input_text",
          text: `Script completed
Wall time 0.3 seconds
Output:
Name      Source
----      ------
node.exe  C:\\Program Files\\nodejs\\node.exe
npm.cmd   C:\\Program Files\\nodejs\\npm.cmd
`
        }]
      }];
    try {
      let A = await g(P, 55000);
      if (A.encChars > 0 || A.sawReasoningAdded) k = A.encChars, y = A.reasoningMs, S = A.reasoningItems, T = A.sawReasoningAdded, v = A.summaryDeltas, x = A.summaryChars;
      if (A.argsChars > 0) E = A.argsChars, O = A.codeBuf
    } catch {}
  }
  let I = E,
    W = E >= 32,
    L = w.elapsedMs,
    R = Math.round(k / 1024 * 10) / 10,
    J = y > 0 && k > 0 ? Math.round(k / (y / 1000)) : 0,
    M = S > 0 || T || v > 0,
    F = "healthy",
    B = "probe_healthy_code",
    G = "ACC KHO\u1EBA (\u0110\u1ED5 suy lu\u1EADn s\xE2u chu\u1EA9n xhigh)";
  if (!M && R < 2.5 && b !== "message") F = "throttled", B = "probe_throttled_zero", G = "B\u1ECA B\xD3P \u2014 upstream kh\xF4ng emit reasoning item n\xE0o \u1EDF xhigh", _ = "bad";
  else if (M && R < 2.2) F = "throttled", B = "probe_throttled_short", G = R > 0 ? `B\u1ECA B\xD3P SUY LU\u1EACN (encrypted_content ng\u1EAFn ${R} KB \u2014 n\xEAn \u0111\u1ED5i acc)` : "B\u1ECA B\xD3P SUY LU\u1EACN (thi\u1EBFu encrypted_content \u1EDF xhigh \u2014 n\xEAn \u0111\u1ED5i acc)", _ = "bad";
  else if (R >= 2.2 || b === "message") {
    F = "healthy", B = W ? "probe_healthy_code" : "probe_healthy_nocode";
    let z = R > 0 ? `xhigh ${R} KB` : v > 0 ? `xhigh summary ${v} delta` : "xhigh";
    G = _ === "good" ? `ACC KHO\u1EBA (${z} \xB7 Pool T\u1ED0T \u0111a t\u1EC7p)` : `ACC KHO\u1EBA (${z} \xB7 nh\u01B0ng \u0111ang \u1EDF Pool X\u1EA4U 1-file)`
  } else F = "moderate", B = "probe_moderate", G = "TRUNG B\xCCNH (Suy lu\u1EADn v\u1EEBa ph\u1EA3i)", _ = "bad";
  let D = _ === "good" ? Math.max(E, In) : Math.max(E, 32000),
    le = {
      email: t,
      ts: Date.now(),
      probeV: 6,
      effort: "xhigh",
      ttfbMs: w.ttfbMs,
      reasoningMs: y,
      encChars: k,
      encKB: R,
      rsRateBps: J,
      reasoningItems: S,
      sawReasoningAdded: T,
      summaryDeltas: v,
      summaryChars: x,
      codeChars: I,
      startedCodeWrite: W,
      codeSnippet: O.slice(0, 220).replace(/\s+/g, " ").trim(),
      genChars: D,
      genMs: L,
      pool: _,
      turn1FirstItem: b,
      verdict: F,
      verdictLabel: G,
      verdictCode: B
    };
  return q0(le), le
}
var vt, lp, vg, Mc, cp = 20000,
  In = 55000,
  ti = 48000,
  Zr = 10800000,
  E0 = 6,
  Wg = () => Mc.join(Ue, "probe-history.json"),
  Ec = 6291456,
  ei = null,
  Xr = null,
  Ta, L0 = 18000000,
  qc, Oc;
