// 035-refusal-content-map.js
// role: refusal-content-map  |  bundle lines 17256-17750 (494 lines)
// require-group wrapper: var Vc = ee(() => { ... })

  ct();
  Oy = require("crypto")

function L_(e) {
  return `-${((e?eu.createHash("sha256").update(e,"utf8").digest():eu.randomBytes(8)).readBigUInt64BE(0)&0x7fffffffffffffffn).toString()}`
}

function $y(e) {
  let t = /^data:([^;,]+)(?:;[^,]*)?;base64,(.*)$/s.exec(e);
  return t ? {
    mime: t[1],
    data: t[2]
  } : null
}

function F_(e) {
  let t = e.image_url;
  if (typeof t === "string") return t;
  if (t && typeof t === "object" && typeof t.url === "string") return t.url;
  return
}

function Zc(e) {
  if (typeof e === "string") return e ? [{
    text: e
  }] : [];
  if (!Array.isArray(e)) return [];
  let t = [];
  for (let n of e) {
    if (!n || typeof n !== "object") continue;
    let o = n,
      s = o.type;
    if ((s === "input_text" || s === "output_text" || s === "text" || s === "summary_text") && typeof o.text === "string") {
      if (o.text) t.push({
        text: o.text
      })
    } else if (s === "input_image" || s === "image_url") {
      let r = F_(o);
      if (!r) continue;
      let a = $y(r);
      t.push(a ? {
        inline_data: {
          mime_type: a.mime,
          data: a.data
        }
      } : {
        text: `[image: ${r}]`
      })
    } else if (s === "input_file") {
      let r = typeof o.file_data === "string" ? $y(o.file_data) : null;
      if (r) t.push({
        inline_data: {
          mime_type: r.mime,
          data: r.data
        }
      });
      else t.push({
        text: `[file: ${String(o.filename??o.file_url??"attachment")}]`
      })
    } else if (s === "refusal" && typeof o.refusal === "string") t.push({
      text: o.refusal
    })
  }
  return t
}

function By(e) {
  return Zc(e).map((t) => typeof t.text === "string" ? t.text : "").filter(Boolean).join(`
`)
}

function jy(e) {
  if (typeof e === "string") return {
    text: e || Xc,
    media: []
  };
  if (Array.isArray(e)) {
    let t = Zc(e);
    return {
      text: t.filter((o) => typeof o.text === "string").map((o) => o.text).join(`
`) || Xc,
      media: t.filter((o) => o.inline_data)
    }
  }
  if (e && typeof e === "object") {
    let t = e;
    if (typeof t.content === "string") return {
      text: t.content || Xc,
      media: []
    };
    if (Array.isArray(t.content)) return jy(t.content);
    return {
      text: JSON.stringify(e),
      media: []
    }
  }
  return {
    text: Xc,
    media: []
  }
}

function Uy(e) {
  return e.replace(/[^A-Za-z0-9_-]/g, "_") || `call_${crypto.randomUUID().slice(0,8)}`
}

function $_(e) {
  if (e && typeof e === "object" && !Array.isArray(e)) return e;
  if (typeof e !== "string" || !e.trim()) return {};
  try {
    let t = JSON.parse(e);
    return t && typeof t === "object" && !Array.isArray(t) ? t : {
      value: t
    }
  } catch {
    return {
      input: e
    }
  }
}

