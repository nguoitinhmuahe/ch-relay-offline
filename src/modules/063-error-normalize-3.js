// 063-error-normalize-3.js
// role: error-normalize-3  |  bundle lines 23076-23339 (263 lines)
// require-group wrapper: var Ph = ee(() => { ... })

  ll = dm("{\"index\":\"B:/~BUN/root/index-mwhftp0f.html\",\"files\":[{\"input\":\"../gui/index.html\",\"path\":\"B:/~BUN/root/chunk-6j2ry60c.js\",\"loader\":\"js\",\"isEntry\":true,\"headers\":{\"etag\":\"BjLC2D4mYCw\",\"content-type\":\"text/javascript;charset=utf-8\"}},{\"input\":\"../gui/index.html\",\"path\":\"B:/~BUN/root/index-mwhftp0f.html\",\"loader\":\"html\",\"isEntry\":true,\"headers\":{\"etag\":\"1Bzxr_qW4I8\",\"content-type\":\"text/html;charset=utf-8\"}},{\"input\":\"../gui/index.html\",\"path\":\"B:/~BUN/root/chunk-hbjjj56b.css\",\"loader\":\"css\",\"isEntry\":true,\"headers\":{\"etag\":\"kStyMjLl5us\",\"content-type\":\"text/css;charset=utf-8\"}}]}")

function Eh(e, t, n = !1) {
  let o = vn(t.model),
    s = Date.now(),
    r = !1,
    a = t.reasoning?.effort ?? void 0,
    l = Bn(e.headers, t),
    u = Ps(e.headers, t),
    c = Mn(e.headers, {
      sessionKey: u ?? l
    }),
    d = n || Dn(t) || ta(e.headers, t),
    h = o.provider !== "chatgpt" && Ie(o.provider).some((f) => f.enabled && f.status === "ok");
  if (e.headers.get("x-ch-probe") !== "1" && (o.provider === "chatgpt" || h)) {
    let f = un();
    if (Nl({
        userAgent: e.headers.get("user-agent"),
        model: String(t.model ?? ""),
        sessionKey: c.sessionKey,
        isUtilityTurn: d,
        allowRoutedModels: o.provider !== "chatgpt"
      }) && !f) Promise.resolve().then(() => (eo(), {})).then((g) => Zn(!0)).catch(() => {})
  }
  return {
    ctx: {
      body: t,
      model: o.model,
      requestedModel: t.model,
      effort: a,
      headers: e.headers,
      sessionKey: l,
      signal: e.signal,
      startedAt: s,
      finish(f) {
        if (r) return;
        if (r = !0, e.headers.get("x-ch-probe") !== "1") try {
          Po({
            ...f,
            provider: o.provider,
            requestedModel: t.model,
            effort: a,
            startedAt: s,
            isSubagent: d,
            ...c
          })
        } catch (g) {
          C.error("usage record failed", String(g))
        }
        let m = f.usage;
        C.info(`${f.status} ${t.model} acct=${f.accountId??"-"} ${Date.now()-s}ms` + (m ? ` in=${m.inputTokens} cached=${m.cachedInputTokens??0} out=${m.outputTokens}` : "") + (f.error ? ` err=${re(f.error)}` : ""))
      }
    },
    providerId: o.provider
  }
}
async function Kb(e, t) {
  let n = await dr(e),
    o;
  try {
    o = JSON.parse(n)
  } catch (c) {
    return q(400, `invalid request body: ${c instanceof Error?c.message:String(c)}`, "invalid_request_error")
  }
  if (!o?.model) return q(400, "missing model", "invalid_request_error");
  let s = !t && fs() > 0 ? il("responses", n, e.headers.get("authorization")) : null;
  if (s) {
    let c = al(s);
    if (c) return C.info(`reqcache hit responses model=${o.model}`), c
  }
  let r = vn(o.model).provider !== "chatgpt";
  o = nl(o, r);
  let {
    ctx: a,
    providerId: l
  } = Eh(e, o, t), u = Qe[l];
  try {
    if (r && (t || Dn(o))) {
      a.body = Cu(o);
      let {
        text: c,
        usage: d,
        error: h
      } = await Ru(await u.handle(a));
      if (h && !c) return Eu(re(h));
      return t ? Pu(o, c) : Iu(o.model, c, d)
    }
    if (t) {
      if (!u.compact) return q(404, `compact not supported for ${l}`, "not_found");
      return await u.compact(a)
    }
    if (r) {
      let {
        body: c,
        map: d
      } = zu(o);
      return a.body = c, Gu(await u.handle(a), d)
    }
    return gr(await u.handle(a), s)
  } catch (c) {
    let d = c instanceof Error ? c.message : String(c);
    return a.finish({
      accountId: null,
      servedModel: a.model,
      status: 500,
      error: d
    }), q(500, re(d))
  }
}
async function eT(e) {
  let t = await dr(e),
    n;
  try {
    n = JSON.parse(t)
  } catch (c) {
    return q(400, `invalid request body: ${c instanceof Error?c.message:String(c)}`, "invalid_request_error")
  }
  if (!n?.model) return q(400, "missing model", "invalid_request_error");
  let o = fs() > 0 ? il("chat", t, e.headers.get("authorization")) : null;
  if (o) {
    let c = al(o);
    if (c) return C.info(`reqcache hit chat model=${n.model}`), c
  }
  let s = n.stream === !0,
    r = nl(bc(n), vn(n.model).provider !== "chatgpt"),
    {
      ctx: a,
      providerId: l
    } = Eh(e, r),
    u = Qe[l];
  try {
    let c = await u.handle(a),
      d = (c.headers.get("content-type") ?? "").includes("event-stream");
    if (!c.body || !d) return c;
    return gr(s ? xc(c, String(n.model)) : await kc(c, String(n.model)), o)
  } catch (c) {
    let d = c instanceof Error ? c.message : String(c);
    return a.finish({
      accountId: null,
      servedModel: a.model,
      status: 500,
      error: d
    }), q(500, re(d))
  }
}
async function Yb(e, t) {
  let n = e.headers.get("content-type") ?? "application/json",
    o;
  try {
    o = await tl(e)
  } catch (r) {
    return q(400, `invalid request body: ${r instanceof Error?r.message:String(r)}`, "invalid_request_error")
  }
  let {
    ctx: s
  } = Eh(e, {
    model: Wu(o, n)
  });
  try {
    return await Gg(s, t, o, n)
  } catch (r) {
    let a = r instanceof Error ? r.message : String(r);
    return s.finish({
      accountId: null,
      servedModel: s.model,
      status: 500,
      error: a
    }), q(500, re(a))
  }
}
async function tT() {
  await Promise.resolve().then(() => Mo());
  let t = (await Promise.all(Object.values(Qe).map((n) => n.models().catch(() => [])))).flat();
  return Response.json({
    object: "list",
    data: t.filter((n) => !n.hidden && ro(n.slug)).map((n) => {
      let o = Number(n.contextWindow),
        s = Number.isFinite(o) && o > 0;
      return {
        id: n.slug,
        object: "model",
        created: 0,
        owned_by: "ch-relay",
        ...s ? {
          context_window: o,
          max_context_window: o,
          auto_compact_token_limit: Math.floor(o * 0.9)
        } : {}
      }
    })
  })
}

