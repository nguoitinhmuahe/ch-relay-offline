// 019-session-header-id-2.js
// role: session-header-id-2  |  bundle lines 11861-12240 (379 lines)
// require-group wrapper: var $s = ee(() => { ... })

  Qi();
  fa();
  pc();
  o0 = ["send_message", "followup_task", "interrupt_agent", "list_agents", "wait_agent", "spawn_agent", "imagegen", "image_gen.imagegen"], jd = new Set(o0);
  zf = new Set, Gf = new Map, Hf = new Set;
  a0 = new Set(["bash", "edit", "write", "read", "multiedit", "grep", "glob", "ls", "exec", "exec_command", "write_stdin", "apply_patch", "view_image", "js", "mcp__cua_repl__js", "mcp__node_repl__js", "agent", "task", "todowrite", "todo_write", "web_fetch", "webfetch", "web_search", "websearch", "win_bash", "powershell", "pwsh", "shell", "run_command", "runcommand", "workflow", "terminal_send", "terminal_read", "terminal_open", "terminal_close", "team_comment", "team_task_update", "team_task_create", "subagent", "subagent_codex", "subagent_fork", "spawn_teammate", "read_file", "write_file", "edit_file", "replace_in_file", "search_files"]);
  ya = new Map, wa = new Map, $f = new Map

function ka(e, t) {
  let n = t ? zn(void 0, t) : {},
    o = e && e.trim() || n.accountId || n.email || (t ? t.slice(-32) : "codex-default-node"),
    s = Zf.createHash("sha256").update("ch-relay-device-v1:").update(o.toLowerCase()).digest(),
    r = Uint8Array.from(s.subarray(0, 16));
  r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128;
  let a = Buffer.from(r).toString("hex"),
    l = `${a.slice(0,8)}-${a.slice(8,12)}-${a.slice(12,16)}-${a.slice(16,20)}-${a.slice(20,32)}`,
    u = Vf[s[16] % Vf.length];
  return {
    installationId: l,
    userAgent: `codex_cli_rs/${vc} ${u}`,
    profile: u,
    version: vc,
    originator: Sn
  }
}

function Bs(e, t, n, o = "text/event-stream", s = "application/json", r) {
  let a = new Headers;
  for (let h of p0) {
    let p = e.get(h);
    if (p) a.set(h, p)
  }
  let l = ka(n, t),
    u = a.get("user-agent")?.trim() ?? "",
    c = Jf.test(u);
  if (!c) a.set("user-agent", l.userAgent), a.set("version", l.version);
  else {
    let h = Qf.test(u) ? u.replace(Qf, `$1${vc}$2`) : u,
      p = Jf.exec(h),
      f = p?.[2] ?? l.version;
    if (r?.pooled && h.includes("(")) h = `${p?.[1]??"codex_cli_rs/"}${f} ${l.profile}`;
    a.set("user-agent", h);
    let m = a.get("version")?.trim() ?? "";
    if (!m) a.set("version", f);
    else if (m0.test(m)) a.set("version", vc)
  }
  let d = a.get("x-codex-installation-id")?.trim() ?? "";
  if (r?.pooled || !c || !d || d === "00000000-0000-0000-0000-000000000000") a.set("x-codex-installation-id", l.installationId), a.delete("x-oai-attestation");
  if (a.set("authorization", `Bearer ${t}`), n) a.set("chatgpt-account-id", n);
  else a.delete("chatgpt-account-id");
  if (!a.has("originator") || !c) a.set("originator", Sn);
  return a.set("content-type", s), a.set("accept", o), a
}

function Hn(e, t = "text/event-stream") {
  let n = new Headers;
  if (e.forEach((o, s) => {
      if (!h0.includes(s.toLowerCase())) n.set(s, o)
    }), !n.has("content-type")) n.set("content-type", t);
  return n
}

function Us(e) {
  return !!e && typeof e === "object" && !Array.isArray(e)
}

function y0(e) {
  let t = e.content;
  if (t === void 0) return "";
  if (typeof t === "string") return t;
  if (!Array.isArray(t)) return null;
  let n = "";
  for (let o of t) {
    if (!Us(o) || o.type !== "input_text" && o.type !== "text" || typeof o.text !== "string") return null;
    n += o.text
  }
  return n
}

