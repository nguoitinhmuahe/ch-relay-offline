// 048-policy-verify-apply.js
// role: policy-verify-apply  |  bundle lines 19827-20771 (944 lines)
// require-group wrapper: var Xp = ee(() => { ... })

  Zt();
  ct();
  ze();
  Xn()

function Kt(e, t) {
  e = e - 217;
  let n = fu(),
    o = n[e];
  if (Kt.gTKtEw === void 0) {
    var s = function(u) {
      let d = "",
        h = "";
      for (let p = 0, f, m, g = 0; m = u.charAt(g++); ~m && (f = p % 4 ? f * 64 + m : m, p++ % 4) ? d += String.fromCharCode(255 & f >> (-2 * p & 6)) : 0) m = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(m);
      for (let p = 0, f = d.length; p < f; p++) h += "%" + ("00" + d.charCodeAt(p).toString(16)).slice(-2);
      return decodeURIComponent(h)
    };
    let l = function(u, c) {
      let d = [],
        h = 0,
        p, f = "";
      u = s(u);
      let m;
      for (m = 0; m < 256; m++) d[m] = m;
      for (m = 0; m < 256; m++) h = (h + d[m] + c.charCodeAt(m % c.length)) % 256, p = d[m], d[m] = d[h], d[h] = p;
      m = 0, h = 0;
      for (let g = 0; g < u.length; g++) m = (m + 1) % 256, h = (h + d[m]) % 256, p = d[m], d[m] = d[h], d[h] = p, f += String.fromCharCode(u.charCodeAt(g) ^ d[(d[m] + d[h]) % 256]);
      return f
    };
    Kt.GEJUOT = l, Kt.GJCReO = {}, Kt.gTKtEw = !0
  }
  let r = n[0];
  if (Kt.FbnGYx !== r) Kt.GJCReO = {}, Kt.FbnGYx = r;
  let a = Kt.GJCReO[e];
  if (a === void 0) {
    if (Kt.PGJxSy === void 0) Kt.PGJxSy = !0;
    o = Kt.GEJUOT(o, t), Kt.GJCReO[e] = o
  } else o = a;
  return o
}

function Ot() {
  let e = te;
  if (pt()) return $w[e(807, "Sn1w") + "e"](/\/+$/, "");
  return (process.env.CH_POLICY_URL ?? $w)[e(447, "GOmQ") + "e"](/\/+$/, "")
}

function wu() {
  return {
    dPzqU: function(n) {
      return n()
    }
  } ["dPzqU"](ft)
}

function Hw() {
  let e = te;
  if (Uw) return Uw[e(425, "Sn1w")]();
  if (pt()) return "";
  if (Bw !== null) return Bw;
  return sS
}

function bu(e, t) {
  let n = te,
    o = {
      rDaCs: function(r) {
        return r()
      },
      wQUoP: n(742, "FZgH"),
      ouGRi: n(309, "W&WY"),
      bnmjO: n(694, "8wIf")
    },
    s = o[n(325, "FCp5")](Hw);
  if (!s || !t || typeof t !== o[n(308, "DxjL")]) return !1;
  try {
    return lt.verify(null, Buffer[n(839, "8wIf")](e, o[n(585, "eThB")]), s, Buffer[n(478, "FCp5")](t, o[n(427, "L*I(")]))
  } catch {
    return !1
  }
}

function rS(e, t, n, o, s, r, a, l) {
  let u = te,
    c = {
      ruPWv: function(d, h) {
        return d ?? h
      }
    };
  if (a && l) return u(780, "kkca") + u(576, "s9xO") + e + "|" + t + "|" + n + "|" + c[u(1003, "O$PQ")](o, 0) + "|" + (s ?? 0) + "|" + a + "|" + l + "|" + r;
  return u(603, "L*I(") + u(804, "dM&b") + e + "|" + t + "|" + n + "|" + (o ?? 0) + "|" + (s ?? 0) + "|" + r
}

function iS(e, t, n, o, s) {
  let r = te;
  return lt.createHash(r(879, "UT[I"))[r(421, "s9xO")](e)[r(612, "$Qhp")](r(298, "EGSQ") + r(335, "mtZ[") + r(564, "h^AE") + t + "|" + n + "|" + o + "|" + s)[r(823, "kkca")]()
}

function aS(e, t, n) {
  let o = te,
    s = {
      hRnWZ: function(u) {
        return u()
      },
      dEYII: function(u, c) {
        return u !== c
      },
      CviwT: o(339, "FHuD"),
      Hcrox: o(847, "tDKb"),
      VrWYq: function(u, c, d, h) {
        return u(c, d, h)
      }
    };
  if (s[o(283, "E4KT")](pt) && Fn()) throw Error(o(748, "#q&a") + o(907, "$y*%") + o(682, "MJlZ") + o(246, "G5iS") + o(521, "e3m8"));
  let r;
  if (n) {
    if (s[o(686, "DxjL")](n[o(235, "rML8")], 32)) throw Error(o(476, ")P$r") + o(878, "h^AE") + o(260, "iNGb") + o(952, "96FV") + "y");
    r = n
  } else {
    let u = s[o(283, "E4KT")](Gw);
    if (pt() || !u) throw Error(o(531, "d2zl") + o(232, "FHuD") + o(418, "iNGb") + o(885, "96FV") + o(538, "DxjL") + o(769, "G5iS") + "ed");
    r = lt.createHash(s[o(346, "L*I(")])[o(901, "E4KT")](u + "|" + e)[o(750, "rML8")]()
  }
  let a = Buffer[o(774, "FZgH")](t, s[o(951, "EGSQ")]),
    l = s[o(611, "iNGb")](lt.createDecipheriv, o(490, "rML8") + o(654, "L*I("), r, a[o(717, "q!n8") + "ay"](0, 12));
  return l[o(796, "kkca") + o(284, "DxjL")](a[o(236, "FHuD") + "ay"](a[o(621, "EGSQ")] - 16)), JSON[o(329, "Dntm")](Buffer[o(873, "O$PQ")]([l[o(711, "96FV")](a[o(650, "]6OZ") + "ay"](12, a[o(274, "G5iS")] - 16)), l[o(680, "O$PQ")]()])[o(424, "q!n8") + "ng"](o(265, "x*9z")))
}

function Kw(e) {
  let t = te,
    n = {
      zSkQz: function(o) {
        return o()
      },
      RMqUX: function(o) {
        return o()
      }
    };
  if (pt()) return lt.createHash(t(874, "A5N2"))[t(899, "UT[I")](t(640, "O$PQ") + t(849, "W&WY") + t(545, "fdB1") + e + ":" + n[t(218, "dM&b")](Ut) + ":" + n[t(551, "96FV")](Hw))[t(750, "rML8")]();
  return lt.createHash(t(801, "lgmT"))[t(836, "rML8")](t(798, "$Qhp") + t(416, "eThB") + t(577, "APS$") + e + ":" + Ut())[t(454, ")P$r")]()
}

function ku() {
  let e = te,
    t = {
      ZTPzr: function(n, o, s) {
        return n(o, s)
      },
      eVdfL: function(n) {
        return n()
      }
    };
  try {
    t[e(440, "cLtd")](_t.rmSync, t[e(326, "rML8")](hu), {
      force: !0
    })
  } catch {}
}

function lS() {
  let e = te,
    t = {
      rqzpa: function(n, o, s, r) {
        return n(o, s, r)
      },
      zaTqA: e(224, "tDKb") + e(883, "E4KT") + e(556, "A5N2") + e(314, "dM&b") + e(665, "8wIf") + e(217, "dM&b"),
      JuUOc: e(828, "E4KT") + e(288, "GOmQ") + e(985, "fdB1"),
      zserN: function(n, o) {
        return n(o)
      }
    };
  try {
    if (process[e(509, "O$PQ") + "rm"] === e(468, "q!n8")) {
      let n = t[e(977, "L*I(")](nh.spawnSync, e(372, "E4KT"), [e(1005, "(v*D"), t[e(720, "xiv3")], "/v", e(991, "JG^D") + e(651, "GOmQ")], {
          timeout: 5000
        }),
        o = /MachineGuid\s+REG_SZ\s+([0-9a-f-]+)/i [e(315, "$y*%")](n[e(238, "DpLK")]?.[e(607, "h^AE") + "ng"]() ?? "");
      return o ? e(229, "G5iS") + o[1][e(264, "L*I(") + e(700, "96FV")]() : null
    }
    if (process[e(943, "rML8") + "rm"] === e(561, "dM&b")) {
      let n = nh.spawnSync(e(738, "kkca"), [e(743, "tDKb"), "-c", e(362, "s9xO") + e(419, "q!n8") + e(550, "rML8") + e(547, "tDKb")], {
          timeout: 5000
        }),
        o = /"IOPlatformUUID"\s*=\s*"([0-9A-F-]+)"/i [e(657, "iNGb")](n[e(961, "96FV")]?.[e(424, "q!n8") + "ng"]() ?? "");
      return o ? e(895, "0xD5") + o[1][e(739, "q!n8") + e(583, "rML8")]() : null
    }
    for (let n of [t[e(352, "7HuV")], e(762, "APS$") + e(638, "d2zl") + e(698, "eThB") + e(382, "q!n8")])
      if (t[e(553, "cLtd")](_t.existsSync, n)) {
        let o = _t.readFileSync(n, e(309, "W&WY"))[e(410, "iNGb")]();
        if (o) return e(773, "FCp5") + o
      }
  } catch {}
  return null
}

