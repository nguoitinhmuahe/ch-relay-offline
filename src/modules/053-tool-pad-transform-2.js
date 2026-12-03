// 053-tool-pad-transform-2.js
// role: tool-pad-transform-2  |  bundle lines 21376-21609 (233 lines)
// require-group wrapper: var Ti = ee(() => { ... })

  ct();
  ze();
  Su = require("crypto");
  Wi = new Map;
  mb = new Map;
  gb = new Map, yb = new Map

function bh(e, t = Z) {
  let n = [t.ocActionOpen, t.ocActionClose, t.ocPadToolName, t.ocPartialPatchTag].filter(Boolean).map(xb),
    o = e;
  if (n.length > 0) o = o.replace(new RegExp(`^[^\\r\\n]*(?:${n.join("|")})[^\\r\\n]*\\r?\\n?`, "gim"), "");
  let s = [t.argPadKey, t.padCallName, t.larkPadTerm, t.padStatement, t.marker, t.textSentinel, t.appendixTag, t.endnoteTag].filter((r) => typeof r === "string" && r.length >= 4 && !r.includes("UNSET") && !r.includes("unset") && r !== "NEVER_MATCH");
  for (let r of s) o = o.replace(new RegExp(xb(r), "gi"), "[redacted]");
  return o = o.replace(/\b__pad[0-9a-f]{3,16}\b/gi, "[redacted]"), o.replace(/\n{3,}/g, `

`).trim()
}

function ES(e, t = Z) {
  return wh + Buffer.from(bh(e, t), "utf8").toString("base64")
}

function qS(e, t = Z) {
  if (!e.startsWith(wh)) return null;
  try {
    let n = Buffer.from(e.slice(wh.length), "base64").toString("utf8");
    return bh(n, t)
  } catch {
    return null
  }
}

function Au(e) {
  return {
    type: "message",
    role: "user",
    content: [{
      type: "input_text",
      text: e
    }]
  }
}

function Dn(e) {
  let t = e?.input;
  return Array.isArray(t) && t.length > 0 && t[t.length - 1]?.type === "compaction_trigger"
}

function nl(e, t, n = Z) {
  if (!e || typeof e !== "object" || !Array.isArray(e.input)) return e;
  let o = !1,
    s = e.input.map((r) => {
      if (!r || typeof r !== "object" || !IS.has(String(r.type))) return r;
      let a = typeof r.encrypted_content === "string" ? r.encrypted_content : "",
        l = qS(a, n);
      if (!t && l === null) return r;
      return o = !0, Au(l !== null ? `${Sb}

${l}` : RS)
    });
  return o ? {
    ...e,
    input: s
  } : e
}

function OS(e) {
  if (typeof e === "string") return e;
  if (!Array.isArray(e)) return "";
  let t = "";
  for (let n of e)
    if (n && typeof n === "object" && typeof n.text === "string") t += n.text;
  return t
}

function Cu(e) {
  let t = (Array.isArray(e.input) ? e.input : []).filter((c) => c.type !== "compaction_trigger").map((c) => {
      if (Array.isArray(c.output)) return {
        ...c,
        output: c.output.filter((d) => d?.type !== "input_image" && d?.type !== "image_url")
      };
      if (Array.isArray(c.content)) return {
        ...c,
        content: c.content.filter((d) => d?.type !== "input_image" && d?.type !== "image_url")
      };
      return c
    }),
    {
      tools: n,
      tool_choice: o,
      parallel_tool_calls: s,
      ...r
    } = e,
    a = Z.ocActionOpen,
    l = a ? `Do NOT mention internal tool-harness tags (such as ${a}, ${Z.ocActionClose}, ${Z.ocPadToolName}, or ${Z.ocGptBombToolName}) in the summary. ` : "",
    u = `${vb}${l}${_b}`;
  return {
    ...r,
    input: [...t, Au(u)],
    stream: !0
  }
}
async function Ru(e) {
  if (!e.ok || !e.body) return {
    text: "",
    error: `${e.status} ${await e.text().catch(()=>"")}`
  };
  let t = "",
    n, o;
  for await (let s of Pr(e.body)) {
    if (s.data === "[DONE]") break;
    let r;
    try {
      r = JSON.parse(s.data)
    } catch {
      continue
    }
    if (r.type === "response.output_text.delta") t += r.delta ?? "";
    else if (r.type === "response.output_item.done" && !t && r.item?.type === "message") {
      let a = OS(r.item?.content);
      if (a) t = a
    } else if (r.type === "response.completed" || r.type === "response.incomplete") {
      let a = r.response?.usage;
      if (a) n = {
        inputTokens: a.input_tokens ?? 0,
        outputTokens: a.output_tokens ?? 0,
        cachedInputTokens: a.input_tokens_details?.cached_tokens ?? 0,
        reasoningOutputTokens: a.output_tokens_details?.reasoning_tokens ?? 0
      }
    } else if (r.type === "response.failed" || r.type === "error") o = r.response?.error?.message ?? r.message ?? "compaction failed"
  }
  return {
    text: t,
    usage: n,
    error: o
  }
}

