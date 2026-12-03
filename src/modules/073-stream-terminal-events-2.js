// 073-stream-terminal-events-2.js
// role: stream-terminal-events-2  |  bundle lines 26618-26805 (187 lines)
// require-group wrapper: var Mk = ee(() => { ... })

  Jo();
  zs();
  Zl();
  ze();
  ol();
  $s();
  Dr();
  Fc();
  fa();
  Et();
  ko();
  Yt = new Map

function Fh(e, t) {
  let n = !1,
    o = !1,
    s = () => {
      if (n) return;
      n = !0, e()
    },
    r = (a) => {
      if (o) return;
      o = !0, s(), t(a)
    };
  return {
    finish: r,
    async run(a, l) {
      try {
        return await a()
      } catch (u) {
        throw s(), r(l(u)), u
      }
    }
  }
}
async function $h(e, t) {
  if (!e.body) {
    t.throwIfAborted();
    return
  }
  let n = Un(e.body),
    o, s, r = new Promise((u, c) => {
      s = c
    }),
    a = () => {
      s(t.reason), n.cancel(t.reason)
    },
    l = async () => {
      while (o === void 0) {
        let u = await n.read();
        if (t.throwIfAborted(), u === null) return;
        for (let c of u) {
          let {
            json: d,
            type: h
          } = $n(c);
          if (d && ["response.completed", "response.incomplete", "response.failed", "response.done"].includes(h)) {
            o = d.response ?? d;
            return
          }
        }
      }
    };
  try {
    t.throwIfAborted(), t.addEventListener("abort", a, {
      once: !0
    }), await Promise.race([l(), r])
  } finally {
    t.removeEventListener("abort", a), n.cancel(t.reason)
  }
  return o
}

function Dk(e, t, n, o, s, r, a = () => 15000, l = !1) {
  let u = new Kr,
    c = new Bd({
      [n]: o
    }),
    d = e.body.getReader(),
    h = en(),
    p = null,
    f = !1,
    m = !1,
    g = !1,
    w, b, _ = (S) => {
      if (g) return;
      g = !0;
      let T = () => {
          try {
            d.releaseLock()
          } catch {}
        },
        v = () => {
          try {
            d.cancel(S).catch(() => {}).finally(T)
          } finally {
            T()
          }
        };
      if (p && h) p.then(v, v);
      else v()
    },
    k = () => {
      if (m) return;
      f = !0, _(t.reason), y("client cancelled"), b.close()
    },
    y = (S) => {
      if (m) return;
      m = !0, t.removeEventListener("abort", k);
      let v = (f || t.aborted) && !u.completed,
        x = v ? "client cancelled" : (u.completed && S === "client cancelled" ? void 0 : S) ?? (u.failedCode ? `${u.failedCode}${u.failedMessage?`: ${u.failedMessage}`:""}` : void 0);
      if (!v && yo(u.failedCode)) {
        let I = gn(e);
        if (I) fn(I, `stream:${u.failedCode}`)
      }
      let E = u.model && !An(n, u.model) ? u.model : void 0,
        O = E ?? e.headers.get("openai-model") ?? u.model ?? n;
      if (E) C.warn(`share upstream served ${O} for requested ${o}`);
      s({
        servedModel: O,
        status: v ? 499 : e.status,
        usage: u.usage,
        firstTokenMs: (u.firstDeltaAt ?? w) !== void 0 ? (u.firstDeltaAt ?? w) - r : void 0,
        ...x ? {
          error: re(x)
        } : {}
      })
    };
  return new ReadableStream({
    start(S) {
      if (b = S, t.aborted) k();
      else t.addEventListener("abort", k, {
        once: !0
      })
    },
    async pull(S) {
      while (!0) {
        if (f) return;
        let T = p ??= d.read(),
          v, x = new Promise((I) => v = setTimeout(() => I("tick"), a())),
          E;
        try {
          E = await Promise.race([T, x])
        } catch (I) {
          if (p = null, f || t.aborted) {
            y("client cancelled");
            return
          }
          _(I);
          let W = I instanceof Error ? I.message : String(I);
          if (y(`stream error: ${W}`), l) try {
            S.enqueue(ho("stream_disconnected", re(W) || "Stream disconnected before completion.")), S.close()
          } catch {} else S.error(I);
          return
        } finally {
          clearTimeout(v)
        }
        if (f) return;
        if (E === "tick") {
          if (c.atBoundary()) {
            S.enqueue(Df);
            return
          }
          continue
        }
        if (p = null, E.done) {
          d.releaseLock(), u.end();
          let I = c.flush();
          if (I.byteLength) S.enqueue(I);
          y(u.completed || u.failedCode ? void 0 : "stream ended without response.completed"), S.close();
          return
        }
        if (!E.value?.byteLength) continue;
        w ??= Date.now(), u.push(E.value);
        let O = c.push(E.value);
        if (O.byteLength) {
          S.enqueue(O);
          return
        }
      }
    },
    cancel(S) {
      f = !0, _(S), y("client cancelled")
    }
  })
}
