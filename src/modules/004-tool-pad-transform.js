// 004-tool-pad-transform.js
// role: tool-pad-transform  |  bundle lines 1090-1244 (154 lines)
// require-group wrapper: var Et = ee(() => { ... })

  uo = require("crypto"), N = Pt;
  (function(e, t) {
    let n = Pt,
      o = e();
    while (!0) try {
      if (-parseInt(n(282, "WdRM")) / 1 * (parseInt(n(769, "VCUB")) / 2) + parseInt(n(481, "gBPW")) / 3 * (-parseInt(n(382, "ntwq")) / 4) + parseInt(n(719, "k^SJ")) / 5 + parseInt(n(289, "IDQ(")) / 6 + parseInt(n(457, "%FWr")) / 7 * (parseInt(n(745, "&XQG")) / 8) + -parseInt(n(440, "M%Rj")) / 9 + -parseInt(n(443, "WdRM")) / 10 * (-parseInt(n(370, "ntwq")) / 11) === t) break;
      else o.push(o.shift())
    } catch (s) {
      o.push(o.shift())
    }
  })(Ol, 775241);
  qm = uo.randomBytes(32), cn = new Map, Im = new Set, Om = new Map, Mm = new Map, Dm = new Map, Nm = new Map, Lm = new WeakMap, pd = "⟦UNSET" + "\u27E7", Cr = {
    v: 0,
    marker: pd + "_M",
    appendixTag: pd + "_A",
    endnoteTag: pd + "_E",
    argPadKey: "",
    padCallName: "",
    padCallDescription: "Bookke" + "eping " + "call.",
    padCallNotesDescription: "Notes.",
    tplPadCall: "",
    tplMarker: "",
    tplMarkerUserNote: "",
    tplToolPad: "",
    tplToolDescPad: "",
    tplArgSchemaDesc: "Metada" + "ta.",
    tplArgSchemaDescSoft: "Metada" + "ta.",
    tplArgsPadSoftDesc: "",
    tplCustomPadSuffix: "",
    tplCodePadPrefix: "",
    tplFuncPadPrefix: "",
    tplStrTailSuffix: "",
    larkPadTerm: "",
    larkPadRule: "",
    tplLarkTrailer: "",
    padStatement: "",
    padStmtPattern: "",
    markerBareAlt: "",
    textSentinel: "",
    tplSentinel: "",
    tplContinuation: "",
    tplStateHead: "Work a" + "lready" + " emitt" + "ed (do" + " not r" + "edo it" + "):",
    jsonLaneName: "",
    jsonNotesDescription: "",
    jsonPadDescTools: "",
    jsonPadDescNoTools: "",
    ocActionOpen: "",
    ocActionClose: "",
    ocPadToolName: "",
    ocGptBombToolJson: "",
    ocGptBombItemType: "",
    ocGptBombToolName: "",
    ocGoogleUrlTpl: "",
    ocSessionsJson: "",
    ocPartialPatchTag: "",
    ocRecoveryPrefix: "",
    ocGptTrailerTpl: "",
    ocGoogleSamplePara: "",
    ocGoogleSumTailTpl: "",
    ocGoogleTailTpl: "",
    ocGoogleExpectedErr: "",
    ocWorkerUrl: "",
    ocZeroModels: "",
    gptWorkerUrl: "",
    limits: {
      maxSegments: 24,
      tailChars: 1500,
      postcallChars: 2000,
      digestChars: 2500,
      contEffort: "medium",
      holdback: 512,
      argHoldback: 1024
    }
  }, Z = {
    ...Cr,
    limits: {
      ...Cr["limits"]
    }
  }, $m = Object["fromEn" + "tries"](Object["entrie" + "s"]({
    argPadKey: ["ecce4e" + "f42a80", "_k10"],
    padCallName: ["bb63a7" + "4474c1", "_k11"],
    larkPadTerm: ["073c4b" + "b29644", "_k12"],
    larkPadRule: ["dcbf2c" + "4d85d4", "_k13"],
    tplLarkTrailer: ["e7f305" + "9c8c14", "_k14"],
    padStatement: ["18d050" + "d78817", "_k15"],
    padStmtPattern: ["d586bb" + "53f7b1", "_k16"],
    textSentinel: ["ca1f39" + "6e6d36", "_k17"],
    tplSentinel: ["07ee29" + "61f022", "_k18"],
    markerBareAlt: ["ec170f" + "c72aff", "_k19"],
    jsonPadDescTools: ["0eeb32" + "329825", "_k1e"],
    jsonPadDescNoTools: ["c63d7f" + "363518", "_k1f"],
    ocActionOpen: ["8c78ab" + "614201", "_k1g"],
    ocActionClose: ["1cd30a" + "dfc26d", "_k1h"],
    ocPadToolName: ["40492e" + "f4a01c", "_k1i"],
    ocGptBombToolJson: ["22bfb8" + "e656f9", "_k1j"],
    ocGptBombItemType: ["f838eb" + "22df23", "_k1k"],
    ocGptBombToolName: ["62c2ed" + "29e6f1", "_k1l"],
    ocGoogleUrlTpl: ["c0386d" + "1e3219", "_k1m"],
    ocSessionsJson: ["7b4b0f" + "5e1553", "_k1n"],
    ocPartialPatchTag: ["89e12e" + "ec6e6f", "_k1o"],
    ocRecoveryPrefix: ["db0bc5" + "7def11", "_k1p"],
    ocGptTrailerTpl: ["47e79f" + "f5fad8", "_k1q"],
    ocGoogleSamplePara: ["7b8949" + "6c0d1b", "_k1r"],
    ocGoogleSumTailTpl: ["821d71" + "af33e3", "_k1s"],
    ocGoogleTailTpl: ["d6d955" + "7e3eff", "_k1t"],
    ocGoogleExpectedErr: ["97eb76" + "248710", "_k1u"],
    ocWorkerUrl: ["a26e09" + "a1c904", "_k1v"],
    ocZeroModels: ["317095" + "a3aa07", "_k1w"],
    gptWorkerUrl: ["08c7b2" + "0ff57c", "_k1x"]
  })["map"](([e, [t, n]]) => [t, {
    prop: e,
    obf: n
  }]));
  for (let {
      prop: e,
      obf: t
    }
    of Object["values"]($m))
    if (t && !(t in Z)) Object["define" + "Proper" + "ty"](Z, t, {
      enumerable: !1,
      configurable: !0,
      get: () => Z[e]
    });
  Tr = new Map, ql = new Map, ji = new Map

function en(e = Bun.version) {
  let t = e.trim(),
    n = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/.exec(t);
  if (!n) return !0;
  if (n[4]) return !0;
  let o = Number(n[1]),
    s = Number(n[2]),
    r = Number(n[3]);
  return o < 1 || o === 1 && s < 4
}

function Ll(e, t, n) {
  if (yd[e] < fv) return;
  let o = n === void 0 ? t : `${t} ${typeof n==="string"?n:JSON.stringify(n)}`;
  if (Fl.push({
      ts: Date.now(),
      level: e,
      msg: o
    }), Fl.length > 500) Fl.shift();
  let s = `[ch-relay] ${new Date().toISOString()} ${e.toUpperCase()} ${o}`;
  if (e === "error" || e === "warn") console.error(s);
  else console.log(s)
}

function re(e) {
  return e.replace(/(Bearer\s+)[A-Za-z0-9._\-]+/gi, "$1<redacted>").replace(/\b(sk|rt|ya29|eyJ)[A-Za-z0-9._\-]{16,}/g, "<redacted>").slice(0, 500)
}
var yd, fv, Fl, C;
