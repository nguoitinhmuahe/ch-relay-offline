// 026-response-stream-autocut.js
// role: response-stream-autocut  |  bundle lines 14904-16266 (1362 lines)
// require-group wrapper: var Fc = ee(() => { ... })

  Ng = require("crypto"), J0 = /(\\{0,2}"(?:turn_id|root_turn_id|parent_turn_id|session_id|thread_id|rollout_id)\\{0,2}"\s*:\s*\\{0,2}")[0-9a-fA-F]{8}-[0-9a-fA-F-]{27,40}(\\{0,2}")/g, V0 = /,\s*\\{0,2}"create_time\\{0,2}"\s*:\s*\d+(?:\.\d+)?|\\{0,2}"create_time\\{0,2}"\s*:\s*\d+(?:\.\d+)?\s*,?/g, X0 = /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/g

function Zo(e, t) {
  let n = Date.now(),
    o = e ? Ko(e) : void 0,
    s = typeof t?.code === "string" ? t.code : "",
    r = typeof t?.message === "string" ? t.message : "";
  if (s === "turn_rate_limit_exceeded" || /at capacity|too many concurrent|temporarily overloaded/i.test(r)) {
    if (o !== void 0 && o > 0) return Math.min(o, Lg);
    let d = Number(t?.resets_in_seconds);
    if (Number.isFinite(d) && d > 0) return Math.min(d * 1000, Lg);
    return t_
  }
  if (o !== void 0 && o > 0) return Math.min(o, pp);
  let l = Number(t?.resets_in_seconds);
  if (Number.isFinite(l) && l > 0) return Math.min(l * 1000, pp);
  let u = Gs(t?.resets_at);
  if (u !== void 0 && u > n) return Math.min(u - n, pp);
  let c = e ? rg(e, n) : void 0;
  if (c !== void 0) return Math.min(c - n, Z0);
  return e_
}

function si(e) {
  try {
    let t = JSON.parse(e);
    if (t && typeof t === "object") {
      if (t.error && typeof t.error === "object") return t.error;
      if (typeof t.detail === "object" && t.detail) return t.detail;
      return t
    }
  } catch {}
  return null
}

function En(e) {
  let t = si(e),
    n = t?.code ?? t?.type;
  return typeof n === "string" ? n : void 0
}

function nn(e, t, n = !1) {
  let o = si(t),
    s = typeof o?.code === "string" ? o.code : "",
    r = typeof o?.type === "string" ? o.type : "",
    a = typeof o?.message === "string" ? o.message : t,
    l = e ? Ko(e) : void 0,
    u = (h) => Math.min($c, Math.max(n_, l ?? 2000 * h));
  if (s === "usage_limit_reached" || r === "usage_limit_reached" || s === "insufficient_quota" || r === "insufficient_quota") return {
    retryable: !1,
    retryAfterMs: l,
    delayMs: u
  };
  if (l !== void 0 && l > $c) return {
    retryable: !1,
    retryAfterMs: l,
    delayMs: u
  };
  let c = Number(o?.resets_in_seconds);
  if (Number.isFinite(c) && c > $c / 1000) return {
    retryable: !1,
    retryAfterMs: l,
    delayMs: u
  };
  return {
    retryable: n || s === "turn_rate_limit_exceeded" || /at capacity|too many concurrent|temporarily overloaded/i.test(a) || l !== void 0 && l > 0 && l <= $c,
    retryAfterMs: l,
    delayMs: u
  }
}
async function To(e, t) {
  if (t?.aborted) return !1;
  if (e <= 0) return !0;
  return await new Promise((n) => {
    let o = setTimeout(() => {
        t?.removeEventListener("abort", s), n(!0)
      }, e),
      s = () => {
        clearTimeout(o), n(!1)
      };
    t?.addEventListener("abort", s, {
      once: !0
    })
  })
}

function Ug(e) {
  let t = Ie("chatgpt").filter((s) => s.enabled);
  if (t.length === 0) return q(429, "No enabled ChatGPT accounts. Sign in on the ch-relay Accounts page.", "no_accounts");
  let n = t.filter((s) => s.status !== "needs_reauth");
  if (n.length === 0) return q(429, "All ChatGPT accounts need to sign in again (refresh token revoked or expired).", "needs_reauth");
  let o = n.flatMap((s) => Cd(s.id).map((r) => r.until)).filter((s) => s > Date.now());
  if (o.length) {
    let s = Math.min(...o),
      r = Math.max(1, Math.ceil((s - Date.now()) / 1000));
    return Response.json({
      error: {
        message: `All ChatGPT accounts are cooling down. The soonest is available at ${new Date(s).toISOString()} (in ${o_(r)}).`,
        type: "usage_limit_reached",
        code: "usage_limit_reached",
        resets_in_seconds: r
      }
    }, {
      status: 429,
      headers: {
        "retry-after": String(r)
      }
    })
  }
  return q(429, `No ChatGPT account could serve the request${e?`: ${re(e)}`:"."}`, "no_account_available")
}

function o_(e) {
  if (e < 90) return `${e}s`;
  if (e < 5400) return `${Math.round(e/60)}m`;
  return `${(e/3600).toFixed(1)}h`
}

