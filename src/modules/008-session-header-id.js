// 008-session-header-id.js
// role: session-header-id  |  bundle lines 1838-2380 (542 lines)
// require-group wrapper: var Vi = ee(() => { ... })

  ct();
  Ss();
  zm = new Map

function vn(e) {
  let t = Rs(e);
  if (t) return {
    provider: t.provider,
    model: t.wire
  };
  for (let [n, o] of yv)
    if (e.startsWith(n)) return {
      provider: o,
      model: e.slice(n.length)
    };
  return {
    provider: "chatgpt",
    model: e
  }
}

function Bn(e, t) {
  return (e.get("session-id") ?? e.get("session_id") ?? e.get("x-session-id") ?? e.get("x-codex-parent-thread-id") ?? e.get("thread-id") ?? e.get("x-thread-id") ?? e.get("x-conversation-id") ?? e.get("x-zcode-trace-id") ?? t.prompt_cache_key ?? void 0) || void 0
}

function mo(e, t) {
  if (e.size <= Hm) {
    for (let [n, o] of e)
      if (t - o.at > qt) e.delete(n);
    return
  }
  for (let [n, o] of e)
    if (t - o.at > qt || e.size > Hm) e.delete(n)
}

function Ym(e, t) {
  let n = e,
    o = new Set([n]);
  for (let s = 0; s < 8; s++) {
    let r = Gt.get(n);
    if (!r || t - r.at > qt) break;
    if (o.has(r.root)) break;
    o.add(r.root), n = r.root
  }
  return n
}

function Zi(e) {
  let t = e?.content;
  if (typeof t === "string") return t;
  if (Array.isArray(t)) return t.map((n) => typeof n?.text === "string" ? n.text : "").join(`
`);
  return ""
}

