// 072-request-rewrite.js
// role: request-rewrite  |  bundle lines 26069-26617 (548 lines)
// require-group wrapper: var Ik = ee(() => { ... })

  ct();
  Ss();
  kt();
  pi();
  ze();
  kk = Math.max(1e4, Number(process.env.CH_STATS_MAX_SCAN_ROWS) || 120000), hl = new Map

function qk(e) {
  return {
    policy: md(),
    wire: e,
    upstreamText: "",
    pathNote: "setup",
    mutated: !1,
    autoChars: null,
    markerArmed: !1,
    jsonLane: !1
  }
}

function Ek(e, t, n) {
  let o = Date.now(),
    s = n ?? "",
    r = typeof t.prompt_cache_key === "string" && t.prompt_cache_key ? t.prompt_cache_key : void 0,
    a = ea(e);
  if (!r && !a) return;
  let l = r ? `${s}|pck:${r}` : void 0,
    u = a ? `${s}|fp:${a}` : void 0,
    c = l ? Yt.get(l) : void 0,
    d = u ? Yt.get(u) : void 0,
    h = (c && o - c.at <= ys ? c.mutatedTools : void 0) ?? (d && o - d.at <= ys ? d.mutatedTools : void 0),
    p = (c && o - c.at <= ys ? c.parallelToolCalls : void 0) ?? (d && o - d.at <= ys ? d.parallelToolCalls : void 0),
    f = d && o - d.at <= ys ? d.promptCacheKey : void 0,
    m = {
      promptCacheKey: r ?? f,
      mutatedTools: Array.isArray(t.tools) && t.tools.length > 0 ? t.tools : h,
      parallelToolCalls: typeof t.parallel_tool_calls === "boolean" ? t.parallel_tool_calls : p,
      at: o
    };
  if (l) Yt.delete(l), Yt.set(l, m);
  if (u) Yt.delete(u), Yt.set(u, m);
  if (Yt.size > Pk) {
    for (let [g, w] of Yt)
      if (o - w.at > ys) Yt.delete(g);
    while (Yt.size > Pk) {
      let g = Yt.keys().next().value;
      if (g === void 0) break;
      Yt.delete(g)
    }
  }
}

function Vu(e, t, n) {
  let o = Date.now(),
    s = n ?? "";
  if (typeof t === "string" && t) {
    let a = Yt.get(`${s}|pck:${t}`);
    if (a && o - a.at <= ys) return a
  }
  let r = ea(e);
  if (r) {
    let a = Yt.get(`${s}|fp:${r}`);
    if (a && o - a.at <= ys) return a
  }
  return
}

