// 016-error-normalize.js
// role: error-normalize  |  bundle lines 10375-10851 (476 lines)
// require-group wrapper: var Ls = ee(() => { ... })

  Zt();
  Ld = `http://localhost:${cc}${Nd}`;
  la = class la extends Error {
    kind;
    status;
    constructor(e, t, n) {
      super(t);
      this.kind = e;
      this.status = n;
      this.name = "RefreshError"
    }
  }
class ca {
  ids = new Map;
  indexes = new Map;
  entries = new Set;
  add(e, t) {
    let n = e.item_id ?? e.item?.id,
      o = e.output_index;
    if (n !== void 0 && this.ids.has(n)) return !1;
    if (o !== void 0 && this.indexes.has(o)) return !1;
    let s = {
      id: n,
      index: o,
      value: t,
      closed: !1
    };
    if (this.entries.add(s), n !== void 0) this.ids.set(n, s);
    if (o !== void 0) this.indexes.set(o, s);
    return !0
  }
  find(e) {
    let t = e.item_id ?? e.item?.id,
      n = e.output_index,
      o = t === void 0 ? void 0 : this.ids.get(t),
      s = n === void 0 ? void 0 : this.indexes.get(n);
    if (o && n !== void 0 && o.index !== n) return;
    if (t !== void 0 && !o && s) return;
    let r = o ?? s;
    if (t === void 0 && n === void 0) {
      let a = [...this.entries].filter((l) => !l.closed);
      if (a.length === 1) r = a[0]
    }
    return r?.closed ? void 0 : r
  }
  get(e) {
    return this.find(e)?.value
  }
  close(e) {
    let t = this.find(e);
    if (!t) return;
    return t.closed = !0, t.value
  }
}

function Ef(e, t) {
  if (!ue(t) || !ue(t.properties) || Array.isArray(t.properties)) return null;
  let n = Object.entries(t.properties).filter(([s]) => !s.startsWith("__pad")).sort(([s], [r]) => s < r ? -1 : s > r ? 1 : 0),
    o = Array.isArray(t.required) ? t.required.filter((s) => typeof s === "string" && !s.startsWith("__pad")).sort() : [];
  return `${typeof e==="string"?e:""}\x00${o.join(",")}\x00${JSON.stringify(n)}`
}

function jv(e, t) {
  if (ue(e)) uc.add(e);
  if (ue(t)) uc.add(t);
  if (ue(e)) {
    let n = Ef(e.name, t ?? e.parameters);
    if (n) {
      if (ua.size >= 4096) {
        let o = ua.values().next().value;
        if (o !== void 0) ua.delete(o)
      }
      ua.add(n)
    }
  }
}

function qf(e, t) {
  if (ue(e) && uc.has(e)) return !0;
  if (ue(t) && uc.has(t)) return !0;
  if (ue(e) && e.strict === !1) {
    let n = Ef(e.name, t ?? e.parameters);
    if (n && ua.has(n)) return !0
  }
  return !1
}

function Of(e) {
  if (!ue(e)) return null;
  let t = ue(e.error) ? e.error : e,
    n = typeof t.message === "string" ? t.message.trim() : "";
  if (!n) return null;
  let o = typeof t.type === "string" ? t.type.trim() : "",
    s = typeof t.code === "string" && t.code ? t.code : null,
    r = typeof t.param === "string" && t.param ? t.param : null;
  if (r && /^(?:tools|reasoning|text|instructions|store|service_tier|parallel_tool_calls|tool_choice)\b/i.test(r)) return null;
  let a = `${s??""} ${o} ${n}`;
  if (zv.test(a)) return null;
  if (!Gv.test(a)) return null;
  return {
    status: 400,
    message: n,
    type: "invalid_request_error",
    code: s,
    param: r
  }
}

