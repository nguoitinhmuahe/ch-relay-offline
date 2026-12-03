// 078-admin-console-serve.js
// role: admin-console-serve  |  bundle lines 30595-30742 (147 lines)
// require-group wrapper: var em = ee(() => { ... })

  ct();
  sA = /^[A-Za-z0-9._-]{3,32}$/;
  yl = new Map

function nm(e, t) {
  let n = `<!doctype html><html><head><meta charset="utf-8"><title>Open Egg Proxy \u2014 Sign in</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%20width%3D%2232%22%20height%3D%2232%22%3E%3Cg%20transform%3D%22translate(0%202)%22%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2248%22%20rx%3D%2225%22%20ry%3D%2222%22%20fill%3D%22%23f7c948%22%2F%3E%3Ccircle%20cx%3D%2242%22%20cy%3D%2247.5%22%20r%3D%223.2%22%20fill%3D%22%231b1c1f%22%2F%3E%3Ccircle%20cx%3D%2258%22%20cy%3D%2247.5%22%20r%3D%223.2%22%20fill%3D%22%231b1c1f%22%2F%3E%3Cpath%20d%3D%22M46%2051h8l-4%205Z%22%20fill%3D%22%23ee8a35%22%20stroke%3D%22%23ee8a35%22%20stroke-width%3D%221.2%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M20%2062l7-6%207%208%208-8%208%208%208-8%208%208%207-8%207%206c0%2020-13%2034-30%2034S20%2082%2020%2062Z%22%20fill%3D%22%23f4e6c4%22%20stroke%3D%22%23c9ab72%22%20stroke-width%3D%222.4%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M73%2056l7%206c0%2020-13%2034-30%2034%2012-4%2022-16%2022-32Z%22%20fill%3D%22%23dcc391%22%2F%3E%3Cellipse%20cx%3D%2227%22%20cy%3D%2261%22%20rx%3D%226.5%22%20ry%3D%224.2%22%20transform%3D%22rotate(-35%2027%2061)%22%20fill%3D%22%23eeb22c%22%2F%3E%3Cellipse%20cx%3D%2273%22%20cy%3D%2261%22%20rx%3D%226.5%22%20ry%3D%224.2%22%20transform%3D%22rotate(35%2073%2061)%22%20fill%3D%22%23eeb22c%22%2F%3E%3Cg%20transform%3D%22rotate(-11%2050%2037)%22%3E%3Cpath%20d%3D%22M17%2038l7-7%207%208%208-8%208%208%208-8%208%208%208-8%2012%207C83%2015%2068%201%2050%201S17%2015%2017%2038Z%22%20fill%3D%22%23f4e6c4%22%20stroke%3D%22%23c9ab72%22%20stroke-width%3D%222.4%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M71%2031l12%207C83%2015%2068%201%2050%201c14%204%2024%2016%2024%2031Z%22%20fill%3D%22%23dcc391%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E" /></head>
<body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#0b0c0e;color:#ecebe6">
<form method="post" action="/login" style="position:relative;padding:40px 44px;background:#131518;border:1px solid rgba(255,255,255,.08);border-radius:18px;box-shadow:0 16px 40px -12px rgba(0,0,0,.6);width:320px">
<button type="button" id="langBtn" style="position:absolute;top:14px;right:16px;font-size:11px;font-weight:600;padding:4px 8px;border:1px solid rgba(255,255,255,.12);border-radius:6px;background:#191c20;color:#aeada7;cursor:pointer">EN</button>
<div style="display:flex;justify-content:center;margin-bottom:10px"><svg width="44" height="44" viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(0 2)"><ellipse cx="50" cy="48" rx="25" ry="22" fill="#f7c948"/><ellipse cx="34.5" cy="53.5" rx="3.6" ry="2.4" fill="#f59a8b" opacity=".7"/><ellipse cx="65.5" cy="53.5" rx="3.6" ry="2.4" fill="#f59a8b" opacity=".7"/><circle cx="42" cy="47.5" r="2.7" fill="#1b1c1f"/><circle cx="58" cy="47.5" r="2.7" fill="#1b1c1f"/><circle cx="42.9" cy="46.6" r=".9" fill="#fff"/><circle cx="58.9" cy="46.6" r=".9" fill="#fff"/><path d="M46 51h8l-4 5Z" fill="#ee8a35" stroke="#ee8a35" stroke-width="1.2" stroke-linejoin="round"/><path d="M20 62l7-6 7 8 8-8 8 8 8-8 8 8 7-8 7 6c0 20-13 34-30 34S20 82 20 62Z" fill="#f4e6c4" stroke="#c9ab72" stroke-width="1.8" stroke-linejoin="round"/><path d="M73 56l7 6c0 20-13 34-30 34 12-4 22-16 22-32Z" fill="#dcc391"/><ellipse cx="27" cy="61" rx="6.5" ry="4.2" transform="rotate(-35 27 61)" fill="#eeb22c"/><ellipse cx="73" cy="61" rx="6.5" ry="4.2" transform="rotate(35 73 61)" fill="#eeb22c"/><g transform="rotate(-11 50 37)"><path d="M17 38l7-7 7 8 8-8 8 8 8-8 8 8 8-8 12 7C83 15 68 1 50 1S17 15 17 38Z" fill="#f4e6c4" stroke="#c9ab72" stroke-width="1.8" stroke-linejoin="round"/><path d="M71 31l12 7C83 15 68 1 50 1c14 4 24 16 24 31Z" fill="#dcc391"/><path d="M28 20c3-7 9-11 15-12" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linecap="round"/></g></g></svg></div>
<h1 style="font-size:20px;font-weight:600;margin:0 0 6px;text-align:center">Open Egg Proxy</h1>
<p id="subTxt" style="font-size:13px;color:#85847e;margin:0 0 22px;text-align:center">\u0110\u0103ng nh\u1EADp \u0111\u1EC3 qu\u1EA3n l\xFD</p>
${e?`<p id="errTxt" data-vi="${tm(e)}" data-en="${tm(t??e)}" style="font-size:13px;color:#ec6f76;margin:0 0 14px;text-align:center">${tm(e)}</p>`:""}
<input id="uIn" name="username" autocomplete="username" required placeholder="T\xEAn \u0111\u0103ng nh\u1EADp" style="width:100%;box-sizing:border-box;font-size:14px;padding:11px 14px;margin-bottom:12px;border:1px solid rgba(255,255,255,.12);border-radius:10px;background:#0b0c0e;color:#ecebe6">
<input id="pIn" name="password" type="password" autocomplete="current-password" required placeholder="M\u1EADt kh\u1EA9u" style="width:100%;box-sizing:border-box;font-size:14px;padding:11px 14px;margin-bottom:18px;border:1px solid rgba(255,255,255,.12);border-radius:10px;background:#0b0c0e;color:#ecebe6">
<button id="subBtn" type="submit" style="width:100%;font-size:14px;font-weight:600;padding:11px;border:0;border-radius:10px;background:#d6b882;color:#17120a;cursor:pointer">\u0110\u0103ng nh\u1EADp</button>
</form>
<script>
(function(){
var k='ch-relay-lang';
var q=new URLSearchParams(location.search).get('lang');
var lang=(q==='en'||q==='vi')?q:(localStorage.getItem(k)||'vi');
function apply(){
  var en=lang==='en';
  try{localStorage.setItem(k,lang);}catch(e){}
  document.getElementById('langBtn').textContent=en?'EN':'VI';
  document.getElementById('subTxt').textContent=en?'Sign in to manage':'\u0110\u0103ng nh\u1EADp \u0111\u1EC3 qu\u1EA3n l\xFD';
  document.getElementById('uIn').placeholder=en?'Username':'T\xEAn \u0111\u0103ng nh\u1EADp';
  document.getElementById('pIn').placeholder=en?'Password':'M\u1EADt kh\u1EA9u';
  document.getElementById('subBtn').textContent=en?'Sign in':'\u0110\u0103ng nh\u1EADp';
  var err=document.getElementById('errTxt');
  if(err) err.textContent=en?(err.getAttribute('data-en')||err.textContent):(err.getAttribute('data-vi')||err.textContent);
}
document.getElementById('langBtn').onclick=function(){lang=lang==='en'?'vi':'en';apply();};
apply();
})();
</script></body></html>`;
  return new Response(n, {
    status: e ? 401 : 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store"
    }
  })
}

