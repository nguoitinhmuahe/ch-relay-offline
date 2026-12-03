// 037-safety-block-map.js
// role: safety-block-map  |  bundle lines 17892-18157 (265 lines)
// require-group wrapper: var Jy = ee(() => { ... })

  dn();
  Vc();
  Y_ = new Set(["SAFETY", "RECITATION", "BLOCKLIST", "PROHIBITED_CONTENT", "SPII", "IMAGE_SAFETY"])

function oW(e) {
  let t = e.toLowerCase();
  if (nW.some((n) => t.includes(n))) return !1;
  return tW.some((n) => t.includes(n))
}

function sW(e, t) {
  try {
    let n = JSON.parse(e).error?.message;
    if (typeof n === "string" && n) return n
  } catch {}
  return e.trim().slice(0, 300) || `HTTP ${t}`
}

function rW(e) {
  let t = /"retryDelay"\s*:\s*"([\d.]+)s"/.exec(e);
  return t ? Math.round(Number(t[1]) * 1000) : void 0
}

function ew(e) {
  let t = Math.min(V_, J_ * 2 ** e);
  return Math.round(t / 2 + Math.random() * (t / 2))
}
async function aW(e, t, n, o, s, r) {
  let a = !1,
    l = 0;
  while (!0) {
    let u;
    try {
      u = await fetch(`${tr(ri,iW)}?alt=sse`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream",
          "User-Agent": ii(),
          Authorization: `Bearer ${t}`
        },
        body: JSON.stringify(Hy(o, n)),
        signal: s.signal
      })
    } catch (p) {
      if (s.signal.aborted) throw p;
      if (l >= Vy) return {
        kind: "error",
        status: 502,
        message: `Antigravity network error: ${String(p)}`
      };
      await Bun.sleep(ew(l++));
      continue
    }
    if (u.ok && u.body) return {
      kind: "ok",
      res: u
    };
    let c = await u.text().catch(() => ""),
      d = sW(c, u.status);
    if (u.status === 401) {
      if (a) return {
        kind: "auth",
        message: d
      };
      a = !0;
      try {
        t = (await wp(e, s.signal)).accessToken;
        continue
      } catch (p) {
        return {
          kind: "auth",
          message: p instanceof Error ? p.message : String(p)
        }
      }
    }
    if (u.status === 400 && !r.repaired) {
      if (Ma(d)) Jc(o.wire, o.sessionId, o.injectedCallIds);
      if (Ky(o, c)) {
        r.repaired = !0, C.warn(`antigravity 400 repaired and resent: ${re(d)}`);
        continue
      }
    }
    let h = Ko(u.headers) ?? rW(c);
    if (u.status === 429 && oW(`${d} ${c}`)) return {
      kind: "quota",
      ms: Math.min(h ?? Z_, Zy),
      message: d
    };
    if ([429, 500, 502, 503, 504].includes(u.status)) {
      let p = h ?? ew(l);
      if (l >= Vy || p > X_) {
        if (u.status === 429) return {
          kind: "rate",
          ms: Math.min(h ?? eW, Zy),
          message: d
        };
        return {
          kind: "error",
          status: u.status,
          message: d
        }
      }
      if (l++, await Bun.sleep(p), s.signal.aborted) throw Error("aborted");
      continue
    }
    if (u.status === 400 && Ma(d)) Jc(o.wire, o.sessionId, o.injectedCallIds);
    return {
      kind: "error",
      status: u.status,
      message: d
    }
  }
}

