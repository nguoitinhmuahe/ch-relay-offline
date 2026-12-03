// 036-gemini-stream-map.js
// role: gemini-stream-map  |  bundle lines 17751-17891 (140 lines)
// require-group wrapper: var Yy = ee(() => { ... })

  mp();
  Py();
  Vc();
  eu = require("crypto")

function Q_(e) {
  if (!e) return;
  let t = (o) => typeof o === "number" && Number.isFinite(o) ? o : 0,
    n = t(e.thoughtsTokenCount);
  return {
    inputTokens: t(e.promptTokenCount),
    outputTokens: t(e.candidatesTokenCount) + n,
    cachedInputTokens: t(e.cachedContentTokenCount),
    reasoningOutputTokens: n
  }
}

function ts(e) {
  return !!e && typeof e === "object" && !Array.isArray(e)
}
async function* Qy(e, t) {
  let n, o, s = !1,
    r = 0,
    a;
  for await (let l of Pr(e)) {
    let u = l.data.trim();
    if (!u || u === "[DONE]") continue;
    let c;
    try {
      c = JSON.parse(u)
    } catch {
      yield {
        type: "error",
        message: "malformed upstream SSE data frame"
      };
      return
    }
    if (!ts(c)) continue;
    if (c.error) {
      let f = String(c.error.message ?? "upstream error");
      if (Ma(f) || /invalid_argument/i.test(f)) t.onSignatureError?.(f);
      yield {
        type: "error",
        message: `Antigravity: ${f}`
      };
      return
    }
    let d = ts(c.response) ? c.response : c;
    if (ts(d.usageMetadata)) n = Q_(d.usageMetadata), s = !0;
    let h = Array.isArray(d.candidates) ? d.candidates[0] : void 0;
    if (!ts(h)) continue;
    if (typeof h.finishReason === "string" && h.finishReason) o = h.finishReason;
    let p = ts(h.content) && Array.isArray(h.content.parts) ? h.content.parts : [];
    for (let f of p) {
      if (!ts(f)) continue;
      let m = My(f);
      if (f.thought === !0 && Ao(m)) a = m;
      if (typeof f.text === "string" && f.text) yield f.thought === !0 ? {
        type: "reasoning_delta",
        text: f.text
      } : {
        type: "text_delta",
        text: f.text
      };
      let g = f.functionCall;
      if (ts(g) && typeof g.name === "string" && g.name.trim()) {
        r++;
        let w = `call_${crypto.randomUUID().replace(/-/g,"").slice(0,8)}`,
          b = t.codec.fromWire(g.name),
          _ = ts(g.args) ? g.args : {},
          k = Ao(m) ? m : a;
        if (k) Ly({
          callId: w,
          wireModel: t.wire,
          sessionId: t.sessionId,
          name: b,
          args: _,
          sig: k
        });
        yield {
          type: "tool_call",
          callId: w,
          name: b,
          arguments: JSON.stringify(_),
          ...k ? {
            extra: {
              extra_content: {
                google: {
                  thought_signature: k
                }
              }
            }
          } : {}
        }
      }
    }
  }
  if (n) yield {
    type: "usage",
    usage: n
  };
  if (o === "MALFORMED_FUNCTION_CALL") {
    yield {
      type: "error",
      message: "Antigravity: model produced a malformed function call",
      code: "malformed_function_call"
    };
    return
  }
  if (o === "MAX_TOKENS" && r > 0) {
    yield {
      type: "error",
      message: "Antigravity: response truncated (MAX_TOKENS) during a tool call",
      code: "truncated"
    };
    return
  }
  if (!o && !s) {
    yield {
      type: "error",
      message: "Antigravity: stream ended without a finish signal (possible truncation)",
      code: "truncated"
    };
    return
  }
  if (o === "MAX_TOKENS") yield {
    type: "finish",
    reason: "length"
  };
  else if (o && Y_.has(o)) yield {
    type: "finish",
    reason: "content_filter"
  };
  else yield {
    type: "finish",
    reason: "stop"
  }
}
var Y_;
