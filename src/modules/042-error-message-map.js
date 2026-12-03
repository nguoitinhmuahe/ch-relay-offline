// 042-error-message-map.js
// role: error-message-map  |  bundle lines 18534-18739 (205 lines)
// require-group wrapper: var $a = ee(() => { ... })

  ou = new Map;
  gw = new WeakMap

function rr(e, t) {
  let n = (t ?? "").toLowerCase();
  if (!n) {
    if (e < 400) return "ok";
    if (e === 429) return "rate";
    if (e === 499) return "cancel";
    if (e === 401 || e === 403) return "auth";
    return "other"
  }
  if (n.includes("overload")) return "overload";
  if (n.includes("rate") || n.includes("slow down") || n.includes("too many") || e === 429) return "rate";
  if (n.includes("cancel") || e === 499) return "cancel";
  if (n.includes("not supported") || n.includes("not available") || n.includes("model_mismatch") || n.includes("reported model")) return "model";
  if (/\bstream\b|socket|network|closed|unreachable/.test(n)) return "network";
  if (e === 401 || e === 403 || n.includes("unauthorized") || n.includes("token expired")) return "auth";
  return "other"
}
var ru = () => {};

function xW(e) {
  if (e < 50) return e * 20 + 10;
  if (e < 140) return 1000 + (e - 50) * 100 + 50;
  return 1e4 + (e - 140) * 1000 + 500
}

function ss(e, t) {
  let n = e.reduce((r, a) => r + a.c, 0);
  if (n === 0) return null;
  let o = Math.max(1, Math.ceil(t * n)),
    s = 0;
  for (let r of [...e].sort((a, l) => a.b - l.b))
    if (s += r.c, s >= o) return xW(r.b);
  return null
}

function bw(e, t) {
  let n = new Map,
    o = new Map,
    s = new Map,
    r = new Uint32Array(hi),
    a = new Uint32Array(hi),
    l = Math.floor(t.since / qn) * qn;
  for (let h of Fa(e, t.since, t.until)) {
    for (let p of h.groups.values()) {
      if (!Ua(t, p.provider, p.account?.startsWith("share:") ?? !1)) continue;
      let f = `${p.provider}\x01${p.account}\x01${p.model}\x01${p.effort}`,
        m = n.get(f);
      if (!m) n.set(f, {
        provider: p.provider,
        account_id: p.account,
        model: p.model,
        effort: p.effort,
        n: p.n,
        err: p.err,
        i: p.i,
        c: p.c,
        o: p.o,
        r: p.r,
        d: p.d,
        ft: p.ft,
        ftn: p.ftn,
        tpsOut: p.tpsOut,
        tpsMs: p.tpsMs
      });
      else m.n += p.n, m.err += p.err, m.i += p.i, m.c += p.c, m.o += p.o, m.r += p.r, m.d += p.d, m.ft += p.ft, m.ftn += p.ftn, m.tpsOut += p.tpsOut, m.tpsMs += p.tpsMs
    }
    for (let p of h.hourly.values()) {
      if (!Ua(t, p.provider, p.share) || p.hour < l) continue;
      let f = o.get(p.hour) ?? {
        t: p.hour,
        n: 0,
        err: 0,
        i: 0,
        o: 0
      };
      f.n += p.n, f.err += p.err, f.i += p.i, f.o += p.o, o.set(p.hour, f)
    }
    for (let p of h.errors.values()) {
      if (!Ua(t, p.provider, p.share)) continue;
      let f = `${p.status}\x01${p.e}`,
        m = s.get(f);
      if (m) m.n += p.n;
      else s.set(f, {
        status: p.status,
        e: p.e,
        n: p.n
      })
    }
    for (let p of h.hist.values()) {
      if (!Ua(t, p.provider, p.share)) continue;
      for (let f = 0; f < hi; f++) r[f] += p.dur[f], a[f] += p.ttft[f]
    }
  }
  let c = t.until - t.since <= 3 * qn ? t.since : l,
    d = {
      n: 0,
      err: 0,
      i: 0,
      c: 0,
      o: 0,
      d: 0
    };
  for (let h of Fa(e, c - (t.until - c), c - 1))
    for (let p of h.groups.values()) {
      if (!Ua(t, p.provider, p.account?.startsWith("share:") ?? !1)) continue;
      d.n += p.n, d.err += p.err, d.i += p.i, d.c += p.c, d.o += p.o, d.d += p.d
    }
  return {
    groups: [...n.values()],
    hourly: [...o.values()].sort((h, p) => h.t - p.t),
    errors: [...s.values()].sort((h, p) => p.n - h.n).slice(0, 300),
    durHist: ww(r),
    ttftHist: ww(a),
    prev: d.n > 0 ? d : null
  }
}

function Dp(e) {
  let t = {};
  for (let n of e) {
    let o = rr(n.status, n.e);
    t[o] = (t[o] ?? 0) + n.n
  }
  return t
}

function kw(e, t) {
  let n = new Map;
  for (let o of Fa(e, t.since, t.until)) {
    let s = Math.floor((o.from + t.tzOffsetMs) / kW);
    for (let r of o.groups.values()) {
      if (!r.account || !r.account.startsWith("share:")) continue;
      let a = n.get(r.account);
      if (!a) a = {
        row: {
          a: r.account,
          n: 0,
          err: 0,
          i: 0,
          c: 0,
          o: 0,
          r: 0,
          d: 0,
          first: r.first,
          last: r.last,
          ips: 0,
          devs: 0,
          days: [],
          models: [],
          efforts: []
        },
        days: new Map,
        models: new Map,
        efforts: new Map,
        ips: new Set,
        devs: new Set
      }, n.set(r.account, a);
      let l = a.row;
      if (l.n += r.n, l.err += r.err, l.i += r.i, l.c += r.c, l.o += r.o, l.r += r.r, l.d += r.d, r.first < l.first) l.first = r.first;
      if (r.last > l.last) l.last = r.last;
      a.days.set(s, (a.days.get(s) ?? 0) + r.n), a.models.set(r.model, (a.models.get(r.model) ?? 0) + r.n);
      let u = r.effort ?? "";
      a.efforts.set(u, (a.efforts.get(u) ?? 0) + r.n)
    }
    for (let [r, a] of o.ids) {
      let l = n.get(r);
      if (!l) continue;
      for (let u of a.ips) l.ips.add(u);
      for (let u of a.devs) l.devs.add(u)
    }
  }
  return [...n.values()].map((o) => ({
    ...o.row,
    ips: o.ips.size,
    devs: o.devs.size,
    days: [...o.days],
    models: [...o.models].sort((s, r) => r[1] - s[1]).slice(0, 5),
    efforts: [...o.efforts].map(([s, r]) => [s === "" ? null : s, r]).sort((s, r) => r[1] - s[1]).slice(0, 3)
  }))
}

function xw(e, t) {
  let n = new Map;
  for (let o of Fa(e, t.since, t.until))
    for (let s of o.groups.values()) n.set(`${s.provider}\x01${s.model}`, {
      m: s.model,
      provider: s.provider
    });
  return [...n.values()]
}
var kW = 86400000,
  ww = (e) => {
    let t = [];
    for (let n = 0; n < e.length; n++)
      if (e[n]) t.push({
        b: n,
        c: e[n]
      });
    return t
  },
  Ua = (e, t, n) => (!e.provider || e.provider === t) && (!e.source || e.source === "share" === n);
