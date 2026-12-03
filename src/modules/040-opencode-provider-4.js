// 040-opencode-provider-4.js
// role: opencode-provider-4  |  bundle lines 18207-18373 (166 lines)
// require-group wrapper: var Co = ee(() => { ... })

  _o();
  nw();
  iw();
  Qe = {
    chatgpt: vo,
    antigravity: tw,
    "opencode-zen": sw,
    "opencode-go": rw
  }

function or() {
  tu.clear(), Ep.clear()
}

function os(e) {
  return e.trim().toLowerCase()
}

function li(e) {
  return {
    email: e.email,
    label: e.label,
    enabled: e.enabled === 1,
    createdAt: e.created_at,
    lastSeenAt: e.last_seen_at,
    expiresAt: e.expires_at ?? null,
    licenseKey: e.license_key ?? null,
    allowedModels: gW(e.allowed_models),
    tenant: e.tenant ?? null
  }
}

function gW(e) {
  if (!e) return null;
  try {
    let t = JSON.parse(e);
    return Array.isArray(t) ? t.filter((n) => typeof n === "string") : null
  } catch {
    return null
  }
}

function qp() {
  return Y().query("SELECT * FROM share_users ORDER BY created_at").all().map(li)
}

function ci(e) {
  let t = os(e);
  if (!bt()) {
    let o = Date.now(),
      s = tu.get(t);
    if (s && o - s.at < uw) return s.user;
    let r = Y().query("SELECT * FROM share_users WHERE email = ?").get(t),
      a = r ? li(r) : null;
    if (a) tu.set(t, {
      user: a,
      at: o
    });
    return a
  }
  let n = Y().query("SELECT * FROM share_users WHERE email = ?").get(t);
  return n ? li(n) : null
}

function Bt(e) {
  if (!bt()) {
    let n = Date.now(),
      o = Ep.get(e);
    if (o && n - o.at < uw) return o.user;
    let s = Y().query("SELECT * FROM share_users WHERE license_key = ?").get(e),
      r = s ? li(s) : null;
    if (r) Ep.set(e, {
      user: r,
      at: n
    }), tu.set(r.email, {
      user: r,
      at: n
    });
    return r
  }
  let t = Y().query("SELECT * FROM share_users WHERE license_key = ?").get(e);
  return t ? li(t) : null
}

function nu(e) {
  return Y().query("SELECT * FROM share_users WHERE tenant = ?").all(e).map(li)
}

function ui(e) {
  let n = (e.startsWith("lk_") ? e.slice(3) : e).replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 16) || "k",
    o = cw.createHash("sha256").update(e).digest("hex").slice(0, 12);
  return os(`key-${n}-${o}@apikey.local`)
}

function Da(e, t) {
  let n = Bt(e);
  if (!n) {
    if (!t) return null;
    let o = ui(e);
    return Y().query("INSERT OR IGNORE INTO share_users(email, label, enabled, created_at, license_key, tenant) VALUES (?, ?, 1, ?, ?, ?)").run(o, "apikey", Date.now(), e, t), or(), Bt(e)
  }
  if (t && n.tenant !== t && e !== t) return n;
  return Y().query("UPDATE share_users SET tenant = ? WHERE license_key = ?").run(t, e), or(), Bt(e)
}

function dw(e) {
  if (e === null || e === void 0) return null;
  let t = Number(e);
  if (!Number.isInteger(t) || t < 1 || t > lw) throw Error(`expire hours must be a whole number 1-${lw}`);
  return t
}

function di(e, t, n, o, s) {
  let r = os(e);
  if (!fW.test(r)) throw Error(`invalid email: ${e}`);
  if (ci(r)) throw Error(`already added: ${r}`);
  let a = dw(n),
    l = Date.now();
  return Y().query("INSERT INTO share_users(email, label, enabled, created_at, expires_at, license_key, allowed_models) VALUES (?, ?, 1, ?, ?, ?, ?)").run(r, t?.trim() || null, l, a === null ? null : l + a * 3600000, o ?? null, s?.length ? JSON.stringify(s) : null), or(), ci(r)
}

function yW(e, t) {
  let n = dw(t),
    o = os(e),
    s = n === null ? Y().query("UPDATE share_users SET expires_at = NULL WHERE email = ?").run(o) : Y().query("UPDATE share_users SET expires_at = created_at + ? WHERE email = ?").run(n * 3600000, o);
  return or(), s.changes > 0
}

function Na(e, t = Date.now()) {
  return e.expiresAt !== null && e.expiresAt <= t
}

function pw(e = Date.now()) {
  let t = Y().query("SELECT email FROM share_users WHERE expires_at IS NOT NULL AND expires_at <= ?").all(e);
  if (t.length) Y().query("DELETE FROM share_users WHERE expires_at IS NOT NULL AND expires_at <= ?").run(e), or();
  return t.map((n) => n.email)
}

function Op(e) {
  let t = Y().query("DELETE FROM share_users WHERE email = ?").run(os(e)).changes > 0;
  return or(), t
}

function hw(e, t) {
  let n = Y().query("UPDATE share_users SET enabled = ? WHERE email = ?").run(t ? 1 : 0, os(e)).changes > 0;
  return or(), n
}

function Mp(e) {
  let t = os(e),
    n = Date.now();
  if (!bt()) {
    let o = aw.get(t) ?? 0;
    if (n - o < mW) return;
    aw.set(t, n)
  }
  Y().query("UPDATE share_users SET last_seen_at = ? WHERE email = ?").run(n, t)
}

function La(e) {
  return `share:${os(e)}`
}
var cw, uw = 1e4,
  mW = 60000,
  tu, Ep, aw, fW, lw = 8760;
