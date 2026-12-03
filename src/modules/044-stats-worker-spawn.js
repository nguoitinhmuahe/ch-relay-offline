// 044-stats-worker-spawn.js
// role: stats-worker-spawn  |  bundle lines 18883-19012 (129 lines)
// require-group wrapper: var Lp = ee(() => { ... })

  $a();
  Np();
  Np();
  AW = {
    overview: bw,
    shareUsers: kw,
    shareUserDetail: WW,
    requests: TW,
    models: xw
  }
var Aw = {};
xl(Aw, {
  stat: () => gi,
  warmStats: () => FW
});

function $p(e) {
  for (let [t, n] of fi) clearTimeout(n.timer), n.reject(e), fi.delete(t)
}

function Tw(e) {
  return new Promise((t, n) => {
    let o = ++IW,
      s = setTimeout(() => {
        if (!fi.delete(o)) return;
        let r = Error("stats job timed out");
        ja = !0, Ba = null;
        let a = Ro;
        Ro = null, a?.terminate(), C.warn("stats worker unresponsive; running statistics inline from now on"), $p(r), n(r)
      }, PW);
    fi.set(o, {
      resolve: t,
      reject: n,
      timer: s
    }), Ro.postMessage({
      id: o,
      ...e
    })
  })
}

function OW(e) {
  let t = fi.get(e.data.id);
  if (!t) return;
  if (fi.delete(e.data.id), clearTimeout(t.timer), e.data.ok) t.resolve(e.data.result);
  else t.reject(Error(e.data.error ?? "stats job failed"))
}

function MW(e, t) {
  let n = new Worker(e);
  Ro = n;
  let o = !1;
  return n.onmessage = OW, n.onerror = (s) => {
    if (!o) {
      if (n.terminate(), Ro === n) Ro = null;
      $p(Error(s.message ?? "stats worker failed to start"));
      return
    }
    C.warn("stats worker error", s.message ?? String(s)), ja = !0, Ro = null, Ba = null, $p(Error("stats worker died"))
  }, n.unref?.(), Tw({
    kind: "open",
    path: t
  }).then(() => {
    o = !0
  })
}
async function DW(e) {
  let t;
  for (let n of qW) try {
    await MW(new URL(n, "file:///D:/egg-gateway/egg-gatewaydist-1.2.28/public-build/src/stats/client.ts").href, e);
    return
  } catch (o) {
    if (t = o, ja) throw t
  }
  throw t
}
async function LW(e, t) {
  let n = NW();
  if (n && !ja && !Sw) {
    let o = !1;
    try {
      Ba ??= DW(n), await Ba, o = !0
    } catch (s) {
      ja = !0, Ro?.terminate(), Ro = null, Ba = null, C.warn("stats worker unavailable, running statistics inline", s instanceof Error ? s.message : String(s))
    }
    if (o) return await Tw({
      kind: "job",
      name: e,
      params: t
    })
  }
  if (n && !_w && !Sw) _w = !0, C.warn("statistics are running on the main thread (rebuild with src/stats/worker.ts as an entrypoint)");
  return vw(Y(), e, t)
}
async function gi(e, t, n) {
  let o = `${e}:${JSON.stringify(t)}`,
    s = mi.get(o);
  if (s && Date.now() - s.at < n) return s.value;
  let r = Fp.get(o);
  if (r) return r;
  let a = LW(e, t).then((l) => {
    mi.delete(o), mi.set(o, {
      at: Date.now(),
      value: l
    });
    while (mi.size > CW) mi.delete(mi.keys().next().value);
    return l
  }).finally(() => Fp.delete(o));
  return Fp.set(o, a), a
}

function FW() {
  if (!cd()) return;
  let e = Math.ceil(Date.now() / 3600000) * 3600000;
  gi("overview", {
    since: e - 604800000,
    until: e
  }, 0).catch((t) => C.warn("stats warm-up failed", t instanceof Error ? t.message : String(t)))
}
var CW = 96,
  RW = 120000,
  mi, Fp, Ro = null,
  Ba = null,
  ja = !1,
  IW = 0,
  PW, fi, EW, qW, _w = !1,
  Ww, NW = () => Ww !== void 0 ? Ww : cd(),
  Sw;
