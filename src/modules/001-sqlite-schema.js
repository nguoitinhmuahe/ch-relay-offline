// 001-sqlite-schema.js
// role: sqlite-schema  |  bundle lines 189-459 (270 lines)
// require-group wrapper: var Ss = ee(() => { ... })

  dt = require("bun:ffi"), Ws = require("crypto"), Sr = require("fs")

function Y() {
  if (Ts) return Ts;
  return Wr(), Ts = new bm.Database(process.env.CH_DB ?? id, {
    create: !0
  }), Ts.exec(ev), tv(Ts), nv(Ts), Ts
}

function tv(e) {
  let t = new Set(e.query("PRAGMA table_info(share_users)").all().map((s) => s.name));
  if (!t.has("expires_at")) e.exec("ALTER TABLE share_users ADD COLUMN expires_at INTEGER");
  if (!t.has("license_key")) e.exec("ALTER TABLE share_users ADD COLUMN license_key TEXT");
  if (e.exec("CREATE INDEX IF NOT EXISTS share_users_license_key ON share_users(license_key)"), !t.has("allowed_models")) e.exec("ALTER TABLE share_users ADD COLUMN allowed_models TEXT");
  if (!t.has("tenant")) e.exec("ALTER TABLE share_users ADD COLUMN tenant TEXT");
  if (!t.has("token_limit")) e.exec("ALTER TABLE share_users ADD COLUMN token_limit INTEGER");
  if (!t.has("tokens_used")) e.exec("ALTER TABLE share_users ADD COLUMN tokens_used INTEGER NOT NULL DEFAULT 0");
  if (e.exec(`
CREATE TRIGGER IF NOT EXISTS enforce_share_user_token_limit
AFTER INSERT ON usage
WHEN NEW.account_id LIKE 'share:%'
BEGIN
UPDATE share_users
SET tokens_used = COALESCE(tokens_used, 0)
                + MAX(0, COALESCE(NEW.input_tokens, 0) - COALESCE(NEW.cached_tokens, 0))
                + COALESCE(NEW.output_tokens, 0)
                + COALESCE(NEW.reasoning_tokens, 0),
    enabled = CASE
      WHEN token_limit IS NOT NULL AND token_limit > 0
           AND (COALESCE(tokens_used, 0)
                + MAX(0, COALESCE(NEW.input_tokens, 0) - COALESCE(NEW.cached_tokens, 0))
                + COALESCE(NEW.output_tokens, 0)
                + COALESCE(NEW.reasoning_tokens, 0)) >= token_limit
      THEN 0
      ELSE enabled
    END
WHERE email = substr(NEW.account_id, 7);
END;
`), !new Set(e.query("PRAGMA table_info(admin_users)").all().map((s) => s.name)).has("role")) e.exec("ALTER TABLE admin_users ADD COLUMN role TEXT");
  let o = new Set(e.query("PRAGMA table_info(usage)").all().map((s) => s.name));
  for (let s of ["client", "session_key", "ip_hash", "device", "turn_kind", "ended_in", "upstream_meta", "usage_source"])
    if (!o.has(s)) e.exec(`ALTER TABLE usage ADD COLUMN ${s} TEXT`);
  for (let s of ["rs_items", "call_count", "call_args_chars", "rs_ms", "is_subagent"])
    if (!o.has(s)) e.exec(`ALTER TABLE usage ADD COLUMN ${s} INTEGER`)
}

