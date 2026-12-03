// 070-account-pool-select-2.js
// role: account-pool-select-2  |  bundle lines 23643-23999 (356 lines)
// require-group wrapper: var dk = ee(() => { ... })

  Vt();
  Ls();
  ze();
  yr = require("fs"), ck = require("path"), Ku = ck.join(Ue, "share-upstream.json")

function Pi() {
  return process.env.CH_SHARE_POOL === "1"
}

function ul(e) {
  if (process.env.CH_AUTO_POOL_GUARD === "0") return !0;
  return e.meta?.pool !== "bad"
}

function pk() {
  let e = Number(process.env.CH_LUNA_BAD_POOL_MAX_SCORE ?? 75);
  return Number.isFinite(e) && e > 0 && e <= 100 ? e : 75
}

function hk() {
  let e = Number(process.env.CH_LUNA_BAD_POOL_MAX_INFLIGHT ?? 10);
  return Number.isFinite(e) && e >= 1 ? Math.floor(e) : 10
}

function mk() {
  let e = Number(process.env.CH_GOOD_NEW_SESSION_MAX_SCORE ?? 60);
  return Number.isFinite(e) && e > 0 && e <= 100 ? e : 60
}

function Qu(e) {
  if (process.env.CH_AUTO_POOL_GUARD === "0" || process.env.CH_LUNA_BAD_POOL === "0") return !1;
  let t = e.meta;
  if (t?.manualDisabled === !0) return !1;
  if (!e.enabled && t?.autoDisabledByPool !== !0) return !1;
  if (t?.pool === "bad" || t?.autoDisabledByPool === !0) return !0;
  return e.enabled && Zs(e.email, e.id) === 0
}

function fk(e = !1) {
  return Pi() && Ie("chatgpt").some((t) => t.status !== "needs_reauth" && (t.enabled && ul(t) || e && Qu(t)))
}

function dl(e = !1) {
  if (process.env.CH_LOCAL_POOL === "0") return !1;
  return Ie("chatgpt").some((t) => t.status !== "needs_reauth" && t.meta?.tenant == null && (t.enabled && ul(t) || e && Qu(t)))
}
async function No(e, t, n, o) {
  let s = o?.preferBadPool === !0 && process.env.CH_LUNA_BAD_POOL !== "0";
  if (!dl(s)) return null;
  let r = s && t && !t.startsWith("luna:") ? `luna:${t}` : t,
    a = (p) => s ? -Zs(p.email, p.id) : Zs(p.email, p.id),
    l = (p) => p.meta?.tenant == null && ul(p),
    u = null;
  if (s) {
    let p = pk(),
      f = hk(),
      m = (g) => g.meta?.tenant == null && Qu(g) && (at(g.id) ?? 0) < p;
    if (u = xt("chatgpt", {
        sessionKey: r,
        exclude: e,
        allowDisabled: !0,
        strategy: "pack",
        maxInFlight: f,
        score: (g) => at(g.id),
        threshold: p,
        quality: a,
        filter: (g) => m(g) && !Yu(g)
      }), !u) u = xt("chatgpt", {
      sessionKey: r,
      exclude: e,
      allowDisabled: !0,
      strategy: "pack",
      maxInFlight: f,
      score: (g) => at(g.id),
      threshold: p,
      quality: a,
      filter: m
    })
  }
  let c = o?.preferredAccountId?.trim() || null,
    d = o?.preferredEmail?.trim().toLowerCase() || null,
    h = mk();
  if (!u && (c || d)) {
    let p = Ie("chatgpt").filter((g) => g.enabled && g.status !== "needs_reauth" && !e.has(g.id) && !Fr(g.id, "*") && l(g)),
      f = r ? sa(r, "chatgpt") : null,
      m = f ? p.find((g) => g.id === f && (at(g.id) ?? 0) < 100) : void 0;
    if (m) u = m, Wn(u.id, u.email);
    else {
      let g = p.find((b) => {
          let _ = b.credential?.chatgptAccountId;
          if (c && _ && _ === c) return !0;
          if (d && b.email && b.email.toLowerCase() === d) return !0;
          return !1
        }),
        w = g ? at(g.id) ?? 0 : 100;
      if (g && w < So) {
        if (!(n && !wr(g) && p.some((_) => wr(_) && (at(_.id) ?? 0) < So))) {
          if (u = g, r) $r(r, "chatgpt", u.id);
          Wn(u.id, u.email)
        }
      }
    }
  }
  if (!u && n) u = xt("chatgpt", {
    sessionKey: r,
    exclude: e,
    score: (p) => at(p.id),
    threshold: h,
    quality: a,
    filter: (p) => l(p) && wr(p)
  });
  if (!u) u = xt("chatgpt", {
    sessionKey: r,
    exclude: e,
    score: (p) => at(p.id),
    threshold: h,
    quality: a,
    filter: (p) => l(p) && !Yu(p)
  });
  if (!u) u = xt("chatgpt", {
    sessionKey: r,
    exclude: e,
    score: (p) => at(p.id),
    threshold: h,
    quality: a,
    filter: l
  });
  if (!u) return null;
  e.add(u.id);
  try {
    let p = await wn(u);
    return {
      token: p.accessToken,
      accountId: p.chatgptAccountId,
      acc: u
    }
  } catch (p) {
    return C.warn(`local pool acct=${u.id} credential unusable: ${p instanceof Error?p.message:String(p)}`), No(e, t, n, o)
  }
}
async function gk() {
  let e = Ie("chatgpt").filter((t) => t.enabled && t.status !== "needs_reauth" && t.meta?.ultrafastPool === !0);
  for (let t of e) try {
    let n = await wn(t);
    return {
      token: n.accessToken,
      accountId: n.chatgptAccountId,
      acc: t
    }
  } catch (n) {
    C.warn(`ultrafast pool acct=${t.id} credential unusable: ${n instanceof Error?n.message:String(n)}`)
  }
  return null
}