function Ut() {
  let e = te,
    t = {
      dVNyr: function(s, r, a) {
        return s(r, a)
      },
      GcOUM: e(240, "$y*%"),
      hdypk: function(s, r) {
        return s(r)
      },
      Ffuit: e(614, "(v*D"),
      HLTEW: function(s) {
        return s()
      },
      ydSId: function(s) {
        return s()
      },
      MGbym: function(s, r, a) {
        return s(r, a)
      },
      qbClC: function(s, r) {
        return s + r
      }
    };
  if (eh) return eh;
  let n = t[e(256, "mtZ[")](lS),
    o = n ? t[e(818, "JG^D")](lt.createHash, e(779, "Sn1w"))[e(510, "]6OZ")](e(816, "v*fm") + "|" + n)[e(824, "FZgH")](t[e(645, "7HuV")])[e(835, "kkca")](0, 24) : (() => {
      let s = e;
      try {
        if (_t.existsSync(Zp())) {
          let r = t[s(357, "L*I(")](_t.readFileSync, Zp(), t[s(254, "q!n8")])[s(705, "L*I(")]();
          if (r) return r
        }
      } catch {}
      return t[s(300, "E4KT")](lt.randomBytes, 12)[s(449, "MJlZ") + "ng"](t[s(609, "q!n8")])
    })();
  try {
    t[e(783, "EGSQ")](_t.mkdirSync, t[e(330, "A5N2")](Xa), {
      recursive: !0
    }), t[e(765, "DpLK")](_t.writeFileSync, Zp(), t[e(392, "DxjL")](o, `
`))
  } catch {}
  return eh = o
}

function Qw(e, t) {
  let n = te,
    o = {
      yewey: function(l, u, c) {
        return l(u, c)
      },
      dftOQ: function(l, u) {
        return l === u
      },
      lTnAE: n(786, "APS$")
    },
    s = e + "|" + t,
    r = Yw[n(399, "#q&a")](s),
    a = null;
  try {
    a = o[n(446, "v*fm")](De, n(915, "h^AE") + n(220, "8wIf") + s, null)
  } catch {
    a = null
  }
  return {
    maxV: Math[n(703, "xiv3")](r?.[n(304, "kkca")] ?? 0, o[n(819, "A5N2")](typeof a?.[n(652, "xiv3")], o[n(239, "7HuV")]) ? a[n(663, "96FV")] : 0),
    maxIssuedAt: Math[n(859, "$Qhp")](r?.[n(442, "]6OZ") + n(642, "FCp5")] ?? 0, typeof a?.[n(768, "kkca") + n(838, "(v*D")] === n(483, "]6OZ") ? a[n(817, "#q&a") + n(697, "DxjL")] : 0)
  }
}

function cS(e, t, n, o) {
  let s = te,
    r = e + "|" + t,
    a = Qw(e, t),
    l = {
      maxV: Math[s(616, "DxjL")](a[s(834, "d2zl")], n),
      maxIssuedAt: Math[s(965, "dM&b")](a[s(562, "tDKb") + s(606, "APS$")], o)
    };
  Yw[s(721, "d2zl")](r, l);
  try {
    je(s(286, "UT[I") + s(882, "dT^T") + r, l)
  } catch {}
}

function Jw(e, t, n) {
  let o = te,
    s = {
      kmYsF: function(y) {
        return y()
      },
      RHVLV: o(670, "JG^D"),
      RvCZF: function(y, S) {
        return y !== S
      },
      lrLPy: o(617, "MJlZ"),
      FRwzv: function(y, S) {
        return y !== S
      },
      eojAF: function(y, S) {
        return y < S
      },
      FFYgW: o(566, "APS$") + o(760, "eThB") + o(929, "e3m8") + o(787, "G5iS") + o(980, "UT[I") + o(294, "xiv3") + "ed",
      NWvxJ: function(y, S, T, v, x, E, O, I, W) {
        return y(S, T, v, x, E, O, I, W)
      },
      GvshT: function(y) {
        return y()
      },
      zknlA: function(y, S) {
        return y > S
      },
      CcyUq: o(776, "lgmT") + o(972, "0xD5") + o(712, "w5XP") + o(923, "EGSQ") + o(996, "tDKb") + "re",
      EKcGx: function(y, S) {
        return y - S
      },
      GNgLy: function(y, S, T) {
        return y(S, T)
      },
      fvVcY: function(y, S) {
        return y !== S
      },
      whnvQ: o(892, "FCp5") + o(999, "E4KT") + o(387, "xiv3") + o(391, "rML8") + o(919, "s9xO") + o(852, "Dntm"),
      RwqYB: o(581, "L*I("),
      JjcAK: function(y, S) {
        return y !== S
      },
      HULWD: function(y, S) {
        return y(S)
      },
      hXaBA: o(713, "GOmQ"),
      WGwrV: o(280, "96FV") + o(586, "APS$") + o(361, "#q&a") + o(302, ")P$r") + o(683, "dT^T")
    };
  if (!t || typeof t !== o(496, "FZgH")) throw Error(o(782, "x*9z") + o(572, "L*I(") + o(536, "APS$") + o(345, "Dntm"));
  let r = s[o(632, "8wIf")](Ut);
  if (typeof t[o(482, "8wIf")] !== s[o(219, "dM&b")] || !t[o(544, "]6OZ")] || t[o(962, "MJlZ")] !== r) throw Error(o(323, "O$PQ") + o(443, "E4KT") + o(475, "EGSQ") + o(271, "UT[I"));
  let a = t.v;
  if (s[o(573, "FZgH")](typeof a, s[o(354, "EGSQ")]) || !Number[o(921, ")P$r") + o(821, "0xD5") + "r"](a) || a <= 0) throw Error(o(230, "Dntm") + o(927, "96FV") + o(772, "v*fm") + o(946, "FHuD"));
  let l = t.ct;
  if (typeof l !== o(501, "kkca") || l[o(966, "xiv3")] < 28) throw Error(o(282, "d3zY") + o(572, "L*I(") + o(395, "xiv3") + o(933, "Dntm") + "t");
  let u = t[o(887, "eThB") + "At"];
  if (typeof u !== o(731, "dM&b") || !Number[o(223, "G5iS") + o(870, "MJlZ") + "r"](u) || u <= 0) throw Error(o(735, "$Qhp") + o(423, "JG^D") + o(498, "cLtd") + o(795, ")P$r"));
  let c = t[o(243, "lgmT") + o(788, "dM&b")] ?? null;
  if (s[o(472, "rML8")](c, null) && (typeof c !== o(671, "rML8") || !Number[o(336, "L*I(") + o(322, "cLtd") + "r"](c) || c <= 0 || s[o(922, "FZgH")](c, u))) throw Error(o(559, "E4KT") + o(601, "kkca") + o(967, "dT^T") + o(267, "APS$"));
  let d = t[o(258, "s9xO")];
  if (typeof d !== o(643, "$Qhp") || !d) throw Error(o(244, "FHuD") + o(492, "tDKb") + o(502, "cLtd") + o(436, "cLtd"));
  let h = typeof t[o(227, "7HuV")] === s[o(377, "$y*%")] && t[o(348, "tDKb")] ? t[o(347, "FZgH")] : null,
    p = typeof t[o(620, "0xD5")] === o(894, "d3zY") && t[o(540, "dT^T")] ? t[o(791, "tDKb")] : null;
  if (h && !p || !h && p) throw Error(o(430, "MJlZ") + o(775, ")P$r") + o(519, "JG^D") + o(752, "iNGb") + o(976, "e3m8") + o(673, "dM&b") + o(575, "$y*%"));
  if (n[o(565, "0xD5") + o(950, "96FV")] && p && n[o(524, "DxjL") + o(949, "L*I(")] && h !== n[o(252, "fdB1") + o(367, "FCp5")]) throw Error(o(411, "dT^T") + o(356, "DpLK") + o(405, "cLtd") + o(628, "s9xO") + o(508, "]6OZ"));
  if (!p && (pt() || !s[o(704, "d2zl")](Gw))) throw Error(s[o(248, "A5N2")]);
  let f = s[o(324, "dM&b")](rS, e, r, a, c, u, l, h, p);
  if (!bu(f, d)) throw Error(o(767, "e3m8") + o(407, "A5N2") + o(726, "rML8") + o(826, "d3zY") + o(987, "kkca") + o(491, "0xD5"));
  let m = s[o(484, "w5XP")](ft);
  if (s[o(474, "kkca")](u, m + nS)) throw Error(s[o(930, "8wIf")]);
  if (n[o(259, "96FV") + o(862, "q!n8")] && u < s[o(973, "eThB")](m, oS)) throw Error(o(753, ")P$r") + o(655, "]6OZ") + o(637, "$y*%") + o(563, "mtZ[") + o(993, "UT[I"));
  let g = s[o(570, "x*9z")](Qw, e, r);
  if (a < g[o(278, "w5XP")] || s[o(1001, "APS$")](u, g[o(562, "tDKb") + o(344, "#q&a")])) throw Error(o(914, "eThB") + o(1006, "kkca") + o(580, "FCp5") + o(974, "xiv3"));
  let w = u + tS,
    b = s[o(891, "W&WY")](c, null) ? Math[o(983, "d2zl")](w, c) : w;
  if (m > b || s[o(723, "96FV")](c, null) && s[o(622, "$y*%")](m, c)) throw Error(o(989, "0xD5") + o(837, "Dntm") + o(781, "iNGb") + o(488, "A5N2") + o(342, "MJlZ") + "d");
  let _;
  if (h && p)
    if (n[o(370, "FZgH") + o(997, "s9xO")]) {
      if (!n[o(505, "Sn1w") + o(644, "kkca") + "y"]) throw Error(s[o(714, "dM&b")]);
      let y = lt.createPublicKey({
        key: Buffer[o(516, "#q&a")](p, s[o(904, "s9xO")]),
        format: o(234, "s9xO"),
        type: o(822, "DxjL")
      });
      if (s[o(624, "iNGb")](y[o(913, "iNGb") + o(948, "JG^D") + o(727, "tDKb")], o(441, "tDKb"))) throw Error(o(221, "APS$") + o(389, "FCp5") + o(751, "mtZ[") + o(373, "d2zl") + o(797, "h^AE") + o(669, ")P$r"));
      let S = s[o(799, "L*I(")](lt.diffieHellman, {
        privateKey: n[o(990, "8wIf") + o(858, "Sn1w") + "y"],
        publicKey: y
      });
      _ = iS(S, e, r, h, p)
    } else if (n[o(667, "]6OZ") + o(886, "7HuV") + o(710, "DpLK")] && n[o(805, "dM&b") + o(262, "v*fm") + o(462, "G5iS")][o(647, "E4KT")] === 32) _ = n[o(453, "x*9z") + o(327, "iNGb") + o(732, "xiv3")];
  else throw Error(o(998, "W&WY") + o(908, "dM&b") + o(401, "FCp5") + o(451, "96FV") + o(674, "FHuD") + o(465, "fdB1"));
  let k = aS(e, l, _);
  if (!k || typeof k !== s[o(770, "e3m8")]) throw Error(s[o(790, "JG^D")]);
  return k.v = a, k[o(375, "EGSQ") + o(917, "d3zY")] = c, k[o(435, "0xD5") + o(390, "xiv3")] = b, cS(e, r, a, u), {
    bundle: k,
    envelope: {
      v: a,
      ct: l,
      expiresAt: c,
      issuedAt: u,
      device: r,
      ...h && p ? {
        epk: h,
        spk: p
      } : {},
      sig: d
    },
    unsealKey: _
  }
}

