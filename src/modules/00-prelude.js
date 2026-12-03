// ============================================================
// ch-relay 1.2.28 - shared prelude
//   * CJS interop shims, lazy-module loader (ee), helpers
//   * top-level code that sits outside every ee(() => {}) wrapper
// Recovered from the Bun single-file executable.
// Build source root: D:\egg-gateway\egg-gatewaydist-1.2.28\public-build\src
// ============================================================
// NOTE: this fragment is the *inside* of the bundle's outer wrapper
//   (function (exports, require, module, __filename, __dirname) { ... })
// so it is shown de-indented; the closing `})` of that wrapper is omitted.
// ============================================================

(function(exports, require, module, __filename, __dirname) {
  var Fx = Object.create;
  var {
    getPrototypeOf: $x,
    defineProperty: rd,
    getOwnPropertyNames: Ux
  } = Object;
  var um = Object.prototype.hasOwnProperty;

  function Bx(e) {
    return this[e]
  }
  var jx, zx, xA = (e, t, n) => {
    var o = e != null && typeof e === "object";
    if (o) {
      var s = t ? jx ??= new WeakMap : zx ??= new WeakMap,
        r = s.get(e);
      if (r) return r
    }
    n = e != null ? Fx($x(e)) : {};
    let a = t || !e || !e.__esModule || !um.call(e, "default") ? rd(n, "default", {
      value: e,
      enumerable: !0
    }) : n;
    if (e && typeof e === "object" || typeof e === "function") {
      for (let l of Ux(e))
        if (!um.call(a, l)) rd(a, l, {
          get: Bx.bind(e, l),
          enumerable: !0
        })
    }
    if (o) s.set(e, a);
    return a
  };
  var vA = (e, t) => () => (t || e((t = {
    exports: {}
  }).exports, t), t.exports);
  var Gx = (e) => e;

  function Hx(e, t) {
    this[e] = Gx.bind(null, t)
  }
  var xl = (e, t) => {
    for (var n in t) rd(e, n, {
      get: t[n],
      enumerable: !0,
      configurable: !0,
      set: Hx.bind(t, n)
    })
  };
  var ee = (e, t, n) => () => {
    if (e) try {
      t = e(e = 0)
    } catch (o) {
      n = [o]
    }
    if (n) throw n[0];
    return t
  };
  var dm = (e) => JSON.parse(e);

  function hm() {
    let e = process.env.CH_INSTALL_KEY_FILE;
    if (!e) return "";
    try {
      let t = _l.readFileSync(e, "utf8").trim();
      return t ? `?k=${encodeURIComponent(t)}` : ""
    } catch {
      return ""
    }
  }

  function Wr() {
    _l.mkdirSync(Ue, {
      recursive: !0
    })
  }
  var vl, xn, _l, Ue, id, $i, Ui, Bi, _s, Qt, Ln, Jt, Wl, ln, co, pm;