function U_(e, t) {
  let n = [],
    o = [],
    s = () => {
      let c = o[o.length - 1];
      if (c?.kind === "model") return c;
      let d = {
        kind: "model",
        parts: [],
        calls: []
      };
      return o.push(d), d
    },
    r = new Map,
    a = (c, d, h, p) => {
      let f = t.codec.toWire(d),
        m = Uy(c);
      r.set(c, d);
      let g = {
          functionCall: {
            name: f,
            args: h,
            id: m
          }
        },
        w = Ao(p) ? p : void 0;
      if (!w) {
        if (w = Fy({
            callId: c,
            wireModel: t.wire,
            sessionId: t.sessionId,
            name: d,
            args: h,
            useSessionCache: !t.isClaude
          }), w) t.injected.push(c)
      }
      if (w) g.thoughtSignature = w;
      let b = s();
      b.parts.push(g), b.calls.push({
        id: m,
        wireName: f
      })
    };
  for (let c of e) {
    let d = c.type ?? (c.role ? "message" : void 0);
    if (d === "message") {
      let h = String(c.role ?? "user");
      if (h === "system") {
        let p = By(c.content);
        if (p) n.push(p)
      } else if (h === "assistant") {
        let p = Zc(c.content).filter((f) => typeof f.text === "string");
        if (p.length) s().parts.push(...p)
      } else {
        let p = Zc(c.content);
        o.push({
          kind: "user",
          parts: p.length ? p : [{
            text: M_
          }]
        })
      }
    } else if (d === "function_call") {
      let h = c.extra_content?.google?.thought_signature;
      a(String(c.call_id ?? c.id ?? ""), String(c.name ?? ""), $_(c.arguments), h)
    } else if (d === "custom_tool_call") a(String(c.call_id ?? c.id ?? ""), String(c.name ?? ""), {
      input: String(c.input ?? "")
    }, void 0);
    else if (d === "function_call_output" || d === "custom_tool_call_output") {
      let h = String(c.call_id ?? ""),
        p = jy(c.output);
      o.push({
        kind: "tool",
        callId: Uy(h),
        name: r.get(h),
        text: p.text,
        media: p.media
      })
    }
  }
  let l = [];
  for (let c = 0; c < o.length; c++) {
    let d = o[c];
    if (d.kind === "user") l.push({
      role: "user",
      parts: d.parts
    });
    else if (d.kind === "tool") l.push({
      role: "user",
      parts: [{
        text: `[tool_result without adjacent tool_use: ${d.name??d.callId}]
${d.text}`
      }, ...d.media]
    });
    else {
      if (!d.parts.length) continue;
      if (l.push({
          role: "model",
          parts: d.parts
        }), !d.calls.length) continue;
      let h = new Map,
        p = [],
        f = c + 1,
        m = new Set(d.calls.map((w) => w.id));
      while (f < o.length && o[f].kind === "tool") {
        let w = o[f];
        if (m.has(w.callId) && !h.has(w.callId)) h.set(w.callId, w);
        else p.push(w);
        f++
      }
      let g = [];
      for (let w of d.calls) {
        let b = h.get(w.id);
        if (g.push({
            functionResponse: {
              name: w.wireName,
              id: w.id,
              response: {
                result: b ? b.text : D_
              }
            }
          }), b) g.push(...b.media)
      }
      for (let w of p) g.push({
        text: `[tool_result without adjacent tool_use: ${w.name??w.callId}]
${w.text}`
      }, ...w.media);
      l.push({
        role: "user",
        parts: g
      }), c = f - 1
    }
  }
  let u = l[l.length - 1];
  if (!u || u.role === "model") l.push({
    role: "user",
    parts: [{
      text: "(continue)"
    }]
  });
  return {
    system: n,
    contents: l
  }
}

function zy(e, t) {
  if (!/^gemini[-.\d]/i.test(e)) return;
  for (let n of t) {
    if (n.role !== "model") continue;
    let o = n.parts.find((s) => s.functionCall);
    if (o && !Ao(o.thoughtSignature)) o.thoughtSignature = Ap
  }
}

function B_(e) {
  for (let t of e)
    if (t.role !== "model")
      for (let n of t.parts) delete n.thoughtSignature, delete n.thought_signature;
    else t.parts = t.parts.filter((n) => !(n.thought === !0 && !Ao(n.thoughtSignature)))
}

function j_(e, t) {
  let n = [];
  for (let o of e ?? []) {
    let s = typeof o.name === "string" ? o.name : void 0;
    if (!s) continue;
    if (o.type === "function") n.push({
      name: t.toWire(s),
      ...typeof o.description === "string" ? {
        description: o.description
      } : {},
      parameters: Iy(o.parameters)
    });
    else if (o.type === "custom") {
      let r = o.format,
        a = typeof o.description === "string" ? o.description : "";
      if (r?.definition && r.definition.length <= 8000) a += `

The \`input\` argument must follow this ${r.syntax??"grammar"} grammar:
${r.definition}`;
      n.push({
        name: t.toWire(s),
        description: a.trim(),
        parameters: {
          type: "object",
          properties: {
            input: {
              type: "string",
              description: "Raw freeform input for this tool."
            }
          },
          required: ["input"]
        }
      })
    }
  }
  return n.length ? [{
    functionDeclarations: n
  }] : []
}

function z_(e, t) {
  if (e === void 0 || e === null || e === "auto") return;
  if (e === "none") return {
    functionCallingConfig: {
      mode: "NONE"
    }
  };
  if (e === "required") return {
    functionCallingConfig: {
      mode: "ANY"
    }
  };
  if (typeof e === "object") {
    let n = e,
      o = typeof n.name === "string" ? n.name : typeof n.function?.name === "string" ? n.function.name : void 0;
    if (o) return {
      functionCallingConfig: {
        mode: "ANY",
        allowedFunctionNames: [t.toWire(o)]
      }
    }
  }
  return
}

function G_(e) {
  for (let t of e)
    if ((t.type ?? "message") === "message" && t.role === "user") {
      let n = By(t.content);
      if (n) return n
    } return
}