function uS(e, t, n = ft(), o) {
  let s = te,
    r = {
      ukeTx: function(a, l) {
        return a(l)
      },
      bvEMw: s(328, ")P$r") + s(277, "(v*D"),
      SnMUZ: function(a, l) {
        return a(l)
      },
      MZqtA: s(957, "dM&b")
    };
  if (pt()) {
    ku();
    return
  }
  try {
    _t.mkdirSync(Xa(), {
      recursive: !0
    });
    let a = r[s(829, "O$PQ")](lt.randomBytes, 12),
      l = lt.createCipheriv(r[s(273, "7HuV")], r[s(600, "EGSQ")](Kw, e), a),
      u = {
        at: n,
        envelope: t,
        ...o ? {
          uk: o[s(608, "eThB") + "ng"](s(847, "tDKb"))
        } : {}
      },
      c = Buffer[s(889, "EGSQ")]([l[s(374, "W&WY")](JSON[s(963, ")P$r") + s(854, "$Qhp")](u), s(517, "$Qhp")), l[s(947, "DxjL")]()]);
    _t.writeFileSync(hu(), JSON[s(568, "w5XP") + s(251, "e3m8")]({
      v2: !0,
      iv: a[s(746, "(v*D") + "ng"](s(945, "h^AE")),
      tag: l[s(552, "v*fm") + s(287, "0xD5")]()[s(548, "96FV") + "ng"](s(724, "0xD5")),
      data: c[s(459, "$y*%") + "ng"](r[s(341, "tDKb")])
    }), {
      mode: 384
    })
  } catch (a) {
    C[s(678, "DpLK")](s(789, "s9xO") + s(842, "GOmQ") + s(494, "UT[I") + s(506, "GOmQ") + s(594, "$y*%") + (a instanceof Error ? a[s(832, "FZgH") + "e"] : a))
  }
}

function dS(e) {
  let t = te,
    n = {
      VLoKY: function(o) {
        return o()
      },
      FNZdC: function(o, s, r) {
        return o(s, r)
      },
      DSXPP: function(o, s) {
        return o(s)
      },
      TFbtb: t(525, "dT^T"),
      mTIfM: function(o, s) {
        return o !== s
      },
      iXCKG: function(o, s) {
        return o(s)
      },
      YIUoL: function(o, s) {
        return o(s)
      },
      nVyrg: function(o) {
        return o()
      }
    };
  if (n[t(736, "x*9z")](pt)) return ku(), null;
  try {
    if (!_t.existsSync(n[t(625, "EGSQ")](hu))) return null;
    let o = JSON[t(755, "FZgH")](n[t(420, "tDKb")](_t.readFileSync, hu(), t(825, "s9xO")));
    if (!o?.v2 || typeof o.iv !== t(911, "h^AE") || typeof o[t(641, "w5XP")] !== t(312, "G5iS") || typeof o[t(1000, "W&WY")] !== t(905, "e3m8")) return null;
    let s = lt.createDecipheriv(t(458, "EGSQ") + t(313, "FZgH"), n[t(589, "tDKb")](Kw, e), Buffer[t(338, ")P$r")](o.iv, n[t(659, "tDKb")]));
    s[t(881, "lgmT") + t(1002, "8wIf")](Buffer[t(839, "8wIf")](o[t(759, "FHuD")], n[t(934, "(v*D")]));
    let r = JSON[t(810, "Sn1w")](Buffer[t(970, ")P$r")]([s[t(360, "GOmQ")](Buffer[t(444, "A5N2")](o[t(863, ")P$r")], t(771, "s9xO"))), s[t(415, "dM&b")]()])[t(296, "W&WY") + "ng"](t(309, "W&WY")));
    if (!r || n[t(635, "#q&a")](typeof r.at, t(942, "tDKb")) || !Number[t(412, "dM&b") + t(495, "EGSQ") + "r"](r.at) || !r[t(668, "cLtd") + "pe"]) return null;
    if (ft() < r.at - 60000) return null;
    let l = typeof r.uk === t(636, "tDKb") && r.uk[t(504, "lgmT")] > 0 ? Buffer[t(634, "Sn1w")](r.uk, t(523, "]6OZ")) : void 0,
      {
        bundle: u
      } = Jw(e, r[t(497, "w5XP") + "pe"], {
        fromServer: !1,
        cachedUnsealKey: l
      }),
      c = n[t(241, "w5XP")](Number, r[t(532, "W&WY") + "pe"][t(689, "s9xO") + "At"]) || 0;
    if (c > 0 && c < n[t(844, "Sn1w")](Gi, n[t(709, "FZgH")](ft)) && u[t(489, "JG^D")]) u[t(466, "$Qhp")][t(649, "fdB1") + t(696, "d2zl") + "h"] = 0, u[t(595, "dM&b")][t(460, "dT^T") + t(792, "G5iS") + t(311, "0xD5")] = !1;
    return u
  } catch {
    return null
  }
}