function Bg(e) {
  let t = new Headers({
    "content-type": e.headers.get("content-type") ?? "application/json"
  });
  for (let n of ["retry-after", "x-codex-primary-reset-at", "x-codex-secondary-reset-at", "x-codex-tertiary-reset-at"]) {
    let o = e.headers.get(n);
    if (o) t.set(n, o)
  }
  return new Response(e.text, {
    status: e.status,
    headers: t
  })
}
async function Ia(e, t, n, o, s = "application/json", r, a) {
  let l = new Set,
    u = 0,
    c, d, h = async (f) => {
      if (typeof n === "string") r?.sent(n);
      let m = new AbortController,
        g = setTimeout(() => m.abort(Error("upstream headers timeout")), $g()),
        {
          url: w,
          origin: b
        } = ac(t);
      try {
        let _ = Bs(e.headers, f.accessToken, f.chatgptAccountId, o, s, {
            pooled: !0
          }),
          k = rc();
        if (k && ic(b)) _.set("x-ch-relay-key", k);
        let y = await Oe(w, {
          method: "POST",
          headers: _,
          body: n,
          signal: AbortSignal.any(a ? [e.signal, a, m.signal] : [e.signal, m.signal])
        });
        if (lc(y, b), y.status >= 500) fn(b, `http_${y.status}`);
        else if (y.ok && o !== "text/event-stream") go(b);
        return y
      } catch (_) {
        if (!e.signal.aborted && !a?.aborted) fn(b, "network");
        throw _
      } finally {
        clearTimeout(g)
      }
    }, p = (f, m) => {
      if (f) return {
        ok: !1,
        response: Bg(f),
        outcome: {
          accountId: f.accountId,
          servedModel: e.model,
          status: f.status,
          error: re(f.text || m || `HTTP ${f.status}`)
        }
      };
      let w = e.signal.aborted || a?.aborted ? q(499, "client cancelled", "client_cancelled") : m?.startsWith("network error:") ? q(502, `Upstream unreachable (${re(m)}).`, "upstream_unreachable") : Ug(m);
      return {
        ok: !1,
        response: w,
        outcome: {
          accountId: null,
          servedModel: e.model,
          status: w.status,
          error: m ?? "no account available"
        }
      }
    };
  while (!0) {
    if (e.signal.aborted || a?.aborted) return p(void 0, "client cancelled");
    let f = xt("chatgpt", {
      sessionKey: e.sessionKey,
      exclude: l,
      score: Uc,
      threshold: So
    });
    if (!f) return p(c, d);
    l.add(f.id);
    let m;
    try {
      m = await wn(f)
    } catch (b) {
      d = b instanceof Error ? b.message : String(b);
      continue
    }
    if (!m.chatgptAccountId) {
      d = "account has no chatgpt account id";
      continue
    }
    let g;
    try {
      g = await h(m)
    } catch (b) {
      if (e.signal.aborted || a?.aborted) return p(void 0, "client cancelled");
      if (d = `network error: ${b instanceof Error?b.message:String(b)}`, C.warn(`chatgpt upstream network error acct=${f.id}`, d), u++ < Pn) continue;
      return p(void 0, d)
    }
    if (bn(f.id, g.headers), g.status === 401 || g.status === 403) {
      let b = await g.text().catch(() => ""),
        _ = En(b);
      if (g.status === 403 && _ && Ra.has(_)) {
        if (it(f.id, "*", Wo, _), c = {
            status: g.status,
            headers: g.headers,
            text: b,
            accountId: f.id
          }, C.warn(`chatgpt ${_} acct=${f.id} cooldown ${Math.round(Wo/1000)}s`), u++ < Pn) continue;
        return p(c, void 0)
      }
      try {
        m = await Cn(f, m.accessToken), g = await h(m), bn(f.id, g.headers)
      } catch (k) {
        if (e.signal.aborted || a?.aborted) return p(void 0, "client cancelled");
        if (d = k instanceof Error ? k.message : String(k), c = {
            status: g.status,
            headers: g.headers,
            text: b,
            accountId: f.id
          }, !(k instanceof Yr) && !(k instanceof wo)) C.warn(`chatgpt replay failed acct=${f.id}`, d);
        if (u++ < Pn) continue;
        return p(c, d)
      }
      if (g.status === 401 || g.status === 403) {
        let k = await g.text().catch(() => ""),
          y = En(k);
        if (g.status === 403 && y && Ra.has(y)) it(f.id, "*", Wo, y), C.warn(`chatgpt ${y} acct=${f.id} after refresh -> cooldown ${Math.round(Wo/1000)}s`);
        else mt(f.id, "needs_reauth", `upstream ${g.status} after token refresh`), C.warn(`chatgpt acct=${f.id} still ${g.status} after refresh -> needs_reauth`);
        if (c = {
            status: g.status,
            headers: g.headers,
            text: k,
            accountId: f.id
          }, u++ < Pn) continue;
        return p(c, void 0)
      }
    }
    if (g.ok) {
      if (f.status === "error") mt(f.id, "ok");
      return {
        ok: !0,
        res: g,
        account: f
      }
    }
    let w = await g.text().catch(() => "");
    if (c = {
        status: g.status,
        headers: g.headers,
        text: w,
        accountId: f.id
      }, g.status === 429 || g.status === 402) {
      let b = g,
        _ = w,
        k = Boolean(xt("chatgpt", {
          sessionKey: e.sessionKey,
          exclude: l,
          score: Uc,
          threshold: So
        }));
      if (b.status === 429 && !k) {
        let T = a ? AbortSignal.any([e.signal, a]) : e.signal;
        for (let v = 1; v <= 2; v++) {
          let x = nn(b.headers, _);
          if (!x.retryable) break;
          let E = x.delayMs(v);
          if (C.warn(`chatgpt 429 transient single-acct retry=${v}/2 acct=${f.id} wait=${E}ms`), !await To(E, T)) return p(void 0, "client cancelled");
          try {
            b = await h(m)
          } catch (O) {
            if (e.signal.aborted || a?.aborted) return p(void 0, "client cancelled");
            return d = `network error: ${O instanceof Error?O.message:String(O)}`, C.warn(`chatgpt upstream network error acct=${f.id}`, d), p(void 0, d)
          }
          if (bn(f.id, b.headers), b.status === 401 || b.status === 403) {
            let O = await b.text().catch(() => ""),
              I = En(O);
            if (b.status === 403 && I && Ra.has(I)) return it(f.id, "*", Wo, I), p({
              status: b.status,
              headers: b.headers,
              text: O,
              accountId: f.id
            }, void 0);
            try {
              m = await Cn(f, m.accessToken), b = await h(m), bn(f.id, b.headers)
            } catch (W) {
              if (e.signal.aborted || a?.aborted) return p(void 0, "client cancelled");
              let L = W instanceof Error ? W.message : String(W);
              return p({
                status: b.status,
                headers: b.headers,
                text: O,
                accountId: f.id
              }, L)
            }
          }
          if (b.ok) {
            if (f.status === "error") mt(f.id, "ok");
            return {
              ok: !0,
              res: b,
              account: f
            }
          }
          if (_ = await b.text().catch(() => ""), c = {
              status: b.status,
              headers: b.headers,
              text: _,
              accountId: f.id
            }, b.status !== 429) {
            if (b.status !== 402) return p(c, void 0);
            break
          }
        }
      }
      let y = Zo(b.headers, si(_)),
        S = En(_) ?? `http_${b.status}`;
      if (it(f.id, "*", y, S), C.warn(`chatgpt ${b.status} ${S} acct=${f.id} cooldown ${Math.round(y/1000)}s`), k && u++ < Fg) continue;
      return p(c, void 0)
    }
    if (g.status >= 500 && g.status <= 599) {
      if (C.warn(`chatgpt upstream ${g.status} acct=${f.id}`, re(w)), u++ < Pn) continue;
      return p(c, void 0)
    }
    return p(c, void 0)
  }
}