function Hv(e) {
  if (!e) return !0;
  if (/\\uD[89ABab][0-9A-Fa-f]{2}|\\uD[C-Fc-f][0-9A-Fa-f]{2}|\\u\{D[89ABab][0-9A-Fa-f]{2}\}|\\u\{D[C-Fc-f][0-9A-Fa-f]{2}\}|[\uD800-\uDFFF]/.test(e)) return !1;
  for (let t = 0; t < e.length; t++) {
    let n = e[t];
    if (n === "\\") {
      let o = e[t + 1];
      if (o && o >= "1" && o <= "9") return !1;
      t++;
      continue
    }
    if (n === "(" && e[t + 1] === "?") {
      let o = e[t + 2];
      if (o === "=" || o === "!" || o === "<" && (e[t + 3] === "=" || e[t + 3] === "!")) return !1
    }
  }
  try {
    let t = /\\p\{|\\P\{|\\u\{/.test(e);
    return new RegExp(e, t ? "u" : ""), !0
  } catch {
    return !1
  }
}

function da(e, t) {
  if (!ue(e)) return 0;
  let n = 0;
  if ("pattern" in e) {
    if (typeof e.pattern !== "string" || !Hv(e.pattern)) delete e.pattern, n++
  }
  if (typeof e.$ref === "string" && Object.keys(e).length > 1) {
    let l = e.$ref;
    if (Array.isArray(e.anyOf)) e.anyOf = [{
      $ref: l
    }, ...e.anyOf];
    for (let u of Object.keys(e))
      if (u !== "$ref" && u !== "anyOf") delete e[u];
    if (Array.isArray(e.anyOf)) delete e.$ref;
    n++
  }
  if (e.type !== void 0) {
    if (Array.isArray(e.type)) {
      let l = e.type.filter((u) => typeof u === "string" && Pf.has(u));
      if (l.length === 0) delete e.type, n++;
      else if (l.length !== e.type.length) e.type = l, n++
    } else if (!Pf.has(e.type)) delete e.type, n++
  }
  if (e.const !== void 0 && e.enum === void 0) e.enum = [e.const], delete e.const, n++;
  if (e.type === void 0) {
    if (ue(e.properties) || Array.isArray(e.required)) e.type = "object", n++;
    else if (e.items !== void 0) e.type = "array", n++;
    else if (Array.isArray(e.enum) && e.enum.length) {
      let l = e.enum.filter((d) => d !== null),
        u = l.length < e.enum.length,
        c = l[0];
      if (c !== void 0) {
        let d = Array.isArray(c) ? "array" : typeof c === "number" && l.every((h) => typeof h === "number" && Number.isInteger(h)) ? "integer" : typeof c;
        e.type = u ? [d, "null"] : d, n++
      }
    } else if (e.$ref === void 0 && e.const === void 0 && !Array.isArray(e.anyOf) && !Array.isArray(e.oneOf) && !Array.isArray(e.allOf)) e.anyOf = $d.map((l) => ({
      ...l
    })), n++
  }
  if (e.enum !== void 0 && Array.isArray(e.enum)) {
    let l = typeof e.type === "string" ? e.type : Array.isArray(e.type) ? e.type[0] : void 0;
    if (l === "integer" || l === "number") {
      let u = !1;
      if (e.enum = e.enum.map((c) => {
          if (typeof c === "string" && /^-?\d+(?:\.\d+)?$/.test(c.trim())) {
            let d = Number(c.trim());
            if (Number.isFinite(d) && (l === "number" || Number.isInteger(d))) return u = !0, d
          }
          return c
        }), u) n++
    } else if (l === "string") {
      let u = !1;
      if (e.enum = e.enum.map((c) => {
          if (typeof c === "number" || typeof c === "boolean") return u = !0, String(c);
          return c
        }), u) n++
    }
  }
  let o = e.type === "object" || Array.isArray(e.type) && e.type.includes("object");
  if (Array.isArray(e.additionalProperties)) e.additionalProperties = !1, n++;
  if (Array.isArray(e.additionalItems)) e.additionalItems = !1, n++;
  if (Array.isArray(e.unevaluatedProperties)) e.unevaluatedProperties = !1, n++;
  if (Array.isArray(e.unevaluatedItems)) e.unevaluatedItems = !1, n++;
  if (Array.isArray(e.items)) {
    let l = e.items.filter((u) => ue(u));
    if (l.length === 1) e.items = l[0];
    else if (l.length > 1) e.items = {
      anyOf: l
    };
    else e.items = {
      anyOf: $d.map((u) => ({
        ...u
      }))
    };
    n++
  }
  if (o && ue(e.properties) && e.additionalProperties === void 0) e.additionalProperties = !1, n++;
  let r = e.additionalProperties === !0 || ue(e.additionalProperties) && !Array.isArray(e.additionalProperties) && Object.keys(e.additionalProperties).length > 0 || ue(e.patternProperties) || ue(e.propertyNames) || t?.preserveOpenObjects === !0 && e.additionalProperties !== !1;
  if (o && e.properties === void 0 && !r) {
    if (e.properties = {}, e.required = [], e.additionalProperties === void 0) e.additionalProperties = !1;
    n++
  }
  if ((e.type === "array" || Array.isArray(e.type) && e.type.includes("array")) && (e.items === void 0 || !ue(e.items) || Array.isArray(e.items))) e.items = {
    anyOf: $d.map((l) => ({
      ...l
    }))
  }, n++;
  for (let l of ["properties", "patternProperties", "$defs", "definitions"]) {
    let u = e[l];
    if (ue(u))
      for (let c of Object.values(u)) n += da(c, t)
  }
  for (let l of ["items", "additionalProperties", "propertyNames", "not", "if", "then", "else", "contains", "additionalItems", "unevaluatedProperties", "unevaluatedItems"])
    if (ue(e[l])) n += da(e[l], t);
  for (let l of ["anyOf", "oneOf", "allOf", "prefixItems"]) {
    let u = e[l];
    if (Array.isArray(u))
      for (let c of u) n += da(c, t)
  }
  return n
}

function Qv(e) {
  if (process.env.CH_PRUNE_CODEX_APP_TOOLS !== "1" || !e.includes("### `mcp__codex_app__")) return e;
  return e.replace(Yv, (n, o) => Kv.has(o) ? n : `
`).replace(/\n{3,}/g, `

`)
}

function Vv(e) {
  if (process.env.CH_PRUNE_CODEX_APP_TOOLS !== "1" || !e.includes("visualize:visualize:") && !e.includes("sites:sites:")) return e;
  return e.replace(Jv, "")
}

function Ud(e, t = 0) {
  if (!ue(e) || t > 16) return !1;
  if (Array.isArray(e)) return e.some((s) => Ud(s, t + 1));
  let n = ue(e.properties) && !Array.isArray(e.properties) && Object.keys(e.properties).length > 0;
  if (!n && e.additionalProperties === !0) return !0;
  if (!n && ue(e.additionalProperties) && !Array.isArray(e.additionalProperties) && Object.keys(e.additionalProperties).length > 0) return !0;
  if (!n && ue(e.patternProperties)) return !0;
  if (!n && ue(e.propertyNames) && e.additionalProperties !== !1) return !0;
  if ((e.type === "object" || Array.isArray(e.type) && e.type.includes("object")) && e.properties === void 0 && e.additionalProperties !== !1) return !0;
  for (let [s, r] of Object.entries(e)) {
    if (s === "additionalProperties" && n) continue;
    if (ue(r) && Ud(r, t + 1)) return !0
  }
  return !1
}

function pa(e, t = 0) {
  if (!ue(e) || t > 24) return 0;
  if (Array.isArray(e)) {
    let o = 0;
    for (let s of e) o += pa(s, t + 1);
    return o
  }
  let n = 0;
  if ("$schema" in e) delete e.$schema, n++;
  if ("propertyNames" in e) delete e.propertyNames, n++;
  for (let o of Object.values(e))
    if (ue(o)) n += pa(o, t + 1);
  return n
}

function ha(e) {
  return e.some((t) => ue(t) && (t.strict === !0 || Array.isArray(t.tools) && ha(t.tools)))
}

function ma(e) {
  let t = 0;
  for (let n of e) {
    if (!ue(n)) continue;
    if (ue(n.parameters)) t += pa(n.parameters);
    if (Array.isArray(n.tools)) t += ma(n.tools)
  }
  return t
}

function Xv(e) {
  if (ue(e.text) && ue(e.text.format) && e.text.format.strict === !0) return !0;
  if (Array.isArray(e.tools) && ha(e.tools)) return !0;
  if (Array.isArray(e.input)) {
    for (let t of e.input)
      if (ue(t) && (t.type === "additional_tools" || t.type === "tool_search_output") && Array.isArray(t.tools) && ha(t.tools)) return !0
  }
  return !1
}

function Zv(e) {
  let t = 0;
  if (Array.isArray(e.tools)) t += ma(e.tools);
  if (Array.isArray(e.input)) {
    for (let n of e.input)
      if (ue(n) && (n.type === "additional_tools" || n.type === "tool_search_output") && Array.isArray(n.tools)) t += ma(n.tools)
  }
  if (ue(e.text) && ue(e.text.format) && ue(e.text.format.schema)) t += pa(e.text.format.schema);
  return t
}

function jr(e) {
  let t = 0,
    n = (r, a) => {
      if (!ue(r)) return;
      if (Array.isArray(r.tools)) {
        let c = typeof r.name === "string" && r.name ? r.name : a;
        for (let d of r.tools) n(d, c);
        return
      }
      let l = r.function;
      if (r.type === "function" && ue(l)) {
        if (r.name === void 0 && typeof l.name === "string") r.name = l.name;
        if (r.description === void 0 && typeof l.description === "string") r.description = l.description;
        if (r.parameters === void 0 && ue(l.parameters)) r.parameters = l.parameters;
        if (r.strict === void 0 && typeof l.strict === "boolean") r.strict = l.strict;
        delete r.function, t++
      }
      if (a === "image_gen" || r.name === "imagegen" || r.name === "image_gen.imagegen") return;
      if (r.type === "custom" && r.name === "exec" && typeof r.description === "string") {
        let c = Qv(r.description);
        if (c !== r.description) r.description = c, t++
      }
      let u = (c) => {
        if (!ue(c)) return;
        let d = !1;
        if ("enum" in c) delete c.enum, t++;
        if ("const" in c) delete c.const, t++;
        if ("not" in c) delete c.not, t++;
        let h = (f) => {
          if (typeof f !== "string") return;
          let m = /^#\/(\$defs|definitions)\/([^/]+)$/.exec(f);
          if (!m) return;
          let g = c[m[1]],
            w = ue(g) ? g[decodeURIComponent(m[2])] : void 0;
          return ue(w) && !Array.isArray(w) ? w : void 0
        };
        for (let f of ["oneOf", "anyOf", "allOf"])
          if (f in c) {
            let m = c[f];
            if (Array.isArray(m)) {
              let g = ue(c.properties) && !Array.isArray(c.properties) ? {
                  ...c.properties
                } : {},
                w = [],
                b = !1;
              for (let _ of m) {
                let k = ue(_) && !Array.isArray(_) && !ue(_.properties) && typeof _.$ref === "string" ? h(_.$ref) ?? _ : _;
                if (!ue(k) || Array.isArray(k)) continue;
                if (ue(k.properties) && !Array.isArray(k.properties)) {
                  for (let [y, S] of Object.entries(k.properties))
                    if (!(y in g)) g[y] = S;
                    else if (JSON.stringify(g[y]) !== JSON.stringify(S)) {
                    let T = g[y];
                    if (ue(T) && ue(S) && !Array.isArray(T) && !Array.isArray(S))
                      if (Array.isArray(T.enum) || T.const !== void 0 || Array.isArray(S.enum) || S.const !== void 0) {
                        b = !0;
                        let v = Array.isArray(T.enum) ? T.enum : T.const !== void 0 ? [T.const] : null,
                          x = Array.isArray(S.enum) ? S.enum : S.const !== void 0 ? [S.const] : null;
                        if (v && x) g[y] = {
                          ...T,
                          enum: [...new Set([...v, ...x])]
                        }, delete g[y].const;
                        else g[y] = {
                          anyOf: [T, S]
                        }
                      } else {
                        let v = [...Array.isArray(T.anyOf) ? T.anyOf : [T], ...Array.isArray(S.anyOf) ? S.anyOf : [S]],
                          x = new Set,
                          E = [];
                        for (let O of v) {
                          let I = JSON.stringify(O);
                          if (!x.has(I)) x.add(I), E.push(O)
                        }
                        g[y] = E.length === 1 ? E[0] : {
                          anyOf: E
                        }
                      }
                  }
                }
                if (Array.isArray(k.required)) w.push(new Set(k.required.filter((y) => typeof y === "string")))
              }
              if (c.properties = g, w.length > 0) {
                if (f === "allOf") {
                  let _ = new Set(Array.isArray(c.required) ? c.required : []);
                  for (let k of w)
                    for (let y of k)
                      if (y in g) _.add(y);
                  c.required = [..._].filter((k) => (k in g))
                } else if (!Array.isArray(c.required) || c.required.length === 0) {
                  let _ = [...w[0]].filter((k) => (k in g) && w.every((y) => y.has(k)));
                  if (_.length > 0) c.required = _
                }
              }
              if (b) d = !0, r.strict = !1
            } else d = !0, r.strict = !1;
            delete c[f], t++
          } if (c.type !== "object") c.type = "object", t++;
        if (!ue(c.properties) || Array.isArray(c.properties)) c.properties = {}, t++;
        if (Array.isArray(c.required)) {
          let f = c.required.filter((m) => typeof m === "string" && (m in c.properties));
          if (f.length !== c.required.length) c.required = f, t++
        }
        let p = r.strict === !0;
        if (c.additionalProperties === void 0) c.additionalProperties = !1, t++;
        if (t += da(c), p && Ud(c)) r.strict = !1, t++;
        if (p || r.strict === !0) t += pa(c);
        if (d) jv(r, c)
      };
      if (ue(r.parameters)) u(r.parameters);
      else if (ue(l)) u(l.parameters)
    };
  if (Array.isArray(e.tools)) {
    let r = e.tools.filter((a) => !(ue(a) && a.type === "image_generation"));
    if (r.length !== e.tools.length)
      if (t += e.tools.length - r.length, r.length === 0) delete e.tools;
      else e.tools = r;
    if (Array.isArray(e.tools)) {
      for (let a of e.tools) n(a);
      if (ha(e.tools)) t += ma(e.tools)
    }
  }
  if (Array.isArray(e.input)) e.input = e.input.flatMap((r) => {
    if (!ue(r)) return [r];
    if ((r.type === "additional_tools" || r.type === "tool_search_output") && Array.isArray(r.tools)) {
      let a = r.tools.flatMap((l) => {
        if (!ue(l)) return [l];
        if (l.type === "image_generation") return t++, [];
        if (Array.isArray(l.tools)) {
          let u = l.tools.filter((c) => !(ue(c) && c.type === "image_generation"));
          if (u.length !== l.tools.length) {
            if (t += l.tools.length - u.length, u.length === 0) return [];
            l.tools = u
          }
        }
        return [l]
      });
      if (a.length === 0) return [];
      r.tools = a;
      for (let l of r.tools) n(l);
      if (ha(r.tools)) t += ma(r.tools);
      return [r]
    }
    if (r.type === "message" && r.role === "developer" && Array.isArray(r.content)) {
      for (let a of r.content)
        if (ue(a) && typeof a.text === "string") {
          let l = Vv(a.text);
          if (l !== a.text) a.text = l, t++
        }
    }
    return [r]
  });
  let o = Array.isArray(e.tools) && e.tools.length > 0,
    s = Array.isArray(e.input) && e.input.some((r) => ue(r) && (r.type === "additional_tools" || r.type === "tool_search_output") && Array.isArray(r.tools) && r.tools.length > 0);
  if (!o && !s) {
    if (e.tool_choice !== void 0) delete e.tool_choice, t++;
    if (e.parallel_tool_calls !== void 0) delete e.parallel_tool_calls, t++
  } else if (ue(e.tool_choice) && (e.tool_choice.type === "image_generation" || e.tool_choice.type === "hosted_tool" && e.tool_choice.name === "image_generation")) e.tool_choice = "auto", t++;
  if (Xv(e)) t += Zv(e);
  return t
}
var ue = (e) => typeof e === "object" && e !== null,
  $d, Pf, uc, ua, zv, Gv, Kv, Yv, Jv;