function wr(e) {
  let t = e.meta;
  if (t?.ultrafastPool === !0) return !0;
  if (t?.ultrafastPool === !1) return !1;
  let n = t?.plan;
  return n === "pro" || n === "promax"
}

function Yu(e) {
  return e.meta?.ultrafastPool === !0
}
async function br(e, t, n) {
  if (!Pi() || process.env.CH_LUNA_BAD_POOL === "0") return null;
  let o = t && !t.startsWith("luna:") ? `luna:${t}` : t,
    s = (d) => -Zs(d.email, d.id),
    r = pk(),
    a = hk(),
    l = (d) => n ? d.meta?.tenant === n : d.meta?.tenant == null,
    u = (d) => l(d) && Qu(d) && (at(d.id) ?? 0) < r,
    c = xt("chatgpt", {
      sessionKey: o,
      exclude: e,
      allowDisabled: !0,
      strategy: "pack",
      maxInFlight: a,
      score: (d) => at(d.id),
      threshold: r,
      quality: s,
      filter: (d) => u(d) && !Yu(d)
    });
  if (!c) c = xt("chatgpt", {
    sessionKey: o,
    exclude: e,
    allowDisabled: !0,
    strategy: "pack",
    maxInFlight: a,
    score: (d) => at(d.id),
    threshold: r,
    quality: s,
    filter: u
  });
  if (!c) return null;
  e.add(c.id);
  try {
    let d = await wn(c);
    return {
      token: d.accessToken,
      accountId: d.chatgptAccountId,
      acc: c
    }
  } catch (d) {
    return C.warn(`share bad-pool acct=${c.id} credential unusable: ${d instanceof Error?d.message:String(d)}`), br(e, t, n)
  }
}
async function gs(e, t, n, o, s, r, a) {
  if (Pi()) {
    let l = r === !0 && process.env.CH_LUNA_BAD_POOL !== "0";
    if (l) {
      let k = await br(e, n, o);
      if (k) return k
    }
    let u = l && n && !n.startsWith("luna:") ? `luna:${n}` : n,
      c = (k) => l ? -Zs(k.email, k.id) : Zs(k.email, k.id),
      d = (k) => o ? k.meta?.tenant === o : k.meta?.tenant == null,
      h = (k) => {
        if (a?.requireProMax) return k.meta?.plan === "promax";
        return !a?.requireProOrHigher || wr(k)
      },
      p = typeof a?.maxScore === "number" && a.maxScore > 0 ? a.maxScore : 100,
      f = (k) => p >= 100 || (at(k.id) ?? 0) < p,
      m = (k) => d(k) && ul(k) && h(k) && f(k),
      g = mk(),
      w = null,
      b = a?.preferredAccountId?.trim() || null,
      _ = a?.preferredEmail?.trim().toLowerCase() || null;
    if (!l && (b || _)) {
      let k = Ie("chatgpt"),
        y = k.filter((v) => v.enabled && v.status !== "needs_reauth" && !e.has(v.id) && !Fr(v.id, "*") && m(v)),
        S = (v) => v.find((x) => {
          let E = x.credential?.chatgptAccountId;
          if (b && E && E === b) return !0;
          if (_ && x.email && x.email.toLowerCase() === _) return !0;
          return !1
        }),
        T = a?.pinPreferred ? S(k.filter((v) => v.enabled && v.status !== "needs_reauth" && !e.has(v.id) && !Fr(v.id, "*") && d(v) && ul(v) && h(v) && (at(v.id) ?? 0) < 100)) : void 0;
      if (T) {
        if (w = T, u) $r(u, "chatgpt", w.id);
        Wn(w.id, w.email)
      } else {
        let v = u ? sa(u, "chatgpt") : null,
          x = v ? y.find((E) => E.id === v && (at(E.id) ?? 0) < 100) : void 0;
        if (x) w = x, Wn(w.id, w.email);
        else {
          let E = S(y),
            O = E ? at(E.id) ?? 0 : 100;
          if (E && O < So) {
            if (!(s && !wr(E) && y.some((W) => wr(W) && (at(W.id) ?? 0) < So))) {
              if (w = E, u) $r(u, "chatgpt", w.id);
              Wn(w.id, w.email)
            }
          }
        }
      }
    }
    if (!w && s) w = xt("chatgpt", {
      sessionKey: u,
      exclude: e,
      score: (k) => at(k.id),
      threshold: g,
      quality: c,
      filter: (k) => m(k) && wr(k)
    });
    if (!w) w = xt("chatgpt", {
      sessionKey: u,
      exclude: e,
      score: (k) => at(k.id),
      threshold: g,
      quality: c,
      filter: (k) => m(k) && !Yu(k)
    });
    if (!w) w = xt("chatgpt", {
      sessionKey: u,
      exclude: e,
      score: (k) => at(k.id),
      threshold: g,
      quality: c,
      filter: m
    });
    if (w) {
      e.add(w.id);
      try {
        let k = await wn(w);
        return {
          token: k.accessToken,
          accountId: k.chatgptAccountId,
          acc: w
        }
      } catch (k) {
        return C.warn(`share pool acct=${w.id} credential unusable: ${k instanceof Error?k.message:String(k)}`), gs(e, t, n, o, s, r, a)
      }
    }
  }
  if (a?.requireProOrHigher || a?.requireProMax) return null;
  if (o && process.env.CH_TENANT_FALLBACK_FILE !== "1") return null;
  try {
    return await t()
  } catch {
    return null
  }
}

