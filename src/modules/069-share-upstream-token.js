// 069-share-upstream-token.js
// role: share-upstream-token  |  bundle lines 23548-23642 (94 lines)
// require-group wrapper: var lk = ee(() => { ... })

  Zt();
  Ls();
  cT = rk({
    failRefreshMs: 15000,
    fetchKeys: async () => {
      let e = async () => {
        let n = await Oe(iT, {
          headers: {
            accept: "application/json",
            originator: Sn,
            "user-agent": Ns
          },
          signal: AbortSignal.timeout(5000)
        });
        if (!n.ok) throw Error(`jwks HTTP ${n.status}`);
        return (await n.json()).keys
      }, t = Date.now();
      try {
        return await e()
      } catch (n) {
        if (Date.now() - t >= 1500) throw n;
        return await Bun.sleep(300), await e()
      }
    }
  })

function Mh() {
  try {
    let e = yr.statSync(Ku).mtimeMs;
    if (cl && cl.mtimeMs === e) return cl.cred;
    let t = JSON.parse(yr.readFileSync(Ku, "utf8"));
    if (typeof t.refreshToken !== "string" || !t.refreshToken) return null;
    let n = {
      accessToken: typeof t.accessToken === "string" ? t.accessToken : "",
      refreshToken: t.refreshToken,
      expiresAt: Number(t.expiresAt) || 0,
      chatgptAccountId: typeof t.chatgptAccountId === "string" ? t.chatgptAccountId : void 0
    };
    return cl = {
      cred: n,
      mtimeMs: e
    }, n
  } catch {
    return null
  }
}

function uk() {
  return Mh() !== null
}

function Dh() {
  return Mh()?.chatgptAccountId
}

function dT(e) {
  yr.writeFileSync(Ku, JSON.stringify(e, null, 2) + `
`), cl = {
    cred: e,
    mtimeMs: yr.statSync(Ku).mtimeMs
  }
}
async function Nh() {
  let e = Mh();
  if (!e) throw Error("share upstream credential not configured");
  if (e.accessToken && e.expiresAt - uT > Date.now()) return e.accessToken;
  Oh ??= (async () => {
    try {
      let t = await Br(e.refreshToken),
        n = Vo(t, {
          refreshToken: e.refreshToken,
          chatgptAccountId: e.chatgptAccountId
        }),
        o = {
          accessToken: n.accessToken,
          refreshToken: n.refreshToken || e.refreshToken,
          expiresAt: n.expiresAt,
          chatgptAccountId: n.chatgptAccountId ?? e.chatgptAccountId
        };
      return dT(o), o
    } finally {
      Oh = null
    }
  })();
  try {
    return (await Oh).accessToken
  } catch (t) {
    throw C.error(`share upstream refresh failed: ${t instanceof Error?t.message:t}`), Error("share upstream token refresh failed")
  }
}
var yr, ck, Ku, uT = 60000,
  cl = null,
  Oh = null;
