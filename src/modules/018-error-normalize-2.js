// 018-error-normalize-2.js
// role: error-normalize-2  |  bundle lines 10942-11860 (918 lines)
// require-group wrapper: var pc = ee(() => { ... })

  Et();
  dc = {
    "codex-auto-review": "gpt-6-astra"
  };
  e0 = Mf(dc);
  Df = new TextEncoder().encode(`: keep-alive

`)

function hc(e) {
  if (typeof e === "string") return e;
  if (!Array.isArray(e)) return "";
  return e.map((t) => typeof t === "string" ? t : t?.type === "text" || t?.type === "input_text" || t?.type === "output_text" ? t.text ?? "" : "").join("")
}

function n0(e) {
  let t = typeof e === "string" ? e.trim() : "";
  if (!t) return t;
  if (/^(?:openai\/)?gpt-6\.0-(astra|sol|luna)$/i.test(t)) return t.replace(/gpt-6\.0-/i, "gpt-6-").toLowerCase();
  let n = t.replace(/^(?:anthropic|claude)\//i, "");
  if (!/^(claude|default|sonnet|opus|haiku|inherit)/i.test(n)) return t;
  if (/opus/i.test(n)) return process.env.CH_CLAUDE_OPUS_MODEL ?? "gpt-6.1-sol";
  if (/haiku/i.test(n)) return process.env.CH_CLAUDE_HAIKU_MODEL ?? "gpt-5.6-terra";
  return process.env.CH_CLAUDE_MODEL ?? "gpt-6-astra"
}

function Bf(e, t) {
  let n = e.replace(/^(?:collaboration(?:-optimize)?|multi_agent_v\d+|image_gen)(?:\.|__)/, "");
  if (jd.has(e) || jd.has(n)) return !0;
  if (t && jd.has(`${t}.${e}`)) return !0;
  if (t === "image_gen") return !0;
  return !1
}

function s0(e) {
  if (!e || typeof e !== "object" || Array.isArray(e)) return !1;
  let t = e;
  if ("enum" in t || "const" in t || "not" in t) return !0;
  for (let n of ["oneOf", "anyOf", "allOf"])
    if (n in t) {
      let o = t[n];
      if (!Array.isArray(o) || (!t.properties || typeof t.properties !== "object") && !o.some((a) => a && typeof a === "object" && a.properties && typeof a.properties === "object")) return !0;
      if (!o.every((a) => a && typeof a === "object" && !Array.isArray(a) && !("oneOf" in a) && !("anyOf" in a) && !("allOf" in a) && !("not" in a) && !("enum" in a) && !("const" in a) && !("$ref" in a))) return !0;
      let r = new Map;
      for (let a of o) {
        if (!a.properties || typeof a.properties !== "object" || Array.isArray(a.properties)) continue;
        for (let [l, u] of Object.entries(a.properties))
          if (u && typeof u === "object" && (("enum" in u) || ("const" in u))) {
            let c = JSON.stringify(u),
              d = r.get(l);
            if (d !== void 0 && d !== c) return !0;
            r.set(l, c)
          }
      }
    } return !1
}

function r0(e) {
  if (e === !0) return !0;
  if (!e || typeof e !== "object" || Array.isArray(e)) return !1;
  return Object.keys(e).length > 0
}

function jf(e) {
  return Boolean(e) && typeof e === "object" && !Array.isArray(e) && e.properties === void 0 && r0(e.additionalProperties)
}

function i0(e) {
  if (!e || typeof e !== "object") return !1;
  if (e.type === "null") return !0;
  if (Array.isArray(e.type) && e.type.includes("null")) return !0;
  if (Array.isArray(e.anyOf) && e.anyOf.some((t) => t?.type === "null")) return !0;
  if (Array.isArray(e.oneOf) && e.oneOf.some((t) => t?.type === "null")) return !0;
  return !1
}

function zd(e, t = 0) {
  if (!e || typeof e !== "object" || t > 16) return;
  if (Array.isArray(e)) {
    for (let r of e) zd(r, t + 1);
    return
  }
  let n = e.type === "object" || Array.isArray(e.type) && e.type.includes("object"),
    o = jf(e) || t > 0 && n && e.properties === void 0 && e.additionalProperties !== !1;
  if (!o && e.additionalProperties && typeof e.additionalProperties === "object") e.additionalProperties = !1;
  if (!o && n && e.properties === void 0) e.properties = {}, e.required = [], e.additionalProperties = !1;
  if ((e.type === "array" || Array.isArray(e.type) && e.type.includes("array")) && e.items === void 0) e.items = {
    anyOf: [{
      type: "string"
    }, {
      type: "number"
    }, {
      type: "boolean"
    }, {
      type: "null"
    }, {
      type: "array",
      items: {
        type: "string"
      }
    }, {
      type: "object",
      properties: {},
      required: [],
      additionalProperties: !1
    }]
  };
  for (let r of Object.values(e))
    if (r && typeof r === "object") zd(r, t + 1)
}

function Lf(e, t) {
  if (t && t.startsWith("mcp__") && t !== "mcp__cua_repl" && t !== "mcp__node_repl") return !0;
  if (e.startsWith("mcp__") && !e.startsWith("mcp__cua_repl") && !e.startsWith("mcp__node_repl")) return !0;
  return !1
}

function Ff(e, t) {
  if (t && t.startsWith("mcp__") && t !== "mcp__cua_repl" && t !== "mcp__node_repl") return t;
  if (e.startsWith("mcp__") && !e.startsWith("mcp__cua_repl") && !e.startsWith("mcp__node_repl")) {
    let n = e.split("__");
    return n.length >= 3 ? `mcp__${n[1]}` : e
  }
  return
}

function l0(e, t) {
  return e === "mcp__node_repl__js" || e === "mcp__cua_repl__js" || (t === "mcp__cua_repl" || t === "mcp__node_repl") && e === "js" || e === "js"
}

function c0(e) {
  let t = [];
  if (!Array.isArray(e) || !e.length) return new Set;
  let n = (a, l) => {
    for (let u of a) {
      if (u?.type === "namespace" && Array.isArray(u.tools)) {
        n(u.tools, typeof u.name === "string" && u.name ? u.name : l);
        continue
      }
      if (u?.type !== "function" || !u.parameters || typeof u.parameters !== "object") continue;
      let c = String(u.name ?? "");
      if ((s0(u.parameters) || qf(u, u.parameters)) && !l0(c, l)) continue;
      if (Bf(c, l)) continue;
      t.push({
        tool: u,
        name: c,
        nsName: l
      })
    }
  };
  n(e);
  let o = new Map;
  for (let a of t) {
    let l = Ff(a.name, a.nsName);
    if (l) o.set(l, (o.get(l) ?? 0) + 1)
  }
  let s = [...o.values()].some((a) => a > Nf);
  if (t.length <= ga && !s) return new Set(t.map((a) => a.tool));
  let r = new Set;
  for (let a of t) {
    if (r.size >= ga) break;
    if (!Lf(a.name, a.nsName) && a0.has(a.name.toLowerCase())) r.add(a.tool)
  }
  for (let a of t) {
    if (r.size >= ga) break;
    if (!Lf(a.name, a.nsName)) r.add(a.tool)
  }
  for (let a of t) {
    if (r.size >= ga) break;
    let l = Ff(a.name, a.nsName);
    if (l && (o.get(l) ?? 0) <= Nf) r.add(a.tool)
  }
  for (let a of t) {
    if (r.size >= ga) break;
    r.add(a.tool)
  }
  return r
}

function gc(e) {
  let t = {};
  if (!Array.isArray(e) || !e.length) return t;
  let n = (o, s) => {
    for (let r of o) {
      if (r?.type === "namespace" && Array.isArray(r.tools)) {
        n(r.tools, typeof r.name === "string" && r.name ? r.name : s);
        continue
      }
      if (r?.type !== "function" || typeof r.name !== "string") continue;
      let a = r.name,
        l = r.parameters?.properties,
        u;
      if ((a === "mcp__node_repl__js" || a === "mcp__cua_repl__js" || (s === "mcp__cua_repl" || s === "mcp__node_repl") && a === "js" || a === "js") && l && typeof l === "object" && !Array.isArray(l) && "code" in l && "title" in l) u = "completion_summary" in l || Array.isArray(r.parameters?.oneOf) && r.parameters.oneOf.some((d) => d?.properties && ("completion_summary" in d.properties)) ? ["code", "completion_summary", "title"] : ["code", "title"];
      else if (a === "view_image" && l && typeof l === "object" && !Array.isArray(l) && "path" in l) u = ["path"];
      else if ((a === "wait" || a === "functions__wait") && (!s || s === "functions") && l && typeof l === "object" && !Array.isArray(l) && "cell_id" in l) u = ["cell_id"];
      else u = Array.isArray(r.parameters?.required) ? [...r.parameters.required] : [];
      if (t[a] = u, s) t[`${s}.${a}`] = u
    }
  };
  return n(e), t
}

function Gn(e, t) {
  if (!Array.isArray(e) || !e.length) return;
  let n = c0(e),
    o = (s, r) => {
      if (s?.type === "namespace" && Array.isArray(s.tools)) {
        let m = typeof s.name === "string" && s.name ? s.name : r;
        for (let g of s.tools) o(g, m);
        return
      }
      if (s?.type !== "function" || !s.parameters || typeof s.parameters !== "object") return;
      if (!n.has(s)) return;
      let a = String(s.name ?? "");
      if (Bf(a, r)) return;
      let l = r && a ? `${r}.${a}` : void 0,
        u = new Set([a]);
      if (l) u.add(l);
      if (r && a) u.add(`${r}__${a}`);
      if (a) u.add(`functions.${a}`);
      let c = structuredClone(s.parameters);
      for (let m of ["oneOf", "anyOf", "allOf"])
        if (Array.isArray(c[m])) {
          for (let g of c[m])
            if (g && typeof g === "object" && !Array.isArray(g) && g.properties && typeof g.properties === "object") c.properties = {
              ...c.properties ?? {},
              ...g.properties
            };
          delete c[m]
        } zd(c);
      let d = c.properties;
      if (!d || typeof d !== "object" || Array.isArray(d)) return;
      if ((a === "mcp__node_repl__js" || a === "mcp__cua_repl__js" || (r === "mcp__cua_repl" || r === "mcp__node_repl") && a === "js" || a === "js") && "code" in d && "title" in d && (("timeout_ms" in d) || ("completion_summary" in d))) {
        if (delete d.timeout_ms, "completion_summary" in d) {
          let m = {
            code: d.code,
            completion_summary: d.completion_summary,
            title: d.title
          };
          for (let [g, w] of Object.entries(d))
            if (!(g in m)) m[g] = w;
          for (let g of Object.keys(d)) delete d[g];
          Object.assign(d, m), c.required = []
        } else c.required = ["code", "title"];
        if (Array.isArray(t))
          for (let m of t) {
            if (m?.type !== "function_call" || typeof m.name !== "string" || !u.has(m.name) && !(r && m.namespace === r && m.name === a) || typeof m.arguments !== "string") continue;
            try {
              let g = JSON.parse(m.arguments);
              if (g && typeof g === "object" && !Array.isArray(g) && "timeout_ms" in g) delete g.timeout_ms, m.arguments = JSON.stringify(g)
            } catch {}
          }
      }
      if (a === "view_image" && "path" in d && "detail" in d) {
        if (delete d.detail, c.required = ["path"], Array.isArray(t))
          for (let m of t) {
            if (m?.type !== "function_call" || typeof m.name !== "string" || !u.has(m.name) || typeof m.arguments !== "string") continue;
            try {
              let g = JSON.parse(m.arguments);
              if (g && typeof g === "object" && !Array.isArray(g) && "detail" in g) delete g.detail, m.arguments = JSON.stringify(g)
            } catch {}
          }
      }
      if ((a === "wait" || a === "functions__wait") && (!r || r === "functions") && "cell_id" in d && "terminate" in d) {
        let m = new Set(["wait", "functions.wait", "functions__wait"]);
        for (let w of u) m.add(w);
        let g = !1;
        if (Array.isArray(t))
          for (let w of t) {
            if (w?.type !== "function_call" || typeof w.name !== "string" || !m.has(w.name) || typeof w.arguments !== "string") continue;
            try {
              let b = JSON.parse(w.arguments);
              if (b && typeof b === "object" && !Array.isArray(b) && b.terminate === !0) {
                g = !0;
                break
              }
            } catch {}
          }
        if (!g) {
          if (delete d.terminate, c.required = ["cell_id"], Array.isArray(t))
            for (let w of t) {
              if (w?.type !== "function_call" || typeof w.name !== "string" || !m.has(w.name) || typeof w.arguments !== "string") continue;
              try {
                let b = JSON.parse(w.arguments);
                if (b && typeof b === "object" && !Array.isArray(b) && "terminate" in b) delete b.terminate, w.arguments = JSON.stringify(b)
              } catch {}
            }
        }
      }
      let h = Object.keys(d);
      if (!h.length) {
        s.parameters = c;
        return
      }
      let p = new Set(Array.isArray(c.required) ? c.required : []),
        f = new Set;
      for (let m of u)
        if (m) zf.add(m), Gf.set(m, f);
      for (let m of h) {
        let g = d[m];
        if (!g || typeof g !== "object" || Array.isArray(g)) continue;
        if (!jf(g) && g.additionalProperties && typeof g.additionalProperties === "object" && !Array.isArray(g.additionalProperties)) delete g.additionalProperties;
        if (p.has(m)) continue;
        if (!i0(g)) f.add(m), Hf.add(m);
        if (g.const !== void 0 && g.enum === void 0) g.enum = [g.const];
        if (g.type === void 0 && Array.isArray(g.enum) && g.enum.length > 0) {
          let w = g.enum.filter((b) => b !== null);
          if (w.length > 0) {
            if (w.every((b) => typeof b === "string")) g.type = "string";
            else if (w.every((b) => typeof b === "number")) g.type = w.every((b) => Number.isInteger(b)) ? "integer" : "number";
            else if (w.every((b) => typeof b === "boolean")) g.type = "boolean"
          }
        }
        if (Array.isArray(g.enum)) delete g.enum;
        if (g.const !== void 0) delete g.const;
        if (typeof g.type === "string" && g.type !== "null") g.type = [g.type, "null"];
        else if (Array.isArray(g.type) && !g.type.includes("null")) g.type = [...g.type, "null"];
        else if (Array.isArray(g.anyOf)) {
          if (!g.anyOf.some((w) => w?.type === "null")) g.anyOf = [...g.anyOf, {
            type: "null"
          }]
        } else if (Array.isArray(g.oneOf)) {
          let w = [...g.oneOf];
          if (!w.some((b) => b?.type === "null")) w.push({
            type: "null"
          });
          g.anyOf = w, delete g.oneOf
        } else if (typeof g.$ref === "string") {
          let w = g.$ref;
          delete g.$ref, g.anyOf = [{
            $ref: w
          }, {
            type: "null"
          }]
        }
      }
      if (c.required = h, s.parameters = c, !a || !Array.isArray(t)) return;
      for (let m of t) {
        if (m?.type !== "function_call" || typeof m.name !== "string" || !u.has(m.name) || typeof m.arguments !== "string") continue;
        try {
          let g = JSON.parse(m.arguments);
          if (g && typeof g === "object" && !Array.isArray(g)) {
            for (let w of h)
              if (!(w in g)) g[w] = null;
            m.arguments = JSON.stringify(g)
          }
        } catch {}
      }
    };
  for (let s of e) o(s)
}

function ba(e, t) {
  try {
    let n = JSON.parse(e);
    if (!n || typeof n !== "object" || Array.isArray(n)) return e;
    let o = Boolean(t && zf.has(t)),
      s = o ? Gf.get(t) : Hf,
      r = !1;
    if (typeof n.code === "string" && n.code.trim().length > 0) {
      if ("completion_summary" in n) delete n.completion_summary, r = !0
    } else if (typeof n.completion_summary === "string" && n.completion_summary.trim().length > 0 && (n.code === null || n.code === void 0 || typeof n.code === "string" && !n.code.trim())) {
      if ("code" in n) delete n.code, r = !0;
      if ("title" in n) delete n.title, r = !0
    }
    for (let a of Object.keys(n))
      if (a.startsWith("__pad")) delete n[a], r = !0;
      else if (n[a] === null) {
      if (o ? Boolean(s?.has(a)) : Boolean(s?.has(a)) || a === "skip") delete n[a], r = !0
    }
    return r ? JSON.stringify(n) : e
  } catch {
    return e
  }
}

function Kf(e, t) {
  for (let [n, o] of e)
    if (t - o.ts > yc) e.delete(n);
    else break;
  while (e.size > u0) {
    let n = e.keys().next().value;
    if (n === void 0) break;
    e.delete(n)
  }
}

function Gd(e) {
  let t = typeof e === "string" ? e.trim() : "";
  if (!t) return;
  let n = $f.get(t);
  if (!n) return;
  if (Date.now() - n.ts > yc) {
    $f.delete(t);
    return
  }
  return n.id
}

function yn(e) {
  return Boolean(e) && typeof e === "object" && !Array.isArray(e) && e.type === "reasoning" && typeof e.encrypted_content === "string" && e.encrypted_content.length > 0
}

function Gr(e) {
  if (!yn(e)) return;
  let t = Date.now(),
    n = structuredClone(e),
    o = Gd(n.encrypted_content);
  if (o && (!n.id || n.id === "rs_init")) n.id = o;
  if (typeof n.id === "string" && n.id) wa.delete(n.id), wa.set(n.id, {
    items: [n],
    ts: t
  }), Kf(wa, t)
}

function Fs(e, t) {
  let n = typeof e === "string" ? e.trim() : "";
  if (!n || !Array.isArray(t) || !t.length) return;
  let o = t.filter(yn).map((r) => structuredClone(r));
  if (!o.length) return;
  let s = Date.now();
  for (let r of o) Gr(r);
  ya.delete(n), ya.set(n, {
    items: o,
    ts: s
  }), Kf(ya, s)
}

function fc(e) {
  let t = typeof e === "string" ? e.trim() : "";
  if (!t) return [];
  let n = ya.get(t);
  if (!n) return [];
  if (Date.now() - n.ts > yc) return ya.delete(t), [];
  return n.items.map((o) => structuredClone(o))
}

function wc(e) {
  let t = typeof e === "string" ? e.trim() : "";
  if (!t) return [];
  let n = wa.get(t);
  if (n)
    if (Date.now() - n.ts > yc) wa.delete(t);
    else return n.items.map((o) => structuredClone(o));
  if (t.startsWith("{")) try {
    let o = JSON.parse(t);
    if (yn(o)) return [o]
  } catch {}
  return []
}

function mc(e, t, n) {
  for (let o of n) {
    if (!yn(o)) continue;
    let s = typeof o.id === "string" && o.id ? o.id : `enc:${o.encrypted_content.slice(0,64)}`;
    if (t.has(s)) continue;
    t.add(s), e.push(o)
  }
}

function bc(e) {
  let t = [],
    n = [],
    o = new Set;
  if (typeof e.system === "string" && e.system.trim()) n.push(e.system);
  else if (Array.isArray(e.system)) {
    let u = e.system.map((c) => typeof c === "string" ? c : c?.text ?? "").filter(Boolean).join(`

`);
    if (u) n.push(u)
  }
  let s = !0;
  for (let u of e.messages ?? []) {
    let c = u?.role;
    if (c === "system" || c === "developer") {
      let f = hc(u.content);
      if (!f) continue;
      if (s) n.push(f);
      else t.push({
        type: "message",
        role: "developer",
        content: [{
          type: "input_text",
          text: f
        }]
      });
      continue
    }
    if (s = !1, c === "tool") {
      t.push({
        type: "function_call_output",
        call_id: u.tool_call_id ?? u.call_id ?? "",
        output: hc(u.content)
      });
      continue
    }
    let d = c === "assistant" ? "output_text" : "input_text";
    if (c === "assistant" && Array.isArray(u.content))
      for (let f of u.content) {
        if (!f || typeof f !== "object") continue;
        if (yn(f)) mc(t, o, [structuredClone(f)]);
        else if ((f.type === "thinking" || f.type === "reasoning") && typeof f.signature === "string") mc(t, o, wc(f.signature))
      }
    let h = [];
    if (c === "assistant" && Array.isArray(u.tool_calls))
      for (let f of u.tool_calls) {
        let m = f?.function ?? {},
          g = String(m.name ?? f?.name ?? "").trim();
        if (!g) continue;
        let w = String(f.id ?? f.call_id ?? "");
        mc(t, o, fc(w)), h.push({
          type: "function_call",
          call_id: w,
          name: g,
          arguments: typeof m.arguments === "string" ? m.arguments : JSON.stringify(m.arguments ?? f?.input ?? {})
        })
      }
    if (Array.isArray(u.content) && u.content.some((f) => f?.type === "image_url" || f?.type === "input_image" || f?.type === "image" || f?.type === "tool_use" || f?.type === "tool_result")) {
      let f = [];
      for (let m of u.content)
        if (typeof m === "string") {
          if (m) f.push({
            type: d,
            text: m
          })
        } else if (m?.type === "text" || m?.type === "input_text" || m?.type === "output_text") {
        if (typeof m.text === "string" && m.text) f.push({
          type: d,
          text: m.text
        })
      } else if (m?.type === "tool_use" && c === "assistant") {
        let g = String(m.name ?? "").trim();
        if (g) {
          let w = String(m.id ?? "");
          mc(t, o, fc(w)), h.push({
            type: "function_call",
            call_id: w,
            name: g,
            arguments: typeof m.input === "string" ? m.input : JSON.stringify(m.input ?? {})
          })
        }
      } else if (m?.type === "tool_result" && c === "user") {
        let g = typeof m.content === "string" ? m.content : hc(m.content);
        t.push({
          type: "function_call_output",
          call_id: String(m.tool_use_id ?? ""),
          output: m.is_error ? `Error: ${g}` : g
        })
      } else if (m?.type === "image" && m.source?.type === "base64" && m.source?.data) f.push({
        type: "input_image",
        image_url: `data:${m.source.media_type??"image/png"};base64,${m.source.data}`
      });
      else if (m?.type === "image_url" || m?.type === "input_image") {
        let g = typeof m.image_url === "string" ? m.image_url : typeof m.image_url?.url === "string" ? m.image_url.url : typeof m.url === "string" ? m.url : "",
          w = typeof m.detail === "string" ? m.detail : typeof m.image_url?.detail === "string" ? m.image_url.detail : void 0;
        if (g) f.push({
          type: "input_image",
          image_url: g,
          ...w ? {
            detail: w
          } : {}
        })
      }
      if (f.length) t.push({
        type: "message",
        role: c === "assistant" ? "assistant" : "user",
        content: f
      });
      for (let m of h) t.push(m);
      continue
    }
    let p = hc(u.content);
    if (c === "assistant" && h.length) {
      if (p.trim()) t.push({
        type: "message",
        role: "assistant",
        content: [{
          type: d,
          text: p
        }]
      });
      for (let f of h) t.push(f);
      continue
    }
    if (!p) continue;
    t.push({
      type: "message",
      role: c === "assistant" ? "assistant" : "user",
      content: [{
        type: d,
        text: p
      }]
    })
  }
  let r = Array.isArray(e.tools) ? e.tools.map((u) => u?.type === "function" && u.function ? {
      type: "function",
      name: u.function.name,
      description: u.function.description ?? "",
      parameters: u.function.parameters ?? {}
    } : u?.input_schema && u?.name && !u?.type ? {
      type: "function",
      name: String(u.name),
      description: String(u.description ?? ""),
      parameters: u.input_schema ?? {}
    } : u) : void 0,
    a = {
      model: n0(e.model),
      store: !1,
      stream: !0,
      input: t
    };
  if (n.length) a.instructions = n.join(`

`);
  if (r?.length) Gn(r, t), a.tools = r;
  let l = e.reasoning_effort ?? e.reasoning?.effort ?? e.output_config?.effort;
  if (l) a.reasoning = {
    effort: l
  };
  if (typeof e.prompt_cache_key === "string" && e.prompt_cache_key) a.prompt_cache_key = e.prompt_cache_key;
  if (typeof e.service_tier === "string" && e.service_tier) a.service_tier = e.service_tier;
  return a
}

function Yf(e) {
  let t = e?.input_tokens ?? 0,
    n = e?.output_tokens ?? 0,
    o = Number(e?.output_tokens_details?.reasoning_tokens);
  return {
    prompt_tokens: t,
    completion_tokens: n,
    total_tokens: e?.total_tokens ?? t + n,
    ...Number.isFinite(e?.input_tokens_details?.cached_tokens) ? {
      prompt_tokens_details: {
        cached_tokens: e.input_tokens_details.cached_tokens
      }
    } : {},
    ...Number.isFinite(o) && o > 0 ? {
      completion_tokens_details: {
        reasoning_tokens: o
      }
    } : {}
  }
}
async function d0(e) {
  let t = Un(e.body),
    n = {
      text: "",
      reasoningText: "",
      toolCalls: [],
      usage: void 0,
      model: void 0,
      incomplete: !1,
      failed: void 0
    },
    o = new Map,
    s = [],
    r = !1;
  for (;;) {
    let a = await t.read();
    if (!a) break;
    for (let l of a) {
      let {
        json: u,
        type: c
      } = $n(l);
      if (!u) continue;
      if (c === "response.output_text.delta") n.text += String(u.delta ?? "");
      else if (c === "response.reasoning_summary_text.delta" && u.item_id !== "rs_init") n.reasoningText += String(u.delta ?? "");
      else if (c === "response.output_item.done" && u.item?.type === "reasoning") {
        if (yn(u.item)) Gr(u.item), s.push(structuredClone(u.item))
      } else if (c === "response.output_item.done" && (u.item?.type === "function_call" || u.item?.type === "custom_tool_call")) {
        let d = u.item,
          h = o.get(d.id) ?? n.toolCalls.length;
        o.set(d.id, h);
        let p = d.call_id ?? d.id ?? `call_${h}`;
        if (s.length) Fs(p, s), s.length = 0;
        let f = String(d.arguments ?? d.input ?? "");
        n.toolCalls[h] = {
          id: p,
          type: "function",
          function: {
            name: d.name ?? "tool",
            arguments: d.type === "function_call" ? ba(f, d.name) : f
          }
        }
      } else if (c === "response.completed" || c === "response.incomplete" || c === "response.done") {
        if (r = !0, c === "response.incomplete" || u.response?.status === "incomplete") n.incomplete = !0;
        if (n.usage = u.response?.usage, typeof u.response?.model === "string") n.model = u.response.model;
        return t.finish(), n
      } else if (c === "response.failed" || c === "error") return r = !0, n.failed = JSON.stringify(u.response?.error ?? u.error ?? "upstream error").slice(0, 300), t.finish(), n
    }
  }
  if (!r) n.failed ??= "Upstream ended without a completed response.";
  return n
}
async function kc(e, t) {
  let n = await d0(e);
  if (n.failed) {
    let r = n.failed,
      a = "upstream_failed",
      l = null;
    try {
      let c = JSON.parse(n.failed);
      if (c && typeof c === "object") {
        if (l = c, typeof c.message === "string" && c.message) r = c.message;
        if (typeof c.code === "string" && c.code) a = c.code
      }
    } catch {}
    let u = Of(l ?? {
      message: r,
      code: a
    });
    if (u) return Response.json({
      error: {
        message: zr(u.message),
        type: "invalid_request_error",
        param: u.param,
        code: u.code
      }
    }, {
      status: 400
    });
    return Response.json({
      error: {
        message: r,
        type: "server_error",
        code: a
      }
    }, {
      status: 502
    })
  }
  let o = {
    role: "assistant",
    content: n.text || null
  };
  if (n.reasoningText) o.reasoning_content = n.reasoningText;
  if (n.toolCalls.length) o.tool_calls = n.toolCalls;
  let s = n.usage;
  return Response.json({
    id: Uf(),
    object: "chat.completion",
    created: Math.floor(Date.now() / 1000),
    model: n.model ?? t,
    choices: [{
      index: 0,
      message: o,
      finish_reason: n.incomplete ? "length" : n.toolCalls.length ? "tool_calls" : "stop"
    }],
    usage: s ? Yf(s) : {
      prompt_tokens: 0,
      completion_tokens: 0,
      total_tokens: 0
    }
  })
}

function xc(e, t) {
  let n = Uf(),
    o = new TextEncoder,
    s = Un(e.body),
    r = !1,
    a = !1,
    l = new ca,
    u = [],
    c = 0,
    d = !1,
    h = (g, w = null, b) => `data: ${JSON.stringify({id:n,object:"chat.completion.chunk",created:Math.floor(Date.now()/1000),model:t,choices:[{index:0,delta:g,finish_reason:w,logprobs:null}],...b?{usage:b}:{}})}

`,
    p = (g, w, b = c ? "tool_calls" : "stop") => {
      if (d) return;
      if (d = !0, !r) r = !0, g.enqueue(o.encode(h({
        role: "assistant",
        content: " "
      }))), a = !0;
      else if (!a) g.enqueue(o.encode(h({
        content: " "
      }))), a = !0;
      g.enqueue(o.encode(h({}, b, w ? Yf(w) : void 0))), g.enqueue(o.encode(`data: [DONE]

`)), g.close(), s.finish()
    },
    f = (g, w) => {
      if (d) return;
      d = !0;
      let b = w && typeof w === "object" ? w : {
        message: String(w ?? "upstream error")
      };
      g.enqueue(o.encode(`data: ${JSON.stringify({error:{message:typeof b.message==="string"&&b.message?b.message:"upstream error",type:typeof b.type==="string"&&b.type?b.type:"server_error",code:typeof b.code==="string"&&b.code?b.code:"upstream_failed"}})}

`)), g.close(), s.finish()
    },
    m = new ReadableStream({
      async pull(g) {
        while (!d) {
          let w = await s.read();
          if (d) return;
          if (!w) {
            f(g, {
              message: "Upstream ended without a completed response.",
              type: "server_error",
              code: "upstream_incomplete"
            });
            return
          }
          for (let b of w) {
            if (!b.hasData && b.raw.trimStart().startsWith(":")) {
              g.enqueue(o.encode(`: keep-alive

`));
              continue
            }
            let {
              json: _,
              type: k
            } = $n(b);
            if (!_) continue;
            if (!r && (k === "response.output_text.delta" || k === "response.reasoning_summary_text.delta" && _.item_id !== "rs_init" || k === "response.output_item.added" && _.item?.id !== "rs_init")) r = !0, g.enqueue(o.encode(h({
              role: "assistant"
            })));
            if (k === "response.reasoning_summary_text.delta" && _.item_id !== "rs_init") {
              let y = String(_.delta ?? "");
              if (y) g.enqueue(o.encode(h({
                reasoning_content: y
              })))
            } else if (k === "response.output_text.delta") {
              let y = String(_.delta ?? "");
              if (y) a = !0;
              g.enqueue(o.encode(h({
                content: y
              })))
            } else if (k === "response.output_item.added" && (_.item?.type === "function_call" || _.item?.type === "custom_tool_call")) {
              let y = c,
                S = _.item.call_id ?? _.item.id ?? `call_${y}`;
              if (!l.add(_, {
                  index: y,
                  kind: _.item.type,
                  callId: S
                })) continue;
              if (u.length) Fs(S, u), u.length = 0;
              c++, g.enqueue(o.encode(h({
                tool_calls: [{
                  index: y,
                  id: S,
                  type: "function",
                  function: {
                    name: _.item.name ?? "tool",
                    arguments: ""
                  }
                }]
              })))
            } else if (k === "response.custom_tool_call_input.delta") {
              let y = l.get(_);
              if (!y || y.kind !== "custom_tool_call") continue;
              g.enqueue(o.encode(h({
                tool_calls: [{
                  index: y.index,
                  function: {
                    arguments: String(_.delta ?? "")
                  }
                }]
              })))
            } else if (k === "response.output_item.done") {
              if (_.item?.type === "reasoning") {
                if (yn(_.item)) Gr(_.item), u.push(structuredClone(_.item));
                continue
              }
              let y = l.close(_),
                S = _.item?.call_id ?? _.item?.id ?? y?.callId;
              if (S && u.length) Fs(S, u), u.length = 0;
              if (!y || y.kind !== "function_call" || _.item?.type !== "function_call") continue;
              let T = ba(String(_.item.arguments ?? "{}"), _.item.name);
              g.enqueue(o.encode(h({
                tool_calls: [{
                  index: y.index,
                  function: {
                    arguments: T
                  }
                }]
              })))
            } else if (k === "response.completed" || k === "response.done") {
              p(g, _.response?.usage);
              return
            } else if (k === "response.incomplete") {
              p(g, _.response?.usage, "length");
              return
            } else if (k === "response.failed" || k === "error") {
              f(g, _.response?.error ?? _.error ?? {
                message: "upstream error"
              });
              return
            }
          }
          if ((g.desiredSize ?? 0) <= 0) return
        }
      },
      cancel(g) {
        d = !0, s.cancel(g)
      }
    });
  return new Response(m, {
    status: e.status,
    headers: {
      "content-type": "text/event-stream",
      "cache-control": "no-cache"
    }
  })
}
var t0 = 0,
  Uf = () => `chatcmpl-ch${Date.now().toString(36)}${(t0++).toString(36)}`,
  o0, jd, zf, Gf, Hf, ga = 128,
  Nf = 32,
  a0, u0 = 2048,
  yc = 7200000,
  ya, wa, $f;