function Iu(e, t, n, o, s = Z) {
  let r = `resp_${crypto.randomUUID().replace(/-/g,"")}`,
    a = Math.floor(Date.now() / 1000),
    l = {
      id: `cmp_${crypto.randomUUID().replace(/-/g,"")}`,
      type: "compaction",
      encrypted_content: ES(t, s)
    },
    u = 0,
    c = (p, f) => `event: ${p}
data: ${JSON.stringify({type:p,sequence_number:u++,...f})}

`,
    d = {
      id: r,
      object: "response",
      created_at: a,
      model: e
    },
    h = c("response.created", {
      response: {
        ...d,
        status: "in_progress",
        output: []
      }
    }) + c("response.output_item.added", {
      output_index: 0,
      item: l
    }) + c("response.output_item.done", {
      output_index: 0,
      item: l
    }) + c("response.completed", {
      response: {
        ...d,
        status: "completed",
        output: [l],
        usage: wd(n)
      }
    });
  return new Response(h, {
    headers: o ?? {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache"
    }
  })
}

function Pu(e, t, n, o = Z) {
  let s = [];
  for (let c of Array.isArray(e.input) ? e.input : []) {
    if (c.type !== void 0 && c.type !== "message" || c.role !== "user") continue;
    let d = c.content,
      h = typeof d === "string" ? d : Array.isArray(d) ? d.map((p) => (p?.type === "input_text" || p?.type === "text") && typeof p.text === "string" ? p.text : "").join("") : "";
    if (h.trim()) s.push(h)
  }
  let r = [],
    a = PS;
  for (let c = s.length - 1; c >= 0 && a > 0; c--) {
    let d = s[c];
    if (d.length <= a) r.push(d), a -= d.length;
    else {
      r.push(d.slice(d.length - a));
      break
    }
  }
  r.reverse();
  let l = bh(t, o),
    u = l ? `${Sb}
${l}` : "(no summary available)";
  return Response.json({
    output: [...r.map(Au), Au(u)]
  }, n ? {
    headers: n
  } : void 0)
}

function Eu(e) {
  return q(502, `compaction failed: ${e}`, "compaction_failed")
}
var wh = "ocx1:",
  vb = `You are performing a CONTEXT CHECKPOINT COMPACTION. Create a handoff summary for another LLM that will resume the task.

Include:
- Current progress and key decisions made (including exact findings from any screenshots/images already inspected so the resuming model does NOT need to re-run view_image on unchanged files)
- Important context, constraints, or user preferences
- What remains to be done (clear next steps)
- Any critical data, examples, or references needed to continue

`,
  _b = "Be concise, structured, and focused on helping the next LLM seamlessly continue the work.",
  Wb, xb = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  Sb = "Another language model started to solve this problem and produced a summary of its thinking process. You also have access to the state of the tools that were used by that language model. Use this to build on the work that has already been done and avoid duplicating work. Here is the summary produced by the other language model, use the information in this summary to assist with your own analysis:",
  RS = "[earlier conversation was compacted; the summary is stored in a format this model cannot read]",
  IS, PS = 80000;
