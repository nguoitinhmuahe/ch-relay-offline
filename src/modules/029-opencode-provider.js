// 029-opencode-provider.js
// role: opencode-provider  |  bundle lines 16323-16415 (92 lines)
// require-group wrapper: var oy = ee(() => { ... })

  ny = {
    chatgpt: "openai",
    antigravity: "google-antigravity",
    "opencode-zen": "opencode-zen",
    "opencode-go": "opencode-go"
  }

function m_(e) {
  return h_[e] ?? e
}

function g_(e) {
  if (!e) return;
  if (e === "xhigh" || e === "max" || e === "ultra") return "high";
  if (e === "minimal") return "low";
  return f_.has(e) ? e : void 0
}

function ry(e, t) {
  let n = g_(t);
  switch (e) {
    case "gemini-3.8-flash":
      return {
        wire: `gemini-3.8-flash-${n??"medium"}`
      };
    case "gemini-3.7-flash":
      return {
        wire: "gemini-3.7-flash-tiered", thinkingLevel: n ?? "medium"
      };
    case "gemini-3.1-pro":
      return (n === "low" ? "low" : n === "medium" || n === "high" ? "high" : "high") === "low" ? {
        wire: "gemini-3.1-pro-low",
        thinkingLevel: "low"
      } : {
        wire: "gemini-pro-agent",
        thinkingLevel: "high"
      }
  }
  if (/^claude-/.test(e)) return n ? {
    wire: e,
    thinkingLevel: n
  } : {
    wire: e
  };
  return {
    wire: e
  }
}

function iy(e) {
  return /^gemini/i.test(e) ? "gem" : "cla"
}

function ay(e) {
  let t = e.toLowerCase();
  if (t.startsWith("gemini")) return /(^|[-.])pro([-.]|$)/.test(t) ? 65535 : 65536;
  if (t.startsWith("claude")) return 64000;
  if (t.startsWith("gpt-oss")) return 32768;
  return
}

function ly(e, t = e.contextWindow) {
  return {
    slug: `${ny.antigravity}/${e.id}`,
    displayName: `agy/${e.id}`,
    provider: "antigravity",
    contextWindow: t,
    reasoningLevels: [...e.efforts],
    defaultReasoning: e.defaultEffort,
    inputModalities: [...e.modalities]
  }
}

function cy(e) {
  let t = new Map,
    n = e?.models;
  if (!n || typeof n !== "object") return t;
  let o = new Set(Array.isArray(e.imageGenerationModelIds) ? e.imageGenerationModelIds : []);
  for (let [s, r] of Object.entries(n)) {
    if (o.has(s) || /image/i.test(s)) continue;
    let a = r ?? {},
      l = m_(s),
      u = typeof a.maxTokens === "number" && a.maxTokens > 0 ? a.maxTokens : void 0,
      c = t.get(l);
    t.set(l, {
      contextWindow: c?.contextWindow ?? u
    })
  }
  return t
}
var sy, h_, f_;
