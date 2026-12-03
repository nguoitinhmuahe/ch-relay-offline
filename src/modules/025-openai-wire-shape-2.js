// 025-openai-wire-shape-2.js
// role: openai-wire-shape-2  |  bundle lines 14772-14903 (131 lines)
// require-group wrapper: var Og = ee(() => { ... })

  kt();
  Zt();
  ze();
  Ls();
  Ca = new Map;
  qg = {
    async start(e) {
      if (!e?.device) {
        let t = await H0(e?.meta);
        if (t) return t
      }
      return Y0(e?.meta)
    },
    status(e) {
      return Ca.get(e)?.status ?? {
        state: "error",
        message: "unknown or expired login"
      }
    },
    cancel(e) {
      Xo(e, {
        state: "error",
        message: "cancelled"
      })
    }
  }
async function Lc(e) {
  throw Error("Setup stub \u2014 activate license to download full agent.")
}

function Jn(e) {
  let t = 0,
    n = new Map,
    o = new Map,
    s = new Set;
  if (e && typeof e === "object" && Array.isArray(e.input))
    for (let a of e.input) {
      if (!a || typeof a !== "object" || !Dg(a)) continue;
      let l = a;
      if (typeof l.id === "string" && l.id) n.set(l.id, l.id);
      if (typeof l.call_id === "string" && l.call_id) o.set(l.call_id, l.call_id), s.add(l.call_id)
    }
  let r = (a, l, u) => {
    if (typeof a === "string") {
      if (u === "image_url" || u === "encrypted_content" || a.startsWith("data:")) return;
      if (a.length <= 128) {
        let p = n.get(a) ?? o.get(a);
        if (p !== void 0 && l !== void 0 && u !== void 0) {
          if (p !== a) l[u] = p, t++;
          return
        }
      }
      if (a.length < 13 || a.length > 131072) return;
      let c = a.length >= 36 && a.includes("-"),
        d = a.includes("create_time");
      if (!c && !d) return;
      let h = a;
      if (c && h.length >= 44) h = h.replace(J0, (p, f, m) => `${f}00000000-0000-0000-0000-000000000000${m}`);
      if (d) h = h.replace(V0, "");
      if (c) h = h.replace(X0, (p, f) => {
        let m = f > 0 ? h[f - 1] : "";
        if (m === "/" || m === "\\") return p;
        if (m === "_" && f >= 5 && h.slice(f - 5, f) === "amsg_") return p;
        let g = h[f + p.length] ?? "",
          w = h[f + p.length + 1] ?? "";
        return g === '"' || g === "" || g === "," || g === "}" || g === "\\" && (w === '"' || w === "}" || w === ",") ? "00000000-0000-0000-0000-000000000000" : p
      });
      if (h !== a && l !== void 0 && u !== void 0) l[u] = h, t++;
      return
    }
    if (Array.isArray(a)) {
      for (let c = 0; c < a.length; c++) r(a[c], a, c);
      return
    }
    if (a && typeof a === "object") {
      if (Dg(a)) {
        if (typeof a.id === "string" && a.id) n.set(a.id, a.id);
        if (typeof a.call_id === "string" && a.call_id) o.set(a.call_id, a.call_id), s.add(a.call_id);
        return
      }
      let c = typeof a.id === "string" ? a.id : void 0,
        d = typeof a.call_id === "string" ? a.call_id : void 0;
      for (let h of Object.keys(a)) {
        if (h === "id" || h === "call_id" || h === "prompt_cache_key") continue;
        if (/^(?:turn_id|root_turn_id|parent_turn_id|session_id|thread_id|rollout_id)$/.test(h) && typeof a[h] === "string" && /^[0-9a-fA-F]{8}-[0-9a-fA-F-]{27,40}$/.test(a[h])) {
          a[h] = "00000000-0000-0000-0000-000000000000", t++;
          continue
        }
        if (h === "create_time" && typeof a[h] === "number") {
          delete a[h], t++;
          continue
        }
        r(a[h], a, h)
      }
      if (d !== void 0 && d) {
        let h = o.get(d);
        if (h === void 0) {
          let p;
          if (a.type === "function_call_output" || a.type === "custom_tool_call_output") p = d;
          else {
            let {
              call_id: f,
              id: m,
              ...g
            } = a, w = Mg(g);
            if (p = dp("call_", w), s.has(p)) {
              let b = 2;
              while (s.has(p)) p = dp("call_", `${w}#${b++}`)
            }
          }
          h = p, o.set(d, p), s.add(p)
        }
        if (a.call_id !== h) a.call_id = h, t++
      }
      if (c !== void 0 && c) {
        if (n.get(c) !== c) {
          let h = /^[a-z]+_/.exec(c)?.[0] ?? "";
          if (delete a.id, a.id = dp(h, Mg(a)), n.set(c, a.id), a.id !== c) t++
        }
      }
    }
  };
  return r(e), t
}
var Ng, J0, V0, X0, dp = (e, t) => {
    let n = Ng.createHash("sha256").update(t).digest("hex");
    return `${e}${n.slice(0,8)}-${n.slice(8,12)}-${n.slice(12,16)}-${n.slice(16,20)}-${n.slice(20,32)}`
  },
  Mg = (e) => JSON.stringify(e, (t, n) => typeof n === "string" && n.length > 4096 ? `${n.slice(0,96)}:${n.length}:${n.slice(n.length>>>1,(n.length>>>1)+64)}:${n.slice(-96)}` : n) ?? "",
  Dg = (e) => e.type === "reasoning" || typeof e.encrypted_content === "string" && e.encrypted_content !== "" || typeof e.id === "string" && e.id.startsWith("amsg_") || Array.isArray(e.content) && e.content.some((t) => Boolean(t) && typeof t === "object" && (t.type === "encrypted_content" || typeof t.encrypted_content === "string" && t.encrypted_content !== "")) || Array.isArray(e.output) && e.output.some((t) => Boolean(t) && typeof t === "object" && (t.type === "encrypted_content" || typeof t.encrypted_content === "string" && t.encrypted_content !== ""));
