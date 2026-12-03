// 009-provider-registry.js
// role: provider-registry  |  bundle lines 2381-2735 (354 lines)
// require-group wrapper: var Dr = ee(() => { ... })

  Vi();
  qr = require("crypto"), yv = [
    ["google-antigravity/", "antigravity"],
    ["agy/", "antigravity"],
    ["opencode-go/", "opencode-go"],
    ["opencode-zen/", "opencode-zen"],
    ["openai/", "chatgpt"]
  ];
  wv = ["# AGENTS.md instructions", "<external_codex_apps_", "<environment_context>", "<permissions instructions>", "<collaboration_mode>", "<skills_instructions>", "<user_instructions>", "<subagent_notification>", "<INSTRUCTIONS>", "<system-reminder>"], bv = /<multi_agent_role>\s*You are an agent in a team|You are now a newly spawned child agent|Message Type:\s*NEW_TASK|<subagent_context>|<subagent_task>|<agent_mode>\s*subagent\s*<\/agent_mode>/i, kv = /You are now a newly spawned child agent|<subagent_context>|<subagent_task>|\bto=\/root\//i, xv = /You are an agent for Claude Code|You were launched as a subagent|file search specialist for Claude Code|software architect and planning specialist for Claude Code|<agent_mode>\s*subagent\s*<\/agent_mode>/i, vv = new Set(["guardian_classifier", "guardian_reviewer", "memory_consolidation", "review", "compact", "title", "thread_summarizer", "summary", "auto_review"]), Km = new Set(["spawn_agent", "wait_agent", "send_message", "followup_task", "list_agents", "close_agent", "interrupt_agent", "agent", "task", "new_task", "delegate_task", "subagent"]), Gt = new Map, Or = new Map, Xi = new Map, Is = new Map, jl = new Map

function Yl(e) {
  return {
    id: e.id,
    provider: e.provider,
    label: e.label,
    email: e.email,
    credential: JSON.parse(Lt(e.credential)),
    meta: JSON.parse(e.meta),
    priority: e.priority,
    enabled: e.enabled === 1,
    status: e.status,
    statusDetail: e.status_detail,
    createdAt: e.created_at,
    updatedAt: e.updated_at
  }
}

function Ho() {
  na.clear()
}

function Td() {
  Nr = null
}

function Ie(e) {
  jn();
  let t = e ?? "*";
  if (!bt()) {
    let o = Date.now(),
      s = na.get(t);
    if (s && o - s.at < nf) return s.list;
    let a = (e ? Y().query("SELECT * FROM accounts WHERE provider = ? ORDER BY priority DESC, created_at").all(e) : Y().query("SELECT * FROM accounts ORDER BY provider, priority DESC, created_at").all()).map(Yl);
    return na.set(t, {
      at: o,
      list: a
    }), a
  }
  return (e ? Y().query("SELECT * FROM accounts WHERE provider = ? ORDER BY priority DESC, created_at").all(e) : Y().query("SELECT * FROM accounts ORDER BY provider, priority DESC, created_at").all()).map(Yl)
}

function qs(e, t) {
  if (!bt()) {
    let o = t.toLowerCase(),
      s = Ie(e).find((r) => r.email?.toLowerCase() === o);
    if (s) return s
  }
  let n = Y().query("SELECT * FROM accounts WHERE provider = ? AND lower(email) = lower(?)").get(e, t);
  return n ? Yl(n) : null
}

function rt(e) {
  if (!bt()) {
    let n = Date.now();
    for (let o of na.values())
      if (n - o.at < nf) {
        let s = o.list.find((r) => r.id === e);
        if (s) return s
      }
  }
  let t = Y().query("SELECT * FROM accounts WHERE id = ?").get(e);
  return t ? Yl(t) : null
}

function _n(e, t) {
  let n = Date.now();
  if (Ho(), t?.email) {
    let s = Y().query("SELECT id FROM accounts WHERE provider = ? AND lower(email) = lower(?)").get(e.provider, t.email);
    if (s) return Y().query("UPDATE accounts SET credential = ?, meta = json_patch(meta, ?), status = 'ok', status_detail = NULL, updated_at = ? WHERE id = ?").run(Xt(JSON.stringify(e.credential)), JSON.stringify(e.meta ?? {}), n, s.id), Ho(), rt(s.id)
  }
  let o = e.id ?? `${e.provider}-${n.toString(36)}-${Math.random().toString(36).slice(2,6)}`;
  return Y().query("INSERT INTO accounts(id, provider, label, email, credential, meta, priority, enabled, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, 1, 'ok', ?, ?)").run(o, e.provider, e.label, e.email ?? null, Xt(JSON.stringify(e.credential)), JSON.stringify(e.meta ?? {}), e.priority ?? 0, n, n), Ho(), rt(o)
}

