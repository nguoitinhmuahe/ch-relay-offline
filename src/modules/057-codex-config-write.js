// 057-codex-config-write.js
// role: codex-config-write  |  bundle lines 21693-22067 (374 lines)
// require-group wrapper: var sl = ee(() => { ... })

  Jo()

function LS(e) {
  let t = structuredClone(Ab);
  delete t.opencodex_capability_provenance;
  let n = e.reasoningLevels.length ? e.reasoningLevels : ["medium"];
  return Object.assign(t, {
    slug: e.slug,
    display_name: e.displayName,
    description: `Routed via ch-relay \u2192 ${e.provider}.`,
    visibility: e.hidden ? "hide" : "list",
    priority: 10,
    supported_reasoning_levels: n.map((o) => ({
      effort: o,
      description: NS[o] ?? o
    })),
    default_reasoning_level: n.includes(e.defaultReasoning) ? e.defaultReasoning : n[0],
    context_window: e.contextWindow,
    max_context_window: e.contextWindow,
    auto_compact_token_limit: Math.floor(e.contextWindow * 0.9),
    input_modalities: e.inputModalities.length ? e.inputModalities : ["text"],
    comp_hash: "3000"
  }), t
}

function ro(e) {
  let t = e.trim().toLowerCase();
  if (!t || t === nc) return !1;
  let n = t.includes("/") ? t.slice(t.indexOf("/") + 1) : t;
  return /^gpt-/.test(n) || /^kimi-k3(?:$|\.1\b|-)/.test(n) || /^qwen/.test(n) || /^deepseek/.test(n)
}
async function ms() {
  let e = [],
    t = new Map;
  for (let n of Object.keys(Qe)) {
    if (!Ie(n).some((s) => s.enabled)) continue;
    let o = await Qe[n].models().catch(() => []);
    for (let s of o) {
      if (s.slug === nc || !ro(s.slug)) continue;
      let r = s.raw ? structuredClone(s.raw) : LS(s),
        a = vn(String(r.slug)),
        l = Gm(a.provider, a.model);
      if (l) t.set(l, String(r.slug));
      e.push(r)
    }
  }
  return {
    entries: e,
    slugMap: t
  }
}

function Pb(e) {
  return JSON.stringify(e.replace(/\\/g, "/"))
}

