// 030-provider-registry-2.js
// role: provider-registry-2  |  bundle lines 16416-16518 (102 lines)
// require-group wrapper: var mp = ee(() => { ... })

  oy();
  sy = [{
    id: "gemini-3.8-flash",
    contextWindow: 1048576,
    efforts: ["low", "medium", "high"],
    defaultEffort: "medium",
    modalities: ["text", "image"]
  }, {
    id: "gemini-3.7-flash",
    contextWindow: 1048576,
    efforts: ["low", "medium", "high"],
    defaultEffort: "medium",
    modalities: ["text", "image"]
  }, {
    id: "gemini-3.1-pro",
    contextWindow: 1048576,
    efforts: ["low", "high"],
    defaultEffort: "high",
    modalities: ["text", "image"]
  }, {
    id: "claude-sonnet-4-6",
    contextWindow: 250000,
    efforts: ["low", "medium", "high", "max"],
    defaultEffort: "high",
    modalities: ["text", "image"]
  }, {
    id: "claude-opus-4-6-thinking",
    contextWindow: 250000,
    efforts: ["low", "medium", "high", "max"],
    defaultEffort: "high",
    modalities: ["text", "image"]
  }, {
    id: "gpt-oss-120b-medium",
    contextWindow: 131072,
    efforts: [],
    defaultEffort: "medium",
    modalities: ["text"]
  }], h_ = {
    "gemini-3.8-flash-low": "gemini-3.8-flash",
    "gemini-3.8-flash-medium": "gemini-3.8-flash",
    "gemini-3.8-flash-high": "gemini-3.8-flash",
    "gemini-3.7-flash-tiered": "gemini-3.7-flash",
    "gemini-3.1-pro-low": "gemini-3.1-pro",
    "gemini-pro-agent": "gemini-3.1-pro"
  };
  f_ = new Set(["low", "medium", "high"])

function w_() {
  let e = [];
  if (process.env.OPENCODEX_PKG) e.push(es.join(process.env.OPENCODEX_PKG, "..", ".."));
  if (process.env.APPDATA) e.push(es.join(process.env.APPDATA, "npm", "node_modules"));
  e.push(es.join(py.homedir(), ".bun", "install", "global", "node_modules")), e.push("/usr/local/lib/node_modules", "/usr/lib/node_modules", "/opt/homebrew/lib/node_modules");
  let t = e.map((n) => es.join(n, hy));
  if (process.env.OPENCODEX_PKG) t.unshift(es.join(process.env.OPENCODEX_PKG, "src", "oauth", "google-antigravity.ts"));
  return t
}

function b_() {
  try {
    return Bun.spawnSync(["npm.cmd", "root", "-g"], {
      stdout: "pipe",
      stderr: "ignore"
    }).stdout.toString().trim() || null
  } catch {
    return null
  }
}

function dy(e) {
  try {
    if (!Gc.existsSync(e)) return null;
    return Gc.readFileSync(e, "utf8").match(y_)?.[0] ?? null
  } catch {
    return null
  }
}

function k_() {
  let e = process.env.GOOGLE_ANTIGRAVITY_CLIENT_SECRET?.trim();
  if (e) return e;
  if (zc) return zc;
  let t = De(uy, null);
  if (t) return zc = t;
  let n = null;
  for (let o of w_())
    if (n = dy(o)) break;
  if (!n) {
    let o = b_();
    if (o) n = dy(es.join(o, hy))
  }
  if (n) je(uy, n), zc = n;
  return n
}

function Hc() {
  let e = k_();
  if (!e) throw Error("Antigravity OAuth client secret not found: set GOOGLE_ANTIGRAVITY_CLIENT_SECRET or install @bitkyc08/opencodex globally");
  return e
}
var Gc, py, es, uy = "antigravity.clientSecret",
  y_, hy, zc = null;
