// 033-json-schema-defs.js
// role: json-schema-defs  |  bundle lines 17026-17178 (152 lines)
// require-group wrapper: var Cy = ee(() => { ... })

  kt();
  jc();
  kp()
class Sp {
  toWireMap = new Map;
  fromWireMap = new Map;
  toWire(e) {
    let t = this.toWireMap.get(e);
    if (t) return t;
    let n = e;
    if (!R_.test(e) || this.fromWireMap.has(e)) {
      let o = e.replace(/[^A-Za-z0-9_-]/g, "_");
      if (!/^[A-Za-z_]/.test(o)) o = `_${o}`;
      let s = (o || "tool").slice(0, 55);
      for (let r = 0;; r++) {
        let a = Ry.createHash("sha256").update(r === 0 ? e : `${e}#${r}`).digest("hex").slice(0, 8);
        if (n = `${s}_${a}`, !this.fromWireMap.has(n)) break
      }
    }
    return this.toWireMap.set(e, n), this.fromWireMap.set(n, e), n
  }
  fromWire(e) {
    return this.fromWireMap.get(e) ?? e
  }
}

function kn(e) {
  return !!e && typeof e === "object" && !Array.isArray(e)
}

function q_(e) {
  let t = new Map;
  if (!kn(e)) return t;
  for (let n of ["$defs", "definitions"]) {
    let o = e[n];
    if (!kn(o)) continue;
    for (let [s, r] of Object.entries(o)) t.set(`#/${n}/${s}`, r)
  }
  return t
}

function O_(e) {
  if (!Array.isArray(e)) return;
  let t = [...new Set(e.filter((n) => typeof n === "string"))];
  return t.length ? t : void 0
}

function nr(e, t, n, o, s) {
  if (n >= P_ || !kn(e)) return {};
  if (typeof e.$ref === "string") {
    let d = e.$ref,
      h = t.get(d);
    if (!kn(h) || o >= E_ || s.has(d)) return {};
    s.add(d);
    try {
      let {
        $ref: p,
        ...f
      } = e;
      return nr({
        ...h,
        ...f
      }, t, n, o + 1, s)
    } finally {
      s.delete(d)
    }
  }
  if (Array.isArray(e.allOf)) {
    let d = {
      ...e
    };
    delete d.allOf;
    for (let h of e.allOf) {
      let p = kn(h) && typeof h.$ref === "string" ? t.get(h.$ref) : h;
      if (!kn(p)) continue;
      if (kn(p.properties)) d.properties = {
        ...kn(d.properties) ? d.properties : {},
        ...p.properties
      };
      if (Array.isArray(p.required)) d.required = [...Array.isArray(d.required) ? d.required : [], ...p.required];
      if (d.type === void 0 && p.type !== void 0) d.type = p.type;
      if (d.description === void 0 && typeof p.description === "string") d.description = p.description
    }
    return nr(d, t, n, o, s)
  }
  let r = {},
    a = Array.isArray(e.type) ? e.type : e.type === void 0 ? [] : [e.type],
    l = !1;
  for (let d of a) {
    if (typeof d !== "string") continue;
    let h = d.toLowerCase();
    if (h === "null") l = !0;
    else if (I_.has(h) && r.type === void 0) r.type = h
  }
  if (l && r.type !== void 0) r.nullable = !0;
  if (typeof e.nullable === "boolean") r.nullable = e.nullable;
  if (typeof e.description === "string") r.description = e.description;
  if (typeof e.format === "string") r.format = e.format;
  let u = O_(e.enum ?? (typeof e.const === "string" ? [e.const] : void 0));
  if (u) {
    if (r.enum = u, r.type === void 0) r.type = "string"
  }
  if (kn(e.properties)) {
    let d = {};
    for (let [h, p] of Object.entries(e.properties)) d[h] = nr(p, t, n + 1, o, s);
    if (r.properties = d, r.type === void 0) r.type = "object";
    if (Array.isArray(e.required)) {
      let h = [...new Set(e.required.filter((p) => typeof p === "string" && Object.hasOwn(d, p)))];
      if (h.length) r.required = h
    }
  }
  if (kn(e.items)) {
    if (r.items = nr(e.items, t, n + 1, o, s), r.type === void 0) r.type = "array"
  } else if (Array.isArray(e.items) && e.items.length) r.items = nr(e.items[0], t, n + 1, o, s);
  if (r.type === "array" && r.items === void 0) r.items = {};
  let c = Array.isArray(e.anyOf) ? e.anyOf : Array.isArray(e.oneOf) ? e.oneOf : void 0;
  if (c && c.length) {
    let d = c.map((m) => nr(m, t, n + 1, o, s)),
      h = (m) => kn(c[m]) && c[m].type === "null",
      p = c.filter((m, g) => h(g)).length,
      f = d.filter((m, g) => !h(g) && Object.keys(m).length > 0);
    if (f.length === 1) {
      if (Object.assign(r, {
          ...f[0],
          ...r.description ? {
            description: r.description
          } : {}
        }), p) r.nullable = !0
    } else if (f.length > 1) {
      let m = f[0].type;
      if (f.every((g) => g.type === m && Array.isArray(g.enum))) r.type = m, r.enum = [...new Set(f.flatMap((g) => g.enum))];
      if (p && r.type) r.nullable = !0
    }
  }
  return r
}

function Iy(e) {
  try {
    let t = nr(e, q_(e), 0, 0, new Set);
    if (t.type = "object", delete t.nullable, delete t.anyOf, !kn(t.properties)) t.properties = {};
    return t
  } catch {
    return {
      type: "object",
      properties: {}
    }
  }
}
var Ry, R_, I_, P_ = 24,
  E_ = 16;
