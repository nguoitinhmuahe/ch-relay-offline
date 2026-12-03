// 059-license-activate-api-2.js
// role: license-activate-api-2  |  bundle lines 22235-22659 (424 lines)
// require-group wrapper: var _h = ee(() => { ... })

  Vt();
  kt();
  Nu = require("fs"), rl = require("path")

function Ci(e, t, n, o) {
  let s = e.searchParams.get(t);
  if (s === null || !US.test(s)) return;
  return Math.max(n, Math.min(o, Number(s)))
}

function Fu(e, t, n = 120) {
  let o = e.searchParams.get(t)?.trim();
  return o ? o.slice(0, n) : void 0
}

function Sh(e, t, n) {
  let o = e.searchParams.get(t);
  return n.includes(o) ? o : void 0
}

function BS(e) {
  let t = Date.now(),
    n = Ci(e, "from", 0, t),
    o = Ci(e, "to", 0, t + 60000);
  if (n !== void 0 && o !== void 0 && o > n) return {
    since: Math.max(n, o - bi),
    until: o
  };
  let s = Fb[e.searchParams.get("range") ?? "24h"] ?? Fb["24h"];
  return {
    since: t - s,
    until: t
  }
}

function Uu(e, t) {
  $u = e, Ub = t
}

function zS(e, t) {
  let n = e.headers.get("origin");
  if (n) {
    let o = e.headers.get("x-forwarded-proto") ?? t.protocol.replace(/:$/, "");
    if (![t.host, e.headers.get("x-forwarded-host")?.split(",")[0]?.trim()].some((r) => r && n === `${o}://${r}`)) return "foreign origin"
  }
  if (e.method !== "GET" && e.headers.get("x-ch-relay") !== "1") return "missing x-ch-relay header";
  return null
}
async function fr(e) {
  try {
    return await e.json()
  } catch {
    return {}
  }
}
async function Bu(e, t) {
  let n = zS(e, t);
  if (n) return q(403, n, "forbidden");
  let o = t.pathname.split("/").filter(Boolean).slice(1),
    [s, r, a] = o,
    l = e.method === "POST" ? e.headers.get("x-method-override")?.toUpperCase() : void 0,
    u = l && ["PATCH", "PUT", "DELETE"].includes(l) ? l : e.method;
  try {
    if (s === "lang" && u === "POST") {
      let d = (await fr(e)).lang === "en" ? "en" : "vi";
      return je("lang", d), Response.json({
        ok: !0,
        lang: d
      })
    }
    if (s === "status" && u === "GET") {
      await Promise.resolve().then(() => Et());
      await Promise.resolve().then(() => Xn());
      await Promise.resolve();
      let f = $e();
      if (f) Vn(f, {
        blocking: !1
      });
      return Response.json({
        version: st,
        port: $u,
        uptimeMs: Date.now() - Ub,
        hasKey: !!f,
        policyLoaded: Xe(),
        providers: Wh.map((m) => {
          let g = Ie(m);
          return {
            id: m,
            accounts: g.length,
            enabled: g.filter((w) => w.enabled && w.status === "ok").length
          }
        })
      })
    }
    if (s === "live" && u === "GET") {
      await Promise.resolve().then(() => ko());
      return Response.json({
        now: Date.now(),
        requests: dg()
      })
    }
    if (s === "acc-health" && u === "GET") {
      await Promise.resolve().then(() => xo());
      let d = Ci(t, "hours", 0, 2160) ?? 24;
      return Response.json(Nc(d))
    }
    if (s === "acc-probe" && u === "POST") {
      await Promise.resolve().then(() => xo());
      let d = await Ag($u || 11500, e.signal);
      return Promise.resolve().then(() => (eo(), {})).then(({}) => Zn(!0)).catch(() => {}), Response.json(d)
    }
    if (s === "accounts") {
      if (!r && u === "GET") return Response.json(Ie().map(pn));
      if (r === "import" && !a && u === "POST") {
        await Promise.resolve().then(() => _h());
        await Lu();
        let h = Ie("chatgpt");
        await Promise.resolve().then(() => xo());
        for (let f of h) Qe.chatgpt.refreshQuota?.(f).catch(() => {}), ni(f.id);
        return Response.json(Ie().map(pn))
      }
      if (r && a === "login" && u === "POST") {
        let d = Qe[r];
        if (!d?.login) return q(400, `${r} has no OAuth login`);
        let h = await fr(e);
        return Response.json(await d.login.start({
          device: !!h.device
        }))
      }
      if (r && a === "apikey" && u === "POST") {
        let d = Qe[r];
        if (!d?.addApiKey) return q(400, `${r} does not use API keys`);
        let h = await fr(e);
        if (!h.apiKey?.trim()) return q(400, "apiKey required");
        let p = await d.addApiKey(h.apiKey.trim(), h.label);
        return await io(!0).catch(() => {}), Response.json(pn(rt(p.id) ?? p))
      }
      let c = r ? rt(r) : null;
      if (!c) return q(404, "account not found", "not_found");
      if (!a && u === "PATCH") return Os(c.id, await fr(e)), await io(!0).catch(() => {}), Response.json(pn(rt(c.id)));
      if (!a && u === "DELETE") return Ql(c.id), await io(!0).catch(() => {}), Response.json({
        ok: !0
      });
      if (a === "quota" && u === "POST") return await Qe[c.provider].refreshQuota?.(c), Response.json(pn(rt(c.id)));
      if (a === "probe" && u === "POST") {
        await Promise.resolve().then(() => xo());
        return await up(c.id, e.signal), Response.json(pn(rt(c.id)))
      }
      if (a === "cooldown" && u === "DELETE") return Ad(c.id), Response.json(pn(rt(c.id)));
      if (a === "reset" && u === "POST") {
        if (Ad(c.id), c.provider === "chatgpt") try {
          await Promise.resolve().then(() => _o());
          await Hg(c)
        } catch (d) {
          return q(400, d instanceof Error ? d.message : String(d), "reset_failed")
        } else await Qe[c.provider].refreshQuota?.(c).catch(() => {});
        return Response.json(pn(rt(c.id)))
      }
    }
    if (s === "login" && r && a) {
      let c = Qe[r];
      if (!c?.login) return q(404, "no login flow", "not_found");
      if (u === "GET") return Response.json(c.login.status(a));
      if (u === "DELETE") return c.login.cancel(a), Response.json({
        ok: !0
      })
    }
    if (s === "upstream-mode") {
      await Promise.resolve().then(() => aa());
      if (u === "GET") return Response.json({
        mode: "local",
        vpsAvailable: !1,
        vpsHost: null
      });
      if (u === "POST") {
        let h = await fr(e);
        if (h?.mode !== "local" && h?.mode !== "vps") return q(400, "mode must be local or vps", "invalid");
        if (h.mode === "vps") return q(409, "VPS upstream is disabled", "unavailable");
        return je("upstreamMode", "local"), wf(), Response.json({
          mode: Od()
        })
      }
    }
    if (s === "announcements") {
      let c = await Promise.resolve().then(() => (Xp(), {}));
      if (r === "img" && u === "GET") {
        let d = t.searchParams.get("name") ?? "",
          h = await eS(d);
        if (!h) return q(404, "image not found", "not_found");
        return new Response(h.body, {
          status: 200,
          headers: {
            "content-type": h.headers.get("content-type") ?? "application/octet-stream",
            "cache-control": "private, max-age=300"
          }
        })
      }
      if (u === "GET" && !r) {
        let d = du(),
          h = Vp().map((p) => ({
            ...p,
            read: d.has(p.id),
            imageUrl: p.image ? `/api/announcements/img?name=${encodeURIComponent(p.image)}` : void 0
          }));
        return Response.json({
          items: h,
          unread: h.filter((p) => !p.read).length
        })
      }
      if (u === "POST" && r === "read") {
        let d = await fr(e);
        if (d?.all) ZW();
        else if (typeof d?.id === "string") XW(d.id);
        return Response.json({
          unread: VW()
        })
      }
    }
    if (s === "license") {
      await Promise.resolve().then(() => ko());
      await Promise.resolve().then(() => Et());
      await Promise.resolve().then(() => Xn());
      if (u === "GET") {
        Ki();
        let {
          existsSync: k,
          readFileSync: y
        } = await import("fs");
        await Promise.resolve().then(() => rs());
        let x = as(),
          E = k(x) ? y(x, "utf8").trim() : "";
        if (E) {
          if (Yi().leaseExpired) {
            let M = Vn(E, {
              blocking: !0,
              timeoutMs: 3500
            });
            if (M) await M
          } else Vn(E, {
            blocking: !1
          });
          ki(E)
        }
        if (typeof Z.limits?.activatedAt === "number" && Z.limits.activatedAt > 0) Ka(Z.limits.activatedAt);
        let O = E || null,
          I = cu(),
          W = typeof Z.limits?.tokensUsed24h === "number" && Z.limits.tokensUsed24h > 0 ? Z.limits.tokensUsed24h : 0,
          L = Math.max(I, W),
          R = Z.limits?.tokenLimit,
          J = typeof R === "number" ? R > 0 ? R : null : 1e9;
        return Response.json({
          hasKey: !!E,
          policyLoaded: Xe(),
          stub: Ks,
          expiresAt: typeof Z.expiresAt === "number" && Z.expiresAt > 0 ? Z.expiresAt : null,
          key: E || null,
          keyPreview: O,
          tokensUsed24h: L,
          tokenLimit: J,
          tokenCapReached: Boolean(Z.limits?.tokenCapReached || J !== null && L >= J)
        })
      }
      if (u === "POST") {
        let k = String((await e.json().catch(() => ({}))).key ?? "").trim();
        if (!k) return q(400, "Paste the license key.", "bad_key");
        let {
          existsSync: y,
          readFileSync: S,
          writeFileSync: T
        } = await import("fs"), v = y(as()) ? S(as(), "utf8").trim() : "";
        if (v && v !== k) await Promise.resolve().then(() => (eo(), {})).then((I) => Zn(!0, v)).catch(() => {});
        if (Ks) {
          await Promise.resolve().then(() => _i());
          let W = await Oe(`${Ot()}/dl/agent?os=win`, {
            headers: {
              "x-ch-license": k
            },
            signal: AbortSignal.timeout(180000)
          });
          if (!W.ok) {
            let R = `HTTP ${W.status}`;
            try {
              let J = await W.json();
              if (J?.error) R = J.error
            } catch {}
            if (W.status === 403 || W.status === 401) return q(403, `License rejected: ${R}`, "license_rejected");
            return q(502, `Engine download failed (${R}) \u2014 try again.`, "engine_download")
          }
          let L = Buffer.from(await W.arrayBuffer());
          return await ub(Bi, L, k), T(as(), k + `
`), setTimeout(() => {
            $b.spawn(Bi, process.argv.slice(2), {
              env: {
                ...process.env,
                CH_WAIT_PID: String(process.pid),
                CH_CHAINED: "1"
              },
              detached: !0,
              stdio: "ignore",
              windowsHide: !0
            }).unref(), process.exit(0)
          }, 800), Response.json({
            ok: !0,
            upgraded: !0,
            bytes: L.length
          })
        }
        let x;
        try {
          x = await cs(k)
        } catch (I) {
          return q(403, `License rejected: ${I instanceof Error?I.message:I}`, "license_rejected")
        }
        await Promise.resolve().then(() => rs());
        if (v && v !== k) ki(k);
        else if (!v) ki(k);
        if (Ka(Z.limits?.activatedAt), T(as(), k + `
`), Xe()) Eo(k);
        return await io(!0).catch(() => {}), Response.json({
          ok: !0,
          licensed: !0,
          policyV: x.v
        })
      }
    }
    if (s === "update") {
      await Promise.resolve().then(() => _i());
      if (r === "apply" && u === "POST") try {
        return Response.json(await dh())
      } catch (p) {
        return q(502, `Update failed: ${p instanceof Error?p.message:p}`, "update_failed")
      }
      if (r === "auto" && u === "PUT") {
        let p = await fr(e);
        return cb(!!p.enabled), Response.json({
          ok: !0,
          auto: !!p.enabled
        })
      }
      if (u === "GET") return Response.json(await el())
    }
    if (s === "usage" && u === "GET") return Response.json(await Qp({
      ...BS(t),
      provider: Wh.find((c) => c === t.searchParams.get("provider")),
      source: Sh(t, "source", ["pool", "share"])
    }));
    if (s === "support") {
      await Promise.resolve().then(() => Xn());
      await Promise.resolve().then(() => Et());
      await Promise.resolve().then(() => ko());
      if (r === "reset" && u === "POST") {
        let b = $e(),
          _ = e.headers.get("x-ch-lang") === "en";
        if (!b) return q(400, _ ? "No license key \u2014 enter your key first." : "Ch\u01B0a c\xF3 key \u2014 nh\u1EADp key tr\u01B0\u1EDBc.", "no_license");
        try {
          let k = await cs(b);
          if (Xe() || !ls(b)) Eo(b);
          return await io(!0).catch(() => {}), Response.json({
            ok: !0,
            source: k.source,
            policyV: k.v,
            policyLoaded: Xe()
          })
        } catch (k) {
          if (!ls(b)) Eo(b);
          return q(502, `${k instanceof Error?k.message:k}`, "policy_refresh_failed")
        }
      }
      if (r === "diagnostics" && u === "GET") {
        await Promise.resolve();
        let _ = $e() ?? "",
          k = bb({
            limit: 30
          }),
          y = null;
        try {
          await Promise.resolve().then(() => _i());
          y = await el()
        } catch {}
        let S = [`ch-relay diagnostics \u2014 ${new Date().toISOString()}`, "", `version: ${st}`, "platform: win32/x64", `license: ${_?`${_.slice(0,12)}\u2026`:"(none)"}`, `device: ${Ut()}`, `policyUrl: ${Ot()||"(unset)"}`, `policyLoaded: ${Xe()}`, `stub: ${Ks}`, `update: ${JSON.stringify(y)}`, "", "== share events (recent) ==", ...k.map((T) => re(`${new Date(T.ts).toISOString()} ${T.kind} ${T.email??""} ${T.detail??""}`)), "", "== log tail (last 200) ==", ...C.recent().slice(-200).map((T) => re(`${new Date(T.ts).toISOString()} ${T.level} ${T.msg}`))];
        return new Response(S.join(`
`), {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "content-disposition": `attachment; filename="ch-relay-diagnostics-${Date.now()}.txt"`
          }
        })
      }
    }
    if (s === "codex") {
      if ((!r || r === "sync") && u === "POST") {
        let c = await Ou($u);
        return await io(!0).catch(() => {}), Response.json({
          ok: !0,
          ...c
        })
      }
      if (r === "unsync" && u === "POST") return Response.json({
        ok: Mu()
      })
    }
    if (s === "requests" && u === "GET") {
      let c = Fu(t, "account", 200);
      return Response.json(await uu({
        limit: Ci(t, "limit", 1, 500) ?? 100,
        before: Ci(t, "before", 1, Number.MAX_SAFE_INTEGER),
        provider: Wh.find((d) => d === t.searchParams.get("provider")),
        source: Sh(t, "source", ["pool", "share"]),
        account: c && jS.test(c) ? c : void 0,
        status: Sh(t, "status", ["ok", "err"]),
        model: Fu(t, "model"),
        effort: Fu(t, "effort", 20),
        minMs: Ci(t, "minMs", 0, 3600000),
        q: Fu(t, "q", 100)
      }))
    }
    return q(404, `no api route ${u} ${t.pathname}`, "not_found")
  } catch (c) {
    let d = c instanceof Error ? c.message : String(c);
    return C.error(`api ${u} ${t.pathname} failed`, d), q(500, d)
  }
}
var $b, Wh, Fb, US, jS, $u, Ub;