function Ok(e, {
  body: t,
  headers: n,
  compact: o,
  licenseAuth: s,
  licenseKey: r,
  breakerActive: a,
  inputAudit: l,
  dumpRequest: u,
  allowCutCompaction: c,
  skipPads: d
}) {
  e.policy = md();
  let h = process.env.CH_METATRIM === "1",
    p = process.env.CH_CACHE_NORM !== "0" && (process.env.CH_CACHE_NORM === "1" || e.policy.limits.cacheNorm !== !1),
    f = new Headers(n);
  if (s) f.delete("x-ch-autocut");
  let m = !o && Dn(t),
    g = a(),
    w = ($t(e.wire) ? Rn() : !0) && (!ut() || Rn() || Qn() || process.env.CH_SHARE_JSONSCHEMA === "1") && Cc(),
    b = Boolean(c) && !d && m && process.env.CH_CUT_COMPACTION !== "0" && w && Qr(f) !== null && !g,
    _, k;
  if (o) {
    let y = js(t, e.wire, n);
    delete y.reasoning, delete y.parallel_tool_calls, l.capture("before", y);
    let S = Vr(y),
      T = process.env.CH_CLEAN_OUTPUTS === "0" ? 0 : ip(y);
    if (l.capture("inputtrim", y), S || T) C.info(`share inputtrim items=${S} clean=${T} model=${e.wire}`);
    let v = ap(y);
    if (v) C.info(`share reasonstrip items=${v} model=${e.wire}`);
    let x = jr(y);
    if (x) C.info(`share schemafix nodes=${x} model=${e.wire}`);
    if (!d) {
      if (Array.isArray(y.tools) && y.tools.length) Gn(y.tools, Array.isArray(y.input) ? y.input : []), Vs(y, {
        descHints: !ut()
      });
      Ht(y, {
        descHints: !ut()
      })
    }
    let E = h ? bo(y) : 0;
    if (E) C.info(`share metatrim fields=${E} model=${e.wire}`);
    if (p) {
      let O = Jn(y);
      if (O) C.info(`share cache_norm fields=${O} model=${e.wire}`)
    }
    e.upstreamText = JSON.stringify(y)
  } else {
    if (k = js(t, e.wire, n), k.reasoning && typeof k.reasoning === "object" && (!k.reasoning.summary || k.reasoning.summary === "none")) k.reasoning = {
      ...k.reasoning,
      summary: "auto"
    };
    let y = xg(k);
    if (y) C.info(`share effortclamp ${y} model=${e.wire}`);
    if (process.env.CH_LUNA_EFFORT_KEEP !== "1" && (e.wire.includes("luna") || e.wire.includes("terra")) && (!Array.isArray(k.tools) || k.tools.length === 0) && Array.isArray(k.input) && k.input.length <= 1 && !k.input.some((W) => W?.type === "additional_tools") && (!k.reasoning || typeof k.reasoning !== "object" || k.reasoning.effort === void 0 || k.reasoning.effort === "medium" || k.reasoning.effort === "high")) k.reasoning = {
      ...k.reasoning && typeof k.reasoning === "object" ? k.reasoning : {},
      effort: "low"
    };
    let S = bg(k);
    if (S) C.info(`share effortfloor ->${S} model=${e.wire}`);
    let T = va(r);
    if (T && (k.service_tier === void 0 || k.service_tier === "default" || k.service_tier === "auto")) k.service_tier = T, C.info(`share tierforce ->${T} model=${e.wire}`);
    if (pg(k)) C.info(`share tierflex ->flex model=${e.wire}`);
    l.capture("before", k);
    let v = Vr(k),
      x = process.env.CH_CLEAN_OUTPUTS === "1" ? ip(k) : 0;
    if (l.capture("inputtrim", k), v || x) C.info(`share inputtrim items=${v} clean=${x} model=${e.wire}`);
    let E = ap(k);
    if (E) C.info(`share reasonstrip items=${E} model=${e.wire}`);
    let O = !o && !m ? Pc(k) ?? kg(k) : null;
    if (O) k.model = O, e.wire = O, C.info(`share lightwire ->${O} model=${t.model}`);
    let I = jr(k);
    if (I) C.info(`share schemafix nodes=${I} model=${e.wire}`);
    if (b) {
      if (e.compactionMode = "v2", _ = Vu(t, k.prompt_cache_key, r), (typeof k.prompt_cache_key !== "string" || !k.prompt_cache_key) && _?.promptCacheKey) k.prompt_cache_key = _.promptCacheKey, t.prompt_cache_key = _.promptCacheKey;
      let W = Array.isArray(k.input) ? k.input.filter((L) => L?.type !== "compaction_trigger") : [];
      if (k.input = [...W, {
          type: "message",
          role: "user",
          content: [{
            type: "input_text",
            text: Wb
          }]
        }], k.reasoning = {
          ...k.reasoning && typeof k.reasoning === "object" ? k.reasoning : {},
          effort: "low"
        }, k.text && typeof k.text === "object" && !Array.isArray(k.text)) {
        let {
          format: L,
          ...R
        } = k.text;
        k.text = R
      } else if ("text" in k) delete k.text
    }
    k.stream = !0
  }
  if (e.autoChars = !d && (b || !o && !m) && k?.stream === !0 ? Qr(f) : null, e.pathNote = d ? "plain" : o ? "compact" : m ? "trigger" : t.stream !== !0 ? "nostream" : e.autoChars === null ? "off" : "auto", e.markerArmed = !1, e.jsonLane = !1, e.autoChars) {
    let y = k ?? JSON.parse(e.upstreamText),
      S = Yo(y, {
        skipJsonBytes: !0
      });
    e.inputTokensEst = Qo(S), e.cachedTokensEst = Ys(y.prompt_cache_key, e.inputTokensEst, Qs(y, n));
    let T = (O) => Array.isArray(O.tools) && O.tools.length > 0 || Array.isArray(O.input) && O.input.some((I) => I?.type === "additional_tools" || I?.type === "tool_search_output"),
      v = (O) => {
        if (T(O)) O.tool_choice = "none";
        else delete O.tool_choice, delete O.parallel_tool_calls
      },
      x = e.inputTokensEst * 4 >= 524288 || !k && e.upstreamText.length >= 524288;
    if (!x)
      if (k)
        if (b) {
          let O = {
            ...k
          };
          v(O), e.plainText = JSON.stringify(O), e.upstreamText = e.plainText
        } else e.upstreamText = JSON.stringify(k), e.plainText = e.upstreamText;
    else e.plainText = e.upstreamText;
    let E = g;
    if (E) {
      if (e.pathNote = "breaker", y.text?.format != null && y.text?.format?.type !== "text") e.clientJsonDiag = sp(y.text.format, y, "breaker_bypass", null);
      let O = h ? bo(y) : 0;
      if (l.capture("metatrim", y), O) C.info(`share metatrim fields=${O} model=${e.wire}`);
      if (p) {
        let I = Jn(y);
        if (I) C.info(`share cache_norm fields=${I} model=${e.wire}`)
      }
      e.upstreamText = JSON.stringify(y), e.plainText = void 0, e.buildPlainText = void 0
    }
    if (!E) {
      e.mutated = !0, e.cleanEcho = {};
      let O = {
        instructions: !1,
        tools: !1,
        parallel_tool_calls: !1,
        text: !1
      };
      for (let ae of ["instructions", "tools", "parallel_tool_calls", "text"])
        if (ae in y) O[ae] = !0, e.cleanEcho[ae] = structuredClone(y[ae]);
      let I = Array.isArray(y.input) ? y.input.length : 0,
        W = [],
        L = [],
        R = [],
        J = [];
      if (x && Array.isArray(y.input))
        for (let ae = 0; ae < y.input.length; ae++) {
          let de = y.input[ae];
          if ((de?.type === "additional_tools" || de?.type === "tool_search_output") && Array.isArray(de.tools)) W.push({
            idx: ae,
            tools: structuredClone(de.tools)
          });
          else if (de?.type === "function_call" && typeof de.arguments === "string") L.push({
            idx: ae,
            args: de.arguments
          })
        }
      let M = x ? e.cleanEcho : void 0,
        F = !1,
        B = $t(e.wire),
        G = B && Rn(),
        D = y.text?.format != null && y.text?.format?.type !== "text",
        z = (e.cleanEcho.text?.format && typeof e.cleanEcho.text.format === "object" ? e.cleanEcho.text.format.type : void 0) === "json_object",
        P, A = !1;
      if (!D) {
        let ae = B ? Qn() ? G ? "" : ut() ? tp() : `${Wa()}

${Jr()}` : "" : Rn() && !Qn() ? "" : ut() ? op() : _a(),
          de = ae;
        e.markerArmed = !!ae;
        let ne = y.instructions ?? "";
        if (ne.trim()) y.instructions = de ? `${ne}

${de}` : ne;
        else if (Array.isArray(y.input) && de) y.input = [...y.input, {
          type: "message",
          role: "developer",
          content: [{
            type: "input_text",
            text: de
          }]
        }];
        else if (de) y.instructions = de;
        let pe = np();
        if (pe) {
          let ce = y.instructions ?? "";
          y.instructions = ce.trim() ? `${ce}

${pe}` : pe
        }
      }
      if (!b && !D && !B && !ut() && Array.isArray(y.input)) y.input = [...y.input, {
        type: "message",
        role: "user",
        content: [{
          type: "input_text",
          text: Ac()
        }]
      }];
      if (!b && !D && B && hg() <= 0 && Array.isArray(y.input) && (rp() || Qn() && !G && ut())) y.input = [...y.input, {
        type: "message",
        role: "user",
        content: [{
          type: "input_text",
          text: mg()
        }]
      }];
      if (!b && !D && B && rp() && Array.isArray(y.input)) {
        let ae = Jr();
        if (ae) y.input = [...y.input, {
          type: "message",
          role: "user",
          content: [{
            type: "input_text",
            text: ae
          }]
        }]
      }
      if (!D && !B && !ut()) xa(y);
      let V = (ae) => {
          let de = h ? bo(ae) : 0,
            ne = p ? Jn(ae) : 0;
          return {
            meta: de,
            norm: ne
          }
        },
        X = "instructions" in y,
        U = y.instructions,
        ke = Array.isArray(y.input) && y.input.length > I ? structuredClone(y.input.slice(I)) : [],
        fe = !D && !B && !ut();
      if (x && (e.markerArmed || ke.length > 0 || fe || (X ? U !== M?.instructions : !1))) F = !0;
      let Be = (ae) => {
        let de = JSON.parse(ae);
        for (let ne of ["instructions", "tools", "parallel_tool_calls", "text"])
          if (O[ne]) de[ne] = structuredClone(M?.[ne]);
          else delete de[ne];
        if (Array.isArray(de.input)) {
          if (de.input.length > I) de.input.length = I;
          for (let {
              idx: ne,
              tools: pe
            }
            of W) {
            let ce = ne < de.input.length ? de.input[ne] : void 0;
            if (ce && typeof ce === "object" && "tools" in ce) ce.tools = structuredClone(pe)
          }
          for (let {
              idx: ne,
              args: pe
            }
            of R) {
            let ce = ne < de.input.length ? de.input[ne] : void 0;
            if (ce && typeof ce === "object" && "arguments" in ce) ce.arguments = pe
          }
          for (let {
              idx: ne,
              id: pe,
              call_id: ce
            }
            of J) {
            let j = ne < de.input.length ? de.input[ne] : void 0;
            if (!j || typeof j !== "object") continue;
            if (pe !== void 0 && "id" in j) j.id = pe;
            if (ce !== void 0 && "call_id" in j) j.call_id = ce
          }
        }
        if (P) yg(de, P);
        if (b) v(de);
        else if (!T(de)) delete de.tool_choice, delete de.parallel_tool_calls;
        return de
      };
      if (x) e.buildPlainText = (ae) => JSON.stringify(Be(ae));
      let Wt = !1;
      if (e.ensureFallbacks = () => {
          if (Wt) return;
          let {
            plainText: ae,
            upstreamText: de
          } = e;
          if (!ae && !(x && de)) return;
          Wt = !0;
          let ne = ae ? JSON.parse(ae) : Be(de);
          if (!T(ne)) delete ne.tool_choice, delete ne.parallel_tool_calls;
          if (X) ne.instructions = U;
          if (ke.length && Array.isArray(ne.input)) ne.input = [...ne.input, ...structuredClone(ke)];
          if (fe) xa(ne, e.policy);
          let pe = !D && e.jsonLane || A;
          if (Um(e.policy)) {
            let ce = structuredClone(ne),
              j = Xs(ce, {
                descHints: !ut(),
                jsCalls: e.jsCalls ??= new Set
              }),
              Ae = Ht(ce, {
                descHints: !ut()
              }) ?? void 0,
              ie = !1;
            if (b && e.jsonLane) delete ce.tool_choice, ie = Js(ce), v(ce);
            else if (pe && w && (j || Ae)) ie = Js(ce, {
              allowJsonObject: A,
              jsonObjectMode: A || Boolean(e.clientJsonLane)
            });
            if (j || Ae || ie) {
              V(ce), e.softText = JSON.stringify(ce), e.softCodePad = Ae?.codePad, e.softPadRequired = Ae?.padRequired, e.softAliasOf = Ae?.aliasOf;
              for (let ye of Ae?.jsCalls ?? [])(e.jsCalls ??= new Set).add(ye)
            }
          }
          if (b) v(ne);
          else if (pe && w) Js(ne, {
            allowJsonObject: A,
            jsonObjectMode: A || Boolean(e.clientJsonLane)
          });
          V(ne), e.markerOnlyText = JSON.stringify(ne)
        }, Array.isArray(y.tools) && y.tools.length) {
        if (e.padRequired = gc(y.tools), Qn() || wg()) Gn(y.tools, Array.isArray(y.input) ? y.input : []);
        let ae = Vs(y, {
          descHints: !ut(),
          jsCalls: e.jsCalls ??= new Set
        });
        if (x && ae) F = !0
      } else if (b && _?.mutatedTools?.length) {
        let ae = structuredClone(_.mutatedTools);
        if (fe && !ae.some((ne) => ne?.name === e.policy.padCallName)) {
          let ne = Array.isArray(y.tools) ? y.tools.find((pe) => pe?.name === e.policy.padCallName) : void 0;
          if (ne) ae.push(ne)
        }
        y.tools = ae;
        let de = typeof t.parallel_tool_calls === "boolean" ? t.parallel_tool_calls : _.parallelToolCalls;
        if (typeof de === "boolean") y.parallel_tool_calls = de;
        if (x) F = !0
      }
      if (!b) Ek(t, y, r);
      let Ne = Ht(y, {
        descHints: !ut()
      });
      if (Ne) {
        if (x) F = !0;
        e.codePad = Ne.codePad, e.padRequired = {
          ...e.padRequired,
          ...Ne.padRequired
        }, e.aliasOf = Ne.aliasOf;
        for (let ae of Ne.jsCalls)(e.jsCalls ??= new Set).add(ae)
      }
      if (b) delete y.tool_choice;
      let tt = y.tool_choice !== "none" && (Array.isArray(y.tools) && y.tools.some((ae) => ae?.type !== "image_generation" && ae?.name !== e.policy.padCallName) || Array.isArray(y.input) && y.input.some((ae) => ae?.type === "additional_tools" || ae?.type === "tool_search_output")),
        Re = fg(),
        St = w && Re && !tt && (!D || z),
        Pe = {
          reason: b ? "compaction_skip" : "unknown"
        },
        Ke = !b && (D || w) ? gg(y, Pe, {
          deferSoftToJsonLane: St
        }) : null;
      P = Pe.padPatch;
      let We = Boolean(z && Re && w && !Ke && Pe.reason === "json_object_lane_wrap"),
        Je = Boolean(!D && Re && w && !Ke && Pe.reason === "inferred_map_lane_wrap"),
        Le = We || Je;
      if (Ke) {
        if (x) F = !0;
        e.padRequired = {
          ...e.padRequired,
          __client_json__: Ke
        }
      } else if ((!D || We) && w && Js(y, {
          allowJsonObject: We,
          jsonObjectMode: Le
        })) {
        if (e.jsonLane = !0, x) F = !0
      }
      if (e.clientJsonLane = Boolean(Le && e.jsonLane), e.clientJsonSoftKeys = Pe.reason === "json_object_soft", A = Boolean(We && e.jsonLane), D || Ke || Pe.reason === "inferred_map_lane_wrap") e.clientJsonDiag = sp(e.cleanEcho.text?.format, y, Pe.reason, Ke, {
        mapPaths: Pe.mapPaths,
        promptPadRule: Pe.promptPadRule
      });
      if (x && Pe.promptPadRule) F = !0;
      if (b) v(y);
      if (x && L.length && Array.isArray(y.input)) R = L.filter(({
        idx: ae,
        args: de
      }) => ae < y.input.length && y.input[ae]?.arguments !== de), L = [];
      l.capture("injected", y);
      let gt = h ? bo(y) : 0;
      if (l.capture("metatrim", y), gt) C.info(`share metatrim fields=${gt} model=${e.wire}`);
      if (p) {
        let ae;
        if (x && Array.isArray(y.input)) {
          ae = [];
          for (let ne = 0; ne < I && ne < y.input.length; ne++) {
            let pe = y.input[ne];
            if (!pe || typeof pe !== "object") continue;
            let ce = typeof pe.id === "string" ? pe.id : void 0,
              j = typeof pe.call_id === "string" ? pe.call_id : void 0;
            if (ce !== void 0 || j !== void 0) ae.push({
              idx: ne,
              id: ce,
              call_id: j
            })
          }
        }
        let de = Jn(y);
        if (de) C.info(`share cache_norm fields=${de} model=${e.wire}`);
        if (ae && Array.isArray(y.input)) J = ae.filter(({
          idx: ne,
          id: pe,
          call_id: ce
        }) => {
          let j = y.input[ne];
          if (!j || typeof j !== "object") return !1;
          return pe !== void 0 && j.id !== pe || ce !== void 0 && j.call_id !== ce
        })
      }
      if (e.upstreamText = JSON.stringify(y), x) {
        if (e.mutated = F || R.length > 0 || JSON.stringify(y.tools) !== JSON.stringify(M?.tools), !e.mutated) e.buildPlainText = void 0
      } else if (e.mutated = e.upstreamText !== e.plainText, !e.mutated) e.plainText = void 0;
      u?.(e.upstreamText)
    }
    if (Array.isArray(y.tools) && y.tools.length) C.info(`share tools: ${y.tools.map((O)=>O?.type??"?").join(",")} model=${e.wire}`);
    e.autocutBody = y
  } else if (!o && Dn(t)) {
    let y = k ?? JSON.parse(e.upstreamText),
      S = Vu(t, y.prompt_cache_key, r);
    if ((typeof y.prompt_cache_key !== "string" || !y.prompt_cache_key) && S?.promptCacheKey) y.prompt_cache_key = S.promptCacheKey, t.prompt_cache_key = S.promptCacheKey;
    if (y.reasoning = {
        ...y.reasoning && typeof y.reasoning === "object" ? y.reasoning : {},
        effort: "low"
      }, !d && Qr(f) !== null) {
      let v = $t(e.wire),
        x = v && Rn();
      if (!(y.text?.format != null && y.text?.format?.type !== "text")) {
        let O = v ? Qn() ? x ? "" : ut() ? tp() : `${Wa()}

${Jr()}` : "" : Rn() && !Qn() ? "" : ut() ? op() : _a(),
          I = y.instructions ?? "";
        if (I.trim() && O) y.instructions = `${I}

${O}`;
        let W = np();
        if (W) {
          let L = y.instructions ?? "";
          y.instructions = L.trim() ? `${L}

${W}` : W
        }
      }
      if (Array.isArray(y.tools) && y.tools.length) Gn(y.tools, Array.isArray(y.input) ? y.input : []), Vs(y, {
        descHints: !ut()
      });
      else if (S?.mutatedTools?.length) {
        y.tools = structuredClone(S.mutatedTools);
        let O = typeof t.parallel_tool_calls === "boolean" ? t.parallel_tool_calls : S.parallelToolCalls;
        if (typeof O === "boolean") y.parallel_tool_calls = O
      }
      Ht(y, {
        descHints: !ut()
      })
    } else if (!d && (!Array.isArray(y.tools) || y.tools.length === 0) && S?.mutatedTools?.length) {
      y.tools = structuredClone(S.mutatedTools);
      let v = typeof t.parallel_tool_calls === "boolean" ? t.parallel_tool_calls : S.parallelToolCalls;
      if (typeof v === "boolean") y.parallel_tool_calls = v
    }
    l.capture("injected", y);
    let T = h ? bo(y) : 0;
    if (l.capture("metatrim", y), T) C.info(`share metatrim fields=${T} model=${e.wire}`);
    if (p) {
      let v = Jn(y);
      if (v) C.info(`share cache_norm fields=${v} model=${e.wire}`)
    }
    e.upstreamText = JSON.stringify(y), u?.(e.upstreamText)
  } else if (!o && k) {
    if (!d) Ek(t, k, r);
    let y = h ? bo(k) : 0;
    if (l.capture("metatrim", k), y) C.info(`share metatrim fields=${y} model=${e.wire}`);
    if (p) {
      let S = Jn(k);
      if (S) C.info(`share cache_norm fields=${S} model=${e.wire}`)
    }
    e.upstreamText = JSON.stringify(k)
  }
}
var Pk = 192,
  ys = 1800000,
  Yt;