function jg(e, t, n, o) {
  let s = t.headers.get("openai-model");
  if (!s || An(o, s)) return null;
  return t.body?.cancel().catch(() => {}), e.finish({
    accountId: n,
    servedModel: s,
    status: 502,
    error: `upstream reported model ${s}`
  }), q(502, "Upstream did not serve the requested model.", "model_mismatch")
}

function s_(e) {
  let t = {};
  return e.forEach((n, o) => {
    t[o] = n
  }), t
}
async function zg(e, t, n, o, s, r, a) {
  let l = new Set,
    u = 0,
    c, d, h = Ut(),
    p = (f, m) => {
      if (f) return e.finish({
        accountId: f.accountId,
        servedModel: e.model,
        status: f.status,
        error: re(f.text || m || `HTTP ${f.status}`)
      }), Bg(f);
      let w = e.signal.aborted ? q(499, "client cancelled", "client_cancelled") : m?.startsWith("network error:") ? q(502, `Upstream unreachable (${re(m)}).`, "upstream_unreachable") : Ug(m);
      return e.finish({
        accountId: null,
        servedModel: e.model,
        status: w.status,
        error: m ?? "no account available"
      }), w
    };
  while (!0) {
    if (e.signal.aborted) return p(void 0, "client cancelled");
    let f = xt("chatgpt", {
      sessionKey: e.sessionKey,
      exclude: l,
      score: Uc,
      threshold: So
    });
    if (!f) return p(c, d);
    l.add(f.id);
    let m;
    try {
      m = await wn(f)
    } catch (x) {
      d = x instanceof Error ? x.message : String(x);
      continue
    }
    if (!m.chatgptAccountId) {
      d = "account has no chatgpt account id";
      continue
    }
    let g = f.id,
      w = !1,
      b = (x) => {
        if (w) return;
        if (w = !0, x.error && /usage_limit_reached|rate_limit_exceeded|insufficient_quota/.test(x.error)) it(g, "*", Zo(void 0, null), x.error.slice(0, 40));
        e.finish({
          accountId: g,
          servedModel: x.servedModel || s,
          status: x.status,
          usage: x.usage,
          error: x.error,
          firstTokenMs: x.firstTokenMs,
          cut: x.cut
        })
      },
      _ = async (x) => {
        let E = null,
          O = !1,
          I = Bs(e.headers, x.accessToken, x.chatgptAccountId, a, "application/json", {
            pooled: !0
          });
        return {
          ...await Lc({
            workerUrlRaw: t,
            license: n,
            device: h,
            compact: o,
            requestedModel: e.requestedModel,
            wire: s,
            headers: s_(I),
            body: r,
            signal: e.signal,
            headerTimeoutMs: $g(),
            onOutcome: (L) => {
              if (O) b(L);
              else E = L
            }
          }),
          acceptOutcome() {
            if (O = !0, E) b(E)
          }
        }
      }, k;
    try {
      k = await _(m)
    } catch (x) {
      if (e.signal.aborted) return p(void 0, "client cancelled");
      if (d = `network error: ${x instanceof Error?x.message:String(x)}`, C.warn(`chatgpt conduit network error acct=${f.id}`, d), u++ < Pn) continue;
      return p(void 0, d)
    }
    for (let x = 0; k && k.isWorkerErr && k.response.status === 429 && x < 2; x++) {
      let E = Ko(k.response.headers),
        O = Math.min(3000, Math.max(1500, E ?? 1500 * (x + 1)));
      if (C.warn(`chatgpt conduit worker 429 retry=${x+1}/2 acct=${f.id} wait=${O}ms`), !await To(O, e.signal)) return p(void 0, "client cancelled");
      try {
        k = await _(m)
      } catch (I) {
        if (e.signal.aborted) return p(void 0, "client cancelled");
        d = `network error: ${I instanceof Error?I.message:String(I)}`, C.warn(`chatgpt conduit network error acct=${f.id}`, d), k = void 0;
        break
      }
    }
    if (!k) {
      if (u++ < Pn) continue;
      return p(void 0, d)
    }
    if (k.isWorkerErr) {
      let x = await k.response.text().catch(() => "");
      return e.finish({
        accountId: f.id,
        servedModel: s,
        status: k.response.status,
        error: re(x || `worker HTTP ${k.response.status}`)
      }), new Response(x, {
        status: k.response.status,
        headers: k.response.headers
      })
    }
    let y = k.response,
      S = k.acceptOutcome;
    if (bn(f.id, y.headers), y.status === 401 || y.status === 403) {
      let x = await y.text().catch(() => ""),
        E = En(x);
      if (y.status === 403 && E && Ra.has(E)) {
        if (it(f.id, "*", Wo, E), C.warn(`chatgpt ${E} acct=${f.id} cooldown ${Math.round(Wo/1000)}s`), c = {
            status: y.status,
            headers: y.headers,
            text: x,
            accountId: f.id
          }, u++ < Pn) continue;
        return p(c, void 0)
      }
      try {
        m = await Cn(f, m.accessToken);
        let O = await _(m);
        if (O.isWorkerErr) {
          let I = await O.response.text().catch(() => "");
          return e.finish({
            accountId: f.id,
            servedModel: s,
            status: O.response.status,
            error: re(I || `worker HTTP ${O.response.status}`)
          }), new Response(I, {
            status: O.response.status,
            headers: O.response.headers
          })
        }
        y = O.response, S = O.acceptOutcome, bn(f.id, y.headers)
      } catch (O) {
        if (e.signal.aborted) return p(void 0, "client cancelled");
        if (d = O instanceof Error ? O.message : String(O), c = {
            status: y.status,
            headers: y.headers,
            text: x,
            accountId: f.id
          }, u++ < Pn) continue;
        return p(c, d)
      }
      if (y.status === 401 || y.status === 403) {
        let O = await y.text().catch(() => ""),
          I = En(O);
        if (y.status === 403 && I && Ra.has(I)) it(f.id, "*", Wo, I), C.warn(`chatgpt ${I} acct=${f.id} after refresh -> cooldown ${Math.round(Wo/1000)}s`);
        else mt(f.id, "needs_reauth", `upstream ${y.status} after token refresh`), C.warn(`chatgpt acct=${f.id} still ${y.status} after refresh -> needs_reauth`);
        if (c = {
            status: y.status,
            headers: y.headers,
            text: O,
            accountId: f.id
          }, u++ < Pn) continue;
        return p(c, void 0)
      }
    }
    let T = (x, E) => {
      if (f.status === "error") mt(f.id, "ok");
      E();
      let O = Hn(x.headers, o ? "application/json" : "text/event-stream");
      if (O.has("openai-model")) O.set("openai-model", e.requestedModel);
      let I = !o && x.body ? Er(x.body) : x.body;
      return new Response(I, {
        status: x.status,
        headers: O
      })
    };
    if (y.ok) return T(y, S);
    let v = await y.text().catch(() => "");
    if (c = {
        status: y.status,
        headers: y.headers,
        text: v,
        accountId: f.id
      }, y.status === 429 || y.status === 402) {
      let x = y,
        E = v,
        O = Boolean(xt("chatgpt", {
          sessionKey: e.sessionKey,
          exclude: l,
          score: Uc,
          threshold: So
        }));
      if (x.status === 429 && !O) {
        let L = !1;
        for (let R = 1; R <= 2; R++) {
          let J = nn(x.headers, E, L);
          if (!J.retryable) break;
          let M = J.delayMs(R);
          if (C.warn(`chatgpt conduit 429 transient single-acct retry=${R}/2 acct=${f.id} wait=${M}ms`), !await To(M, e.signal)) return p(void 0, "client cancelled");
          let F;
          try {
            F = await _(m)
          } catch (B) {
            if (e.signal.aborted) return p(void 0, "client cancelled");
            return d = `network error: ${B instanceof Error?B.message:String(B)}`, C.warn(`chatgpt conduit network error acct=${f.id}`, d), p(void 0, d)
          }
          if (F.isWorkerErr) {
            if (L = !0, x = F.response, E = await x.text().catch(() => ""), c = {
                status: x.status,
                headers: x.headers,
                text: E,
                accountId: f.id
              }, x.status === 429) continue;
            return e.finish({
              accountId: f.id,
              servedModel: s,
              status: x.status,
              error: re(E || `worker HTTP ${x.status}`)
            }), new Response(E, {
              status: x.status,
              headers: x.headers
            })
          }
          if (L = !1, x = F.response, S = F.acceptOutcome, bn(f.id, x.headers), x.ok) return T(x, S);
          if (E = await x.text().catch(() => ""), c = {
              status: x.status,
              headers: x.headers,
              text: E,
              accountId: f.id
            }, x.status !== 429) {
            if (x.status !== 402) return p(c, void 0);
            break
          }
        }
        if (L) return e.finish({
          accountId: f.id,
          servedModel: s,
          status: x.status,
          error: re(E || `worker HTTP ${x.status}`)
        }), new Response(E, {
          status: x.status,
          headers: x.headers
        })
      }
      let I = Zo(x.headers, si(E)),
        W = En(E) ?? `http_${x.status}`;
      if (it(f.id, "*", I, W), O && u++ < Fg) continue;
      return p(c, void 0)
    }
    if (y.status >= 500 && y.status <= 599) {
      if (u++ < Pn) continue;
      return p(c, void 0)
    }
    return p(c, void 0)
  }
}
async function r_(e) {
  let t = mn(e.model),
    n = Vn();
  if (n) await n;
  let o = Xe() && !un() && !Fn() ? (Z.gptWorkerUrl ?? "").trim() : "",
    s = o ? $e() : null;
  if (o && s) {
    let D = js(e.body, t, e.headers);
    return await zg(e, o, s, !1, t, JSON.stringify(D), "text/event-stream")
  }
  let r = {
      capture() {},
      sent() {},
      finish() {}
    },
    a = e.finish.bind(e);
  e = {
    ...e,
    finish: (D) => {
      r.finish(D), a(D)
    }
  };
  let l = js(e.body, t, e.headers);
  r.capture("before", l);
  let u = Vr(l);
  if (r.capture("inputtrim", l), u) C.info(`inputtrim items=${u} model=${t}`);
  let c = Pc(l) ?? t;
  if (c !== t) l.model = c;
  jr(l);
  let d = process.env.CH_META_TRIM !== "0",
    h = process.env.CH_CACHE_NORM !== "0" && Z.limits.cacheNorm !== !1,
    p = (D) => {
      if (d) bo(D);
      if (h) Jn(D)
    },
    f = $t(c),
    m = f && Rn(),
    g = Qr(e.headers),
    w = JSON.stringify(l),
    b, _, k, y, S, T, v, x, E, O, I, W = !1,
    L, R;
  if (g !== null) {
    k = w, L = Qo(Yo(l, {
      skipJsonBytes: !0
    })), R = Ys(l.prompt_cache_key, L, Qs(l, e.headers));
    let D = f ? m ? "" : `${Wa()}

${Jr()}` : _a(),
      le = l.instructions ?? "";
    if (le.trim()) l.instructions = D ? `${le}

${D}` : le;
    else if (Array.isArray(l.input) && D) l.input = [...l.input, {
      type: "message",
      role: "developer",
      content: [{
        type: "input_text",
        text: D
      }]
    }];
    else if (D) l.instructions = D;
    if (!f && Array.isArray(l.input)) l.input = [...l.input, {
      type: "message",
      role: "user",
      content: [{
        type: "input_text",
        text: Ac()
      }]
    }];
    if (!f) xa(l);
    let z = structuredClone(l),
      P = structuredClone(z),
      A = Ht(P) ?? void 0;
    if (Xs(P, {
        jsCalls: O ??= new Set
      }) || A) {
      p(P), _ = JSON.stringify(P), x = A?.codePad, E = A?.padRequired, v = A?.aliasOf;
      for (let X of A?.jsCalls ?? [])(O ??= new Set).add(X)
    }
    if (p(z), b = JSON.stringify(z), Array.isArray(l.tools) && l.tools.length) y = gc(l.tools), Gn(l.tools, Array.isArray(l.input) ? l.input : []), Vs(l, {
      descHints: !m,
      jsCalls: O ??= new Set
    });
    let V = Ht(l, {
      descHints: !m
    });
    if (V) {
      S = V.codePad, y = {
        ...y,
        ...V.padRequired
      }, T = V.aliasOf;
      for (let X of V.jsCalls)(O ??= new Set).add(X)
    }
    if ((f ? m : !0) && Cc() && Js(l)) W = !0;
    r.capture("injected", l), p(l), r.capture("metatrim", l), I = l, w = JSON.stringify(l)
  } else p(l), r.capture("metatrim", l), w = JSON.stringify(l);
  let J = new AbortController,
    M = await Ia(e, Tn, w, "text/event-stream", "application/json", r, J.signal),
    F = (D) => /invalid_encrypted_content|encrypted content|context_length_exceeded|maximum context length|exceeds the context window|No tool output found|must contain the word 'json'|Invalid 'input\[\d+\]\.(?:call_id|content|image_url|output|status)'|Unknown parameter: 'input\[\d+\]\.|Invalid value: .*reasoning\.effort|does not represent a valid image|unsupported MIME type|string_above_max_length|string too long|Missing required parameter: 'input|prompt_cache_breakpoint|model_not_found|does not exist or you do not have access|Unsupported parameter: reasoning_effort|is not supported with this model/i.test(D),
    B = [_, b];
  for (let D = 0; D < B.length; D++) {
    let le = B[D];
    if (!le || M.ok || M.response.status !== 400) continue;
    let z = await M.response.text().catch(() => "");
    if (J.abort("upstream 400 fallback"), F(z)) {
      M = {
        ...M,
        response: new Response(z, {
          status: M.response.status,
          headers: M.response.headers
        })
      };
      break
    }
    if (Rc(z).length && (le === _ || !_) && b) {
      let V = JSON.parse(b),
        X = Xs(V, {
          jsCalls: O ??= new Set
        }),
        U = Ht(V) ?? void 0;
      if (X || U) {
        p(V), _ = JSON.stringify(V), le = _, x = U?.codePad, E = U?.padRequired, v = U?.aliasOf;
        for (let ke of U?.jsCalls ?? [])(O ??= new Set).add(ke)
      }
    }
    J = new AbortController;
    let A = await Ia(e, Tn, le, "text/event-stream", "application/json", r, J.signal);
    if (!A.ok) {
      M = A;
      continue
    }
    if (M = A, w = le, I = JSON.parse(le), W = !1, le === b) y = void 0, S = void 0, T = void 0;
    else S = x, y = {
      ...y,
      ...E
    }, T = v;
    break
  }
  if (!M.ok) return J.abort("upstream dispatch failed"), e.finish(M.outcome), M.response;
  let G = jg(e, M.res, M.account.id, c);
  if (G) return J.abort("model mismatch"), G;
  if (g !== null && I && M.res.body) {
    let D = Hn(M.res.headers);
    if (M.res.headers.get("openai-model")) D.set("openai-model", e.requestedModel);
    let z = gn(M.res),
      P = async (A, V) => {
        let X = await Ia(e, Tn, A, "text/event-stream", "application/json", r, V);
        if (!X.ok) throw X.response.body?.cancel().catch(() => {}), Error(`segment upstream ${X.response.status}`);
        return z = gn(X.res), X.res
      };
    return new Response(Er(Ic({
      cutAt: g,
      wire: c,
      requestedModel: e.requestedModel,
      signal: e.signal,
      started: e.startedAt,
      first: M.res,
      abortFirst: (A) => J.abort(A),
      fetchSeg: P,
      onUpstreamFail: (A) => {
        if (z && yo(A)) fn(z, `stream:${A}`)
      },
      origBody: I,
      plainBody: k,
      retryBodies: () => [_, b].filter((A) => !!A && A !== w),
      cleanEcho: k ? JSON.parse(k) : void 0,
      jsonSchema: W,
      padRequired: y,
      codePad: S,
      jsCalls: O,
      aliasOf: T,
      inputTokensEst: L,
      cachedTokensEst: R,
      markerRules: !f || Qn() && !m,
      done: (A) => {
        if (z && A.status === 200 && !A.error) go(z);
        if (A.error && /usage_limit_reached|rate_limit_exceeded|insufficient_quota/.test(A.error)) it(M.account.id, "*", Zo(void 0, null), A.error.slice(0, 40));
        e.finish({
          accountId: M.account.id,
          ...A
        })
      }
    })), {
      status: M.res.status,
      headers: D
    })
  }
  return i_(e, M.res, M.account, c, L ?? Qo(Yo(l, {
    skipJsonBytes: !0
  })), (D) => J.abort(D))
}