function xh(e) {
  let t = e.includes(`\r
`),
    n = e.replace(/\r\n/g, `
`).split(`
`),
    o = `${Ai} = true`,
    s = n.map((d, h) => /^\s*\[desktop\]\s*$/.test(d) ? h : -1).filter((d) => d >= 0),
    r = [];
  if (s.length > 1) {
    let d = s[s.length - 1],
      h = !1;
    for (let p = 0; p < n.length; p++) {
      let f = n[p];
      if (/^\s*\[desktop\]\s*$/.test(f)) {
        if (p !== d) {
          if (r.length > 0 && mr(r[r.length - 1])) r.pop();
          h = !0;
          continue
        }
        h = !1
      } else if (/^\s*\[/.test(f)) h = !1;
      if (h) {
        if (mr(f) && n[p + 1]?.trim().startsWith(Ai)) {
          p++;
          continue
        }
        if (f.trim().startsWith(Ai)) continue
      }
      r.push(f)
    }
  } else r.push(...n);
  let a = (d) => {
      let h = d.join(`
`);
      return t ? h.replace(/\n/g, `\r
`) : h
    },
    l = r.findIndex((d) => /^\s*\[desktop\]\s*$/.test(d));
  if (l >= 0) {
    let d = r.length;
    for (let m = l + 1; m < r.length; m++)
      if (/^\s*\[/.test(r[m])) {
        d = m;
        break
      } let h = (m) => /^\s*show-context-window-usage\s*=/.test(m),
      p = 0,
      f = 0;
    for (let m = l + 1; m < d; m++)
      if (r[m].trim() === o) p++;
      else if (h(r[m])) f++;
    if (p === 1 && f === 0 && r.length === n.length) return e;
    if (p >= 1) {
      let m = [],
        g = !1,
        w = r.slice(l + 1, d).some((b) => b.trimStart().startsWith(`${hs}${Ai} =`));
      for (let b = 0; b < r.length; b++) {
        if (b > l && b < d) {
          if (r[b].trim() === o) {
            if (g) {
              if (m.length > 0 && m[m.length - 1].trim().startsWith("# Managed by ch-relay")) m.pop();
              continue
            }
            g = !0
          } else if (h(r[b])) {
            if (!w) m.push(`${hs}${r[b]}`), w = !0;
            continue
          }
        }
        m.push(r[b])
      }
      return a(m)
    }
    for (let m = l + 1; m < d; m++) {
      let g = r[m],
        w = g.trimStart();
      if (w.startsWith(`${hs}${Ai} =`)) return r.splice(m + 1, 0, so, o), a(r);
      if (w.startsWith(`${Ai} =`)) return r[m] = `${hs}${g}`, r.splice(m + 1, 0, so, o), a(r)
    }
    return r.splice(d, 0, so, o), a(r)
  }
  let u = r.findIndex((d) => /^\s*\[/.test(d)),
    c = u === -1 ? r.length : u;
  return r.splice(c, 0, so, "[desktop]", so, o), a(r)
}

function FS(e) {
  let t = e.split(`
`),
    n = [];
  for (let o = 0; o < t.length; o++) {
    if (mr(t[o])) {
      while (o + 1 < t.length && mr(t[o + 1])) o++;
      o++;
      continue
    }
    if (t[o].startsWith(hs)) {
      n.push(t[o].slice(hs.length));
      continue
    }
    n.push(t[o])
  }
  return n.join(`
`)
}

function qb(e, t, n) {
  let o = e.split(`
`),
    s = [],
    r = !1,
    a = null;
  for (let p = 0; p < o.length; p++) {
    let f = o[p];
    if (/^\s*\[/.test(f) && !(p > 0 && mr(o[p - 1]))) r = !0;
    if (mr(f)) {
      while (p + 1 < o.length && mr(o[p + 1])) p++;
      let m = o[p + 1];
      if (!r && m !== void 0 && /^\s*model\s*=/.test(m)) a = m.trim();
      p++;
      continue
    }
    s.push(f)
  }
  let l = s.findIndex((p) => /^\s*\[/.test(p)),
    u = l === -1 ? s.length : l,
    c = [],
    d = new Set(Ib);
  if (a) d.add("model");
  for (let p of s.slice(0, u)) {
    let f = p.trim();
    if (!f || f.startsWith("#")) {
      c.push(p);
      continue
    }
    let m = p.split("=")[0]?.trim() ?? "",
      w = (c[c.length - 1] ?? "").includes("Auto-injected by opencodex");
    if (Ib.includes(m) || w && m === "experimental_realtime_ws_base_url") {
      if (w) c.pop();
      continue
    }
    if (m && d.has(m)) {
      c.push(`${hs}${p}`);
      continue
    }
    if (m) d.add(m);
    c.push(p)
  }
  let h = [so, `openai_base_url = ${Pb(t)}`, so, `model_catalog_json = ${Pb(n)}`, ...a ? [so, a] : []];
  return xh([...h, ...c, ...s.slice(u)].join(`
`))
}

function Mb(e) {
  let t = e.indexOf(Ob);
  if (t === -1) return e;
  let n = e.indexOf(kh, t);
  if (n === -1) return e;
  let o = n + kh.length;
  return (e.slice(0, t) + e.slice(o)).replace(/\n{3,}/g, `

`)
}

function Db(e) {
  let t = Mb(e).trim(),
    n = Rb.trim();
  if (!n) return t ? `${t}
` : "";
  let o = `${Ob}
${n}
${kh}`;
  return t ? `${o}

${t}
` : `${o}
`
}
async function io(e = !1) {
  try {
    let k = Me.existsSync(Jt) ? Me.readFileSync(Jt, "utf8") : "",
      y = Db(k);
    if (k !== y) Me.mkdirSync(qu.dirname(Jt), {
      recursive: !0
    }), Me.writeFileSync(Jt, y)
  } catch {}
  let t = Me.existsSync(Qt) ? Me.readFileSync(Qt, "utf8") : "",
    n = /model_catalog_json\s*=\s*"([^"]+)"/.exec(t)?.[1],
    o = n ? n.replace(/\\/g, "/").toLowerCase() : "",
    s = Ln.replace(/\\/g, "/").toLowerCase(),
    r = Ln.replace(/\\/g, "/").replace(/ch-relay-catalog\.json$/i, "ch-relay-account-catalog.json").toLowerCase(),
    a = t.includes(so) || t.includes(Eb) || t.includes(hs);
  if (!e) {
    if (!o) {
      if (!a) return
    } else if (o !== s && o !== r) return
  }
  let l = n && (o === s || o === r) ? n : Ln,
    u = ln > 0 ? ln : co || 11500,
    c = t.replace(/\r\n/g, `
`),
    h = !o || !/openai_base_url\s*=\s*"http:\/\/127\.0\.0\.1:\d+\/v1"/.test(c) || /openai_base_url\s*=\s*"http:\/\/127\.0\.0\.1:0\/v1"/.test(c) ? qb(c, `http://127.0.0.1:${u}/v1`, l) : xh(t),
    f = t.includes(`\r
`) ? h.replace(/\r\n/g, `
`).replace(/\n/g, `\r
`) : h;
  if (f !== t) Me.writeFileSync(Qt, f);
  await Promise.resolve().then(() => sl());
  let g = oo().models.filter((k) => ro(String(k.slug))).map((k) => structuredClone(k)),
    w = new Set(g.map((k) => String(k.slug)));
  for (let k of (await ms()).entries) {
    let y = String(k.slug);
    if (!w.has(y) && ro(y)) w.add(y), g.push(k)
  }
  let b = JSON.stringify({
      models: g
    }, null, 2),
    _ = Ln.replace(/ch-relay-catalog\.json$/i, "ch-relay-account-catalog.json");
  for (let k of new Set([Ln, l, ...Me.existsSync(_) ? [_] : []])) {
    if ((Me.existsSync(k) ? Me.readFileSync(k, "utf8") : "") === b) continue;
    Me.mkdirSync(qu.dirname(k), {
      recursive: !0
    }), Me.writeFileSync(k, b)
  }
}

function $S(e, t) {
  let n = e.split(`
`),
    o = n.findIndex((r) => /^\s*\[/.test(r)),
    s = o === -1 ? n.length : o;
  for (let r = 0; r < s; r++) {
    let a = /^(\s*model\s*=\s*")([^"]+)(".*)$/.exec(n[r]);
    if (!a) continue;
    let l = t.get(a[2]);
    if (l) n[r] = `${a[1]}${l}${a[3]}`;
    break
  }
  return n.join(`
`)
}
async function Ou(e) {
  let t = e > 0 ? e : co || 11500,
    {
      entries: n,
      slugMap: o
    } = await ms(),
    s = [],
    r = new Set;
  if (co > 0) {
    await Promise.resolve().then(() => sl());
    for (let f of oo().models) {
      let m = String(f.slug);
      if (!r.has(m) && ro(m)) r.add(m), s.push(structuredClone(f))
    }
  }
  for (let p of n) {
    let f = String(p.slug);
    if (!r.has(f) && ro(f)) r.add(f), s.push(p)
  }
  if (s.length === 0) throw Error("no models: add at least one account first");
  Me.writeFileSync(Ln, JSON.stringify({
    models: s
  }, null, 2));
  let a = Ln.replace(/ch-relay-catalog\.json$/i, "ch-relay-account-catalog.json");
  if (Me.existsSync(a)) Me.writeFileSync(a, JSON.stringify({
    models: s
  }, null, 2));
  let l = null,
    u = "";
  if (Me.existsSync(Qt)) u = Me.readFileSync(Qt, "utf8"), l = `${Qt}.bak-ch-relay-${new Date().toISOString().replace(/[:.]/g,"-")}`, Me.copyFileSync(Qt, l);
  let c = u.includes(`\r
`),
    d = $S(xh(qb(u.replace(/\r\n/g, `
`), `http://127.0.0.1:${t}/v1`, Ln)), o);
  Me.writeFileSync(Qt, c ? d.replace(/\n/g, `\r
`) : d), Me.mkdirSync(qu.dirname(Jt), {
    recursive: !0
  });
  let h = Me.existsSync(Jt) ? Me.readFileSync(Jt, "utf8") : "";
  return Me.writeFileSync(Jt, Db(h)), {
    catalogPath: Ln,
    configPath: Qt,
    agentsPath: Jt,
    models: s.length,
    backup: l
  }
}

function Mu() {
  let e = !1;
  if (Me.existsSync(Qt)) {
    let t = Me.readFileSync(Qt, "utf8"),
      n = t.includes(`\r
`),
      o = FS(t.replace(/\r\n/g, `
`));
    Me.writeFileSync(Qt, n ? o.replace(/\n/g, `\r
`) : o), e = !0
  }
  if (Me.existsSync(Jt)) {
    let t = Me.readFileSync(Jt, "utf8"),
      n = Mb(t);
    if (n !== t) Me.writeFileSync(Jt, n.trim() ? n : "")
  }
  return e
}
var Me, qu, so = "# Managed by ch-relay (undo: ch-relay unsync)",
  Eb = "# Managed by ch-relay remote",
  mr = (e) => {
    let t = e.trim();
    return t === so || t === Eb
  },
  NS, Ib, Ai = "show-context-window-usage",
  hs = "#CHR-OFF# ",
  Ob = "<!-- BEGIN Managed by ch-relay (undo: ch-relay unsync) -->",
  kh = "<!-- END Managed by ch-relay -->";