function Lr(e, t) {
  Y().query("UPDATE accounts SET credential = ?, updated_at = ? WHERE id = ?").run(Xt(JSON.stringify(t)), Date.now(), e), Ho()
}

function fo(e, t) {
  Y().query("UPDATE accounts SET meta = json_patch(meta, ?), updated_at = ? WHERE id = ?").run(JSON.stringify(t), Date.now(), e), Ho()
}

function mt(e, t, n = null) {
  Y().query("UPDATE accounts SET status = ?, status_detail = ?, updated_at = ? WHERE id = ?").run(t, n, Date.now(), e), Ho()
}

function Os(e, t, n) {
  let o = rt(e);
  if (!o) return;
  let s = t.enabled ?? o.enabled;
  if (Y().query("UPDATE accounts SET label = ?, priority = ?, enabled = ?, updated_at = ? WHERE id = ?").run(t.label ?? o.label, t.priority ?? o.priority, s ? 1 : 0, Date.now(), e), Ho(), typeof t.enabled === "boolean" && !n?.preservePoolGuard) fo(e, t.enabled ? {
    manualDisabled: null,
    autoDisabledByPool: null
  } : {
    manualDisabled: !0,
    autoDisabledByPool: null
  })
}

function Ql(e) {
  let t = Y();
  t.query("DELETE FROM accounts WHERE id = ?").run(e), t.query("DELETE FROM cooldowns WHERE account_id = ?").run(e), t.query("DELETE FROM quota WHERE account_id = ?").run(e), t.query("DELETE FROM affinity WHERE account_id = ?").run(e), Ho(), Td(), Es.delete(e);
  for (let [n, o] of Rt)
    if (o.accountId === e) Rt.delete(n)
}

function pn(e) {
  let {
    credential: t,
    ...n
  } = e;
  return {
    ...n,
    cooldowns: Cd(e.id),
    quota: hn(e.id)
  }
}

function of(e, t, n, o) {
  Y().query("INSERT INTO cooldowns(account_id, scope, until, reason) VALUES (?, ?, ?, ?) ON CONFLICT(account_id, scope) DO UPDATE SET until = excluded.until, reason = excluded.reason").run(e, t, n, o), Td()
}

function Ad(e, t) {
  if (t) Y().query("DELETE FROM cooldowns WHERE account_id = ? AND scope = ?").run(e, t);
  else Y().query("DELETE FROM cooldowns WHERE account_id = ?").run(e);
  Td()
}

function Cd(e) {
  return Y().query("SELECT scope, until, reason FROM cooldowns WHERE account_id = ? AND until > ?").all(e, Date.now())
}

function Fr(e, t) {
  jn();
  let n = Date.now();
  if (!bt()) {
    if (!Nr || n - Nr.at >= Av) {
      let s = Y().query("SELECT account_id, scope, until FROM cooldowns WHERE until > ?").all(n);
      Nr = {
        at: n,
        rows: s
      }
    }
    return Nr.rows.some((s) => s.account_id === e && (s.scope === t || s.scope === "*") && s.until > n)
  }
  return Y().query("SELECT 1 FROM cooldowns WHERE account_id = ? AND (scope = ? OR scope = '*') AND until > ?").get(e, t, n) !== null
}

function oa(e, t) {
  jn();
  let n = Date.now(),
    o = JSON.stringify(t);
  if (!bt()) {
    let s = Es.get(e),
      r = {
        ...t,
        updatedAt: n
      };
    if (s && s.lastJson === o && s.lastWriteAt && n - s.lastWriteAt < Rv) {
      Es.set(e, {
        at: n,
        val: r,
        lastJson: o,
        lastWriteAt: s.lastWriteAt
      });
      return
    }
    Es.set(e, {
      at: n,
      val: r,
      lastJson: o,
      lastWriteAt: n
    })
  }
  Y().query("INSERT INTO quota(account_id, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at").run(e, Xt(o), n)
}

function hn(e) {
  jn();
  let t = Date.now();
  if (!bt()) {
    let o = Es.get(e);
    if (o && t - o.at < Cv) return o.val ? {
      ...o.val
    } : null;
    let s = Y().query("SELECT data, updated_at FROM quota WHERE account_id = ?").get(e),
      r = s ? Lt(s.data) : void 0,
      a = s && r ? {
        ...JSON.parse(r),
        updatedAt: s.updated_at
      } : null;
    return Es.set(e, {
      at: t,
      val: a,
      lastJson: r,
      lastWriteAt: s?.updated_at
    }), a ? {
      ...a
    } : null
  }
  let n = Y().query("SELECT data, updated_at FROM quota WHERE account_id = ?").get(e);
  return n ? {
    ...JSON.parse(Lt(n.data)),
    updatedAt: n.updated_at
  } : null
}

