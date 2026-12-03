// 047-announcements.js
// role: announcements  |  bundle lines 19740-19826 (86 lines)
// require-group wrapper: var rs = ee(() => { ... })

  ct();
  Ss();
  Vi();
  Dr();
  Co();
  pi();
  Up();
  Lp();
  ru();
  ze();
  $a();
  qw = require("crypto"), is = [];
  wi = []

function Vp() {
  try {
    return De(Nw, [])
  } catch {
    return []
  }
}

function du() {
  try {
    return new Set(De(Jp, []))
  } catch {
    return new Set
  }
}

function VW() {
  let e = du();
  return Vp().filter((t) => !e.has(t.id)).length
}

function XW(e) {
  let t = du();
  t.add(e), je(Jp, [...t].slice(-500))
}

function ZW() {
  let e = du();
  for (let t of Vp()) e.add(t.id);
  je(Jp, [...e].slice(-500))
}
async function eS(e) {
  let t = $e();
  if (!t || !/^[A-Za-z0-9._-]+$/.test(e)) return null;
  try {
    let n = await Oe(`${Ot()}/v1/announcements/img/${encodeURIComponent(e)}`, {
      headers: {
        authorization: `Bearer ${t}`
      },
      signal: AbortSignal.timeout(15000)
    });
    return n.ok ? n : null
  } catch {
    return null
  }
}
async function Lw() {
  let e = $e();
  if (!e) return;
  try {
    let t = await Oe(`${Ot()}/v1/announcements`, {
      headers: {
        authorization: `Bearer ${e}`,
        "x-ch-device": Ut(),
        "x-ch-appver": st
      },
      signal: AbortSignal.timeout(12000)
    });
    if (!t.ok) {
      C.info(`announcements fetch status=${t.status}`);
      return
    }
    let n = await t.json();
    if (Array.isArray(n?.announcements)) je(Nw, n.announcements.filter((o) => o && typeof o.id === "string" && typeof o.title === "string").slice(0, JW))
  } catch (t) {
    C.info(`announcements fetch failed: ${t instanceof Error?t.message:t}`)
  }
}
var Nw = "announcements",
  Jp = "announcementsRead",
  JW = 50;