function $e(e) {
  let t = te,
    n = {
      YSUom: function(s, r) {
        return s(r)
      }
    };
  if (e) return e[t(978, "x*9z")]();
  let o = process.env.CH_LICENSE;
  if (o?.[t(978, "x*9z")]()) return o[t(426, "96FV")]();
  try {
    if (n[t(261, "cLtd")](_t.existsSync, as())) return _t.readFileSync(as(), t(309, "W&WY"))[t(880, "w5XP")]() || null
  } catch {}
  return null
}
async function cs(e, t) {
  let n = te,
    o = {
      Iuekf: function(l, u) {
        return l(u)
      },
      ylmcg: function(l, u, c) {
        return l(u, c)
      },
      hRMBP: function(l, u) {
        return l === u
      },
      ZNybI: function(l, u, c, d) {
        return l(u, c, d)
      },
      QUpqZ: function(l, u) {
        return l === u
      },
      tAEuE: function(l) {
        return l()
      },
      IDrBA: n(981, "O$PQ") + n(431, "v*fm") + n(473, "Dntm")
    },
    s = Ot(),
    r = t?.[n(549, "x*9z") + n(542, "d2zl")] ?? 15000;
  if (s) try {
    let l = lt.generateKeyPairSync(n(932, "]6OZ")),
      u = l[n(404, "w5XP") + n(385, "MJlZ")][n(479, "kkca")]({
        type: n(597, "UT[I"),
        format: n(409, "#q&a")
      })[n(480, "G5iS") + "ng"](n(533, "UT[I")),
      c = Ut(),
      d;
    if (Wm()) try {
      let p = await o[n(910, "Sn1w")](Oe, s + (n(802, "d3zY") + n(257, "8wIf") + n(467, "MJlZ") + "ge"), {
        method: n(633, "#q&a"),
        headers: {
          "content-type": n(926, "DpLK") + n(319, "(v*D") + n(366, "rML8"),
          authorization: n(371, "lgmT") + " " + e
        },
        body: JSON[n(604, "eThB") + n(679, "iNGb")]({
          license: e,
          device: c
        }),
        signal: AbortSignal[n(368, "iNGb") + "t"](Math[n(511, "$Qhp")](r, 6000))
      });
      if (p.ok) {
        let f = await p[n(366, "rML8")]()[n(393, "96FV")](() => null);
        if (f && !f[n(855, "]6OZ") + "ed"] && typeof f[n(653, "Dntm")] === n(568, "w5XP") && o[n(876, "Dntm")](typeof f[n(979, "v*fm")], n(820, "A5N2"))) {
          let m = Sm(f, {
            license: e,
            device: c,
            epk: u,
            appVersion: st
          });
          if (m) d = m
        }
      }
    } catch {}
    let h = await Oe(s + (n(269, "iNGb") + n(289, "UT[I")), {
      method: n(898, "MJlZ"),
      headers: {
        "content-type": n(222, "JG^D") + n(920, "x*9z") + n(785, "q!n8"),
        authorization: n(432, "$Qhp") + " " + e
      },
      body: JSON[n(303, "FHuD") + n(701, "d3zY")]({
        license: e,
        device: c,
        platform: process[n(231, "tDKb") + "rm"],
        appVersion: st,
        epk: u,
        ...d ? {
          att: d
        } : {}
      }),
      signal: AbortSignal[n(350, "xiv3") + "t"](r)
    });
    if (h.ok) {
      let p = await h[n(297, "w5XP")](),
        {
          bundle: f,
          envelope: m,
          unsealKey: g
        } = o[n(975, "EGSQ")](Jw, e, {
          v: p?.v ?? 0,
          ct: p?.ct ?? "",
          expiresAt: p?.[n(301, "d3zY") + n(715, "s9xO")] ?? null,
          issuedAt: p?.[n(569, "JG^D") + "At"],
          device: p?.[n(255, "h^AE")],
          epk: p?.[n(242, "O$PQ")] ?? (p?.[n(861, "8wIf")] ? u : null),
          spk: p?.[n(662, "A5N2")] ?? null,
          sig: p?.[n(716, "(v*D")]
        }, {
          fromServer: !0,
          expectedEpk: u,
          ephPrivateKey: l[n(307, "E4KT") + n(884, "]6OZ")]
        });
      return gd(f), ur = null, Va = 0, to = 0, oh = ft(), Promise.resolve().then(() => (rs(), Dw))[n(741, "xiv3")](({
        onLicenseKeySwitched: w,
        setActiveKeyFloorMs: b
      }) => {
        let _ = n;
        o[_(332, "lgmT")](b, f[_(343, "]6OZ")]?.[_(982, ")P$r") + _(853, "dT^T")]), w(e, ft())
      })[n(437, "$y*%")](() => {}), uS(e, m, ft(), g), tb(), {
        source: n(588, "iNGb"),
        v: m.v
      }
    } else {
      if (o[n(369, "x*9z")](h[n(763, "DpLK")], 403)) {
        let p = await h[n(306, "kkca")]()[n(469, "DpLK")](() => null);
        if (p && o[n(582, "FZgH")](typeof p[n(896, "GOmQ")], n(337, "O$PQ")))
          if (o[n(876, "Dntm")](p[n(906, ")P$r")], n(515, "x*9z") + n(555, "dT^T") + n(380, "d3zY") + n(406, "w5XP") + "d") || p[n(233, "FHuD")] === n(764, "E4KT") + n(268, "cLtd") + n(897, "]6OZ") + n(408, "kkca") || p[n(940, "kkca")] === n(692, "d2zl") + n(646, "(v*D") + n(969, "h^AE") + "ip" || p[n(596, "Dntm")] === n(438, "h^AE") + n(843, "lgmT") + n(877, "kkca") + n(402, "d2zl") + "nt" || p[n(936, "UT[I")][n(676, "lgmT") + n(503, "Dntm")](n(813, "W&WY") + n(591, "rML8") + n(448, "kkca") + "ed")) C[n(664, "mtZ[")](n(359, "FHuD") + n(619, "x*9z") + n(281, "GOmQ") + n(526, "E4KT") + ": " + p[n(940, "kkca")] + (n(512, "8wIf") + n(986, "(v*D") + n(471, "MJlZ") + n(903, "#q&a")));
          else throw ur = e, Va = ft(), ku(), o[n(675, "FHuD")](fd), Error(n(574, "GOmQ") + n(320, "DxjL") + n(598, "]6OZ") + p[n(358, "DpLK")])
      }
      C[n(902, "Sn1w")](n(290, "Sn1w") + n(935, "E4KT") + n(702, "kkca") + "s=" + h[n(587, "lgmT")])
    }
  } catch (l) {
    if (l instanceof Error && l[n(832, "FZgH") + "e"][n(725, "FHuD") + n(379, "v*fm")](o[n(944, "EGSQ")])) throw l;
    C[n(384, "d3zY")](n(537, "mtZ[") + n(758, "0xD5") + n(334, "kkca") + n(237, "L*I(") + (l instanceof Error ? l[n(452, "DpLK") + "e"] : l))
  }
  let a = dS(e);
  if (a) return gd(a), ur = null, Va = 0, {
    source: n(937, "kkca"),
    v: a.v
  };
  throw Error(n(912, "DpLK") + n(558, "JG^D") + n(728, "DxjL") + n(931, "v*fm") + n(806, "s9xO") + n(677, "eThB") + n(530, "kkca") + n(888, "v*fm") + n(433, "v*fm") + "he")
}