function js(e, t, n) {
  let o = b0(e, t);
  if ((typeof o.prompt_cache_key !== "string" || !o.prompt_cache_key) && n) {
    let s = n.get("session-id")?.trim() || n.get("session_id")?.trim() || n.get("x-session-id")?.trim() || n.get("x-codex-parent-thread-id")?.trim() || n.get("thread-id")?.trim() || n.get("x-thread-id")?.trim() || n.get("x-conversation-id")?.trim() || n.get("x-zcode-trace-id")?.trim() || "",
      r = Array.isArray(o.input) && o.input.length > 0 ? o.input[o.input.length - 1]?.type : void 0;
    if (s && (r === "compaction_trigger" || /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s))) o.prompt_cache_key = s
  }
  if (Us(o.reasoning)) {
    let s = {
      ...o.reasoning
    };
    delete s.exclude, delete s.enabled;
    let r = typeof s.effort === "string" ? s.effort.trim().toLowerCase() : void 0,
      a = mf(t, r);
    if (a && g0.has(a)) s.effort = a;
    else delete s.effort;
    if (s.summary === "none" && /^gpt-6\.2-/i.test(t)) s.summary = "auto";
    o.reasoning = s
  }
  return o
}

function b0(e, t) {
  let n = {
    ...e,
    model: t
  };
  for (let o of f0) delete n[o];
  if (n.store = !1, process.env.CH_PARALLEL_CLAMP === "1") n.parallel_tool_calls = !1;
  if (Array.isArray(n.input)) {
    let o = n.input,
      s = [],
      r = !0,
      a = !1;
    for (let p of o) {
      if (!Xf(p)) continue;
      a = !0;
      let f = y0(p);
      if (f === null) {
        r = !1;
        break
      }
      s.push(f)
    }
    if (a && r) {
      o = o.filter((f) => !Xf(f));
      let p = s.filter(Boolean).join(`

`);
      if (p) n.instructions = n.instructions ? `${n.instructions}

${p}` : p
    }
    if (n.store === !1) o = o.filter((p) => !(Us(p) && (p.type === "item_reference" || p.type === "image_generation_call" || typeof p.id === "string" && p.id.startsWith("ig_") || p.type === "reasoning" && (typeof p.encrypted_content !== "string" || !p.encrypted_content.trim()))));
    let l = null;
    o = o.flatMap((p, f) => {
      if (!Us(p)) return [p];
      let m = p,
        g = m.type;
      if (g === "reasoning" && m.id === "rs_init") {
        let b = Gd(m.encrypted_content);
        if (!b || b === "rs_init") return [];
        m = {
          ...m,
          id: b
        }
      }
      if ("status" in m && !(g === "message" && m.role === "assistant") && !w0.has(String(g ?? ""))) {
        let {
          status: b,
          ..._
        } = m;
        m = _
      }
      if (g === "function_call" || g === "custom_tool_call") {
        let b = typeof m.call_id === "string" ? m.call_id.trim() : "";
        if (!b) {
          let _ = typeof m.id === "string" && m.id.trim() ? `call_${m.id.trim().replace(/^fc_/,"")}` : `call_repaired_${f}`;
          l = _, m = {
            ...m,
            call_id: _
          }
        } else if (l = null, m.call_id !== b) m = {
          ...m,
          call_id: b
        }
      } else if (g === "function_call_output" || g === "custom_tool_call_output") {
        let b = typeof m.call_id === "string" ? m.call_id.trim() : "";
        if (!b)
          if (l) m = {
            ...m,
            call_id: l
          }, l = null;
          else return [];
        else if (m.call_id !== b) m = {
          ...m,
          call_id: b
        }
      }
      if (m.type !== "function_call") return [m];
      let w = m.arguments;
      if (typeof w === "string" && w) try {
        return JSON.parse(w), [m]
      } catch {}
      return [{
        ...m,
        arguments: "{}"
      }]
    });
    let u = new Set,
      c = new Set,
      d = !1,
      h = !1;
    for (let p of o) {
      if (!Us(p)) {
        h = !1;
        continue
      }
      let f = p.type;
      if (f === "compaction" && typeof p.encrypted_content === "string" && p.encrypted_content.trim() !== "") {
        h = !0;
        continue
      }
      if (f === "function_call" || f === "custom_tool_call") {
        h = !1;
        let m = typeof p.call_id === "string" ? p.call_id : "";
        if (!m || u.has(m)) {
          d = !0;
          break
        }
        u.add(m), c.add(m)
      } else if (f === "function_call_output" || f === "custom_tool_call_output") {
        let m = typeof p.call_id === "string" ? p.call_id : "";
        if (!m) {
          d = !0;
          break
        }
        if (c.has(m)) c.delete(m);
        else if (h && !u.has(m)) u.add(m);
        else {
          d = !0;
          break
        }
      } else h = !1
    }
    if (d || c.size > 0) {
      let p = new Set,
        f = new Map,
        m = [],
        g = 1,
        w = !1;
      for (let _ of o) {
        if (!Us(_)) {
          w = !1, m.push({
            item: _
          });
          continue
        }
        let k = _.type;
        if (k === "compaction" && typeof _.encrypted_content === "string" && _.encrypted_content.trim() !== "") {
          w = !0, m.push({
            item: _
          });
          continue
        }
        if (k === "function_call" || k === "custom_tool_call") {
          w = !1;
          let y = typeof _.call_id === "string" && _.call_id ? _.call_id : `call_repaired_${g++}`,
            S = y;
          if (p.has(S)) {
            let E = 2;
            while (p.has(`${y}__dup${E}`)) E++;
            S = `${y}__dup${E}`
          }
          p.add(S);
          let T = _.call_id === S ? _ : {
              ..._,
              call_id: S
            },
            v = {
              effectiveCid: S,
              outType: k === "custom_tool_call" ? "custom_tool_call_output" : "function_call_output",
              answered: !1
            },
            x = f.get(y);
          if (!x) x = [], f.set(y, x);
          x.push(v), m.push({
            item: T,
            slot: v
          })
        } else if (k === "function_call_output" || k === "custom_tool_call_output") {
          let y = typeof _.call_id === "string" ? _.call_id : "",
            S = y ? f.get(y) : void 0,
            T = S && S.length > 0 ? S.shift() : void 0;
          if (T) {
            T.answered = !0;
            let v = _.call_id === T.effectiveCid && _.type === T.outType ? _ : {
              ..._,
              type: T.outType,
              call_id: T.effectiveCid
            };
            m.push({
              item: v
            })
          } else if (w && y && !p.has(y)) p.add(y), m.push({
            item: _
          })
        } else w = !1, m.push({
          item: _
        })
      }
      let b = [];
      for (let _ of m)
        if (b.push(_.item), _.slot && !_.slot.answered) b.push({
          type: _.slot.outType,
          call_id: _.slot.effectiveCid,
          output: "[interrupted \u2014 tool output was not recorded]"
        });
      o = b
    }
    n.input = o
  }
  return n
}