function om(e, t) {
  let n = new Headers({
    location: e,
    "cache-control": "no-store"
  });
  if (t) n.set("set-cookie", t);
  return new Response(null, {
    status: 302,
    headers: n
  })
}

function pA(e, t) {
  return e.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || t.requestIP(e)?.address || "unknown"
}
async function hA(e, t) {
  let n = e.headers.get("origin"),
    o = new URL(e.url);
  if (n) {
    let u = e.headers.get("x-forwarded-proto") ?? o.protocol.replace(/:$/, ""),
      c = e.headers.get("x-forwarded-host") ?? o.host;
    if (n !== `${u}://${c}` && n !== o.origin) return q(403, "foreign origin", "forbidden")
  }
  let s = pA(e, t);
  if (Tx(s)) return nm("Qu\xE1 nhi\u1EC1u l\u1EA7n sai, th\u1EED l\u1EA1i sau 15 ph\xFAt.", "Too many failed attempts, try again in 15 minutes.");
  let r = "",
    a = "";
  if ((e.headers.get("content-type") ?? "").includes("application/json")) {
    let u = await e.json().catch(() => ({}));
    r = u.username ?? "", a = u.password ?? ""
  } else {
    let u = await e.formData().catch(() => null);
    r = String(u?.get("username") ?? ""), a = String(u?.get("password") ?? "")
  }
  if (!await xx(r, a)) return Ax(s), C.warn(`admin login failed user=${r} ip=${s}`), nm("Sai t\xE0i kho\u1EA3n ho\u1EB7c m\u1EADt kh\u1EA9u.", "Invalid username or password.");
  return Cx(s), C.info(`admin login ok user=${r} ip=${s}`), om("/", Wx(e, vx(r)))
}