function fu() {
  let e = ["W7NdUcHwW6a", "WRiVW6GCtcm", "WPm0WRC", "WPhdJqxdVCkLW4m", "W4P4BSoo", "W75IWPdcRexcSG", "WPaFl8kycCkT", "W4muWRzVgCo9", "WQ4Slmkveq", "W7WNWQDvAa", "DSkpW53cKSkrCq", "WPfPemklWQTv", "WOpcJwXOWQ5f", "BSk4W5dcUCkZ", "WPydmmk/WPBcRa", "e1DZpCodpW", "W6GzWP4q", "jheCWQG", "B8oMlaXbWPG", "WOKkWP4bw0K", "W5uHWO7cRfVcSq", "cSo0Fg10cW", "W6NcNmkQA1bo", "WOXNbmkRWRTF", "W67cGmklzNfx", "cSotWPqUW4TD", "W4bjBCoeW78", "B8k3W4KEW75z", "WRJcPSoZWOa", "WR9HWPZcVa/cRa", "WPtcKt14WR9u", "s8koWOG", "WOqnl8kZW4pdOq", "aCouxe0F", "W7NdPcO", "WPdcMe94WQzu", "qhRcQwpcIwS", "W60zWObf", "DSoMpcGv", "WO9ThmkdWQ1s", "WR1bWP/dM8kQWRK", "WR9DfhldUSk6", "qmo2WO0+W6m", "W491ASo8Cq", "WOOnWPnAdqy", "WRe6W70Vwta", "D8oRpqC", "aSk5W43dOa", "w8kUWP/dTmkWfq", "WPfcnSk0W5ldVq", "W6JcKCk7nqqB", "WPBdGHVcUmkZ", "tmk0v8oEW5WJ", "W6RcLCk5kGa", "WO8eWOmBEG", "qCkWpYe", "W5mHWP7cQKRcSq", "BSoIia", "vKdcPgb2", "e0z+l8odoW", "aCo8AKvRfa", "pSo3uK8I", "WQP0uwX2", "WR1Mv0Pjva", "W5SNW7Knsc4", "sqFcLJu", "WPHHd8kNWQTs", "jMOuWQdcOSkf", "WOewjCoI", "W7S+WQvMqdW", "oSkrweBdRhy", "WOGqWRzTvCo1", "W7LksCokzq", "tSkWbHJdS8kb", "WPWVe8kkWRVcO8o8v8k3WRVdGa", "l2yaWRBcSmkw", "WO0ma8kF", "WPeHpry", "WO9KaCkHWR0", "FmkRW4WyW5vm", "W67cRgiFtSoo", "t3ZcUwDH", "W5eicSoN", "WR8Hf8knW6C", "g8kpqCo2W4Sp", "WRRcMCkUW5ldHNW", "WPCrWPCAgfu", "W4pcVCkEnIK", "W6NcMmkIoGa", "vSkjW5z+WPmmW4f1FcFcUmoztq", "W6JdTtjqWRpdQq", "jCorWPO9W74", "W5y9W4xcOeJcTW", "W5uNW7ekbhi", "dSoyWPe8W4zt", "WRRcPsCvwmos", "fwyRx8oM", "WRvtqa", "W7RcOZhcHffh", "WR7cUcFcG0fo", "WOzjxCk6W7eiESkoe8kdWROx", "W6ZcLCk/pc4D", "WRfuqq", "W5rQumov", "W4qkdG", "WQdcO8o5WPW", "z8oIlaG", "WRKBuMxdPG", "WRaamCklW4S", "WPjVjCkX", "W7BcQZdcGxzt", "EdjDWQNcUCknW5zKESoRqxtdTa", "r14vcmolfvy", "WRtdISoAsKdcOG", "qg9mEmk0WR7cSI02W5q1W4Th", "WPtcSmoWWO3dPK8", "W69oqSo9FmkR", "WR16rbesbq", "ACoaWRuaW5hcKW", "WQBcKKO8Bq", "WPT6dCkXWQSg", "W7KkWORdJCoMWQq", "bSoguSodWOhcOG", "tSkRaHa", "WOOaWOyPtuq", "pMS4C8kO", "W6GZWPzzo8ok", "W7VcGsFcNa", "bxhdRgdcG20", "iJegjCoJW6i", "WORdNXRcQmkWW4G", "hKfZpCohiq", "W4DWtCoEW6ZcNG", "WQlcPwnehq", "W7ewWP/cUv8", "W6KEWPvzFSoe", "W4CvcCoJWQPd", "W604WR5PrZG", "W78OW65s", "W7/cImk9W57dNa", "W7VcPwlcIfPy", "WQ3dQ8o9EW", "amoEv8kqW4ddSq", "CSksW4G", "W5ifWQzVdSo9", "W7pcMSkTnG", "dSoOFgH0aG", "WQyvmSkdW6i", "DCkuW4pcKSkCBW", "zSoXkGyt", "c8kSWR4PtCo8", "x8oVWP/dVCk2gq", "W7a6WPu", "W6pcMmkMoGi", "W65EWOJdI8oKWQO", "WO0eBSkCe8kY", "WQ/cNmkak3bB", "WPpdGWxcTmk2W5u", "W61fWPBdI8oPWRq", "W54IWPe", "W60nWRG", "WOBcQKXeWOn8", "W5qsmCkZW5BdUq", "aSojWOSGW4KB", "ASoWcWGhWO0", "j2WzWOtcLW", "WOr2tCkDW7NcGG", "qmoLWRm", "ECkOtSosW50", "WOiBpSkafCk9", "bcJcVgRcL2C", "W5SHWONcSeZcHG", "ASkjW5lcGSosyW", "W7qzhmoFWRG", "heCWlSoipG", "W6BdUhFdKais", "WQBcPxukwmot", "BL/cV1j3", "WOCtWQD6gCoW", "emoCqCkEW4y", "WP9Pc8kQWR0", "WQ0DWQm6WQK", "tSkqW49IWOP2", "WPL6gSkTWQO", "bSotWOyMW4Lt", "W6tdOsXxW6dcRW", "ECk3W4KnW4Dg", "W61BuCo/W4W", "W79lWONdH8k8W7K", "WPq8WR8J", "xb7cKZ0Y", "iSoHqLWcWPy", "BCohWOqzW4W", "eN7cQxC", "W6X8uCosW7u", "bwNcOcxcKgS", "WO7dJmkosuBcRG", "eGyZe8o1", "W5hcNLVdRCoMWPrQW6fDW7FdOmorW7G", "WPOfdSkP", "wSkUWO/dUCoJrq", "WPGmvmkLWQ9w", "aSoRxKZcPComuSojW5ddMc48", "k3ieW4ZdPG", "e3ZcQgRcJNO", "WPNdGCoyrKtcOG", "Cmo3kGapWO8", "cchdRHqHE1BcLc3dOhyYW5a", "vCkUWOq", "m8kzv0JdTNC", "aNPVE8oQWQ0", "W6GsWOHny8oc", "W7HeWO7dH8o4W60", "ymoSnGOaWPW", "WPZdH8oArLhcOG", "WRiGW74BwI4", "WQBdPWRcMSkT", "nCkzwLVdP3S", "W75rwSoFW4q", "DmkbW53dM8kzBq", "ESosWRSzW4y", "f8opWOSI", "hu8W", "hCopxCkwW5hcTa", "W6bit8o7C8kS", "ySoGlaaxWOK", "WPePkW", "WOWinCk3W60", "yg8n", "sNdcS0e1lW", "WP18aCkTWRyg", "j24sWQZcV8ky", "W6iMW6ebtdi", "W5ikdCoAWRTt", "g8oYsfCGWP0", "gtac", "bCocuSkiW5hdSa", "z8kVW4KTW7S", "dfRcM1dcGG", "W6/cTcDaW7hcQa", "WOyujSkO", "W5OTWPVcSedcUG", "W4bvWQfIe8o9", "W5mLWPZcOG", "WRr7WPVcNYW", "W58UbmoT", "W75uFmojAW", "smkPrSoBW5SP", "s2ZcUfrS", "W5X6b8kUWRre", "x8k9WP3dRmk9ca", "qSkCWPFdJCkV", "ASkhWQRdKmkd", "W6GseSoNW7m", "WRH6WOFcVWBcTW", "n8oJw1mGWPa", "WPJcM058WQfs", "W4ldNW14W5NcJG", "ycTJW5xdJSoA", "u8k3dri", "eI8E", "W5VcJqVcQXn7", "WOBcGxmN", "WQFcRNeFuCoc", "W7RdUcbbW6pcSG", "WPu0WRXTWRZdGW", "WOiNWQiIWR4", "WPahmq", "zCk+W4yEW5vb", "WPqGWRiSWR7dNG", "BmkzW6e", "WPaFkSkdcCkQ", "gWSBaCoh", "g8o4WRf/", "u8kbkdBdMW", "W6LrrW", "WPWDWOibsLu", "WOO8WQm+WQxdGG", "W4CTWPRcPK0", "WPlcGhH+WQWx", "vNZcVfvWhG", "WOHuFerW", "WOTQtfC", "W5DRuCouW6pcJq", "B8kgW4G", "kh4zW73dRSob", "WO0mWP8nv0u", "WPxcTSotWRVdSq", "W7LpWOZdI8oPWQG", "yCkvySoYW6u", "W5StbSoZW6zz", "WOClja", "bNRcO2JcQgS", "WQ3cLSozm3nn", "vI0sWRfw", "juaGlSohiq", "W6NcLSkMW5ldIW", "FmomWO0gW5dcKW", "fSojWOr3", "CZblW7xdQCodW5Pqtxm2ja", "WRHMWPtcRsVcQG", "yqOIWQWBBq", "W6hcMCoiAw1r", "WOrqFvfO", "fmoAumkz", "WPhdGCokfqC", "fsKWdCo1", "WP3cJxn6WRnF", "uXNcMZm", "WPPPW4xdRGtcLG", "ddtcUKv4", "v8k4eYS", "WR9TACoWvCk+mq", "cwBcUMtcL2C", "WRRcICkGW5FdMJq", "W7CIWRPHrty", "W48NWQXzia", "uIpcNdS", "pmovwxrw", "bCobx8kyW5FdRq", "W7ODW6Wp", "W7VcMCkNW5JdGhW", "gCohumki", "W6RcM8kNmayb", "WPCcWR8B", "W60rlmosWOu", "WQFcU8oUWOVdMG", "lCkzsfRdQ20", "c8kdWRNdSSkDemkI", "W4mRWRVcT1VcVq", "umkQbbm", "W5HVtmorW6tcIq", "W6KsWPvzDSon", "W48rWRT+eq", "W7S0WRXPwZO", "BmoVmqOyW4G", "WPqHWQiKWQldIW", "WPfPemku", "WR19WPlcUWtcRq", "WPz7b8kS", "W5ChWQT4g8oS", "tsBcQdmo", "W4iWWO7dUW", "WQlcVmoUWOVdMa", "W7OSW6K", "WOlcNg90WQLq", "Dc4uWQBcVa", "v8k8WPpdUSkHlq", "c8o0WRiK", "pMKCW6RdRSoq", "C8kzW4VcG8k0", "m8oYWReB", "w23cTeL7yW", "x1FcJZK0Cq", "WRpdP2/cOh1V", "rHaZWRTCBW", "W7Xoqmo3FSkM", "DSkyWORdPmkF", "W7yZWODPza", "BmknW4WFW60", "WPVcGCkki3Xs", "ySoMk0rtW50", "WR7cOxunwa", "WRD2DMPd", "mCk7A1TvW59Nhv1YWOu0zG", "WRaqWPCdxG", "W77cN8k5W5JdJxW", "W5XUcCkRWRrd", "umo0tSkfWOD/", "yCoqWPiiW4hcKW", "W79vxSo3C8k4", "zCoXnWq", "WPq9WRf/W7NcMG", "WOOWWQm+WQ3dIW", "W4FdJJbbW4q", "WPJdNmoErLxcOG", "W7lcOY/cJeDy", "gCo4DK1S", "WQVcRgGowa", "s8ovWQGEW7m", "j3my", "W6/dPcO", "WQNdUNVdNquBr8oWAX1TWPldLG", "k8kvveRdRwO", "WOSWWRe+WQNdVG", "psOGd8oH", "W4xcLSkBhH7dV0LDW4NdHSooW4a", "W4HTB8oTW7q", "W5fzFmoCt8oMWQa8WQJdJMn2tq", "W4mopSkegCkZ", "Bmo1WO8qW5u", "WOyzpmkddG", "WPC6WRWKWQ/dLq", "W6/cISkRW5ddMNW", "dCoXD2G4fW", "WR0Te8k2W4hdRa", "z8k1W6iwW6q", "C8onirmJ", "W5xcOYZcGuu", "y8kOW4Cx", "W6etWQnAFa", "WRRcHSkui3jl", "mSoOWPi+W70", "jheCWQJcGSku", "WRSaWPmAxui", "W5uqWQu", "WPKTidlcRh8", "W4i0WOZcOL3cSq", "W4fNu8ouW7/cJW", "W6yBe8k4WOvC", "pmoeWOelBW", "eMiSumoL", "j0CNiW", "W65SWQjVxx8", "WPbHbSkN", "WRVcU8o5W4pdLxO", "W5xcVCkzoY8", "W7CIWQPV", "WRBdGCox", "WPCci8kje8kR", "mCkiguRdSNC", "w3RcQu9Jkq", "W6bxWPvpzCoC", "oSkPv1VdQ3m", "Bmk2W40lW4bf", "sXxcVJaD", "a2NcUgBcKW", "d8k/WRRdN8k4kCke", "pmkfguZdQ28", "iSowWOevWPfL", "WRNdOHefW47dTG", "WPaYoCkRW7u", "c8o4zG", "nmoNWP4FDq", "W6etW4zpz8oc", "WPGVkcNcO3i", "aSoSySkOW7ddNW", "sSkScrhdTCkx", "AGWMWRiByq", "w8k1bXldQ8kr", "W65HterjuG", "WPfPhmkHWRa", "cmo4ya", "WRRcNCkqkW", "ewWJD8oXWQq", "uCk8WQ/dVCkZfa", "cgNcVMhcVNy", "v8kHWP/dUq", "xSkMWPldVCk5", "WOldLutcVSk0W48", "DSo/tL46WPy", "WQlcHSkApZ1v", "WRtcUSoUWOpdUwy", "W4ZdMHTrW4y", "WOesj8k7W5tdVq", "e23cVNpcNNW", "mSkZw1aLWPO", "WQBcUSopWPRdJNC", "W67cHSkIna", "fhRcPwG", "ASonWQWdW6G", "W7eyfexdKCks", "k8onWPZdLG", "WPtdISonqeRcTW", "fq4HlSomka", "WP5qwhldUSkK", "guPZkmohlG", "WRBdOCo3aGRdQG", "W70VW6SerIu", "yr8ZWQTjBW", "dCoTWQmKuq", "W7LlWO7dG8oPWQG", "CCofWQy5W7q", "vsOxWQrj", "W7lcPNqaWRtdPa", "W7pcQZRcReby", "WOCrWQD4e8o7", "WQHGsK4", "WPvHBNRdVq", "cuSKlSoF", "W6JcN8k/W53dJ3O", "W5X6dCkJWRTo", "WONdI8o9w1xcRG", "WP00lc/cOZW", "bwxcQxFcMMi", "WO4opCkFhCk5", "amoCWOeNW4jq", "z8oQpWWsWPW", "WOlcH2HVWQrs", "W6pdGSoZc15r", "WO8ol8kFgCkm", "W4v6umkqWR/dNW", "gSoJWOqZs8oW", "fwWKE8o8WP4", "WPScWObgv14", "WRRcJwq", "W5SFbmo5WQXO", "WP/cJ1bU", "isycW73dTa", "WRbCvgNdQ8kL", "WPxdHCocq0lcQq", "WQxcVmoYW53cJG", "WOakoSkpfa", "W6NdUcruW7C", "WPZdH8ogsKpdPW", "t8kjW58dW5C", "WQ3cTgiA", "WOzJbSkUWPK", "W4e/tSouW77cHW", "ASoTlGGnWOe", "W6/cLmk9W5tdIa", "W6ifWOLh", "WPLWgmkTWQPs", "WOxcH05PWRvE", "W6eAWODdECod", "W5mFe8oJWQPF", "W7dcVY/cH1zz", "FCkVgbxdIa", "tCklqSoaW4a", "W5fcWOVdM8on", "pCkxuNRdGW", "WQ13s1bceW", "oSo6rLy9WOa", "Amk+W5TuWPmC", "W7qOW6qesI8", "W63cTdfAW6NcTa", "WOJcISkvjuDV", "vCozqCkyW4ddSq", "W61Xv8oyW6RcJW", "lwezWQdcSSkf", "x8k3hrJdSmkB", "BaDNWRDiEq", "ySkCB8kAWP9N", "hYSbmmoXWRq", "WO98gSkRWRzb", "BaDNWQ1sBq", "WPNcQxmw", "WPuaWPWptfG", "W7/cHmkJcrCr", "WRRcNmkUW5JdGNW", "iwmhW7/dUCoD", "W7pcQZBcHLS", "W7XntCoQE8kW", "W6VcUIBcHeDo", "WRfCvW", "WPFIGA5fW6hcRf8", "i2eKW6S", "WPZdJCocsKpdVq", "b8oCWPyUW4rr", "cSoVFwe", "WQLbxZG", "W4y0nmkBW5NdNq", "oCo/qLWWW5m", "y8knW5dcKSkCyq", "ymkbW5JcL8kxBa", "D8ookW", "W7ZcQZhcGauF", "xW/cJtK9ya", "a2i8E8kKW6K", "W4mqWQXNh8o8", "n20bWQdcTW", "ESkzW5SDW4u", "oSo2sKWSWQe", "WPKOcCkSWRWg", "WPKWlsxcOhy", "W5iQWP7cPKxcUW", "f8opqmkuWOlcOa", "W6C/Amo4W5tdHW", "xdCaWOP+wa", "WRjTW5hcUWtcQa", "wCk2wSoEW5eZ", "uHBcKZS7na", "v8khWQVdHSkA", "eNmK", "wSksW68WW699", "WOGnnG", "iImew8olW7a", "W7RcRZtcJfbo", "jwntW67cV8kp", "W5KDkmo5", "W7ZdVsjq", "fgFcN3hcIwC", "f8ouWO8QW4Hb", "ECk+W5OnW6vm", "mKxcVvdcOW", "f0SNcSotoq", "Dq0IWQX1", "W47cN8kJW5tdG3W", "d3CQBmkYWRq", "WOToAePeqq", "pCo/heKzWP4", "p8oWuH8RWOy", "W44BWRrVfSoX", "W4mjWPS", "xmkUWO7dQ8k8hW", "W6FdTtL8W7BcRG", "r8kQu8kxW4aV", "WQWtW4ddLmk4WRe", "W7q7W6ifFc4", "WRrKWPNcUWFcUW", "WPddIrVcQ8kWW54", "sCkTgrtdSSkt", "p8oGweOSWPC", "jmoZWOudW54", "W6rOrSoxDG", "BmkdWRegW4VcNW", "ehuWWP/cLW", "W7BcK8kSW5tdGgO", "aSoJWQCI", "W44uCCkM", "WRLXW4S", "WQvMWPJcSW", "WPmNWRKG", "W6uuWO0kzCop", "ASocWRimWPhdGG", "e1ydWRtcIW", "E8kyW4KkW4q", "W4/cTSkheczy", "WOZdMs7cJ8k8", "WRu0WOtcSbNcUW", "WOOrWPmCtum", "WR3cISklmhHm", "W47dHXLLW5u", "WQlcQwqBu8oy", "kCk3W4euW4HD", "D8oXmqq", "W67cUCk4", "cSk2W7C", "vmkMWPhdTCkHaG", "WQVcSNurtW", "bSoEwmky", "W73cVIFcGqKl", "W5yNWPZcQL/cSq", "W7DXBSoOW5C", "WPGOgmkTWRrp", "ECkKWP/dHSoJia", "EmomWQ0aW4tcJW", "WPddMbVcTmk7W4S", "s8k1wCouW5KJ", "WQrXWPxcNX4", "W6LfWQNdLSo4WQq", "WPFdGZRcQCkNW4u", "WPtcS8oPWOFdIa", "qCk4rmotW7CY", "WPJcNCkUh2W", "WQLfxwhdQ8kZ", "o8opqNr2", "uNZcPq", "W7XRxSoKx8oQ", "vXBcHq", "WPpdKCodtulcTq", "WPVcRCk1d14E", "q8oBWOC7W4rC", "W6e5W6y", "W4H6tCoAW7NcGG", "fmoNWRKREa", "W6botCo6pCk5", "WOtcHCkAb1y", "W7jttmo2W5q", "z8oPqSo0W6Oo", "ACkUWORcRSkzfW", "WPeBy8k3W4NdQW", "x3tcVe97jq", "W7jLv8oBW5O", "W4CXWPVcQW", "W5Wxpmo5WO8", "pmosqvG", "W7ZcHSkKna", "aCojw2Pv", "W7NdOdnCW6VcUG", "tSo+WRi0sCo2", "WPuIAItcR2y", "e8ouWPaQW4m", "W69jaCoSEmkZ", "tSk4da", "W7esWOjRyW", "WQ9bs2NdSCkX", "WOPPhmkNWPnd", "mtKakCo2", "gN3cVfj0lW", "W4SqWQXPdSoW", "W7xcMSkOpa", "owKcW73dO8og", "W63cVYdcHefz", "W7/cVCk6W5JdIG", "mSkDqxK", "WQdcR2KDwa", "pSkoWQykW4O", "W67cPs7cJfbs", "vCkbjrxdRG", "WQVcL8kCjq", "kK8smSo1", "W57dKInbW6C", "WP/cOKOAAa", "WRBdSIKqvCoF", "WR1ItG", "dwNcTfm", "qmk3umoy", "W7qihmo6WR1v", "fdmqiCoW", "W73cQYhcJvzp", "AHaXWRTxzq", "ESoZpq", "jCoNwvyNWPq", "z8kUW4uBW4rB", "WO8OzsBcRhO", "qCoVWPNdSSkJfa", "W4CGWR4+WQNdJq", "WPmuWPu4WOK", "WOOrWPmAtem", "WOldJWhcVmk3W4a", "WOOfkmkd", "WQFcICka", "W6PiqSo/Cq", "WQTyWOvfC8op", "WPRdLSohw17dPW", "a3yHESo+WRG", "cmo/WR8QFG", "EXCQWRTuFW", "xJlcPbux", "BCo6WOC6W5a", "W4a2WPNcRui", "WP0rmmkVW4xdVa", "W4pdVdZcN8kzW6u", "rSoyy8obW7/cVW", "WO8OjdlcQhC", "shZcRuLNoa", "W5uBfSoVW78o", "W6y7W7riwJS", "WQKZictdVYC", "tXlcMr0Q", "WPdcGWtcVmk2W4q", "WONcMg9rWQK", "eKVcRxBcNG", "W7CQWRu", "W5X7hmkJWQXt", "mSkDqq", "WPCThdpcIW", "FmorWQGe", "WPCkWOu", "W5X5W7KRDW8", "fmo2sK0SWOe", "lfukWRFcTG", "WQGonW", "fxJcQgtcJ2S", "xSkyh13dTCkh", "W7xcMmkLW5tdJw0", "t8kNWPldQSke", "WOCJnW", "sxdcUG", "WQhcOmo+WO/dJMW", "WQOuWODjF8op", "WQhcUCo1WO3dMq", "jCkDBv7dGW", "WO8Lmq", "FCkPW4eu", "bN7cMMBcOG", "W7aOW74ngx8", "WPqHWRe/WRJdNW", "FCkUW5OCWOfF", "W7pdGdHfW6a", "vbpcKtLKna", "eJiukCoSW6C", "WQP5WR1FgqlcMmkaW5/cN2m", "vSk6WPhdVSkWaW", "fmkzqa", "WOxcJxf4WQPs", "W5b2tSoyW6lcNW", "WRvBt2hdS8k/", "nCoXWO0eW74", "n8oWx1y/WPy", "WPvNgSkNWR8", "WQBcUSojWP7dJhS", "WPrtWRJcKeRcJG", "k8kuxee", "mxCbWQZcV8kw", "WQFdPIue", "WPtcSvToWRa", "WOW1nIG", "tNBcJLjNjq", "bg4UD8o8WRq", "hSoOFhHXcG", "WR7cPCklpf8l", "BCkYW48CW5jD", "tmkRfSosW4iI", "WQVcN8kri3bB", "Cmo3oqueW4G", "W7XLBeldK8kF", "mMibWRBcTa", "WRRcGYaxW6OA"];
  return fu = function() {
    return e
  }, fu()
}