function Gy(e, t, n, o) {
  let {
    wire: s,
    thinkingLevel: r
  } = ry(t, n), a = /claude/i.test(s), l = /^gemini-/i.test(s), u = typeof e.input === "string" ? [{
    type: "message",
    role: "user",
    content: e.input
  }] : Array.isArray(e.input) ? e.input : [], c = L_(o ? `codex-thread:${o}` : G_(u)), d = new Sp, h = [], p = j_(e.tools, d), {
    system: f,
    contents: m
  } = U_(u, {
    codec: d,
    wire: s,
    sessionId: c,
    isClaude: a,
    injected: h
  });
  if (a) B_(m);
  zy(s, m);
  let g = [e.instructions, ...f].filter((v) => typeof v === "string" && v.length > 0).join(`

`);
  if (g = g.replace(/^x-anthropic-billing-header:[^\n]*\n*/, ""), /^gemini-3\.[78]-flash/.test(s)) g = g.split(`

`).filter((v) => v.trim() !== N_).join(`

`);
  let w = {
    contents: m
  };
  if (g) w.systemInstruction = {
    parts: [{
      text: g
    }]
  };
  if (p.length) {
    w.tools = p;
    let v = z_(e.tool_choice, d);
    if (v) w.toolConfig = v;
    if (a)
      if (e.tool_choice === "none") delete w.tools, delete w.toolConfig;
      else {
        let x = w.toolConfig?.functionCallingConfig ?? {};
        w.toolConfig = {
          functionCallingConfig: {
            ...x,
            mode: "VALIDATED"
          }
        }
      }
  }
  let b = {},
    _ = ay(s),
    k = typeof e.max_output_tokens === "number" && e.max_output_tokens > 0 ? Math.floor(e.max_output_tokens) : void 0,
    y = _ !== void 0 ? Math.min(k ?? _, _) : k;
  if (y) b.maxOutputTokens = y;
  if (typeof e.temperature === "number" && e.temperature >= 0) b.temperature = Math.min(2, e.temperature);
  if (typeof e.top_p === "number" && e.top_p >= 0) b.topP = Math.min(1, e.top_p);
  let S = e.stop;
  if (Array.isArray(S)) {
    let v = [...new Set(S.filter((x) => typeof x === "string" && x.length > 0))].slice(0, 5);
    if (v.length) b.stopSequences = v
  }
  if (r || l) b.thinkingConfig = {
    ...r ? {
      thinkingLevel: r
    } : {},
    ...l ? {
      includeThoughts: !0
    } : {}
  };
  let T = e.text?.format;
  if (l && T && (T.type === "json_schema" || T.type === "json_object")) {
    if (b.responseMimeType = "application/json", T.type === "json_schema" && T.schema && typeof T.schema === "object") b.responseJsonSchema = T.schema
  }
  if (Object.keys(b).length) w.generationConfig = b;
  return w.sessionId = c, {
    wire: s,
    thinkingLevel: r,
    family: iy(s),
    sessionId: c,
    request: w,
    codec: d,
    injectedCallIds: h
  }
}

function Hy(e, t) {
  return {
    model: e.wire,
    userAgent: "antigravity",
    requestType: "agent",
    project: t,
    requestId: `agent-${crypto.randomUUID()}`,
    request: e.request
  }
}

function H_(e) {
  return /(?:input[_ ]schema|json schema|function[_ ]declarations?|x-mcp-header)/i.test(e)
}

function K_(e) {
  return /thinking[_ ]?(?:config|level)/i.test(e)
}

function Ky(e, t) {
  let n = e.request,
    o = !1;
  if (K_(t)) {
    let s = n.generationConfig;
    if (s && "thinkingConfig" in s) delete s.thinkingConfig, o = !0
  }
  if (H_(t)) {
    let s = n.tools?.[0]?.functionDeclarations ?? [],
      r = /function[_]?declarations(?:\.|\[)(\d+)/i.exec(t)?.[1] ?? /tools(?:\.|\[)(\d+)(?:\])?\.custom\.input_schema/i.exec(t)?.[1],
      a = r !== void 0 ? s[Number(r)] : void 0;
    for (let l of a ? [a] : s) l.parameters = {
      type: "object",
      properties: {}
    };
    if (s.length) o = !0
  }
  if (/signature/i.test(t)) {
    let s = n.contents;
    for (let r of s)
      for (let a of r.parts)
        if (a.thoughtSignature !== void 0) delete a.thoughtSignature, o = !0;
    zy(e.wire, s)
  }
  return o
}
var eu, M_ = "(empty)",
  Xc = "(empty tool output)",
  D_ = "[missing tool_result for this tool_use in history]",
  N_ = "You are a Claude agent, built on Anthropic's Claude Agent SDK.";