function jt(e, t) {
  if (!e) return;
  try {
    bn(e.id, t)
  } catch {}
}

function pl(e, t) {
  mt(e.id, "needs_reauth", t)
}
async function Mt(e, t, n, o, s) {
  if (t === 429 || t === 402) {
    let r = Zo(n, si(o));
    return it(e.id, "*", r, En(o) ?? `http_${t}`), C.warn(`share upstream ${t} acct=${e.id} cooldown=${Math.round(r/1000)}s`), {
      kind: "switch"
    }
  }
  if (t >= 500 && t <= 599) {
    if (t !== 500) it(e.id, "*", 1e4, En(o) ?? `http_${t}`);
    return C.warn(`share upstream ${t} acct=${e.id} -> switch account`), {
      kind: "switch"
    }
  }
  if (t === 403) {
    let r = En(o) ?? "http_403";
    return it(e.id, "*", 45000, r), C.warn(`share upstream 403 (${r}) acct=${e.id} cooldown=45s -> switch account`), {
      kind: "switch"
    }
  }
  if (t === 401) try {
    let r = await Cn(e, s);
    return {
      kind: "replayed",
      cred: {
        token: r.accessToken,
        accountId: r.chatgptAccountId
      }
    }
  } catch (r) {
    if (r instanceof wo) mt(e.id, "needs_reauth", `share refresh failed: ${r.message}`), C.warn(`share acct=${e.id} refresh failed -> needs_reauth (${r.message})`);
    else it(e.id, "*", 15000, "refresh_transient"), C.warn(`share acct=${e.id} transient refresh error -> cooldown 15s (${r instanceof Error?r.message:String(r)})`);
    return {
      kind: "switch"
    }
  }
  return {
    kind: "fatal"
  }
}