function ls(e) {
  let t = te,
    n = {
      Pqxeo: function(o, s) {
        return o(s)
      },
      xprLn: function(o, s) {
        return o === s
      }
    };
  return n[t(925, "mtZ[")](Boolean, ur && (ur === "*" || n[t(699, "G5iS")](ur, e)) && ft() - Va < Zw)
}

function fS() {
  let e = te,
    t = {
      ZaAyS: function(n, o) {
        return n(o)
      }
    };
  if (cr) clearInterval(cr), cr = null;
  if (Ya) clearTimeout(Ya), Ya = null;
  if (Qa) t[e(658, "v*fm")](clearTimeout, Qa), Qa = null;
  if (Ja) clearInterval(Ja), Ja = null;
  pu = null
}

function zw(e, t = 6000) {
  let n = te,
    o = {
      sacNw: n(422, "96FV"),
      ntaTZ: function(s, r) {
        return s && r
      },
      WRPxn: function(s, r) {
        return s instanceof r
      }
    };
  if (xi) return xi;
  return xi = (async () => {
    let s = n;
    try {
      let r = await cs(e, {
          timeoutMs: t
        }),
        a = Xe();
      if (!a || r[s(455, "G5iS")] !== o[s(378, "dT^T")]) to = ft();
      else if (o[s(994, "rML8")](!cr, !0)) Eo(e);
      return a
    } catch (r) {
      return to = ft(), C[s(226, "w5XP")](s(914, "eThB") + s(417, "JG^D") + s(793, "96FV") + s(953, "MJlZ") + s(272, "MJlZ") + (o[s(613, "#q&a")](r, Error) ? r[s(340, "FHuD") + "e"] : r)), Xe()
    } finally {
      xi = null
    }
  })(), xi
}

