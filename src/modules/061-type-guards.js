// 061-type-guards.js
// role: type-guards  |  bundle lines 22824-23064 (240 lines)
// require-group wrapper: var Ch = ee(() => { ... })

  ze();
  Ah = require("crypto"), Ri = new Map, HS = new Set(["content-encoding", "content-length", "transfer-encoding", "connection", "keep-alive", "set-cookie"])

function ju(e, t) {
  let n = e && e !== "functions" ? e : void 0;
  return n ? `${n}__${t}` : t
}

function QS(e, t) {
  let n = e.format && typeof e.format === "object" ? e.format : void 0,
    o = n?.type === "grammar" && typeof n.definition === "string" ? `
The input must follow this ${n.syntax??""} grammar:
${String(n.definition).slice(0,4000)}` : "";
  return {
    type: "function",
    name: t,
    description: `${e.description??""}${o}`.trim(),
    parameters: {
      type: "object",
      properties: {
        input: {
          type: "string",
          description: "Raw freeform input for this tool."
        }
      },
      required: ["input"],
      additionalProperties: !1
    }
  }
}

function Rh(e, t, n, o) {
  if (e.type === "namespace" && Array.isArray(e.tools)) {
    let l = typeof e.name === "string" && e.name !== "functions" ? e.name : void 0;
    for (let u of e.tools) Rh(u, l, n, o);
    return
  }
  if (!YS.has(e.type) || typeof e.name !== "string") return;
  let s = t && t !== "functions" ? t : void 0,
    r = ju(s, e.name);
  if (o.byWire.has(r)) return;
  let a = e.type === "custom";
  if (o.byWire.set(r, {
      name: e.name,
      namespace: s,
      custom: a
    }), a) n.push(QS(e, r));
  else {
    let {
      namespace: l,
      ...u
    } = e;
    n.push({
      ...u,
      name: r
    })
  }
}

function JS(e) {
  let t = typeof e.namespace === "string" ? e.namespace : void 0;
  switch (e.type) {
    case "custom_tool_call":
      return {
        type: "function_call", call_id: e.call_id, name: ju(t, String(e.name)), arguments: JSON.stringify({
          input: typeof e.input === "string" ? e.input : ""
        })
      };
    case "custom_tool_call_output":
      return {
        type: "function_call_output", call_id: e.call_id, output: e.output
      };
    case "function_call": {
      let {
        namespace: n,
        internal_chat_message_metadata_passthrough: o,
        ...s
      } = e;
      return t ? {
        ...s,
        name: ju(t, String(e.name))
      } : s
    }
    default:
      return e
  }
}

function zu(e) {
  let t = {
      byWire: new Map
    },
    n = [];
  for (let a of e.tools ?? []) Rh(a, void 0, n, t);
  if (Array.isArray(e.input)) {
    for (let a of e.input)
      if (a && typeof a === "object" && a.type === "additional_tools" && Array.isArray(a.tools))
        for (let l of a.tools) Rh(l, void 0, n, t)
  }
  let o = e.tool_choice;
  if (o && typeof o === "object") {
    let a = o;
    if ((a.type === "custom" || a.type === "function") && typeof a.name === "string") o = {
      type: "function",
      name: ju(a.namespace, a.name)
    }
  }
  let s = Array.isArray(e.input) ? e.input.map(JS) : e.input,
    r = {
      ...e,
      input: s,
      tool_choice: o
    };
  if (n.length) r.tools = n;
  else delete r.tools;
  return {
    body: r,
    map: t
  }
}

function jb(e) {
  try {
    let t = JSON.parse(e);
    if (t && typeof t === "object" && typeof t.input === "string") return t.input;
    if (typeof t === "string") return t;
    if (t && typeof t === "object") {
      let n = Object.values(t).filter((o) => typeof o === "string");
      if (n.length === 1) return n[0]
    }
  } catch {}
  return e
}

function zb(e, t) {
  if (e?.type !== "function_call") return e;
  let n = t.byWire.get(e.name);
  if (!n) {
    if (VS.has(e.name)) {
      let {
        arguments: s,
        name: r,
        ...a
      } = e;
      return {
        ...a,
        type: "custom_tool_call",
        input: jb(String(s ?? ""))
      }
    }
    return e
  }
  let o = n.namespace ? {
    namespace: n.namespace
  } : {};
  if (n.custom) {
    let {
      arguments: s,
      name: r,
      ...a
    } = e;
    return {
      ...a,
      type: "custom_tool_call",
      name: n.name,
      ...o,
      input: jb(String(s ?? ""))
    }
  }
  return {
    ...e,
    name: n.name,
    ...o
  }
}

function Gu(e, t) {
  if (!e.ok || !e.body || t.byWire.size === 0) return e;
  let n = new Set,
    o = e.body,
    s = new TextEncoder,
    r = 0,
    a = (c) => (c.sequence_number = r++, s.encode(`event: ${c.type}
data: ${JSON.stringify(c)}

`)),
    l = new ReadableStream({
      async start(c) {
        try {
          for await (let d of Pr(o)) {
            if (d.data === "[DONE]") {
              c.enqueue(s.encode(`data: [DONE]

`));
              continue
            }
            let h;
            try {
              h = JSON.parse(d.data)
            } catch {
              continue
            }
            let p = h.type;
            if ((p === "response.output_item.added" || p === "response.output_item.done") && h.item) {
              let f = zb(h.item, t);
              if (f.type === "custom_tool_call") {
                if (n.add(f.id), p === "response.output_item.done") c.enqueue(a({
                  type: "response.custom_tool_call_input.done",
                  item_id: f.id,
                  output_index: h.output_index,
                  input: f.input
                }));
                if (p === "response.output_item.added") f.input = ""
              }
              h.item = f
            } else if (p === "response.function_call_arguments.delta" || p === "response.function_call_arguments.done") {
              if (n.has(h.item_id)) continue
            } else if (h.response && Array.isArray(h.response.output)) h.response.output = h.response.output.map((f) => zb(f, t));
            c.enqueue(a(h))
          }
          c.close()
        } catch (d) {
          let h = d instanceof Error ? d.message : String(d);
          try {
            c.enqueue(ho("stream_disconnected", re(h) || "Stream disconnected before completion.")), c.close()
          } catch {}
        }
      },
      cancel(c) {
        return o.cancel(c)
      }
    }),
    u = new Headers(e.headers);
  return u.delete("content-length"), new Response(l, {
    status: e.status,
    headers: u
  })
}
var YS, VS;