function Ix(e, t = "127.0.0.1", n = {}) {
  if (n.mainPort) Uu(n.mainPort, Date.now());
  let o = Bun.serve({
    port: e,
    hostname: t,
    idleTimeout: 0,
    development: !1,
    routes: {
      "/healthz": () => Response.json({
        ok: !0
      }),
      "/": ll,
      "/guide": () => new Response(String(gx), {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store"
        }
      }),
      "/login": {
        GET: (s) => Zh(s) ? om("/") : nm(),
        POST: (s) => hA(s, o)
      },
      "/logout": (s) => {
        let r = Xh(s);
        if (r) _x(r);
        return om("/login", Sx())
      }
    },
    fetch(s) {
      let r = new URL(s.url);
      if (r.pathname.startsWith("/api/")) {
        if (mA()) {
          let a = (s.headers.get("host") ?? r.host).trim(),
            l = (s.headers.get("x-forwarded-host") ?? "").trim();
          if (!Rx.test(a) || l && !Rx.test(l)) return q(403, "Loopback host required.", "forbidden_host")
        } else {
          let a = Zh(s);
          if (!a) return q(401, "Sign in required.", "unauthenticated");
          if (kx(a) === "viewer" && s.method !== "GET" && s.method !== "HEAD") return q(403, "View-only account.", "view_only")
        }
        return Bu(s, r)
      }
      if (s.headers.get("upgrade")?.toLowerCase() === "websocket") return new Response("websocket not supported", {
        status: 426
      });
      return q(404, "not found", "not_found")
    },
    error(s) {
      return C.error("admin server error", String(s)), q(500, "internal error")
    }
  });
  return C.info(`ch-relay admin console on http://${t}:${o.port}`), o
}
var tm = (e) => e.replace(/[&<>"']/g, (t) => `&#${t.charCodeAt(0)};`),
  mA = () => {
    let e = process.env.CH_ADMIN_OPEN;
    if (e !== void 0 && e !== "") return e === "1";
    return Vh().length === 0
  },
  Rx;
