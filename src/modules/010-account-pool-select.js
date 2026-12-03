// 010-account-pool-select.js
// role: account-pool-select  |  bundle lines 2736-2823 (87 lines)
// require-group wrapper: var kt = ee(() => { ... })

  ct();
  Ss();
  na = new Map, Es = new Map, Rt = new Map;
  Ft = new Map, Rd = new Map

function cf(e) {
  if (!e) return () => {};
  let t = e.trim();
  if (!t) return () => {};
  Ur.set(t, (Ur.get(t) ?? 0) + 1);
  let n = !1;
  return () => {
    if (n) return;
    n = !0;
    let o = Ur.get(t) ?? 0;
    if (o <= 1) Ur.delete(t);
    else Ur.set(t, o - 1)
  }
}

function Xl(e) {
  return Ur.get(e) ?? 0
}

function xt(e, t = {}) {
  let n = t.scope ?? "*",
    o = t.threshold ?? 100,
    s = t.strategy ?? "spread",
    r = t.maxInFlight ?? 10,
    a = Ie(e).filter((w) => (w.enabled || t.allowDisabled === !0) && w.status !== "needs_reauth" && !t.exclude?.has(w.id) && !Fr(w.id, n) && (!t.filter || t.filter(w)));
  if (a.length === 0) return null;
  if (t.sessionKey && s !== "pack") {
    let w = sa(t.sessionKey, e),
      b = w ? a.find((_) => _.id === w) : void 0;
    if (b && (t.score?.(b) ?? 0) < 100) return af(b.id), Wn(b.id, b.email), b
  }
  let l = (w) => t.score?.(w) ?? 0,
    u = a.filter((w) => l(w) < o),
    c = u.length ? u : a,
    d = Math.max(...c.map((w) => w.priority)),
    h = c.filter((w) => w.priority === d),
    p = (w) => t.quality?.(w) ?? 2,
    f = Math.max(...h.map(p)),
    m = h.filter((w) => p(w) === f);
  if (s === "pack") m.sort((w, b) => {
    let _ = Xl(w.id) >= r ? 1 : 0,
      k = Xl(b.id) >= r ? 1 : 0;
    if (_ !== k) return _ - k;
    return (w.createdAt ?? 0) - (b.createdAt ?? 0) || String(w.email ?? w.label ?? "").localeCompare(String(b.email ?? b.label ?? "")) || w.id.localeCompare(b.id)
  });
  else {
    let w = (b) => {
      let _ = l(b);
      if (_ < 60) return 0;
      if (_ < 80) return 1;
      if (_ < 95) return 2;
      return 3
    };
    m.sort((b, _) => w(b) - w(_) || Xl(b.id) - Xl(_.id) || lf(b) - lf(_) || l(b) - l(_))
  }
  let g = m[0];
  if (t.sessionKey) $r(t.sessionKey, e, g.id);
  return af(g.id), Wn(g.id, g.email), g
}

function af(e) {
  Id = (Id + 1) % 1000, uf.set(e, Date.now() * 1000 + Id)
}

function lf(e) {
  return uf.get(e.id) ?? Vl(e) * 1000
}

function it(e, t, n, o) {
  if (of(e, t, Date.now() + Math.max(1000, n), o), !/^stream:|^http_5\d\d$/i.test(o)) Jl(e)
}

function Ko(e) {
  let t = e.get("retry-after");
  if (!t) return;
  let n = Number(t);
  if (Number.isFinite(n)) return Math.min(n * 1000, 86400000);
  let o = Date.parse(t);
  return Number.isFinite(o) ? Math.max(0, o - Date.now()) : void 0
}
var Ur, uf, Id = 0;