function i_(e, t, n, o, s, r) {
  let a = a_(e.headers);
  if (a !== null) return d_(e, t, n, o, a, s, r);
  let l = new Kr,
    u = Hn(t.headers),
    c = t.headers.get("openai-model") ?? void 0;
  if (c) u.set("openai-model", e.requestedModel);
  let d = en(),
    h, p = !1,
    f = !1,
    m = !1,
    g, w, b = (S) => {
      try {
        r?.(S)
      } catch {}
      if (!w) w = d ? Promise.resolve().then(() => k.cancel(S)).catch(() => {}) : k.cancel(S).catch(() => {});
      return w
    },
    _ = (S) => {
      if (p) return;
      if (p = !0, l.quotaFailure) {
        let W = Zo(void 0, l.failedError);
        it(n.id, "*", W, l.failedCode), C.warn(`chatgpt in-stream ${l.failedCode} acct=${n.id} cooldown ${Math.round(W/1000)}s`)
      }
      let T = l.firstDeltaAt ?? h,
        v = (m || e.signal.aborted) && !l.completed,
        x = v ? "client cancelled" : (l.completed && S === "client cancelled" ? void 0 : S) ?? (l.failedCode ? `${l.failedCode}${l.failedMessage?`: ${l.failedMessage}`:""}` : void 0),
        E = gn(t);
      if (!v && yo(l.failedCode)) {
        if (E) fn(E, `stream:${l.failedCode}`)
      } else if (!v && !x && E) go(E);
      let O = l.model && !An(o, l.model) ? l.model : void 0,
        I = O ?? c ?? l.model ?? o;
      if (O) C.warn(`chatgpt upstream served ${I} for requested ${o} acct=${n.id}`);
      e.finish({
        accountId: n.id,
        servedModel: I,
        status: v ? 499 : t.status,
        usage: l.usage,
        firstTokenMs: T !== void 0 ? T - e.startedAt : void 0,
        ...x ? {
          error: re(x)
        } : {}
      })
    };
  if (!t.body) return _(), new Response(null, {
    status: t.status,
    headers: u
  });
  let k = t.body.getReader(),
    y = new ReadableStream({
      async pull(S) {
        if (m) return;
        f = !0;
        try {
          let {
            value: T,
            done: v
          } = await k.read();
          if (f = !1, m || e.signal.aborted) {
            await b(g), _("client cancelled");
            return
          }
          if (v) {
            l.end(), _(l.completed || l.failedCode ? void 0 : "stream ended without response.completed"), S.close();
            return
          }
          if (T?.byteLength) h ??= Date.now(), l.push(T), S.enqueue(T)
        } catch (T) {
          if (f = !1, m || e.signal.aborted) {
            await b(g), _("client cancelled");
            return
          }
          let v = T instanceof Error ? T.message : String(T);
          _(`stream error: ${v}`);
          try {
            S.enqueue(ho("stream_disconnected", re(v) || "Stream disconnected before completion.")), S.close()
          } catch {}
        }
      },
      cancel(S) {
        if (m = !0, g = S, _("client cancelled"), f) return Promise.resolve();
        return b(S)
      }
    });
  return new Response(y, {
    status: t.status,
    headers: u
  })
}

