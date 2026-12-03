// 022-autocut-trim-body.js
// role: autocut-trim-body  |  bundle lines 12548-12900 (352 lines)
// require-group wrapper: var Hs = ee(() => { ... })

  kt();
  Zt();
  zs();
  sg = {
    short: 3600000,
    weekly: 43200000
  }

function dg() {
  return []
}

function xa(e, t) {
  return !1
}

function Qr(e) {
  return null
}

function Ys(e, t, n) {
  return 0
}

function Qs(e, t) {
  return
}

function pg(e) {
  return !1
}

function va(e) {
  return
}

function ut() {
  return !1
}

function Rn() {
  return !1
}

function tp() {
  return ""
}

function np() {
  return ""
}

function op() {
  return ""
}

function _a() {
  return ""
}

function Ac() {
  return ""
}

function mg() {
  return ""
}

function Wa() {
  return ""
}

function Jr() {
  return ""
}

function Cc() {
  return !1
}

function fg() {
  return !1
}

function Js(e, t) {
  return !1
}

function gg(e, t, n) {
  return null
}

function yg(e, t) {}

function sp(e, t, n, o, s) {
  return {
    reason: n,
    origType: "none",
    hasTools: !1
  }
}

function Vs(e, t) {
  return !1
}

function Xs(e, t) {
  return !1
}

function Qn() {
  return !1
}

function rp() {
  return !1
}

function wg() {
  return !1
}

function bg(e) {
  return
}

function Ht(e, t) {
  return null
}

function Rc(e) {
  return []
}

function Ic(e) {
  let t = e.first.body;
  if (!t) return e.done({
    servedModel: e.wire,
    status: e.first.status,
    cut: "off"
  }), new ReadableStream({
    start: (n) => n.close()
  });
  return new ReadableStream({
    async start(n) {
      let o = t.getReader();
      try {
        for (;;) {
          let {
            done: s,
            value: r
          } = await o.read();
          if (s) break;
          n.enqueue(r)
        }
        e.done({
          servedModel: e.wire,
          status: e.first.status,
          cut: "off"
        }), n.close()
      } catch (s) {
        e.done({
          servedModel: e.wire,
          status: e.first.status,
          error: s instanceof Error ? s.message : String(s),
          cut: "off"
        });
        try {
          n.error(s)
        } catch {}
      } finally {
        o.releaseLock()
      }
    },
    cancel() {
      e.abortFirst?.()
    }
  })
}

function Vr(e, t) {
  let n = process.env.CH_TRIM_CHARS,
    o = t !== void 0 ? t : n === void 0 || n === "" ? Z.limits.trimChars ?? 1500 : Number(n);
  if (!Number.isFinite(o) || o <= 0) return 0;
  let s = e.input;
  if (!Array.isArray(s)) return 0;
  let r = 0,
    a = 0;
  for (let c = s.length - 1; c >= 0; c--) {
    let d = s[c]?.type;
    if (d === "function_call_output" || d === "custom_tool_call_output" || d === "function_call" || d === "custom_tool_call" || d === "message") {
      if (++a >= A0) {
        r = c;
        break
      }
    }
  }
  if (!r) return 0;
  let l = (c) => c.length <= o ? c : `[${c.length-o} chars of earlier output omitted]
` + c.slice(-o),
    u = 0;
  for (let c = 0; c < r; c++) {
    let d = s[c];
    if (d?.type !== "function_call_output" && d?.type !== "custom_tool_call_output") continue;
    let h = d.output;
    if (typeof h === "string" && h.length > o) d.output = l(h), u++;
    else if (Array.isArray(h)) {
      for (let p of h)
        if (typeof p?.text === "string" && p.text.length > o) p.text = l(p.text), u++
    }
  }
  return u
}

