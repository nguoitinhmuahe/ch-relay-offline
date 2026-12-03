// 080-service-install.js
// role: service-install  |  bundle lines 30821-31081 (260 lines)
// NOTE: this is also the entry file — it ends with the CLI dispatch and main()
// require-group wrapper: var Mx = ee(() => { ... })

  Vt();
  Oi = require("fs"), Dt = require("path"), Ex = Dt.resolve("D:\\egg-gateway\\egg-gatewaydist-1.2.28\\public-build\\src", ".."), qx = Dt.join(Ue, "ch-relay-service.cmd"), Ox = Dt.join(Ue, "ch-relay-service.vbs"), sm = Dt.join(Ue, "ch-relay-task.xml");
  Di = Dt.join(process.env.SystemRoot ?? "C:\\Windows", "System32")
Vt();
ct();
Xn();
Et();
var Li = require("fs");

function rm() {
  try {
    let e = Number(Li.readFileSync(Ui, "utf8"));
    if (e && e !== process.pid) process.kill(e);
    console.log(`stopped pid ${e}`)
  } catch {
    console.log("no running instance")
  }
}
var [im = "start", ...sn] = process.argv.slice(2), Ni = (e) => {
  let t = sn.indexOf(`--${e}`);
  return t >= 0 ? sn[t + 1] : void 0
};
async function kA() {
  if (im === "version" || im === "--version") {
    await Promise.resolve();
    console.log(st);
    return
  }
  switch (Wr(), Y(), im) {
    case "repair": {
      await Promise.resolve().then(() => mh());
      await _u();
      break
    }
    case "start": {
      await Promise.resolve().then(() => ko());
      if (Ks && !process.env.CH_CHAINED && ($e() || Li.existsSync(Bi))) try {
        await Promise.resolve().then(() => mh());
        await _u(process.argv.slice(2));
        return
      } catch (h) {
        console.error(`[ch-relay] stub repair failed (${h instanceof Error?h.message:h}) \u2014 starting local console so license can be updated`)
      }
      let t = Number(process.env.CH_WAIT_PID ?? 0);
      if (t) {
        let h = Date.now();
        while (Date.now() - h < 15000) {
          try {
            process.kill(t, 0)
          } catch {
            break
          }
          await Bun.sleep(120)
        }
      }
      let n = Number(Ni("port") ?? ln),
        o = Number(Ni("share-port") ?? co);
      for (let h of [n, o])
        if (h > 0) Bun.serve({
          port: h,
          hostname: "127.0.0.1",
          fetch: () => new Response(null, {
            status: 503
          })
        }).stop(!0);
      let s = $e(Ni("license"));
      if (s) {
        try {
          let h = await cs(s);
          console.log(`[ch-relay] policy loaded v${h.v} source=${h.source}`)
        } catch (h) {
          console.error(`[ch-relay] ${h instanceof Error?h.message:h} \u2014 running as a plain relay`)
        }
        if (Xe() || !ls(s)) Eo(s)
      }
      if (n > 0) {
        await Promise.resolve().then(() => Jb());
        Qb(n)
      }
      if (o > 0) {
        await Promise.resolve().then(() => mx());
        hx(o)
      }
      let r = Number(Ni("admin-port") ?? (De("adminPort", 0) || process.env.CH_ADMIN_PORT || pm));
      if (r > 0) try {
        await Promise.resolve().then(() => Px());
        let p = n > 0 ? n : o > 0 ? o : ln;
        if (Ix(r, "127.0.0.1", {
            mainPort: p
          }), De("adminPort", 0) !== r) je("adminPort", r)
      } catch (h) {
        console.error(`[ch-relay] admin console failed on :${r}`, h)
      }
      Li.writeFileSync(Ui, String(process.pid));
      try {
        await Promise.resolve().then(() => _i());
        db()
      } catch {}
      setInterval(vm, 600000).unref();
      {
        let h = Number(process.env.CH_LOOP_LAG_MS ?? 15000);
        if (h > 0) {
          let p = Date.now();
          setInterval(() => {
            let f = Date.now(),
              m = f - p - 1000;
            if (p = f, m > h) console.log(`[ch-relay] ${new Date().toISOString()} WARN looplag ${Math.round(m/100)/10}s`)
          }, 1000).unref()
        }
      }
      await Promise.resolve().then(() => pi());
      let l = () => {
        let h = pw();
        if (h.length) console.log(`[ch-relay] ${new Date().toISOString()} INFO share users expired: ${h.join(", ")}`)
      };
      l(), setInterval(l, 60000).unref();
      await Promise.resolve().then(() => Ti());
      let c = () => {
        try {
          wb()
        } catch (h) {
          console.error("[ch-relay] share event purge failed", h)
        }
      };
      c(), setInterval(c, 21600000).unref();
      let d = Number(process.env.CH_QUOTA_POLL_MS ?? 120000);
      if (d > 0) {
        let h = !1,
          p = async () => {
            if (h) return;
            h = !0;
            try {
              await Promise.resolve().then(() => kt());
              await Promise.resolve().then(() => _o());
              await Promise.resolve().then(() => Hs());
              await Promise.resolve().then(() => Ti());
              let k = 0;
              for (let y of Ie("chatgpt")) {
                if (!y.enabled || !vo.refreshQuota) continue;
                if (!ag(y)) continue;
                if (k > 0) {
                  let S = 2500 + Math.floor(Math.random() * 5000);
                  await new Promise((T) => setTimeout(T, S))
                }
                try {
                  await vo.refreshQuota(y), k++;
                  let S = hn(y.id);
                  if (S) hr(String(S.email ?? y.email ?? y.id), S, "wham")
                } catch (S) {
                  console.error(`[ch-relay] wham poll ${y.email??y.id}:`, S instanceof Error ? S.message : S)
                }
              }
              kb()
            } catch {} finally {
              h = !1
            }
          };
        p(), setInterval(() => void p(), d).unref()
      }(await Promise.resolve().then(() => (Up(), Aw))).warmStats();
      try {
        await Promise.resolve().then(() => Mo());
        await io(Boolean(s)), setInterval(() => {
          io().catch(() => {})
        }, 5000).unref()
      } catch (h) {
        console.error("[ch-relay] catalog refresh failed", h)
      }
      break
    }
    case "import": {
      await Promise.resolve().then(() => _h());
      console.log(await Lu());
      break
    }
    case "sync": {
      await Promise.resolve().then(() => Mo());
      let t = Number(Ni("port") ?? (ln > 0 ? ln : co));
      console.log(await Ou(t));
      break
    }
    case "unsync": {
      await Promise.resolve().then(() => Mo());
      console.log({
        ok: Mu()
      });
      break
    }
    case "service": {
      let e = await Promise.resolve().then(() => (Mx(), {})),
        t = sn[0];
      if (t === "install") console.log(await yA(Number(Ni("port") ?? ln)));
      else if (t === "uninstall") console.log(await wA()), rm();
      else if (t === "restart") rm(), console.log("restarting");
      else console.log(await bA());
      break
    }
    case "allow": {
      let e = await Promise.resolve().then(() => (pi(), {})),
        t = sn.indexOf("--hours"),
        n = t >= 0 ? Number(sn[t + 1]) : null,
        o = t >= 0 ? [...sn.slice(0, t), ...sn.slice(t + 2)] : sn,
        [s, r, ...a] = o;
      if (s === "add" && r) console.log(di(r, a.join(" ") || null, n));
      else if (s === "expire" && r && a[0]) console.log({
        ok: yW(r, a[0] === "off" ? null : Number(a[0]))
      });
      else if (s === "remove" && r) console.log({
        removed: Op(r)
      });
      else if (s === "disable" && r) console.log({
        ok: hw(r, !1)
      });
      else if (s === "enable" && r) console.log({
        ok: hw(r, !0)
      });
      else if (s === "list" || !s) console.table(qp());
      else console.log("usage: ch-relay allow [list|add <email> [label] [--hours N]|expire <email> <hours|off>|remove <email>|enable <email>|disable <email>]"), process.exit(1);
      break
    }
    case "admin": {
      let e = await Promise.resolve().then(() => (em(), {})),
        t = sn.indexOf("--pass"),
        n = t >= 0 ? sn[t + 1] : void 0,
        o = t >= 0 ? [...sn.slice(0, t), ...sn.slice(t + 2)] : sn,
        s = o.includes("--viewer");
      if (s) o = o.filter((h) => h !== "--viewer");
      let [r, a, ...l] = o, u = () => {
        let p = new Uint8Array(16);
        return crypto.getRandomValues(p), [...p].map((f) => "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789" [f % 54]).join("")
      }, d = (process.env.CH_LANG ?? De("lang", "vi")) === "en" ? "password (save now, shown only once)" : "password (l\u01B0u l\u1EA1i, ch\u1EC9 hi\u1EC7n 1 l\u1EA7n)";
      if (r === "add" && a) {
        let h = n ?? u();
        if (console.log(await rA(a, h, l.join(" ") || null, s ? "viewer" : "admin")), !n) console.log(`${d}: ${h}`)
      } else if (r === "remove" && a) console.log({
        removed: aA(a)
      });
      else if (r === "passwd" && a) {
        let h = n ?? u();
        if (console.log({
            ok: await lA(a, h)
          }), !n) console.log(`${d}: ${h}`)
      } else if (r === "role" && a && l[0]) console.log({
        ok: iA(a, l[0])
      });
      else if (r === "list" || !r) console.table(Vh());
      else console.log("usage: ch-relay admin [list|add <user> [label] [--pass P] [--viewer]|remove <user>|passwd <user> [--pass P]|role <user> <admin|viewer>]"), process.exit(1);
      break
    }
    case "stop":
      rm();
      break;
    default:
      console.log("usage: ch-relay [start|stop|import|sync|unsync|allow|admin|service install|uninstall|restart|status] [--port N] [--share-port N] [--admin-port N]"), process.exit(1)
  }
}
kA().catch((e) => {
  console.error(e), process.exit(1)
});
