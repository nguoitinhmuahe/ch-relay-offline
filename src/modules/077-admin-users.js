// 077-admin-users.js
// role: admin-users  |  bundle lines 30474-30594 (120 lines)
// require-group wrapper: var fx = ee(() => { ... })

  gx = require("B:/~BUN/root/customer-guide-s3zrbxjy.html")
async function rA(e, t, n, o = "admin") {
  if (e = e.trim(), !sA.test(e)) throw Error("username must be 3-32 chars of [a-z 0-9 . _ -]");
  if (t.length < 8) throw Error("password must be at least 8 characters");
  if (o !== "admin" && o !== "viewer") throw Error("role must be admin or viewer");
  if (gl(e)) throw Error(`admin user ${e} already exists`);
  let s = await Bun.password.hash(t);
  return Y().query("INSERT INTO admin_users(username, passhash, label, created_at, role) VALUES (?, ?, ?, ?, ?)").run(e, s, n ?? null, Date.now(), o), bx(gl(e))
}

function kx(e) {
  let t = e ? gl(e) : null;
  return t ? wx(t) : "admin"
}

function iA(e, t) {
  if (t !== "admin" && t !== "viewer") throw Error("role must be admin or viewer");
  return Y().query("UPDATE admin_users SET role = ? WHERE username = ?").run(t, e).changes > 0
}

function Vh() {
  return Y().query("SELECT * FROM admin_users ORDER BY created_at").all().map(bx)
}

function aA(e) {
  return Y().query("DELETE FROM admin_users WHERE username = ?").run(e).changes > 0
}
async function lA(e, t) {
  if (t.length < 8) throw Error("password must be at least 8 characters");
  let n = await Bun.password.hash(t);
  return Y().query("UPDATE admin_users SET passhash = ? WHERE username = ?").run(n, e).changes > 0
}
async function xx(e, t) {
  let n = gl(e.trim());
  if (!n || !n.enabled) return !1;
  return Bun.password.verify(t, n.passhash)
}

function cA() {
  let e = new Uint8Array(32);
  return crypto.getRandomValues(e), [...e].map((t) => t.toString(16).padStart(2, "0")).join("")
}

function vx(e) {
  let t = cA();
  return jo(Jh, `sess.${t}`, e, yx), t
}

function Xh(e) {
  let t = e.headers.get("cookie");
  if (!t) return null;
  for (let n of t.split(";")) {
    let o = n.indexOf("=");
    if (o < 0) continue;
    if (n.slice(0, o).trim() === Qh) {
      let s = n.slice(o + 1).trim();
      return /^[0-9a-f]{64}$/.test(s) ? s : null
    }
  }
  return null
}

function Zh(e) {
  let t = Xh(e);
  if (!t) return null;
  let n = As(Jh, `sess.${t}`);
  if (!n) return null;
  let o = gl(n);
  return o && o.enabled ? n : null
}

function _x(e) {
  xm(Jh, `sess.${e}`)
}

function Wx(e, t) {
  let n = e.headers.get("x-forwarded-proto") === "https" ? "; Secure" : "";
  return `${Qh}=${t}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${yx/1000}${n}`
}

function Sx() {
  return `${Qh}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`
}

function Tx(e) {
  let t = yl.get(e);
  if (!t) return !1;
  if (t.until > Date.now()) return !0;
  if (t.until) yl.delete(e);
  return !1
}

function Ax(e) {
  let t = yl.get(e) ?? {
    n: 0,
    until: 0
  };
  if (t.n += 1, t.n >= uA) t.until = Date.now() + dA, t.n = 0;
  yl.set(e, t)
}

function Cx(e) {
  yl.delete(e)
}
var Qh = "ch_admin",
  yx = 2592000000,
  Jh = "admin",
  sA, gl = (e) => Y().query("SELECT * FROM admin_users WHERE username = ?").get(e),
  wx = (e) => e.role === "viewer" ? "viewer" : "admin",
  bx = (e) => ({
    username: e.username,
    label: e.label,
    enabled: !!e.enabled,
    createdAt: e.created_at,
    role: wx(e)
  }),
  uA = 8,
  dA = 900000,
  yl;