function Vn(e, t) {
  let n = te,
    o = {
      eYFSw: function(u) {
        return u()
      },
      LhqyG: function(u, c) {
        return u > c
      },
      Kindv: function(u, c) {
        return u && c
      },
      xjvmM: function(u, c) {
        return u >= c
      },
      lRWUy: function(u, c, d) {
        return u(c, d)
      }
    };
  if (Fn() || o[n(687, "L*I(")](un)) return null;
  let s = ft(),
    r = Yi(s);
  if (r[n(875, "L*I(")]) {
    if (r[n(928, "W&WY") + n(747, "dT^T") + n(761, "EGSQ")] === null || o[n(486, "h^AE")](r[n(529, "JG^D") + n(988, "FZgH") + n(464, "G5iS")], Vw)) {
      if (o[n(365, "]6OZ")](!cr, !0)) {
        let c = (e ?? $e() ?? "")[n(705, "L*I(")]();
        if (c) Eo(c)
      }
      return null
    }
    let u = (e ?? $e() ?? "")[n(978, "x*9z")]();
    if (u && Ot() && !xi && !ls(u) && s - oh >= Xw && o[n(984, "s9xO")](s - to, mu)) zw(u, t?.[n(830, "w5XP") + n(522, ")P$r")] ?? 8000);
    return null
  }
  let a = (e ?? o[n(744, "G5iS")]($e) ?? "")[n(410, "iNGb")]();
  if (!a || !o[n(954, "7HuV")](Ot)) return null;
  if (ls(a)) return null;
  if (r[n(610, "mtZ[") + n(639, "x*9z")] && s - to < Zw) return null;
  if (s - to < mu) return null;
  let l = o[n(995, "96FV")](zw, a, t?.[n(734, "EGSQ") + n(560, "W&WY")] ?? 6000);
  return t?.[n(605, "mtZ[") + "ng"] === !1 ? null : l
}