function nv(e) {
  if (Xt("probe") === "probe") return;
  if (e.query("SELECT value FROM settings WHERE key = 'secrets_migrated_v1'").get()) return;
  let n = e.query("SELECT id, credential FROM accounts").all(),
    o = e.query("UPDATE accounts SET credential = ? WHERE id = ?");
  for (let l of n)
    if (!Rl(l.credential)) o.run(Xt(l.credential), l.id);
  let s = e.query("SELECT MAX(id) AS m FROM usage").get()?.m ?? 0;
  if (s > 0 && s <= 5000) {
    let l = e.query("SELECT id, model FROM usage").all(),
      u = e.query("UPDATE usage SET model = ? WHERE id = ?");
    for (let c of l)
      if (!Rl(c.model)) u.run(Xt(c.model), c.id)
  }
  let r = e.query("SELECT account_id, data FROM quota").all(),
    a = e.query("UPDATE quota SET data = ? WHERE account_id = ?");
  for (let l of r)
    if (!Rl(l.data)) a.run(Xt(l.data), l.account_id);
  e.query("INSERT INTO settings(key, value) VALUES ('secrets_migrated_v1', 'true') ON CONFLICT(key) DO UPDATE SET value = 'true'").run()
}

function cd() {
  return km ? null : process.env.CH_DB ?? id
}

function De(e, t) {
  let n = Y().query("SELECT value FROM settings WHERE key = ?").get(e);
  if (!n) return t;
  try {
    return JSON.parse(n.value)
  } catch {
    return t
  }
}

