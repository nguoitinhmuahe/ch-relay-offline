// 011-openai-wire-shape.js
// role: openai-wire-shape  |  bundle lines 2824-2904 (80 lines)
// require-group wrapper: var Ms = ee(() => { ... })

  kt();
  Ur = new Map;
  uf = new Map

function Yo(e, t) {
  let n = t?.skipJsonBytes === !0,
    o = {
      json_bytes: n ? 0 : Pd(e),
      instructions_chars: ra(e.instructions),
      messages_chars: typeof e.input === "string" ? e.input.length : 0,
      tool_output_chars: 0,
      tool_call_chars: 0,
      schema_chars: Array.isArray(e.tools) ? Ed(e.tools).length : 0,
      repeated_schema_chars: 0,
      reasoning_json_bytes: 0,
      opaque_state_json_bytes: 0,
      reasoning_items: 0,
      image_items: 0,
      items: Array.isArray(e.input) ? e.input.length : 0,
      prompt_cache_key_present: typeof e.prompt_cache_key === "string" && e.prompt_cache_key.length > 0
    },
    s = new Set;
  for (let r of Array.isArray(e.input) ? e.input : []) {
    if (!r || typeof r !== "object") continue;
    switch (r.type) {
      case void 0:
      case "agent_message":
      case "message":
        o.messages_chars += ra(r.content), o.image_items += df(r.content);
        break;
      case "function_call_output":
      case "custom_tool_call_output":
        o.tool_output_chars += ra(r.output), o.image_items += df(r.output);
        break;
      case "function_call":
        o.tool_call_chars += ra(r.arguments);
        break;
      case "custom_tool_call":
        o.tool_call_chars += ra(r.input);
        break;
      case "additional_tools": {
        let a = Ed(r.tools);
        if (o.schema_chars += a.length, s.has(a)) o.repeated_schema_chars += a.length;
        s.add(a);
        break
      }
      case "reasoning":
        o.reasoning_items++, o.reasoning_json_bytes += n && typeof r.encrypted_content === "string" ? r.encrypted_content.length + 64 : Pd(r);
        break;
      case "compaction":
        o.opaque_state_json_bytes += n && typeof r.encrypted_content === "string" ? r.encrypted_content.length + 64 : Pd(r);
        break
    }
  }
  return {
    ...o,
    visible_chars: o.instructions_chars + o.messages_chars + o.tool_output_chars + o.tool_call_chars + o.schema_chars
  }
}

function Qo(e) {
  let t = Math.max(0, e.reasoning_json_bytes - (e.reasoning_items ?? 0) * 1650),
    n = Math.max(0, e.visible_chars - (e.repeated_schema_chars ?? 0) * 0.5);
  return Math.round(n / 4 + t / 12 + e.opaque_state_json_bytes / 6 + (e.image_items ?? 0) * 1105)
}
var Ed = (e) => JSON.stringify(e) ?? "",
  Pd = (e) => Buffer.byteLength(Ed(e), "utf8"),
  ra = (e) => {
    if (typeof e === "string") return e.length;
    if (!Array.isArray(e)) return 0;
    return e.reduce((t, n) => t + (typeof n?.text === "string" ? n.text.length : 0), 0)
  },
  df = (e) => {
    if (!Array.isArray(e)) return 0;
    let t = 0;
    for (let n of e)
      if (n?.type === "input_image" || n?.type === "image_url") t++;
    return t
  };