function lW(e, t, n, o) {
  let s = new Ji(o.requestedModel);
  async function* r() {
    let a = 200,
      l, u;
    try {
      yield s.start();
      let c = Qy(e.body, {
        wire: t.wire,
        sessionId: t.sessionId,
        codec: t.codec,
        onSignatureError: () => Jc(t.wire, t.sessionId, t.injectedCallIds)
      });
      for await (let d of c) {
        if (u === void 0 && (d.type === "text_delta" || d.type === "reasoning_delta" || d.type === "tool_call")) u = Date.now() - o.startedAt;
        if (d.type === "error") a = 502, l = d.message;
        let h = s.push(d);
        if (h) yield h
      }
      if (!s.isFinished) a = 502, l = "Antigravity stream ended unexpectedly", yield s.push({
        type: "error",
        message: l
      })
    } catch (c) {
      if (o.signal.aborted) {
        if (!s.isFinished) a = 499, l = "client disconnected"
      } else a = 502, l = c instanceof Error ? c.message : String(c), yield s.push({
        type: "error",
        message: `Antigravity stream failed: ${re(l)}`
      })
    } finally {
      o.finish({
        accountId: n.id,
        servedModel: t.wire,
        status: a,
        usage: s.finalUsage,
        error: l,
        firstTokenMs: u
      })
    }
  }
  return Bm(r())
}
async function cW(e) {
  let t = Gy(e.body, e.model, e.effort, e.sessionKey),
    n = new Set,
    o = {
      repaired: !1
    },
    s = 0,
    r = null,
    a = (l, u, c, d) => (e.finish({
      accountId: d,
      servedModel: t.wire,
      status: l,
      error: u
    }), q(l, re(u), c));
  while (!0) {
    let l = xt("antigravity", {
      sessionKey: e.sessionKey,
      scope: t.family,
      exclude: n,
      score: (h) => Ay(h.id, t.family)
    });
    if (!l) {
      if (r) return a(r.status, r.message, r.code, null);
      let h = Ie("antigravity").length === 0;
      return a(h ? 401 : 429, h ? "no Antigravity account configured" : `all Antigravity accounts are cooling down for ${t.family==="gem"?"Gemini":"Claude/GPT-OSS"} models`, h ? "no_account" : "rate_limit_exceeded", null)
    }
    n.add(l.id);
    let u, c;
    try {
      u = await qa(l, e.signal), c = await Oa(l, u, e.signal)
    } catch (h) {
      if (e.signal.aborted) return a(499, "client disconnected", "aborted", l.id);
      r = {
        status: 401,
        message: `Antigravity auth failed for ${l.label}: ${h instanceof Error?h.message:String(h)}`,
        code: "auth_error"
      }, C.warn(r.message);
      continue
    }
    let d;
    try {
      d = await aW(l, u, c, t, e, o)
    } catch (h) {
      return a(499, e.signal.aborted ? "client disconnected" : String(h), "aborted", l.id)
    }
    switch (d.kind) {
      case "ok":
        return lW(d.res, t, l, e);
      case "quota":
      case "rate": {
        if (it(l.id, t.family, d.ms, `${d.kind==="quota"?"quota exhausted":"rate limited"}: ${re(d.message)}`), C.warn(`antigravity ${l.label} ${d.kind} (${t.family}) cooldown ${Math.round(d.ms/1000)}s`), d.kind === "quota") Wp(l).catch(() => {});
        if (r = {
            status: 429,
            message: `Antigravity ${d.kind==="quota"?"quota exhausted":"rate limit"}: ${d.message}`,
            code: "rate_limit_exceeded"
          }, ++s > Xy) return a(r.status, r.message, r.code, l.id);
        continue
      }
      case "auth":
        if (r = {
            status: 401,
            message: `Antigravity authentication failed: ${d.message}`,
            code: "auth_error"
          }, ++s > Xy) return a(r.status, r.message, r.code, l.id);
        continue;
      case "error":
        return a(d.status, `Antigravity error ${d.status}: ${d.message}`, d.status >= 500 ? "upstream_error" : "invalid_request_error", l.id)
    }
  }
}

function pW() {
  return Pp ??= (async () => {
    let e = Ie("antigravity").find((t) => t.enabled && t.status !== "needs_reauth");
    if (!e) return;
    try {
      let t = cy(await Ty(e));
      jo(ns.ns, ns.key, JSON.stringify(Object.fromEntries(t)), uW)
    } catch (t) {
      C.debug("antigravity model discovery failed", String(t)), jo(ns.ns, ns.key, "{}", dW)
    }
  })().finally(() => {
    Pp = null
  }), Pp
}
async function hW() {
  let e = As(ns.ns, ns.key);
  if (e === null && Ie("antigravity").length) await Promise.race([pW(), Bun.sleep(5000)]), e = As(ns.ns, ns.key);
  let t = {};
  try {
    t = e ? JSON.parse(e) : {}
  } catch {}
  return sy.map((n) => ly(n, t[n.id]?.contextWindow ?? n.contextWindow))
}
var Vy = 3,
  Xy = 3,
  J_ = 250,
  V_ = 2000,
  X_ = 1e4,
  Z_ = 60000,
  Zy = 900000,
  eW = 30000,
  tW, nW, iW, ns, uW = 3600000,
  dW = 300000,
  Pp = null,
  tw;
