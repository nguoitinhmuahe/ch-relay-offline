// 074-refusal-content-map-2.js
// role: refusal-content-map-2  |  bundle lines 26806-27485 (679 lines)
// require-group wrapper: var Nk = ee(() => { ... })

  dn();
  Qi();
  ze();
  zs();
  aa();
  pc()

function ST(e) {
  let t = typeof e === "string" ? e.trim() : "";
  if (!t) return process.env.CH_CLAUDE_MODEL ?? "gpt-6-astra";
  if (/^(?:openai\/)?gpt-6\.0-(astra|sol|luna)$/i.test(t)) return t.replace(/gpt-6\.0-/i, "gpt-6-").toLowerCase();
  let n = t.replace(/^(?:anthropic|claude)\//i, "");
  if (!/^(claude|default|sonnet|opus|haiku|inherit)/i.test(n)) return t;
  if (/opus/i.test(n)) return process.env.CH_CLAUDE_OPUS_MODEL ?? "gpt-6.1-sol";
  if (/haiku/i.test(n)) return process.env.CH_CLAUDE_HAIKU_MODEL ?? "gpt-5.6-terra";
  return process.env.CH_CLAUDE_MODEL ?? "gpt-6-astra"
}

function Lk(e) {
  if (typeof e === "string") return e;
  if (!Array.isArray(e)) return "";
  return e.map((t) => typeof t === "string" ? t : t?.type === "text" ? t.text ?? "" : "").join("")
}

function TT(e) {
  if (typeof e === "string") return e;
  if (!Array.isArray(e)) return "";
  return e.map((t) => {
    if (typeof t === "string") return t;
    if (t?.type === "text") return t.text ?? "";
    if (t?.type === "image") return "[image]";
    return ""
  }).join("")
}

function Xu(e, t, n) {
  for (let o of n) {
    if (!yn(o)) continue;
    let s = typeof o.id === "string" && o.id ? o.id : `enc:${o.encrypted_content.slice(0,64)}`;
    if (t.has(s)) continue;
    t.add(s), e.push(o)
  }
}

function AT(e) {
  let t = e.reasoning_effort ?? e.reasoning?.effort ?? e.output_config?.effort ?? e.thinking?.effort;
  if (typeof t === "string" && t.trim()) return t.trim().toLowerCase();
  let n = e.thinking;
  if (n && typeof n === "object") {
    let o = String(n.type ?? "").toLowerCase();
    if (o === "disabled") return "low";
    let s = Number(n.budget_tokens ?? n.budgetTokens);
    if (Number.isFinite(s) && s > 0) {
      if (s >= 30000) return "max";
      if (s >= 16000) return "xhigh";
      if (s >= 8000) return "high";
      if (s >= 2048) return "medium";
      return "low"
    }
    if (o === "enabled" || o === "adaptive") return "high"
  }
  return
}

function Fk(e) {
  let t = [],
    n = new Set;
  for (let u of e.messages ?? []) {
    let c = u?.role === "assistant" ? "assistant" : "user",
      d = u?.content;
    if (typeof d === "string" || !Array.isArray(d)) {
      let p = Lk(d);
      if (p) t.push({
        type: "message",
        role: c,
        content: [{
          type: c === "assistant" ? "output_text" : "input_text",
          text: p
        }]
      });
      continue
    }
    let h = [];
    for (let p of d) {
      if (!p || typeof p !== "object") continue;
      let f = String(p.type ?? "");
      if (f === "text") {
        if (p.text) h.push(String(p.text))
      } else if ((f === "thinking" || f === "redacted_thinking" || f === "reasoning") && c === "assistant") {
        if (yn(p)) Xu(t, n, [structuredClone(p)]);
        else if (typeof p.signature === "string" && p.signature) Xu(t, n, wc(p.signature));
        else if (typeof p.data === "string" && p.data) Xu(t, n, wc(p.data))
      } else if (f === "tool_use" && c === "assistant") {
        let m = String(p.id ?? "");
        if (Xu(t, n, fc(m)), h.length) t.push({
          type: "message",
          role: "assistant",
          content: [{
            type: "output_text",
            text: h.join("")
          }]
        }), h.length = 0;
        t.push({
          type: "function_call",
          call_id: m,
          name: String(p.name ?? "tool"),
          arguments: typeof p.input === "string" ? p.input : JSON.stringify(p.input ?? {})
        })
      } else if (f === "tool_result" && c === "user") {
        let m = TT(p.content);
        if (t.push({
            type: "function_call_output",
            call_id: String(p.tool_use_id ?? ""),
            output: p.is_error ? `Error: ${m}` : m
          }), !p.is_error && Array.isArray(p.content)) {
          let g = p.content.filter((w) => w?.type === "image" && w.source?.type === "base64" && w.source?.data).map((w) => ({
            type: "input_image",
            image_url: `data:${w.source.media_type??"image/png"};base64,${w.source.data}`
          }));
          if (g.length) t.push({
            type: "message",
            role: "user",
            content: g
          })
        }
      } else if (f === "image" && p.source?.type === "base64") t.push({
        type: "message",
        role: "user",
        content: [{
          type: "input_image",
          image_url: `data:${p.source.media_type??"image/png"};base64,${p.source.data}`
        }]
      })
    }
    if (h.length) t.push({
      type: "message",
      role: c,
      content: [{
        type: c === "assistant" ? "output_text" : "input_text",
        text: h.join("")
      }]
    })
  }
  let o = e.system,
    s = typeof o === "string" ? o : Array.isArray(o) ? o.map((u) => typeof u === "string" ? u : u?.text ?? "").filter(Boolean).join(`

`) : "",
    r = Array.isArray(e.tools) ? e.tools.map((u) => ({
      type: "function",
      name: String(u?.name ?? "tool"),
      description: String(u?.description ?? ""),
      parameters: u?.input_schema ?? {},
      strict: !1
    })) : void 0,
    a = {
      model: ST(e.model),
      store: !1,
      stream: !0,
      input: t,
      max_output_tokens: Math.max(1, Number(e.max_tokens) || 8192)
    };
  if (s) a.instructions = s;
  if (r?.length) Gn(r, t), a.tools = r;
  let l = AT(e);
  if (l) a.reasoning = {
    effort: l
  };
  if (typeof e.prompt_cache_key === "string" && e.prompt_cache_key) a.prompt_cache_key = e.prompt_cache_key;
  if (typeof e.service_tier === "string" && e.service_tier) a.service_tier = e.service_tier;
  if (e.tool_choice && typeof e.tool_choice === "object") {
    let u = e.tool_choice;
    if (u.type === "none") a.tool_choice = "none";
    else if (r?.length) a.tool_choice = u.type === "any" ? "required" : u.type === "tool" && u.name ? {
      type: "function",
      name: String(u.name)
    } : "auto";
    if (u.disable_parallel_tool_use) a.parallel_tool_calls = !1
  }
  if (typeof e.temperature === "number") a.temperature = e.temperature;
  if (typeof e.top_p === "number") a.top_p = e.top_p;
  if (e.metadata && typeof e.metadata === "object" && !Array.isArray(e.metadata)) a.metadata = e.metadata;
  return a
}
async function CT(e) {
  let t = Un(e.body),
    n = {
      text: "",
      thinkingBlocks: [],
      toolCalls: [],
      usage: void 0,
      incomplete: !1,
      failed: void 0
    },
    o = new Map,
    s = new Map,
    r = [],
    a = "__default__",
    l = !1;
  for (;;) {
    let u = await t.read();
    if (!u) break;
    for (let c of u) {
      let {
        json: d,
        type: h
      } = $n(c);
      if (!d) continue;
      if (h === "response.output_text.delta") n.text += String(d.delta ?? "");
      else if (h === "response.output_item.added" && d.item?.type === "reasoning") {
        let p = String(d.item.id ?? d.output_index ?? "__default__");
        if (a = p, !s.has(p)) {
          let f = {
            thinking: "",
            signature: typeof d.item.id === "string" ? d.item.id : ""
          };
          s.set(p, f), n.thinkingBlocks.push(f)
        }
      } else if (h === "response.reasoning_summary_text.delta" && d.item_id !== "rs_init") {
        let p = String(d.delta ?? "");
        if (!p) continue;
        let f = String(d.item_id ?? d.output_index ?? a),
          m = s.get(f);
        if (!m) m = {
          thinking: "",
          signature: typeof d.item_id === "string" ? d.item_id : ""
        }, s.set(f, m), n.thinkingBlocks.push(m);
        m.thinking += p
      } else if (h === "response.output_item.done" && d.item?.type === "reasoning") {
        if (yn(d.item)) {
          Gr(d.item), r.push(structuredClone(d.item));
          let p = String(d.item.id ?? d.output_index ?? a),
            f = s.get(p);
          if (f && typeof d.item.id === "string" && d.item.id) f.signature = d.item.id
        }
      } else if (h === "response.output_item.done" && (d.item?.type === "function_call" || d.item?.type === "custom_tool_call")) {
        let p = d.item,
          f = o.get(p.id) ?? n.toolCalls.length;
        o.set(p.id, f);
        let m = p.call_id ?? p.id ?? `toolu_${f}`;
        if (r.length) Fs(m, r), r.length = 0;
        let g = String(p.arguments ?? p.input ?? "");
        n.toolCalls[f] = {
          id: m,
          name: p.name ?? "tool",
          arguments: p.type === "function_call" ? ba(g, p.name) : g
        }
      } else if (h === "response.completed" || h === "response.done") return l = !0, n.usage = d.response?.usage, t.finish(), n;
      else if (h === "response.incomplete") return l = !0, n.usage = d.response?.usage, n.incomplete = !0, t.finish(), n;
      else if (h === "response.failed" || h === "error") return l = !0, n.failed = JSON.stringify(d.response?.error ?? d.error ?? "upstream error").slice(0, 300), t.finish(), n
    }
  }
  if (!l) n.failed ??= "Upstream ended without a completed response.";
  return n
}

function $k(e) {
  return {
    input_tokens: e?.input_tokens ?? 0,
    output_tokens: e?.output_tokens ?? 0,
    ...Number.isFinite(e?.input_tokens_details?.cached_tokens) ? {
      cache_read_input_tokens: e.input_tokens_details.cached_tokens
    } : {}
  }
}
async function Uk(e, t) {
  let n = await CT(e);
  if (n.failed) return Response.json({
    type: "error",
    error: {
      type: "api_error",
      message: n.failed
    }
  }, {
    status: 500
  });
  let o = [];
  for (let s of n.thinkingBlocks)
    if (s.thinking) o.push({
      type: "thinking",
      thinking: s.thinking,
      ...s.signature ? {
        signature: s.signature
      } : {}
    });
  if (n.text) o.push({
    type: "text",
    text: n.text
  });
  for (let s of n.toolCalls) {
    let r = {};
    try {
      r = JSON.parse(s.arguments || "{}")
    } catch {}
    o.push({
      type: "tool_use",
      id: s.id,
      name: s.name,
      input: r
    })
  }
  return Response.json({
    id: Uh(),
    type: "message",
    role: "assistant",
    model: t,
    content: o,
    stop_reason: RT(n),
    stop_sequence: null,
    usage: $k(n.usage)
  })
}

function Bk(e, t) {
  let n = Uh(),
    o = new TextEncoder,
    s = Un(e.body),
    r = !1,
    a = !1,
    l = new ca,
    u = [],
    c = 0,
    d = new Set,
    h = !1,
    p = 0,
    f = (b, _) => `event: ${b}
data: ${JSON.stringify(_)}

`,
    m = (b) => {
      if (r) return;
      r = !0, b.enqueue(o.encode(f("message_start", {
        type: "message_start",
        message: {
          id: n,
          type: "message",
          role: "assistant",
          model: t,
          content: [],
          stop_reason: null,
          stop_sequence: null,
          usage: {
            input_tokens: p,
            output_tokens: 0
          }
        }
      })))
    },
    g = (b, _, k, y = !1) => {
      if (a) return;
      a = !0;
      for (let v of [...d].sort((x, E) => x - E)) b.enqueue(o.encode(f("content_block_stop", {
        type: "content_block_stop",
        index: v
      })));
      let S = $k(_);
      if (k) b.enqueue(o.encode(f("error", {
        type: "error",
        error: {
          type: "api_error",
          message: "upstream error"
        }
      })));
      let T = k ? "end_turn" : y ? "max_tokens" : h ? "tool_use" : "end_turn";
      b.enqueue(o.encode(f("message_delta", {
        type: "message_delta",
        delta: {
          stop_reason: T,
          stop_sequence: null
        },
        usage: {
          output_tokens: S.output_tokens
        }
      }))), b.enqueue(o.encode(f("message_stop", {
        type: "message_stop"
      }))), b.close(), s.finish()
    },
    w = new ReadableStream({
      async pull(b) {
        while (!a) {
          let _ = await s.read();
          if (a) return;
          if (!_) {
            m(b), g(b, void 0, !0);
            return
          }
          for (let k of _) {
            let {
              json: y,
              type: S
            } = $n(k);
            if (!y) continue;
            if (S === "response.created") p = y.response?.usage?.input_tokens ?? 0, m(b);
            else if (S === "response.output_item.added") {
              m(b);
              let T = y.item;
              if (T?.type === "message") {
                let v = c;
                if (!l.add(y, {
                    index: v,
                    kind: T.type
                  })) continue;
                c++, d.add(v), b.enqueue(o.encode(f("content_block_start", {
                  type: "content_block_start",
                  index: v,
                  content_block: {
                    type: "text",
                    text: ""
                  }
                })))
              } else if (T?.type === "function_call" || T?.type === "custom_tool_call") {
                let v = c,
                  x = T.call_id ?? T.id ?? `toolu_${v}`;
                if (!l.add(y, {
                    index: v,
                    kind: T.type,
                    callId: x
                  })) continue;
                if (u.length) Fs(x, u), u.length = 0;
                c++, h = !0, d.add(v), b.enqueue(o.encode(f("content_block_start", {
                  type: "content_block_start",
                  index: v,
                  content_block: {
                    type: "tool_use",
                    id: x,
                    name: T.name ?? "tool",
                    input: {}
                  }
                })))
              } else if (T?.type === "reasoning") l.add(y, {
                index: -1,
                kind: "reasoning",
                itemId: typeof T.id === "string" ? T.id : void 0
              })
            } else if (S === "response.reasoning_summary_text.delta" && y.item_id !== "rs_init") {
              let T = String(y.delta ?? "");
              if (!T) continue;
              m(b);
              let v = l.get(y);
              if (!v) {
                if (v = {
                    index: c,
                    kind: "reasoning",
                    itemId: typeof y.item_id === "string" ? y.item_id : void 0
                  }, !l.add(y, v)) continue;
                c++
              } else if (v.index < 0) v.index = c++;
              if (v.kind !== "reasoning") continue;
              let x = v.index;
              if (!d.has(x)) d.add(x), b.enqueue(o.encode(f("content_block_start", {
                type: "content_block_start",
                index: x,
                content_block: {
                  type: "thinking",
                  thinking: ""
                }
              })));
              b.enqueue(o.encode(f("content_block_delta", {
                type: "content_block_delta",
                index: x,
                delta: {
                  type: "thinking_delta",
                  thinking: T
                }
              })))
            } else if (S === "response.output_text.delta") {
              m(b);
              let T = l.get(y);
              if (!T) {
                if (T = {
                    index: c,
                    kind: "message"
                  }, !l.add(y, T)) continue;
                c++
              }
              if (T.kind !== "message") continue;
              let v = T.index;
              if (!d.has(v)) d.add(v), b.enqueue(o.encode(f("content_block_start", {
                type: "content_block_start",
                index: v,
                content_block: {
                  type: "text",
                  text: ""
                }
              })));
              b.enqueue(o.encode(f("content_block_delta", {
                type: "content_block_delta",
                index: v,
                delta: {
                  type: "text_delta",
                  text: String(y.delta ?? "")
                }
              })))
            } else if (S === "response.custom_tool_call_input.delta") {
              let T = l.get(y);
              if (!T || T.kind !== "custom_tool_call") continue;
              let v = T.index;
              b.enqueue(o.encode(f("content_block_delta", {
                type: "content_block_delta",
                index: v,
                delta: {
                  type: "input_json_delta",
                  partial_json: String(y.delta ?? "")
                }
              })))
            } else if (S === "response.output_item.done") {
              if (y.item?.type === "reasoning") {
                if (yn(y.item)) Gr(y.item), u.push(structuredClone(y.item));
                let E = l.close(y);
                if (E && E.index >= 0 && d.delete(E.index)) {
                  let O = typeof y.item?.id === "string" && y.item.id ? y.item.id : E.itemId;
                  if (O) b.enqueue(o.encode(f("content_block_delta", {
                    type: "content_block_delta",
                    index: E.index,
                    delta: {
                      type: "signature_delta",
                      signature: O
                    }
                  })));
                  b.enqueue(o.encode(f("content_block_stop", {
                    type: "content_block_stop",
                    index: E.index
                  })))
                }
                continue
              }
              let T = l.get(y),
                v = y.item?.call_id ?? y.item?.id ?? T?.callId;
              if (v && u.length && (y.item?.type === "function_call" || y.item?.type === "custom_tool_call")) Fs(v, u), u.length = 0;
              if (!T || T.kind !== y.item?.type) continue;
              let x = l.close(y)?.index;
              if (x !== void 0 && x >= 0 && d.delete(x)) {
                if (y.item?.type === "function_call") {
                  let E = ba(String(y.item.arguments ?? "{}"), y.item.name);
                  b.enqueue(o.encode(f("content_block_delta", {
                    type: "content_block_delta",
                    index: x,
                    delta: {
                      type: "input_json_delta",
                      partial_json: E
                    }
                  })))
                }
                b.enqueue(o.encode(f("content_block_stop", {
                  type: "content_block_stop",
                  index: x
                })))
              }
            } else if (S === "response.completed" || S === "response.incomplete") {
              g(b, y.response?.usage, !1, S === "response.incomplete");
              return
            } else if (S === "response.failed" || S === "error") {
              m(b), g(b, y.response?.usage, !0);
              return
            }
          }
          if ((b.desiredSize ?? 0) <= 0) return
        }
      },
      cancel(b) {
        a = !0, s.cancel(b)
      }
    });
  return new Response(w, {
    status: e.status,
    headers: {
      "content-type": "text/event-stream",
      "cache-control": "no-cache"
    }
  })
}

function jk(e) {
  if (process.env.CH_CLAUDE_ALLOW_SIDE_QUERIES === "1") return null;
  if (Array.isArray(e.tools) && e.tools.length > 0) return null;
  let t = e.system,
    n = typeof t === "string" ? t : Array.isArray(t) ? t.map((a) => typeof a === "string" ? a : a?.text ?? "").join(`
`) : "",
    s = (Array.isArray(e.messages) ? e.messages : []).at(-1),
    r = s?.role === "user" ? Lk(s.content) : "";
  if (r.includes("most recent action in 3-5 words using present tense (-ing)") || n.includes("You write a 3-5 word progress label for a background agent")) return "Working on current task";
  if (r.includes("Generate a short kebab-case name (2-4 words) that captures the main topic") || n.includes("Generate a short kebab-case name (2-4 words) that captures the main topic")) return JSON.stringify({
    name: "coding-session"
  });
  if (r.includes("the title in the language of the description, the branch name in English") || n.includes("the title in the language of the description, the branch name in English")) return JSON.stringify({
    title: "Coding task",
    branch: "claude/task"
  });
  if (r.includes("[SUGGESTION MODE: Suggest what the user might naturally type next into Claude Code.]")) return "";
  if (r.includes("The user stepped away and is coming back. Recap in under 40 words")) return "Ready to continue.";
  if (n.includes("Write a short summary label describing what these tool calls accomplished.")) return "Completed tool actions";
  if (r.includes("2-4 word lowercase label for this job. User:")) return "coding task";
  if (n.includes("You read a Claude Code user's own configuration") && n.includes("encourages_subagents")) return JSON.stringify({
    encourages_subagents: !1,
    sources: []
  });
  if (n.includes('Reply with only a JSON object of the form {"selected_memories":') || r.startsWith("Select memories relevant to:")) return JSON.stringify({
    selected_memories: []
  });
  return null
}

function zk(e, t, n = !0) {
  let o = Uh();
  if (!n) return Response.json({
    id: o,
    type: "message",
    role: "assistant",
    model: t,
    content: [{
      type: "text",
      text: e
    }],
    stop_reason: "end_turn",
    stop_sequence: null,
    usage: {
      input_tokens: 0,
      output_tokens: 1
    }
  });
  let s = (a, l) => `event: ${a}
data: ${JSON.stringify(l)}

`,
    r = s("message_start", {
      type: "message_start",
      message: {
        id: o,
        type: "message",
        role: "assistant",
        model: t,
        content: [],
        stop_reason: null,
        stop_sequence: null,
        usage: {
          input_tokens: 0,
          output_tokens: 0
        }
      }
    }) + s("content_block_start", {
      type: "content_block_start",
      index: 0,
      content_block: {
        type: "text",
        text: ""
      }
    }) + s("content_block_delta", {
      type: "content_block_delta",
      index: 0,
      delta: {
        type: "text_delta",
        text: e
      }
    }) + s("content_block_stop", {
      type: "content_block_stop",
      index: 0
    }) + s("message_delta", {
      type: "message_delta",
      delta: {
        stop_reason: "end_turn",
        stop_sequence: null
      },
      usage: {
        output_tokens: 1
      }
    }) + s("message_stop", {
      type: "message_stop"
    });
  return new Response(r, {
    status: 200,
    headers: {
      "content-type": "text/event-stream",
      "cache-control": "no-cache"
    }
  })
}
var WT = 0,
  Uh = () => `msg_${Date.now().toString(36)}${(WT++).toString(36)}`,
  RT = (e) => e.failed ? "end_turn" : e.incomplete ? "max_tokens" : e.toolCalls.length ? "tool_use" : "end_turn";