function zl(e) {
  let t = e.trim().replace(/^["'`]|["'`]$/g, "").replace(/\\/g, "/").replace(/\/+$/, "");
  if (/^[A-Za-z]:/.test(t)) t = t.toLowerCase();
  if (!t || t.length < 3 || t === "/" || /^[a-z]:$/.test(t)) return;
  return t
}

function Qm(e) {
  if (Array.isArray(e?.input))
    for (let n of e.input) {
      if (!n || typeof n !== "object") continue;
      let o = Zi(n);
      if (!o) continue;
      let s = o.match(/<cwd>\s*([^<\r\n]+?)\s*<\/cwd>/i);
      if (s?.[1]) {
        let a = zl(s[1]);
        if (a) return a
      }
      let r = o.match(/(?:^|\n)\s*(?:Primary\s+|Current\s+)?Working\s+directory:\s*([^\r\n]+)/i);
      if (r?.[1]) {
        let a = zl(r[1]);
        if (a) return a
      }
    }
  let t = typeof e?.instructions === "string" ? e.instructions : "";
  if (t) {
    let n = t.match(/<cwd>\s*([^<\r\n]+?)\s*<\/cwd>/i);
    if (n?.[1]) {
      let s = zl(n[1]);
      if (s) return s
    }
    let o = t.match(/(?:^|\n)\s*(?:Primary\s+|Current\s+)?Working\s+directory:\s*([^\r\n]+)/i);
    if (o?.[1]) {
      let s = zl(o[1]);
      if (s) return s
    }
  }
  return
}

function Jm(e) {
  let t = e?.metadata?.user_id;
  if (typeof t !== "string") return;
  let n = t.trim();
  if (!n) return;
  if (n.startsWith("{")) try {
    let s = JSON.parse(n),
      r = typeof s.session_id === "string" ? s.session_id.trim() : "";
    if (r.length >= 8) return r
  } catch {}
  return n.match(/(?:_session_|_conversation_)([A-Za-z0-9._-]{8,})$/i)?.[1] || void 0
}

function Mr(e) {
  let t = e.match(/^(.+?)\/\.(?:codex|claude|git)\/worktrees\/[^/]+(?:\/(.+))?$/i);
  if (t?.[1]) {
    let n = t[1],
      o = t[2]?.trim();
    if (o && (/^\/(?:home|users|root)(?:\/[^/]+)?$/i.test(n) || /^[a-z]:\/users\/[^/]+$/i.test(n))) {
      let s = o.split("/")[0];
      if (s) return `${n}/${s}`
    }
    return n
  }
  return e
}

function Gl(e, t) {
  let n = Mr(e),
    o = Mr(t);
  if (n === o) return !0;
  let s = (r) => /^\/(?:home|users|root|var|tmp|opt)(?:\/[^/]+)?$/i.test(r) || /^[a-z]:\/(?:users\/[^/]+)?$/i.test(r) || r.split("/").filter(Boolean).length < 2;
  if (!s(n) && o.startsWith(`${n}/`)) return !0;
  if (!s(o) && n.startsWith(`${o}/`)) return !0;
  return !1
}

function xd(e, t) {
  let n = e.get("x-codex-installation-id")?.trim(),
    o = Mr(t);
  return n ? `${n}|${o}` : o
}

function vd(e) {
  if (!Array.isArray(e)) return !1;
  for (let t of e) {
    if (!t || typeof t !== "object") continue;
    let n = String(t.name ?? "").replace(/^(?:collaboration(?:-optimize)?|multi_agent_v\d+)\./i, "").toLowerCase();
    if (n.startsWith("collaboration") || n.startsWith("multi_agent") || Km.has(n)) return !0;
    if (Array.isArray(t.tools) && vd(t.tools)) return !0
  }
  return !1
}

function Sv(e) {
  if (Array.isArray(e?.input))
    for (let t of e.input) {
      if (!t || typeof t !== "object") continue;
      if (t.type === "function_call" || t.type === "custom_tool_call") {
        let o = String(t.name ?? "").replace(/^(?:collaboration(?:-optimize)?|multi_agent_v\d+)\./i, "").toLowerCase();
        if (Km.has(o)) return !0
      }
      if (t.type === "additional_tools" && vd(t.tools)) return !0;
      let n = Zi(t);
      if (n && /<subagent_notification>|<subagents>\s*<agent\s+name=|<multi_agent_role>\s*You are `\/root`/i.test(n)) return !0
    }
  if (vd(e?.tools)) return !0;
  return !1
}

function Vm(e, t) {
  let n = t?.client_metadata;
  return e.get("x-codex-parent-thread-id")?.trim() || e.get("x-opencode-parent-session-id")?.trim() || e.get("x-parent-session-id")?.trim() || typeof n?.parent_thread_id === "string" && n.parent_thread_id.trim() || typeof n?.guardian_classifier_source_thread_id === "string" && n.guardian_classifier_source_thread_id.trim() || void 0
}

function Xm(e) {
  if (e.get("x-codex-guardian")?.trim()) return !0;
  let t = e.get("x-openai-subagent")?.trim().toLowerCase();
  return Boolean(t && vv.has(t))
}

function _d(e) {
  let t = e;
  if (typeof t?.client_metadata?.guardian_classifier_source_thread_id === "string" && t.client_metadata.guardian_classifier_source_thread_id.trim()) return !0;
  let n = t?.text?.format,
    o = n?.schema?.properties;
  if (o && typeof o === "object") {
    if ("risk_level" in o && "user_authorization" in o && "outcome" in o) return !0;
    let u = typeof n?.name === "string" ? n.name : "",
      c = Object.keys(o);
    if ((u === "codex_output_schema" || u === "GeneratedThreadTitle") && c.length >= 1 && c.length <= 2 && c.includes("title") && c.every((d) => d === "title" || d === "description")) return !0
  }
  if (Array.isArray(e?.input)) {
    for (let u of e.input)
      if (u && typeof u === "object" && u.type === "compaction_trigger") return !0
  }
  let s = typeof t?.instructions === "string" ? t.instructions : "",
    r = (u) => u.includes("You are judging one planned coding-agent action.") || u.includes("Predict whether the agent's computer and browser activity needs blocking security review.") || u.includes("You are acting as a first-step asynchronous security reviewer.") || u.includes("Your first output token is the entire classification:");
  if (s && r(s)) return !0;
  if (Array.isArray(e?.input) && e.input.length > 0)
    for (let u = e.input.length - 1; u >= 0; u--) {
      let c = e.input[u];
      if (!c || typeof c !== "object") continue;
      if (c.role === "user" || c.role === "developer" || c.role === "system") {
        let d = Zi(c);
        if (d && r(d)) return !0;
        break
      }
    }
  let a = typeof t?.model === "string" ? t.model.toLowerCase() : "",
    l = Array.isArray(t?.tools) ? t.tools : null;
  if ((a.includes("luna") || a.includes("terra")) && t?.tool_choice === "none" && l !== null && l.length === 0 && !n && typeof t?.instructions !== "string") return !0;
  return !1
}

function Wd(e) {
  if (typeof e?.instructions === "string" && xv.test(e.instructions)) return !0;
  if (!Array.isArray(e?.input)) return !1;
  for (let t of e.input) {
    if (!t || typeof t !== "object") continue;
    let n = t.type,
      o = typeof t.recipient === "string" ? t.recipient : "",
      s = typeof t.sender === "string" ? t.sender : "",
      r = typeof t.author === "string" ? t.author : "";
    if (o.startsWith("/root/")) return !0;
    if ((s === "/root" || r === "/root") && o !== "/root") return !0;
    if ((n === "agent_message" || n === "inter_agent_communication") && o === "/root") continue;
    let a = t.role;
    if (a === "assistant") continue;
    let l = Zi(t);
    if (!l) continue;
    if (l.includes("<subagent_notification>")) continue;
    if ((a === "developer" || a === "system" || n === "agent_message" || n === "inter_agent_communication") && bv.test(l)) return !0;
    if (kv.test(l)) return !0
  }
  return !1
}

function Hl(e, t, n, o = !1) {
  if (!t) return;
  let s = e.get("x-codex-installation-id")?.trim() || void 0,
    r = (d) => {
      if (n - d.at > qt) return;
      let h = d.collabConvKey && d.collabAt && n - d.collabAt <= qt ? d.collabConvKey : d.hasCollab ? d.convKey : void 0;
      if (o) return h ? {
        convKey: h,
        hasCollab: !0
      } : void 0;
      if (h) return {
        convKey: h,
        hasCollab: !0
      };
      return {
        convKey: d.convKey,
        hasCollab: !1
      }
    },
    a = xd(e, t),
    l = Or.get(a);
  if (l) {
    let d = r(l);
    if (d) return d
  }
  let u = Mr(t);
  if (a !== u) {
    let d = Or.get(u);
    if (d && !(s && d.installId && s !== d.installId)) {
      let h = r(d);
      if (h) return h
    }
  }
  let c;
  for (let d of Or.values()) {
    if (n - d.at > qt) continue;
    if (s && d.installId && s !== d.installId) continue;
    if (!Gl(d.cwd, t)) continue;
    let h = r(d);
    if (!h) continue;
    let p = h.hasCollab && d.collabAt ? d.collabAt : d.at;
    if (!c || h.hasCollab && !c.hasCollab || h.hasCollab === c.hasCollab && p > c.at) c = {
      ...h,
      at: p
    }
  }
  return c ? {
    convKey: c.convKey,
    hasCollab: c.hasCollab
  } : void 0
}

function Tv(e, t, n) {
  let o = Is.get(t);
  if (o && n - o.at <= qt) return o;
  if (e !== t) {
    let s = Is.get(e);
    if (s && n - s.at <= qt) return s
  }
  return
}

function Zm(e, t, n, o, s, r, a, l, u) {
  let c = t?.client_metadata,
    d = typeof c?.guardian_classifier_source_thread_id === "string" && c.guardian_classifier_source_thread_id.trim().length > 0,
    h = Tv(n, o, l),
    p = Boolean(h || Gt.has(n)),
    f = Boolean(h?.hasCollab);
  if (Wd(t) || _d(t) || d) return {
    trusted: !0,
    parentKnown: p,
    parentHasCollab: f
  };
  let m = e.get("x-codex-installation-id")?.trim() || void 0;
  if (h) {
    if (h.installId && m && h.installId !== m) return {
      trusted: !1,
      parentKnown: !0,
      parentHasCollab: f
    };
    if (h.cwd && r && !Gl(h.cwd, r)) return {
      trusted: !1,
      parentKnown: !0,
      parentHasCollab: f
    };
    if (h.hasCollab) return {
      trusted: !0,
      parentKnown: !0,
      parentHasCollab: !0
    }
  }
  let g = jl.get(o);
  if (g && l - g.at > qt) jl.delete(o), g = void 0;
  let w = s || a || "",
    b = r ? Mr(r) : void 0,
    _ = Boolean(g && w && g.children.has(w));
  if (g && b) {
    if (![...g.workspaces].some((y) => Gl(y, b)) && g.workspaces.size >= Wv) return {
      trusted: !1,
      parentKnown: p,
      parentHasCollab: f
    }
  }
  if (g && !_ && g.children.size >= _v) return {
    trusted: !1,
    parentKnown: p,
    parentHasCollab: f
  };
  if (u) {
    if (!g) mo(jl, l), g = {
      children: new Set,
      workspaces: new Set,
      at: l
    }, jl.set(o, g);
    if (g.at = l, w) g.children.add(w);
    if (b) {
      if (![...g.workspaces].some((y) => Gl(y, b))) g.workspaces.add(b)
    }
  }
  return {
    trusted: !0,
    parentKnown: p,
    parentHasCollab: f
  }
}

function ea(e) {
  if (typeof e?.input === "string") {
    let t = e.input.trim();
    if (t) return qr.createHash("sha256").update(t).digest("hex").slice(0, 16)
  }
  if (Array.isArray(e?.input)) {
    for (let n of e.input) {
      if (!n || typeof n !== "object" || n.role !== "user") continue;
      let o = Zi(n).trim();
      if (!o || wv.some((s) => o.startsWith(s))) continue;
      return qr.createHash("sha256").update(o).digest("hex").slice(0, 16)
    }
    let t = JSON.stringify(e.input).trim();
    if (t && t !== "[]") return qr.createHash("sha256").update(t).digest("hex").slice(0, 16)
  }
  if (typeof e?.instructions === "string" && e.instructions.trim()) return qr.createHash("sha256").update(e.instructions.trim()).digest("hex").slice(0, 16);
  return
}

function ta(e, t) {
  if (Wd(t) || _d(t)) return !0;
  let n = Date.now(),
    o = Bn(e, t);
  if (o) {
    let u = Gt.get(o);
    if (u && n - u.at <= qt) return !0
  }
  let s = Qm(t),
    r = ea(t),
    a = Vm(e, t);
  if (a) {
    let u = Ym(a, n),
      c = Zm(e, t, a, u, o, s, r, n, !1);
    if (c.trusted && (c.parentHasCollab || c.parentKnown)) return !0
  }
  if (Xm(e)) {
    if (Hl(e, s, n, !1)) return !0;
    let c = typeof t?.model === "string" ? t.model.toLowerCase() : "",
      d = t?.tools,
      h = Array.isArray(d) && d.length > 0,
      p = Array.isArray(t?.input) ? t.input.length : 0;
    if (!h && p <= 2 && (c.includes("luna") || c.includes("terra") || c.includes("codex-auto-review"))) return !0
  }
  if (e.get("x-openai-subagent")?.trim()) {
    if (Hl(e, s, n, !0)?.hasCollab) return !0
  }
  let l = Jm(t);
  if (l) {
    let u = Xi.get(l);
    if (u && n - u.at <= qt && u.hasCollab) {
      if (r && u.promptFp && r !== u.promptFp) return !0
    }
  }
  return !1
}

function Ps(e, t) {
  let n = Date.now(),
    o = t?.client_metadata,
    s = Bn(e, t),
    r = ea(t),
    a = Qm(t),
    l = e.get("x-codex-installation-id")?.trim() || void 0,
    u = Vm(e, t);
  if (u) {
    let g = Ym(u, n);
    if (Zm(e, t, u, g, s, a, r, n, !0).trusted) {
      if (s && s !== g) mo(Gt, n), Gt.set(s, {
        root: g,
        at: n
      });
      return g
    }
  }
  if (s) {
    let g = Gt.get(s);
    if (g && n - g.at <= qt) return g.at = n, g.root
  }
  let c = Wd(t),
    d = _d(t),
    h = Xm(e),
    p = Boolean(e.get("x-openai-subagent")?.trim()),
    f = Jm(t);
  if (f) {
    let g = Xi.get(f),
      w = g && n - g.at <= qt ? g : void 0;
    if (c || d || h && Boolean(w) || Boolean(w?.hasCollab) && Boolean(r && w?.promptFp && r !== w.promptFp)) {
      let _ = w?.convKey ?? `cc_${f}`;
      if (s && s !== _) mo(Gt, n), Gt.set(s, {
        root: _,
        at: n
      });
      return _
    }
  }
  if (c) {
    let g = Hl(e, a, n, !1);
    if (g) {
      if (s && s !== g.convKey) mo(Gt, n), Gt.set(s, {
        root: g.convKey,
        at: n
      });
      return g.convKey
    }
    if (a) {
      let w = `sub_ws_${qr.createHash("sha256").update(xd(e,a)).digest("hex").slice(0,16)}`;
      if (s && s !== w) mo(Gt, n), Gt.set(s, {
        root: w,
        at: n
      });
      return w
    }
    return r ? `sub_${r}` : s
  }
  if (d || h || p) {
    let g = Hl(e, a, n, !d && !h);
    if (g && (d || h || g.hasCollab)) {
      if (s && s !== g.convKey) mo(Gt, n), Gt.set(s, {
        root: g.convKey,
        at: n
      });
      return g.convKey
    }
    if (s) return r ? `sub_${r}` : s;
    return r ? `sub_${r}` : void 0
  }
  let m;
  if (s) m = r ? `${s}:${r.slice(0,8)}` : s;
  else if (f) m = r ? `cc_${f}:${r.slice(0,8)}` : `cc_${f}`;
  else {
    let g = typeof o?.session_id === "string" && o.session_id.trim() || typeof o?.thread_id === "string" && o.thread_id.trim() || void 0;
    if (g) m = r ? `${g}:${r.slice(0,8)}` : g;
    else m = r ? `conv_${r}` : void 0
  }
  if (m) {
    let g = Sv(t);
    mo(Is, n);
    let w = (s ? Is.get(s) : void 0) ?? Is.get(m),
      b = g || Boolean(w && w.convKey === m && w.hasCollab),
      _ = {
        convKey: m,
        cwd: a ?? w?.cwd,
        installId: l ?? w?.installId,
        hasCollab: b,
        at: n
      };
    if (Is.set(m, _), s) Is.set(s, _);
    if (a) {
      mo(Or, n);
      let k = xd(e, a),
        y = Or.get(k),
        S = Boolean(y?.collabConvKey && y.collabAt && n - y.collabAt <= qt),
        T = b ? m : S ? y.collabConvKey : y && y.hasCollab && n - y.at <= qt ? y.convKey : void 0,
        v = b ? n : S ? y.collabAt : y && y.hasCollab && n - y.at <= qt ? y.at : void 0;
      Or.set(k, {
        convKey: m,
        cwd: Mr(a),
        installId: l,
        hasCollab: b,
        at: n,
        collabConvKey: T,
        collabAt: v
      })
    }
    if (f) {
      mo(Xi, n);
      let k = Xi.get(f);
      Xi.set(f, {
        convKey: m,
        promptFp: r ?? k?.promptFp,
        hasCollab: g || Boolean(k && k.convKey === m && k.hasCollab),
        at: n
      })
    }
  }
  return m
}
var qr, yv, wv, bv, kv, xv, vv, Km, qt = 2700000,
  Hm = 256,
  _v = 4,
  Wv = 2,
  Gt, Or, Xi, Is, jl;
