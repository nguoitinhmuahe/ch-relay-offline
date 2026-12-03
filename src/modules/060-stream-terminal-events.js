// 060-stream-terminal-events.js
// role: stream-terminal-events  |  bundle lines 22660-22823 (163 lines)
// require-group wrapper: var Th = ee(() => { ... })

  Co();
  kt();
  rs();
  Mo();
  dn();
  Zt();
  ct();
  Vt();
  Ti();
  ze();
  $b = require("child_process"), Wh = Object.keys(Qe), Fb = {
    "1h": 3600000,
    "24h": 86400000,
    "7d": 604800000,
    "30d": 2592000000,
    "90d": bi
  }, US = /^\d{1,15}$/;
  jS = /^[A-Za-z0-9:._@+-]{1,200}$/, $u = ln > 0 ? ln : co, Ub = Date.now()

function fs() {
  let e = process.env.CH_CACHE_MS;
  if (e === void 0 || e === "") return 300000;
  if (e === "off" || e === "0") return 0;
  let t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : 0
}

function il(e, t, n) {
  if (!t || t.length > 2097152) return null;
  let o = n ? Ah.createHash("sha256").update(n).digest("hex").slice(0, 16) : "-";
  return `${e}:${o}:${Ah.createHash("sha256").update(t).digest("hex")}`
}

function al(e) {
  let t = Ri.get(e);
  if (!t) return null;
  let n = fs();
  if (n <= 0 || Date.now() - t.ts >= n) return Ri.delete(e), null;
  return C.info(`reqcache hit ${e.slice(0,40)} ${t.body.length}B`), new Response(t.body.slice(0), {
    status: t.status,
    headers: t.headers
  })
}

function KS(e, t) {
  let n = e.headers.get("content-type") ?? "";
  if (!n.includes("text/event-stream")) {
    if (!n.includes("application/json")) return !0;
    try {
      let l = JSON.parse(new TextDecoder().decode(t));
      if (!l || typeof l !== "object") return !1;
      if (l.error || l.type === "error") return !1;
      if (["failed", "incomplete", "cancelled"].includes(l.status)) return !1;
      if (typeof l.stop_reason === "string" && !["end_turn", "tool_use", "stop_sequence"].includes(l.stop_reason)) return !1;
      if (Array.isArray(l.choices))
        for (let u of l.choices) {
          let c = u?.finish_reason;
          if (c == null || !["stop", "tool_calls", "function_call"].includes(c)) return !1
        }
      return !0
    } catch {
      return !1
    }
  }
  let o = new Cs,
    s = !1,
    r = !1,
    a = new Map;
  for (let l of [...o.push(t), ...o.finish()]) {
    if (l.data === "[DONE]") r = !0;
    let {
      json: u,
      type: c
    } = $n(l);
    if (!u) continue;
    if (c === "error" || c === "response.failed" || c === "response.incomplete" || u.error) return !1;
    if (["failed", "incomplete", "cancelled"].includes(u.response?.status)) return !1;
    if (c === "response.completed" || c === "response.done" || c === "message_stop") s = !0;
    if (c === "message_delta" && u.delta?.stop_reason && !["end_turn", "tool_use", "stop_sequence"].includes(u.delta.stop_reason)) return !1;
    if (Array.isArray(u.choices))
      for (let d of u.choices) {
        let h = d.finish_reason;
        if (h != null && !["stop", "tool_calls", "function_call"].includes(h)) return !1;
        a.set(d.index ?? 0, h != null || a.get(d.index ?? 0) === !0)
      }
  }
  return s || r && a.size > 0 && [...a.values()].every(Boolean)
}

function gr(e, t) {
  let n = e.body;
  if (!t || !e.ok || !n || fs() <= 0) return e;
  let o = n.getReader(),
    s = [],
    r = 0,
    a = !1,
    l, u = en(),
    c = () => {
      try {
        o.releaseLock()
      } catch {}
    },
    d = new ReadableStream({
      async pull(h) {
        try {
          l = o.read();
          let {
            done: p,
            value: f
          } = await l;
          if (l = void 0, a) return;
          if (p) {
            if (c(), r <= Bb && fs() > 0) {
              let m = new Uint8Array(r),
                g = 0;
              for (let w of s) m.set(w, g), g += w.length;
              if (KS(e, m)) {
                if (Ri.size >= GS) {
                  let b = [...Ri.entries()].sort((_, k) => _[1].ts - k[1].ts).slice(0, 20);
                  for (let [_] of b) Ri.delete(_)
                }
                let w = {};
                e.headers.forEach((b, _) => {
                  if (!HS.has(_.toLowerCase())) w[_] = b
                }), Ri.set(t, {
                  status: e.status,
                  headers: w,
                  body: m,
                  ts: Date.now()
                })
              }
            }
            s.length = 0, h.close();
            return
          }
          if (f?.byteLength) {
            if (r += f.byteLength, r <= Bb) s.push(f.slice());
            else s.length = 0;
            h.enqueue(f)
          }
        } catch (p) {
          if (l = void 0, s.length = 0, c(), !a) h.error(p)
        }
      },
      cancel(h) {
        a = !0, s.length = 0;
        let p = () => {
          o.cancel(h).catch(() => {}).finally(c), c()
        };
        if (u && l) l.then(p, p);
        else p()
      }
    });
  return new Response(d, {
    status: e.status,
    statusText: e.statusText,
    headers: e.headers
  })
}
var Ah, Ri, GS = 200,
  Bb = 524288,
  HS;