function ip(e) {
  let t = e.input;
  if (!Array.isArray(t)) return 0;
  let n = [];
  for (let a = 0; a < t.length; a++) {
    let l = t[a];
    if (l?.type !== "function_call_output" && l?.type !== "custom_tool_call_output") continue;
    let u = l.output;
    if (typeof u === "string") n.push({
      idx: a,
      get: () => l.output,
      set: (c) => {
        l.output = c
      }
    });
    else if (Array.isArray(u)) {
      for (let c of u)
        if (typeof c?.text === "string") n.push({
          idx: a,
          get: () => c.text,
          set: (d) => {
            c.text = d
          }
        })
    }
  }
  let o = (a) => a.replace(C0, "").replace(R0, `

`),
    s = new Map,
    r = 0;
  for (let a of n) {
    let l = o(a.get());
    if (l !== a.get()) a.set(l), r++;
    if (l.length >= cg) s.set(l, a.idx)
  }
  for (let a of n) {
    let l = a.get();
    if (l.length >= cg && (s.get(l) ?? -1) > a.idx) a.set(`[${l.length} chars omitted \u2014 identical output appears in a newer tool result]`), r++
  }
  return r
}

function ap(e) {
  let t = process.env.CH_STRIP_REASONING ?? Z.limits.stripReasoning;
  if (t === void 0 || t === "off") return 0;
  let n = e.input;
  if (!Array.isArray(n)) return 0;
  let o = t === "all" || t === "" || t === "0" ? 0 : Number(t);
  if (!Number.isFinite(o) || o < 0) return 0;
  let s = new Set;
  if (o > 0) {
    let a = 0;
    for (let l = n.length - 1; l >= 0 && a < o; l--)
      if (n[l]?.type === "reasoning") s.add(l), a++
  }
  let r = 0;
  return e.input = n.filter((a, l) => {
    if (a?.type === "reasoning" && !s.has(l)) return r++, !1;
    return !0
  }), r
}

function Pc(e) {
  if ($t(e?.model)) return;
  let t = process.env.CH_LIGHT_MODEL ?? Z.limits.lightModel;
  if (!t || $t(t)) return;
  let n = Number(process.env.CH_LIGHT_CHARS ?? Z.limits.lightChars ?? 4000);
  if (!Number.isFinite(n)) return;
  if (Array.isArray(e.tools) && e.tools.length) return;
  let o = Array.isArray(e.input) ? e.input : [],
    s = 0;
  for (let r of o) {
    let a = r?.type;
    if (a === "function_call" || a === "custom_tool_call" || a === "function_call_output" || a === "custom_tool_call_output" || a === "additional_tools") return;
    if (s += JSON.stringify(r).length, s > n) return
  }
  return t
}

function kg(e) {
  if ($t(e?.model)) return;
  if (process.env.CH_LIGHT_COLLAB !== "1" && Z.limits.lightCollab !== !0) return;
  let t = process.env.CH_LIGHT_MODEL ?? Z.limits.lightModel;
  if (!t) return;
  let n = Array.isArray(e.input) ? e.input : [],
    o = new Map;
  for (let s of n)
    if (s?.type === "function_call" || s?.type === "custom_tool_call") {
      let r = String(s.call_id ?? s.id ?? "");
      if (r && typeof s.name === "string") o.set(r, s.name)
    } for (let s = n.length - 1; s >= 0; s--) {
    let r = n[s],
      a = r?.type;
    if (a === "reasoning") continue;
    if ((a === "function_call_output" || a === "custom_tool_call_output") && I0.has(o.get(String(r?.call_id ?? "")) ?? "")) return t;
    return
  }
  return
}

function bo(e) {
  let t = e.input;
  if (!Array.isArray(t)) return 0;
  let n = 0;
  for (let o of t) {
    if (!o || typeof o !== "object") continue;
    for (let s of Object.keys(o))
      if (s === "internal_chat_message_metadata_passthrough" || s.endsWith("_passthrough")) delete o[s], n++
  }
  return n
}

function P0(e, t) {
  if (!e || !t || t === "off") return e;
  let n = ug.indexOf(e),
    o = ug.indexOf(t);
  return n > o && o >= 0 ? t : e
}

function xg(e) {
  let t = process.env.CH_SHARE_EFFORT ?? Z.limits.mainEffort;
  if (!t || t === "off") return;
  let n = e.reasoning;
  if (!n || typeof n !== "object" || typeof n.effort !== "string") return;
  let o = P0(n.effort, t);
  if (o !== n.effort) {
    let s = n.effort;
    return n.effort = o, `${s}->${o}`
  }
  return
}
var Ks = !0,
  hg = () => 2000,
  A0 = 8,
  C0, R0, cg = 200,
  I0, ug;
