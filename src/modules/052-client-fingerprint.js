// 052-client-fingerprint.js
// role: client-fingerprint  |  bundle lines 21190-21375 (185 lines)
// require-group wrapper: var mh = ee(() => { ... })

  Vt();
  _i();
  lh();
  pb = require("child_process"), vu = require("fs"), Oo = require("path")
async function tl(e) {
  let t = new Uint8Array(await e.arrayBuffer()),
    n = (e.headers.get("content-encoding") ?? "").toLowerCase().trim(),
    o = t;
  if (n === "zstd") o = Bun.zstdDecompressSync(t);
  else if (n === "gzip" || n === "x-gzip") o = Bun.gunzipSync(t);
  else if (n === "deflate") o = Bun.inflateSync(t);
  else if (n === "br") o = (await import("zlib")).brotliDecompressSync(t);
  else if (n && n !== "identity") throw Error(`unsupported content-encoding ${n}`);
  return o
}
async function dr(e) {
  return new TextDecoder().decode(await tl(e))
}

function Wu(e, t) {
  if (!t.includes("json")) return "gpt-image";
  try {
    let n = JSON.parse(new TextDecoder().decode(e))?.model;
    return typeof n === "string" && n ? n : "gpt-image"
  } catch {
    return "gpt-image"
  }
}

function vS() {
  if (fh) return fh;
  let e = De("share.ipSalt", null);
  if (!e) e = Su.randomBytes(16).toString("hex"), je("share.ipSalt", e);
  return fh = e
}

function pr(e, t) {
  let o = (e.get("cf-connecting-ip") ?? e.get("x-forwarded-for")?.split(",")[0] ?? e.get("x-real-ip") ?? t ?? null)?.trim() ?? "";
  return o && o.length <= 64 ? o : null
}

function Mn(e, t = {}) {
  let n = (e.get("user-agent") ?? "").replace(/[^\x20-\x7e]/g, "").slice(0, 80).trim(),
    o = pr(e, t.peer),
    s = e.get("x-codex-installation-id");
  try {
    return {
      client: n || null,
      sessionKey: t.sessionKey ? gh(t.sessionKey, 16) : null,
      ipHash: o ? gh(o, 12) : null,
      device: s ? gh(s, 12) : null
    }
  } catch (r) {
    return C.error("client info failed", String(r)), {
      client: n || null,
      sessionKey: null,
      ipHash: null,
      device: null
    }
  }
}

function Tu(e, t, n, o) {
  try {
    let s = `${e}|${t}`,
      r = Wi.get(s);
    if (r) {
      r.n++;
      return
    }
    if (Wi.size >= WS) return;
    if (Wi.set(s, {
        ts: Date.now(),
        kind: e,
        email: t,
        ipHash: n,
        detail: o?.slice(0, 120) ?? null,
        n: 1
      }), !Si) Si = setTimeout(AS, _S), Si.unref?.()
  } catch (s) {
    C.error("share event failed", String(s))
  }
}

function AS() {
  if (Si) clearTimeout(Si);
  if (Si = null, Wi.size === 0) return;
  let e = [...Wi.values()];
  Wi.clear();
  try {
    let t = Date.now();
    if (t - hb >= 3600000) hb = t, yh = 0;
    let n = Y(),
      o = n.query("INSERT INTO share_events(ts, kind, email, ip_hash, detail, n) VALUES (?, ?, ?, ?, ?, ?)");
    n.transaction(() => {
      for (let s of e) {
        if (yh >= SS) return;
        o.run(s.ts, s.kind, s.email, s.ipHash, s.detail, s.n), yh++
      }
    })()
  } catch (t) {
    C.error("share event flush failed", String(t))
  }
}

function wb(e = Date.now()) {
  return Y().query("DELETE FROM share_events WHERE ts < ?").run(e - TS).changes
}

function bb(e) {
  let t = ["ts >= ?"],
    n = [e.since ?? 0];
  if (e.email) t.push("email = ?"), n.push(e.email);
  return n.push(e.limit), Y().query(`SELECT id, ts, kind, email, detail, n FROM share_events WHERE ${t.join(" AND ")} ORDER BY id DESC LIMIT ?`).all(...n)
}

function no(e, t) {
  try {
    let n = {
        short_percent: ps(t.shortPercent),
        short_reset_at: ps(t.shortResetAt),
        weekly_percent: ps(t.weeklyPercent),
        weekly_reset_at: ps(t.weeklyResetAt),
        plan: typeof t.plan === "string" && /^[A-Za-z0-9_ -]{1,24}$/.test(t.plan) ? t.plan : null
      },
      o = JSON.stringify([n.short_percent, n.weekly_percent, n.plan]),
      s = Date.now(),
      r = mb.get(e);
    if (r && r.sig === o && s - r.at < 600000) return;
    if (r && s - r.at < CS) return;
    mb.set(e, {
      at: s,
      sig: o
    }), Y().query(`INSERT INTO share_quota(email, short_percent, short_reset_at, weekly_percent, weekly_reset_at, plan, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(email) DO UPDATE SET short_percent = excluded.short_percent, short_reset_at = excluded.short_reset_at,
         weekly_percent = excluded.weekly_percent, weekly_reset_at = excluded.weekly_reset_at, plan = excluded.plan, updated_at = excluded.updated_at`).run(e, n.short_percent, n.short_reset_at, n.weekly_percent, n.weekly_reset_at, n.plan, s)
  } catch (n) {
    C.error("share quota save failed", String(n))
  }
}

function hr(e, t, n) {
  try {
    let o = ps(t.shortPercent),
      s = ps(t.weeklyPercent);
    if (o === null && s === null) return;
    let r = `${o}|${s}`,
      a = Date.now(),
      l = `${e}|${n}`,
      u = gb.get(l);
    if (u && u.sig === r && a - u.at < fb) return;
    if (u && e.endsWith("@apikey.local") && a - u.at < fb) return;
    gb.set(l, {
      at: a,
      sig: r
    }), Y().query(`INSERT INTO quota_samples(ts, email, source, short_percent, short_reset_at, weekly_percent, weekly_reset_at, plan)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(a, e, n, o, ps(t.shortResetAt), s, ps(t.weeklyResetAt), t.plan ?? null);
    let c = yb.get(e);
    if (c !== r) {
      let d = c?.split("|")[0];
      C.info(`share quota: short=${o}%${c&&d!==String(o)?` (was ${d}%)`:""} weekly=${s}% src=${n} user=${e}`), yb.set(e, r)
    }
  } catch (o) {
    C.error("quota sample save failed", String(o))
  }
}

function kb(e = Date.now()) {
  return Y().query("DELETE FROM quota_samples WHERE ts < ?").run(e - 2592000000).changes
}
var Su, fh = null,
  gh = (e, t) => Su.createHash("sha256").update(vS()).update(e).digest("hex").slice(0, t),
  _S = 30000,
  WS = 200,
  SS = 500,
  TS = 2592000000,
  Wi, hb = 0,
  yh = 0,
  Si = null,
  CS = 60000,
  mb, ps = (e) => typeof e === "number" && Number.isFinite(e) ? e : null,
  fb = 60000,
  gb, yb;