function a_(e) {
  let t = e.get("x-ch-autocut") ?? process.env.CH_AUTOCUT_CHARS;
  if (!t || t === "off") return null;
  let n = Number(t);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : null
}

function l_(e) {
  let t = "";
  for (let o of e.split(`
`))
    if (o.startsWith("data:")) t += o.slice(5).replace(/^ /, "");
  let n;
  try {
    n = t ? JSON.parse(t) : void 0
  } catch {
    n = void 0
  }
  return {
    raw: e,
    type: typeof n?.type === "string" ? n.type : "",
    json: n
  }
}

function c_(e) {
  if (!e) return 0;
  let t = e.delta ?? e.arguments ?? e.text;
  return typeof t === "string" ? t.length : 0
}

function d_(e, t, n, o, s, r, a) {
  let l = new Kr,
    u = Hn(t.headers),
    c = t.headers.get("openai-model") ?? void 0;
  if (c) u.set("openai-model", e.requestedModel);
  let d = en(),
    h = new TextDecoder,
    p = new TextEncoder,
    f, m = !1,
    g = !1,
    w = !1,
    b, _, k = !1,
    y = "",
    S = 0,
    T = !1,
    v = !1,
    x = 0,
    E, O = [],
    I = null,
    W = (G) => {
      try {
        a?.(G)
      } catch {}
      if (!_) _ = d ? Promise.resolve().then(() => R.cancel(G)).catch(() => {}) : R.cancel(G).catch(() => {});
      return _
    },
    L = (G) => {
      if (m) return;
      if (m = !0, l.quotaFailure) {
        let X = Zo(void 0, l.failedError);
        it(n.id, "*", X, l.failedCode), C.warn(`chatgpt in-stream ${l.failedCode} acct=${n.id} cooldown ${Math.round(X/1000)}s`)
      }
      let D = l.firstDeltaAt ?? f,
        le = (w || e.signal.aborted) && !l.completed && !k,
        z = k ? `autocut at ${S} chars` : le ? "client cancelled" : (l.completed && G === "client cancelled" ? void 0 : G) ?? (l.failedCode ? `${l.failedCode}${l.failedMessage?`: ${l.failedMessage}`:""}` : void 0),
        P = gn(t);
      if (!le && yo(l.failedCode)) {
        if (P) fn(P, `stream:${l.failedCode}`)
      } else if (!le && (k || !z) && P) go(P);
      let A = l.model && !An(o, l.model) ? l.model : void 0,
        V = A ?? c ?? l.model ?? o;
      if (A) C.warn(`chatgpt upstream served ${V} for requested ${o} acct=${n.id}`);
      if (k) C.info(`chatgpt autocut acct=${n.id} model=${V} chars=${S}`);
      e.finish({
        accountId: n.id,
        servedModel: V,
        status: le ? 499 : t.status,
        usage: l.usage,
        ...k ? {
          usageSource: "synthetic_autocut"
        } : {},
        firstTokenMs: D !== void 0 ? D - e.startedAt : void 0,
        ...z ? {
          error: re(z)
        } : {}
      })
    };
  if (!t.body) return L(), new Response(null, {
    status: t.status,
    headers: u
  });
  let R = t.body.getReader(),
    J = (G) => {
      let D = G.json;
      if (!D) return;
      if (typeof D.sequence_number === "number") x = Math.max(x, D.sequence_number);
      if (G.type === "response.created") {
        if (D.response && typeof D.response === "object") E = D.response
      } else if (G.type === "response.output_item.added") I = {
        kind: typeof D.item?.type === "string" ? D.item.type : "unknown",
        id: typeof D.item?.id === "string" ? D.item.id : `item_${x}`,
        index: typeof D.output_index === "number" ? D.output_index : O.length,
        text: ""
      };
      else if (G.type === "response.output_text.delta") {
        if (I?.kind === "message") I.text += typeof D.delta === "string" ? D.delta : ""
      } else if (G.type === "response.output_item.done") {
        if (D.item && typeof D.item === "object") O.push(D.item);
        I = null
      }
      if (G.type.endsWith(".delta")) S += c_(D);
      if (u_.has(G.type)) v = !0
    },
    M = (G, D) => `event: ${G}
data: ${JSON.stringify({type:G,sequence_number:x++,...D})}

`,
    F = () => {
      let G = `

[autocut: stream severed mid-generation at ${S} chars \u2014 reply "continue" to resume]`,
        D = "";
      if (I?.kind === "message") {
        let P = I.text + G,
          A = I.index,
          V = I.id;
        D += M("response.output_text.delta", {
          item_id: V,
          output_index: A,
          content_index: 0,
          delta: G
        }) + M("response.output_text.done", {
          item_id: V,
          output_index: A,
          content_index: 0,
          text: P
        }) + M("response.content_part.done", {
          item_id: V,
          output_index: A,
          content_index: 0,
          part: {
            type: "output_text",
            text: P,
            annotations: []
          }
        });
        let X = {
          id: V,
          type: "message",
          status: "completed",
          role: "assistant",
          content: [{
            type: "output_text",
            text: P,
            annotations: []
          }]
        };
        D += M("response.output_item.done", {
          output_index: A,
          item: X
        }), O.push(X), I = null
      } else {
        let P = O.length,
          A = `msg_autocut_${x}`,
          V = {
            id: A,
            type: "message",
            status: "completed",
            role: "assistant",
            content: [{
              type: "output_text",
              text: G.trim(),
              annotations: []
            }]
          };
        D += M("response.output_item.added", {
          output_index: P,
          item: {
            id: A,
            type: "message",
            status: "in_progress",
            role: "assistant",
            content: []
          }
        }) + M("response.content_part.added", {
          item_id: A,
          output_index: P,
          content_index: 0,
          part: {
            type: "output_text",
            text: "",
            annotations: []
          }
        }) + M("response.output_text.delta", {
          item_id: A,
          output_index: P,
          content_index: 0,
          delta: G.trim()
        }) + M("response.output_text.done", {
          item_id: A,
          output_index: P,
          content_index: 0,
          text: G.trim()
        }) + M("response.content_part.done", {
          item_id: A,
          output_index: P,
          content_index: 0,
          part: {
            type: "output_text",
            text: G.trim(),
            annotations: []
          }
        }) + M("response.output_item.done", {
          output_index: P,
          item: V
        }), O.push(V)
      }
      let le = Math.round(S / 4),
        z = {
          ...E ?? {},
          id: E?.id ?? "resp_autocut",
          object: "response",
          status: "completed",
          model: E?.model ?? o,
          output: O,
          usage: {
            input_tokens: r ?? 0,
            input_tokens_details: {
              cached_tokens: 0
            },
            output_tokens: le,
            output_tokens_details: {
              reasoning_tokens: 0
            },
            total_tokens: (r ?? 0) + le
          }
        };
      return D += M("response.completed", {
        response: z
      }), D
    },
    B = new ReadableStream({
      async pull(G) {
        if (w) return;
        g = !0;
        try {
          let {
            value: D,
            done: le
          } = await R.read();
          if (g = !1, w || e.signal.aborted) {
            await W(b), L("client cancelled");
            return
          }
          if (le) {
            if (y) G.enqueue(p.encode(y));
            l.end(), L(l.completed || l.failedCode ? void 0 : "stream ended without response.completed"), G.close();
            return
          }
          if (D?.byteLength) {
            f ??= Date.now(), l.push(D), y += h.decode(D, {
              stream: !0
            });
            let z = "",
              P;
            while ((P = y.indexOf(`

`)) >= 0) {
              let A = y.slice(0, P + 2);
              y = y.slice(P + 2), z += A;
              let V = l_(A);
              if (J(V), !k && !v) {
                if (!T && S >= s) T = !0;
                if (T && (I === null || I.kind === "message")) {
                  z += F(), k = !0;
                  break
                }
              }
            }
            if (z) G.enqueue(p.encode(z));
            if (k) {
              G.close(), await W("autocut"), L();
              return
            }
          }
        } catch (D) {
          if (g = !1, w || e.signal.aborted) {
            await W(b), L("client cancelled");
            return
          }
          let le = D instanceof Error ? D.message : String(D);
          L(`stream error: ${le}`);
          try {
            G.enqueue(ho("stream_disconnected", re(le) || "Stream disconnected before completion.")), G.close()
          } catch {}
        }
      },
      cancel(G) {
        if (w = !0, b = G, L("client cancelled"), g) return Promise.resolve();
        return W(G)
      }
    });
  return new Response(B, {
    status: t.status,
    headers: u
  })
}
async function p_(e) {
  let t = mn(e.model),
    n = js(e.body, t, e.headers);
  delete n.reasoning, delete n.parallel_tool_calls;
  let o = Vn();
  if (o) await o;
  let s = Xe() && !un() && !Fn() ? (Z.gptWorkerUrl ?? "").trim() : "",
    r = s ? $e() : null;
  if (s && r) return await zg(e, s, r, !0, t, JSON.stringify(n), "application/json");
  if (Vr(n), Array.isArray(n.tools) && n.tools.length) Gn(n.tools, Array.isArray(n.input) ? n.input : []), Vs(n, {
    descHints: !($t(t) && Rn())
  });
  Ht(n, {
    descHints: !($t(t) && Rn())
  });
  let a = JSON.stringify(n),
    l = await Ia(e, Hr, a, "application/json");
  if (!l.ok) return e.finish(l.outcome), l.response;
  let {
    res: u,
    account: c
  } = l, d = jg(e, u, c.id, t);
  if (d) return d;
  let h;
  try {
    h = await u.arrayBuffer()
  } catch (g) {
    let w = g instanceof Error ? g.message : String(g);
    return e.finish({
      accountId: c.id,
      servedModel: t,
      status: 502,
      error: re(w)
    }), q(502, `compact response failed: ${re(w)}`)
  }
  let p, f;
  try {
    let g = JSON.parse(new TextDecoder().decode(h));
    if (p = tn(g?.usage), typeof g?.model === "string") f = g.model
  } catch {}
  if (f && !An(t, f)) return e.finish({
    accountId: c.id,
    servedModel: f,
    status: 502,
    error: `upstream reported model ${f}`
  }), q(502, "Upstream did not serve the requested model.", "model_mismatch");
  e.finish({
    accountId: c.id,
    servedModel: f ?? u.headers.get("openai-model") ?? t,
    status: u.status,
    usage: p,
    firstTokenMs: Date.now() - e.startedAt
  });
  let m = Hn(u.headers, "application/json");
  if (m.has("openai-model")) m.set("openai-model", e.requestedModel);
  return new Response(h, {
    status: u.status,
    headers: m
  })
}
async function Gg(e, t, n, o) {
  let s = await Ia(e, _c(t), new Uint8Array(n), "application/json", o);
  if (!s.ok) return e.finish(s.outcome), s.response;
  let {
    res: r,
    account: a
  } = s, l = await r.arrayBuffer(), u;
  try {
    u = tn(JSON.parse(new TextDecoder().decode(l))?.usage)
  } catch {}
  return e.finish({
    accountId: a.id,
    servedModel: e.model,
    status: r.status,
    usage: u,
    firstTokenMs: Date.now() - e.startedAt
  }), new Response(l, {
    status: r.status,
    headers: Hn(r.headers, "application/json")
  })
}
async function er(e) {
  let t = await wn(e),
    n = await Zd(t.accessToken, t.chatgptAccountId);
  if (n.status === 401) await n.body?.cancel().catch(() => {}), t = await Cn(e, t.accessToken), n = await Zd(t.accessToken, t.chatgptAccountId);
  if (!n.ok) {
    if (await n.body?.cancel().catch(() => {}), n.status === 401) mt(e.id, "needs_reauth", "usage endpoint 401 after refresh");
    throw Error(`ChatGPT usage request failed: HTTP ${n.status}`)
  }
  let o = lg(await n.json());
  if (Yn(e.id, o), sf(e.id), o.plan && o.plan !== e.meta.plan) fo(e.id, {
    plan: o.plan
  })
}
async function Hg(e) {
  let t = await wn(e),
    n = await Tc(t.accessToken, t.chatgptAccountId);
  if (n.status === 401) await n.body?.cancel().catch(() => {}), t = await Cn(e, t.accessToken), n = await Tc(t.accessToken, t.chatgptAccountId);
  if (!n.ok) {
    if (await n.body?.cancel().catch(() => {}), n.status === 401) mt(e.id, "needs_reauth", "reset credits endpoint 401 after refresh");
    throw Error(`Kh\xF4ng ki\u1EC3m tra \u0111\u01B0\u1EE3c l\u01B0\u1EE3t \u0111\u1EB7t l\u1EA1i t\u1EEB ChatGPT: HTTP ${n.status}`)
  }
  let o = Vd(await n.json().catch(() => ({})));
  if (o.availableCount <= 0 && !o.creditId) throw Yn(e.id, {
    resetCredits: 0
  }), await er(e).catch(() => {}), Error("T\xE0i kho\u1EA3n n\xE0y kh\xF4ng c\xF3 l\u01B0\u1EE3t \u0111\u1EB7t l\u1EA1i kh\u1EA3 d\u1EE5ng (0 l\u01B0\u1EE3t).");
  let s = await ep(t.accessToken, t.chatgptAccountId, o.creditId, crypto.randomUUID());
  if (s.status === 401) await s.body?.cancel().catch(() => {}), t = await Cn(e, t.accessToken), s = await ep(t.accessToken, t.chatgptAccountId, o.creditId, crypto.randomUUID());
  let r = await s.json().catch(() => ({}));
  if (!s.ok) {
    let u = r?.detail || r?.message || r?.error?.message || r?.code || `HTTP ${s.status}`;
    throw await er(e).catch(() => {}), Error(`Kh\xF4ng th\u1EC3 \u0111\u1EB7t l\u1EA1i h\u1EA1n m\u1EE9c tr\xEAn ChatGPT: ${u}`)
  }
  if (r.code === "no_credit") throw Yn(e.id, {
    resetCredits: 0
  }), await er(e).catch(() => {}), Error("T\xE0i kho\u1EA3n n\xE0y kh\xF4ng c\xF3 l\u01B0\u1EE3t \u0111\u1EB7t l\u1EA1i kh\u1EA3 d\u1EE5ng (no_credit).");
  if (r.code === "nothing_to_reset") throw await er(e).catch(() => {}), Error("H\u1EA1n m\u1EE9c c\u1EE7a t\xE0i kho\u1EA3n hi\u1EC7n ch\u01B0a c\u1EA7n \u0111\u1EB7t l\u1EA1i (nothing_to_reset).");
  if (r.code && r.code !== "reset" && r.code !== "already_redeemed") throw await er(e).catch(() => {}), Error(`ChatGPT t\u1EEB ch\u1ED1i \u0111\u1EB7t l\u1EA1i h\u1EA1n m\u1EE9c (${r.code}).`);
  let a = Math.max(0, o.availableCount - 1);
  ig(e.id), Yn(e.id, {
    resetCredits: a
  }), await er(e).catch(() => {});
  let l = await Tc(t.accessToken, t.chatgptAccountId).catch(() => null);
  if (l?.ok) {
    let u = Vd(await l.json().catch(() => ({})));
    Yn(e.id, {
      resetCredits: u.availableCount
    })
  } else Yn(e.id, {
    resetCredits: a
  })
}
var So = 90,
  Pn = 1,
  Fg = 8,
  pp = 86400000,
  Z0 = 900000,
  e_ = 60000,
  t_ = 1e4,
  Lg = 30000,
  $g = () => Number(process.env.CH_UPSTREAM_HDR_MS ?? Z.limits.upstreamHdrMs ?? 20000),
  Ra, Wo = 1800000,
  Uc = (e) => at(e.id),
  $c = 12000,
  n_ = 1000,
  u_, vo;