function Qb(e, t = "127.0.0.1") {
  let n = Bun.serve({
    port: e,
    hostname: t,
    idleTimeout: 0,
    development: process.env.CH_DEV === "1",
    routes: {
      "/": ll,
      "/healthz": () => Response.json({
        ok: !0,
        version: Hb
      }),
      "/v1/responses": {
        POST: (o) => Kb(o, !1)
      },
      "/v1/chat/completions": {
        POST: eT
      },
      "/v1/responses/compact": {
        POST: (o) => Kb(o, !0)
      },
      "/v1/models": {
        GET: () => tT()
      },
      "/backend-api/codex/models": {
        GET: async () => {
          await Promise.resolve().then(() => sl());
          await Promise.resolve().then(() => Mo());
          let {
            models: a,
            defaultModel: l
          } = oo(), u = a.filter((d) => ro(String(d.slug))), c = new Set(u.map((d) => String(d.slug)));
          for (let d of (await ms()).entries) {
            let h = String(d.slug);
            if (d.visibility !== "hide" && !c.has(h) && ro(h)) c.add(h), u.push(d)
          }
          return new Response(JSON.stringify({
            models: u
          }, null, 2), {
            headers: {
              "content-type": "application/json; charset=utf-8",
              "x-default-model": l,
              "cache-control": "no-store"
            }
          })
        }
      },
      "/v1/images/generations": {
        POST: (o) => Yb(o, "generations")
      },
      "/v1/images/edits": {
        POST: (o) => Yb(o, "edits")
      }
    },
    async fetch(o) {
      let s = new URL(o.url);
      if (s.pathname.startsWith("/api/")) return Bu(o, s);
      if (o.headers.get("upgrade")?.toLowerCase() === "websocket") return new Response("websocket not supported", {
        status: 426
      });
      return q(404, `no route for ${o.method} ${s.pathname}`, "not_found")
    },
    error(o) {
      return C.error("server error", String(o)), q(500, "internal error")
    }
  });
  return Uu(n.port ?? e, ZS), C.info(`ch-relay ${Hb} listening on http://${t}:${n.port}`), n
}
var Hb, ZS;