function sa(e, t) {
  jn();
  let n = Date.now(),
    o = `${t}|${e}`;
  if (!bt()) {
    let r = Rt.get(o);
    if (r) {
      if (r.updatedAt < n - ef) return Rt.delete(o), null;
      return r.accountId
    }
  }
  let s = Y().query("SELECT account_id, updated_at FROM affinity WHERE session_key = ? AND provider = ?").get(e, t);
  if (!s || s.updated_at < n - ef) return null;
  if (!bt()) {
    if (Rt.size >= 4000) {
      let r = Rt.keys().next().value;
      if (r !== void 0) Rt.delete(r)
    }
    Rt.set(o, {
      accountId: s.account_id,
      updatedAt: s.updated_at,
      dbSyncedAt: s.updated_at
    })
  }
  return s.account_id
}

function $r(e, t, n) {
  jn();
  let o = Date.now(),
    s = `${t}|${e}`;
  if (!bt()) {
    let r = Rt.get(s);
    if (r && r.accountId === n && o - r.dbSyncedAt < Iv) {
      r.updatedAt = o;
      return
    }
    if (Rt.size >= 4000 && !Rt.has(s)) {
      let a = Rt.keys().next().value;
      if (a !== void 0) Rt.delete(a)
    }
    Rt.set(s, {
      accountId: n,
      updatedAt: o,
      dbSyncedAt: o
    })
  }
  Y().query("INSERT INTO affinity(session_key, provider, account_id, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(session_key, provider) DO UPDATE SET account_id = excluded.account_id, updated_at = excluded.updated_at").run(e, t, n, o)
}

function Jl(e) {
  Y().query("DELETE FROM affinity WHERE account_id = ?").run(e);
  for (let [t, n] of Rt)
    if (n.accountId === e) Rt.delete(t)
}

function jn() {
  let e = Y();
  if (tf !== e) tf = e, Ft.clear(), Rd.clear(), Sd = 0, Kl = 0, na.clear(), Nr = null, Es.clear(), Rt.clear()
}

function Pv(e) {
  let t = Date.now();
  if (Kl > 0 && t - Kl < 300000) return;
  Kl = t;
  try {
    let n = e.query("SELECT ts, upstream_meta FROM usage WHERE ts > ? AND upstream_meta IS NOT NULL ORDER BY ts DESC LIMIT 8000").all(t - 21600000);
    for (let o of n) {
      if (!o.upstream_meta || !o.ts) continue;
      try {
        let s = JSON.parse(o.upstream_meta),
          r = s.pool_account_id || s.pool_email ? [s.pool_account_id, s.pool_email] : [s.oauth_email];
        for (let a of r)
          if (typeof a === "string" && a.trim()) {
            let l = a.trim().toLowerCase();
            Ft.set(l, Math.max(Ft.get(l) ?? 0, o.ts))
          }
      } catch {}
    }
  } catch {}
}

function Wn(e, t, n = Date.now()) {
  if (jn(), n > Sd) Sd = n;
  if (e && e.trim()) {
    let o = e.trim().toLowerCase();
    Ft.set(o, Math.max(Ft.get(o) ?? 0, n))
  }
  if (t && t.trim()) {
    let o = t.trim().toLowerCase();
    Ft.set(o, Math.max(Ft.get(o) ?? 0, n))
  }
}

function Vl(e) {
  jn();
  let t = e.id.toLowerCase(),
    n = e.email ? e.email.toLowerCase() : "",
    o = Ft.has(t),
    s = n ? Ft.has(n) : !0;
  if (o && s) return Math.max(Ft.get(t) ?? 0, n ? Ft.get(n) ?? 0 : 0);
  try {
    let r = Y();
    Pv(r);
    let a = r.query("SELECT MAX(ts) AS max_ts FROM usage WHERE account_id = ?").get(e.id),
      l = n ? `share:${n}` : "",
      u = l ? r.query("SELECT MAX(ts) AS max_ts FROM usage WHERE account_id = ?").get(l) : null,
      c = typeof a?.max_ts === "number" && Number.isFinite(a.max_ts) ? a.max_ts : 0,
      d = typeof u?.max_ts === "number" && Number.isFinite(u.max_ts) ? u.max_ts : 0,
      h = Math.max(Ft.get(t) ?? 0, n ? Ft.get(n) ?? 0 : 0),
      p = Math.max(c, d, h);
    if (Ft.set(t, p), n) Ft.set(n, p);
    return p
  } catch {
    return 0
  }
}

function sf(e, t = Date.now()) {
  if (jn(), !e) return;
  Rd.set(e.toLowerCase(), t)
}

function rf(e) {
  return jn(), Rd.get(e.toLowerCase()) ?? 0
}
var nf = 1500,
  Av = 1500,
  Cv = 3000,
  Rv = 15000,
  Iv = 60000,
  na, Nr = null,
  Es, Rt, ef = 86400000,
  Ft, Rd, Sd = 0,
  tf = null,
  Kl = 0;