function Eo(e, t = pS) {
  let n = te,
    o = {
      hIjIk: function(l, u) {
        return l instanceof u
      },
      oHWZO: function(l, u) {
        return l(u)
      },
      KCTWG: function(l) {
        return l()
      },
      lYyFc: n(567, "eThB"),
      DbrQk: function(l, u) {
        return l - u
      },
      QbMdU: function(l) {
        return l()
      },
      OIRbJ: function(l, u) {
        return l >= u
      },
      pNyzB: function(l, u) {
        return l >= u
      },
      CTFbl: function(l, u) {
        return l >= u
      },
      VztfW: function(l, u) {
        return l <= u
      },
      PHKxN: function(l) {
        return l()
      },
      sBsdd: function(l) {
        return l()
      },
      vaqsB: function(l, u, c) {
        return l(u, c)
      },
      yfgPS: function(l) {
        return l()
      }
    };
  if (!jw) {
    jw = !0;
    let l = () => {
      let u = n;
      Promise.resolve().then(() => (eo(), Rw))[u(803, ")P$r")]((c) => c[u(693, "(v*D") + u(554, "GOmQ") + u(900, "e3m8")](!0))[u(437, "$y*%")](() => {})
    };
    process[n(648, "Sn1w")](n(777, "W&WY") + n(249, "A5N2"), l), process[n(414, "dM&b")](n(541, "rML8"), l), process[n(648, "Sn1w")](n(535, "cLtd") + "M", l)
  }
  o[n(528, "rML8")](fS), pu = e;
  let s = async () => {
    let l = n;
    if (th) return;
    th = !0;
    try {
      try {
        await Promise.resolve().then(() => eo());
        await Zn()
      } catch (h) {
        C[l(275, "DxjL")](l(733, "G5iS") + l(695, "0xD5") + l(623, "O$PQ") + l(514, "MJlZ") + " " + (o[l(571, "O$PQ")](h, Error) ? h[l(851, "x*9z") + "e"] : h))
      }
      let u = ($e() ?? pu ?? e)[l(722, "rML8")]();
      if (!u) return;
      let c = await o[l(539, "dM&b")](cs, u);
      if (!o[l(840, "s9xO")](Xe) || c[l(316, "fdB1")] !== o[l(815, "(v*D")]) to = ft();
      await Promise.resolve().then(() => Xp());
      await Lw()
    } catch (u) {
      to = ft(), C[l(794, "FCp5")](l(323, "O$PQ") + l(856, "]6OZ") + l(672, "d2zl") + l(890, "Dntm") + (u instanceof Error ? u[l(299, "FCp5") + "e"] : u))
    } finally {
      th = !1
    }
  }, r = () => {
    let l = n,
      u = ft(),
      c = Math[l(814, ")P$r")](2000, Hi(u) - u + 1500);
    Qa = setTimeout(() => {
      let d = l;
      s()[d(778, "#q&a") + "y"](r)
    }, c), Qa[l(527, "FZgH")]()
  };
  cr = o[n(811, "lgmT")](setInterval, s, t), cr[n(808, "eThB")](), o[n(439, "L*I(")](r);
  let a = ft();
  Ja = setInterval(() => {
    let l = n,
      u = ft(),
      c = o[l(865, "s9xO")](u, a);
    if (a = u, Fn() || un()) return;
    let d = (o[l(660, "Dntm")]($e) ?? pu ?? e)[l(592, ")P$r")]();
    if (!d || ls(d)) return;
    let h = Yi(u),
      p = c > mS;
    if (!h[l(388, "(v*D")] && !h[l(413, "96FV") + l(310, "q!n8")] && o[l(383, "Sn1w")](u - to, mu) || h[l(971, "MJlZ")] && h[l(463, "8wIf") + l(809, "mtZ[") + l(291, "lgmT")] !== null && h[l(457, "DpLK") + l(520, "e3m8") + l(866, "kkca")] <= Vw && o[l(364, ")P$r")](u - oh, Xw) && o[l(800, "O$PQ")](u - to, mu) || p && (!h[l(737, "JG^D")] || h[l(529, "JG^D") + l(729, "7HuV") + l(956, "s9xO")] !== null && o[l(630, "EGSQ")](h[l(351, "FHuD") + l(827, "xiv3") + l(546, "8wIf")], 1800000))) o[l(285, "#q&a")](s)
  }, hS), Ja[n(293, "q!n8")](), Ya = setTimeout(s, 60000), Ya[n(477, "GOmQ")]()
}

function eb(e) {
  let t = te,
    n = {
      ITWzb: function(s) {
        return s()
      },
      dRtwr: function(s) {
        return s()
      }
    };
  ur = (e ?? n[t(445, "$Qhp")]($e) ?? "")[t(880, "w5XP")]() || "*", Va = ft(), n[t(485, "mtZ[")](ku), fd()
}
async function tb() {
  let e = te,
    t = {
      wrqnk: function(a) {
        return a()
      },
      ftmTk: function(a) {
        return a()
      }
    },
    n;
  try {
    n = De(gu, [])
  } catch {
    return
  }
  if (!n[e(968, "FCp5")]) return;
  let o = t[e(688, "W&WY")]($e),
    s = t[e(960, "fdB1")](Ot);
  if (!o || !s) return;
  let r = [];
  for (let a = 0; a < n[e(507, "fdB1")]; a++) {
    let l = n[a];
    try {
      if (!(await Oe(s + (e(958, "8wIf") + "ag"), {
          method: e(318, "x*9z"),
          headers: {
            "content-type": e(1004, "mtZ[") + e(450, "d2zl") + e(366, "rML8"),
            authorization: e(708, "JG^D") + " " + o
          },
          body: JSON[e(250, "EGSQ") + e(916, "W&WY")]({
            license: o,
            device: Ut(),
            hit: l
          }),
          signal: AbortSignal[e(685, "cLtd") + "t"](8000)
        })).ok) r[e(745, "d2zl")](l)
    } catch {
      r[e(860, "EGSQ")](...n[e(719, "q!n8")](a));
      break
    }
  }
  try {
    je(gu, r[e(757, "tDKb")](-10))
  } catch {}
}

function sh(e) {
  let t = te,
    n = {
      fshmG: function(o) {
        return o()
      }
    };
  try {
    let o = De(gu, []);
    o[t(631, "W&WY")](e[t(845, "Sn1w")](0, 80)), je(gu, o[t(263, "GOmQ")](-10)), n[t(684, "$y*%")](tb)
  } catch {}
}
var lt, nh, _t, yu, te, Fw = null,
  Xa = () => !pt() && Fw ? Fw : Ue,
  hu = () => yu.join(Xa(), "policy" + ".cache"),
  as = () => yu.join(Xa(), "licens" + "e.key"),
  tS = 259200000,
  nS = 300000,
  oS = 900000,
  $w, Gw = () => {
    let e = te;
    if (pt()) return "";
    let t = (process.env.CH_WIRE_SECRET ?? "")[e(579, "FHuD")]();
    if (t) return t;
    return ""
  },
  sS, Uw, Bw = null,
  ft = () => Date["now"](),
  Zp = () => yu.join(Xa(), "device" + ".id"),
  eh = null,
  Yw, pS, Vw = 900000,
  Xw = 120000,
  mu = 30000,
  Zw = 300000,
  hS = 60000,
  mS = 90000,
  cr = null,
  Ya = null,
  Qa = null,
  Ja = null,
  jw = !1,
  pu = null,
  th = !1,
  xi = null,
  oh = 0,
  to = 0,
  ur = null,
  Va = 0,
  gu;