function An(e, t) {
  return t === e || t.startsWith(`${e}-`)
}

function tn(e) {
  if (!e || typeof e !== "object") return;
  let t = Number(e.input_tokens ?? 0),
    n = Number(e.output_tokens ?? 0),
    o = {
      inputTokens: Number.isFinite(t) ? t : 0,
      outputTokens: Number.isFinite(n) ? n : 0
    },
    s = Number(e.input_tokens_details?.cached_tokens);
  if (Number.isFinite(s)) o.cachedInputTokens = s;
  let r = Number(e.output_tokens_details?.reasoning_tokens);
  if (Number.isFinite(r)) o.reasoningOutputTokens = r;
  return o
}
class Kr {
  usage;
  model;
  failedCode;
  failedMessage;
  failedError;
  completed = !1;
  firstDeltaAt;
  decoder = new Cs;
  push(e) {
    for (let t of this.decoder.push(e))
      if (t.hasData) this.frame(t.event, t.data)
  }
  end() {
    for (let e of this.decoder.finish())
      if (e.hasData) this.frame(e.event, e.data)
  }
  frame(e, t) {
    if (this.firstDeltaAt === void 0 && (e?.endsWith(".delta") || /"type"\s*:\s*"[^"]*\.delta"/.test(t.slice(0, 120)))) this.firstDeltaAt = Date.now();
    if (!(e && /^(response\.(completed|incomplete|failed|done|created)|error)$/.test(e) || !e && /"type"\s*:\s*"(response\.(completed|incomplete|failed|done|created)|error)"/.test(t.slice(0, 200)))) return;
    let o;
    try {
      o = JSON.parse(t)
    } catch {
      return
    }
    let s = o?.type ?? e ?? "",
      r = o?.response;
    if (typeof r?.model === "string") this.model = r.model;
    if (s === "response.completed" || s === "response.incomplete" || s === "response.done") {
      this.completed = !0;
      let a = tn(r?.usage);
      if (a) this.usage = a
    } else if (s === "response.failed") {
      let a = r?.error ?? o?.error;
      this.setError(a);
      let l = tn(r?.usage);
      if (l) this.usage = l
    } else if (s === "error") this.setError(o?.error ?? o)
  }
  setError(e) {
    if (!e || typeof e !== "object") {
      this.failedCode ??= "upstream_error";
      return
    }
    if (this.failedError = e, this.failedCode = String(e.code ?? e.type ?? "upstream_error"), typeof e.message === "string") this.failedMessage = e.message
  }
  get quotaFailure() {
    return this.failedCode !== void 0 && k0.has(this.failedCode)
  }
}
var Zf, Hd = "https://chatgpt.com/backend-api/codex",
  Tn, Hr, _c = (e) => `${Hd}/images/${e}`,
  p0, h0, m0, Qf, Jf, vc = "0.167.1",
  Vf, f0, g0, Xf = (e) => Us(e) && (e.type === void 0 || e.type === "message") && e.role === "system",
  w0, k0;