function je(e, t) {
  Y().query("INSERT INTO settings(key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(e, JSON.stringify(t))
}

function As(e, t) {
  let n = Y().query("SELECT value, expires_at FROM kv WHERE ns = ? AND key = ?").get(e, t);
  if (!n) return null;
  if (n.expires_at < Date.now()) return Y().query("DELETE FROM kv WHERE ns = ? AND key = ?").run(e, t), null;
  return n.value
}

function jo(e, t, n, o) {
  Y().query("INSERT INTO kv(ns, key, value, expires_at) VALUES (?, ?, ?, ?) ON CONFLICT(ns, key) DO UPDATE SET value = excluded.value, expires_at = excluded.expires_at").run(e, t, n, Date.now() + o)
}

function xm(e, t) {
  Y().query("DELETE FROM kv WHERE ns = ? AND key = ?").run(e, t)
}

function vm() {
  Y().query("DELETE FROM kv WHERE expires_at < ?").run(Date.now())
}

function bt() {
  return km
}
var bm, Ts = null,
  km = !1,
  ev = `
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA temp_store = MEMORY;
PRAGMA busy_timeout = 5000;

CREATE TABLE IF NOT EXISTS accounts (
id TEXT PRIMARY KEY,
provider TEXT NOT NULL,
label TEXT NOT NULL,
email TEXT,
credential TEXT NOT NULL,
meta TEXT NOT NULL DEFAULT '{}',
priority INTEGER NOT NULL DEFAULT 0,
enabled INTEGER NOT NULL DEFAULT 1,
status TEXT NOT NULL DEFAULT 'ok',
status_detail TEXT,
created_at INTEGER NOT NULL,
updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS accounts_provider ON accounts(provider);

-- Per-account, per-scope cooldown (scope = model family, or '*' for whole account).
CREATE TABLE IF NOT EXISTS cooldowns (
account_id TEXT NOT NULL,
scope TEXT NOT NULL,
until INTEGER NOT NULL,
reason TEXT,
PRIMARY KEY (account_id, scope)
);

-- Latest known quota snapshot per account (provider specific JSON).
CREATE TABLE IF NOT EXISTS quota (
account_id TEXT PRIMARY KEY,
data TEXT NOT NULL,
updated_at INTEGER NOT NULL
);

-- Conversation -> account binding so a thread stays on one account (prompt cache).
CREATE TABLE IF NOT EXISTS affinity (
session_key TEXT NOT NULL,
provider TEXT NOT NULL,
account_id TEXT NOT NULL,
updated_at INTEGER NOT NULL,
PRIMARY KEY (session_key, provider)
);

CREATE TABLE IF NOT EXISTS usage (
id INTEGER PRIMARY KEY AUTOINCREMENT,
ts INTEGER NOT NULL,
provider TEXT NOT NULL,
account_id TEXT,
model TEXT NOT NULL,
requested_model TEXT NOT NULL,
status INTEGER NOT NULL,
duration_ms INTEGER NOT NULL,
first_token_ms INTEGER,
input_tokens INTEGER NOT NULL DEFAULT 0,
cached_tokens INTEGER NOT NULL DEFAULT 0,
output_tokens INTEGER NOT NULL DEFAULT 0,
reasoning_tokens INTEGER NOT NULL DEFAULT 0,
effort TEXT,
error TEXT,
usage_source TEXT,
rs_ms INTEGER
);
CREATE INDEX IF NOT EXISTS usage_ts ON usage(ts);
CREATE INDEX IF NOT EXISTS usage_account_ts ON usage(account_id, ts);

CREATE TABLE IF NOT EXISTS settings (
key TEXT PRIMARY KEY,
value TEXT NOT NULL
);

-- Opaque catalog alias -> real provider + upstream wire model (DPAPI-encrypted).
CREATE TABLE IF NOT EXISTS model_alias (
alias TEXT PRIMARY KEY,
provider TEXT NOT NULL,
wire TEXT NOT NULL
);

-- People allowed to use the public share endpoint with their own ChatGPT login.
CREATE TABLE IF NOT EXISTS share_users (
email TEXT PRIMARY KEY,
label TEXT,
enabled INTEGER NOT NULL DEFAULT 1,
created_at INTEGER NOT NULL,
last_seen_at INTEGER,
-- Auto-removal time (epoch ms); NULL = keep.
expires_at INTEGER,
-- License key that enrolled this user on a hosted deployment (lk_*); NULL = added manually.
license_key TEXT,
-- JSON array of catalog slugs this user may request; NULL = whole catalog.
allowed_models TEXT,
-- Optional per-user token budget (uncached_input + output + reasoning); NULL = unlimited.
token_limit INTEGER,
tokens_used INTEGER NOT NULL DEFAULT 0,
tenant TEXT
);

-- Admin console logins (username + argon2 hash) for the remote GUI port.
-- role: 'admin' (default, full) | 'viewer' (read-only: GET/HEAD only).
CREATE TABLE IF NOT EXISTS admin_users (
username TEXT PRIMARY KEY,
passhash TEXT NOT NULL,
label TEXT,
enabled INTEGER NOT NULL DEFAULT 1,
created_at INTEGER NOT NULL,
role TEXT
);

-- Share-endpoint rejections worth a glance (rate limited, not on the allowlist). Verified
-- identities only, deduped per minute, purged after 30 days.
CREATE TABLE IF NOT EXISTS share_events (
id INTEGER PRIMARY KEY AUTOINCREMENT,
ts INTEGER NOT NULL,
kind TEXT NOT NULL,
email TEXT,
ip_hash TEXT,
detail TEXT,
n INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS share_events_ts ON share_events(ts);

-- Last quota reading (x-codex-* headers) seen on each share user's own ChatGPT login.
CREATE TABLE IF NOT EXISTS share_quota (
email TEXT PRIMARY KEY,
short_percent REAL,
short_reset_at INTEGER,
weekly_percent REAL,
weekly_reset_at INTEGER,
plan TEXT,
updated_at INTEGER NOT NULL
);

-- Append-only quota meter history: every x-codex-* reading on upstream responses
-- ('hdr') plus periodic WHAM /usage polls ('wham'). The empirical series for
-- answering "how much quota does one turn actually cost".
CREATE TABLE IF NOT EXISTS quota_samples (
id INTEGER PRIMARY KEY AUTOINCREMENT,
ts INTEGER NOT NULL,
email TEXT,
source TEXT NOT NULL,
short_percent REAL,
short_reset_at INTEGER,
weekly_percent REAL,
weekly_reset_at INTEGER,
plan TEXT
);
CREATE INDEX IF NOT EXISTS quota_samples_ts ON quota_samples(ts);

-- Small TTL key/value cache (e.g. thought signatures).
CREATE TABLE IF NOT EXISTS kv (
ns TEXT NOT NULL,
key TEXT NOT NULL,
value TEXT NOT NULL,
expires_at INTEGER NOT NULL,
PRIMARY KEY (ns, key)
);
`;
