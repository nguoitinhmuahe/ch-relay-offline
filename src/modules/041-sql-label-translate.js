// 041-sql-label-translate.js
// role: sql-label-translate  |  bundle lines 18374-18533 (159 lines)
// require-group wrapper: var pi = ee(() => { ... })

  ct();
  cw = require("crypto"), tu = new Map, Ep = new Map, aw = new Map;
  fW = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function su(e) {
  if (e < 1000) return Math.max(0, Math.floor(e / 20));
  if (e < 1e4) return 50 + Math.floor((e - 1000) / 100);
  return 140 + Math.min(Math.floor((e - 1e4) / 1000), 400)
}

function sr(e) {
  if (e === null) return null;
  let t = ou.get(e);
  if (t === void 0) {
    if (ou.size > 200000) ou.clear();
    ou.set(e, t = e)
  }
  return t
}

function fw(e, t, n) {
  let o = {
      from: t,
      groups: new Map,
      hourly: new Map,
      errors: new Map,
      hist: new Map,
      ids: new Map
    },
    s = e.query(`SELECT ts, provider, account_id, requested_model, effort, status, duration_ms, first_token_ms, input_tokens, cached_tokens,
      output_tokens, reasoning_tokens, rs_ms, error, ip_hash, device
     FROM usage WHERE ts >= ? AND ts < ?`).iterate(t, n);
  for (let r of s) {
    let a = r.account_id !== null && r.account_id.startsWith("share:"),
      l = sr(r.provider),
      u = r.status >= 400 || r.error !== null && r.error !== "",
      c = `${l}\x01${r.account_id}\x01${r.requested_model}\x01${r.effort}`,
      d = o.groups.get(c);
    if (!d) d = {
      provider: l,
      account: sr(r.account_id),
      model: sr(r.requested_model),
      effort: sr(r.effort),
      n: 0,
      err: 0,
      i: 0,
      c: 0,
      o: 0,
      r: 0,
      d: 0,
      ft: 0,
      ftn: 0,
      tpsOut: 0,
      tpsMs: 0,
      first: r.ts,
      last: r.ts
    }, o.groups.set(c, d);
    if (d.n++, u) d.err++;
    if (d.i += r.input_tokens, d.c += r.cached_tokens, d.o += r.output_tokens, d.r += r.reasoning_tokens, d.d += r.duration_ms, r.first_token_ms !== null) {
      d.ft += r.first_token_ms, d.ftn++;
      let m = r.duration_ms - r.first_token_ms,
        g = r.output_tokens + (r.reasoning_tokens > 0 ? r.reasoning_tokens : 0);
      if (!u && m > 0 && g > 0) d.tpsOut += g, d.tpsMs += m
    }
    if (r.ts < d.first) d.first = r.ts;
    if (r.ts > d.last) d.last = r.ts;
    let h = Math.floor(r.ts / 3600000) * 3600000,
      p = `${h}\x01${l}\x01${a?1:0}`,
      f = o.hourly.get(p);
    if (!f) o.hourly.set(p, f = {
      hour: h,
      provider: l,
      share: a,
      n: 0,
      err: 0,
      i: 0,
      o: 0
    });
    if (f.n++, u) f.err++;
    if (f.i += r.input_tokens, f.o += r.output_tokens, u) {
      let m = r.error ? r.error.slice(0, 120) : null,
        g = `${l}\x01${a?1:0}\x01${r.status}\x01${m}`,
        w = o.errors.get(g);
      if (w) w.n++;
      else o.errors.set(g, {
        provider: l,
        share: a,
        status: r.status,
        e: m,
        n: 1
      })
    } else {
      let m = `${l}\x01${a?1:0}`,
        g = o.hist.get(m);
      if (!g) o.hist.set(m, g = {
        provider: l,
        share: a,
        dur: new Uint32Array(hi),
        ttft: new Uint32Array(hi)
      });
      if (g.dur[su(r.duration_ms)]++, r.first_token_ms !== null) g.ttft[su(r.first_token_ms)]++
    }
    if (a && r.account_id) {
      let m = sr(r.account_id),
        g = o.ids.get(m);
      if (!g) o.ids.set(m, g = {
        ips: new Set,
        devs: new Set
      });
      if (r.ip_hash && g.ips.size < mw) g.ips.add(sr(r.ip_hash));
      if (r.device && g.devs.size < mw) g.devs.add(sr(r.device))
    }
  }
  return o
}

function bW(e) {
  let t = gw.get(e);
  if (!t) gw.set(e, t = {
    parts: new Map,
    groups: 0,
    empty: new Set
  });
  return t
}

function Fa(e, t, n, o = Date.now()) {
  if (n - t <= 10800000) return [fw(e, t, n + 1)];
  let s = bW(e),
    r = [];
  for (let a = Math.floor(t / 3600000) * 3600000; a <= n; a += 3600000) {
    if (s.empty.has(a)) continue;
    let l = s.parts.get(a);
    if (!l) {
      l = fw(e, a, a + 3600000);
      let u = a + 3600000 + 1800000 <= o;
      if (l.groups.size === 0) {
        if (u) s.empty.add(a);
        continue
      }
      if (u) {
        s.parts.set(a, l), s.groups += l.groups.size;
        while (s.parts.size > 2200 || s.groups > wW && s.parts.size > 1) {
          let c = s.parts.keys().next().value;
          s.groups -= s.parts.get(c).groups.size, s.parts.delete(c)
        }
      }
    }
    r.push(l)
  }
  return r
}
var qn = 3600000,
  yw = 10800000,
  wW = 190000,
  hi = 541,
  ou, mw = 5000,
  gw;
