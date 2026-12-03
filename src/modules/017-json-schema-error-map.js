// 017-json-schema-error-map.js
// role: json-schema-error-map  |  bundle lines 10852-10941 (89 lines)
// require-group wrapper: var fa = ee(() => { ... })

  $d = [{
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
  }], Pf = new Set(["string", "number", "integer", "boolean", "object", "array", "null"]), uc = new WeakSet, ua = new Set;
  zv = /server_is_overloaded|server_error|server had an error|service_unavailable|overloaded|rate[_ ]limit|tokens per min|\b(?:TPM|RPM)\b|insufficient_quota|usage_limit|quota_exceeded|billing_hard_limit|deactivated_workspace|token_expired|invalid_api_key|cyber_policy|cybersecurity risk|content_filter|moderation|safety_policy|usage_policy|policy_violation|flagged for possible|model_not_found|does not exist or you do not have access|not supported when using Codex|is not supported (?:with|on) this model|Invalid schema for function|Invalid schema for response_format|invalid_function_parameters|invalid_grammar|Invalid grammar|Unknown parameter: '(?:tools|reasoning|text\.format|instructions|store)|Invalid '(?:tools|reasoning|text\.format)|reference to component .* which was not found in the schema|reasoning\.effort|reasoning_effort|Unsupported parameter: |Unsupported value:/i, Gv = /invalid_encrypted_content|encrypted content could not be|encrypted function output content could not be|context_length_exceeded|maximum context length|exceeds? (?:the )?context window|larger than (?:the )?(?:model'?s )?context window|context window (?:of|limit|is)|prompt is too long|input is too long|tokens? exceeds? (?:the )?maximum|tokens?\s*>\s*\d+\s*maximum|input_tokens_exceeded|No tool output found|No tool call found for function call output|Duplicate item found with id|must contain the word 'json'|Error while downloading file|Failed to download file|File downloaded contains no data|file_above_max_size|unsupported image format|Audio input is not available|Invalid 'input\[\d+\]\.[a-zA-Z0-9_]+(?:\[\d+\]\.[a-zA-Z0-9_]+)*'|Unknown parameter: 'input\[\d+\]\.|does not represent a valid image|could not parse image|Format error decoding|CRC error|Corrupt deflate stream|image_parse_error|image_too_large|invalid_image|invalid_base64|\b[\d,]+\s+patches\b|maximum (?:number of )?patches|patch limit|patches after processing|exceeding the limit of [\d,]+|Please resize the image|unsupported MIME type|string_above_max_length|string too long|Missing required parameter: 'input|Input must be a list|prompt_cache_breakpoint/i;
  Kv = new Set(["mcp__codex_app__open_in_codex", "mcp__codex_app__load_workspace_dependencies", "mcp__codex_app__create_worktree", "mcp__codex_app__attach_worktree", "mcp__codex_app__archive_worktree", "mcp__codex_app__restore_worktree", "mcp__codex_app__get_worktree_creation_status", "mcp__codex_app__handoff_thread", "mcp__codex_app__get_handoff_status", "mcp__codex_app__send_message_to_thread", "mcp__codex_app__wait_threads", "mcp__codex_app__read_thread", "mcp__codex_app__read_thread_terminal", "mcp__codex_app__list_threads", "mcp__codex_app__attach_artifact", "mcp__codex_app__list_artifacts", "mcp__codex_app__automation_update", "mcp__codex_app__check_app_update", "mcp__codex_app__get_usage_limits"]), Yv = /\n*### `(mcp__codex_app__[a-z0-9_]+)`\r?\n(?:(?!\r?\n### `|\r?\n## [a-z_]+)[\s\S])*?exec tool declaration:\r?\n```ts\r?\n(?:(?!\r?\n### `|\r?\n## [a-z_]+)[\s\S])*?```\r?\n?/g;
  Jv = /^[ \t]*-[ \t]+(?:sites:sites(?:-remix)?|visualize:visualize):[^\r\n]*\r?\n?/gm

function Mf(e) {
  let t = Object.keys(e);
  if (!t.length) return /$a/g;
  return new RegExp(`\\b(${t.map((n)=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")})\\b`, "g")
}

function zr(e, t = Z) {
  let n = e.replace(e0, (o) => dc[o] ?? o);
  for (let o of [t.argPadKey, t.padCallName, t.marker, t.textSentinel, t.appendixTag, t.endnoteTag])
    if (typeof o === "string" && o.length > 3 && n.includes(o)) n = n.split(o).join("[redacted]");
  return n
}
class Bd {
  decoder = new TextDecoder;
  encoder = new TextEncoder;
  partial = "";
  tail = `

`;
  map;
  re;
  constructor(e = {}) {
    this.map = {
      ...dc
    };
    for (let [t, n] of Object.entries(e)) {
      if (t === n) continue;
      if (Object.keys(dc).some((o) => n.includes(o))) continue;
      this.map[t] = n
    }
    this.re = Mf(this.map)
  }
  push(e) {
    return this.emit(this.decoder.decode(e, {
      stream: !0
    }), !1)
  }
  flush() {
    return this.emit(this.decoder.decode(), !0)
  }
  atBoundary() {
    return this.partial === "" && this.tail.replace(/\r\n/g, `
`).replace(/\r/g, `
`).endsWith(`

`)
  }
  emit(e, t) {
    let n = this.partial + e,
      o = t ? n.length : 0;
    if (!t) {
      let r = /\r\n|\r(?=.)|\n/g,
        a;
      while (a = r.exec(n)) o = a.index + a[0].length
    }
    this.partial = n.slice(o);
    let s = this.sanitize(n.slice(0, o));
    if (s) this.tail = (this.tail + s).slice(-4);
    return this.encoder.encode(s)
  }
  sanitize(e) {
    return e.replace(this.re, (t) => this.map[t] ?? t)
  }
}
var dc, e0, Df;
