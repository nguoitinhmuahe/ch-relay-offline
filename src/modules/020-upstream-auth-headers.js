// 020-upstream-auth-headers.js
// role: upstream-auth-headers  |  bundle lines 12241-12325 (84 lines)
// require-group wrapper: var zs = ee(() => { ... })

  $s();
  Ls();
  Jo();
  Zf = require("crypto"), Tn = `${Hd}/responses`, Hr = `${Hd}/responses/compact`, p0 = ["authorization", "chatgpt-account-id", "openai-beta", "originator", "session_id", "session-id", "thread-id", "x-client-request-id", "x-codex-beta-features", "x-codex-installation-id", "x-codex-parent-thread-id", "x-codex-turn-metadata", "x-codex-turn-state", "x-codex-window-id", "x-oai-attestation", "x-openai-subagent", "x-responsesapi-include-timing-metrics", "user-agent", "version", "x-codex-image-turn-id"], h0 = ["content-encoding", "content-length", "transfer-encoding", "connection", "keep-alive", "set-cookie", "te", "trailer", "upgrade"], m0 = /^0\.(?:0|[1-9]\d?|1[0-5]\d|16[0-6])\.\d+$/, Qf = /^(codex[-_a-zA-Z0-9]+\/)0\.(?:0|[1-9]\d?|1[0-5]\d|16[0-6])\.\d+(.*)$/i, Jf = /^(codex[-_a-zA-Z0-9]+\/)([^\s(]+)/i, Vf = ["(Windows 10.0.26100; x86_64) WindowsTerminal", "(Windows 10.0.22631; x86_64) WindowsTerminal", "(Windows 10.0.26100; x86_64) vscode", "(Mac OS 15.3.1; arm64) Apple_Terminal", "(Mac OS 15.2.0; arm64) iTerm.app", "(Ubuntu 24.04; x86_64) xterm-256color"];
  f0 = ["previous_response_id", "max_output_tokens", "max_tool_calls", "top_logprobs", "logprobs", "metadata", "client_metadata", "temperature", "top_p", "stop", "user", "safety_identifier", "prompt_cache_retention", "prompt_cache_options", "truncation"], g0 = new Set(["none", "minimal", "low", "medium", "high", "xhigh", "max"]);
  w0 = new Set(["function_call", "custom_tool_call", "web_search_call", "tool_search_call", "tool_search_output", "local_shell_call", "mcp_call", "file_search_call", "computer_call", "code_interpreter_call"]);
  k0 = new Set(["usage_limit_reached", "rate_limit_exceeded", "insufficient_quota"])

function tg(e) {
  let t = e.credential,
    n = typeof t.accessToken === "string" ? t.accessToken : "",
    o = Number(t.expiresAt ?? 0);
  if (!Number.isFinite(o) || o <= 0) o = Tf(n);
  let s = {
    ...t,
    accessToken: n,
    refreshToken: typeof t.refreshToken === "string" ? t.refreshToken : "",
    expiresAt: o
  };
  if (!s.chatgptAccountId) {
    let r = zn(s.idToken, n).accountId;
    if (r) s.chatgptAccountId = r
  }
  return s
}

function ng(e, t = Date.now()) {
  return !e.accessToken || e.expiresAt > 0 && e.expiresAt <= t + x0
}

function v0() {
  return process.env.CH_CHATGPT_NO_REFRESH === "1"
}
async function wn(e) {
  let t = tg(e);
  if (!ng(t)) return t;
  return og(e.id, t.accessToken)
}
async function Cn(e, t) {
  let n = await og(e.id, t, !0);
  if (n.accessToken === t) throw mt(e.id, "needs_reauth", "refresh returned the rejected token"), new wo("ChatGPT refresh returned the same (rejected) token; sign in again");
  return n
}

function og(e, t, n = !1) {
  let o = Kd.get(e);
  if (o) return o;
  let s = _0(e, t, n).finally(() => Kd.delete(e));
  return Kd.set(e, s), s
}
async function _0(e, t, n) {
  let o = rt(e);
  if (!o) throw new wo("account no longer exists");
  let s = tg(o);
  if (s.accessToken && s.accessToken !== t && !ng(s)) return s;
  if (!s.refreshToken) throw mt(e, "needs_reauth", "no refresh token"), new wo("ChatGPT account has no refresh token; sign in again");
  if (v0()) throw new Yr("token refresh disabled (CH_CHATGPT_NO_REFRESH=1)");
  let r = Yd.get(e);
  if (r && r.until > Date.now()) throw new Yr(`token refresh backing off for ${Math.ceil((r.until-Date.now())/1000)}s`);
  try {
    let a = Vo(await Br(s.refreshToken), s),
      l = {
        ...s,
        ...a
      };
    return Lr(e, l), Yd.delete(e), C.info(`chatgpt token refreshed acct=${e}${n?" (after 401)":""}`), l
  } catch (a) {
    if (a instanceof la && a.kind !== "transient") {
      let d = a.kind === "revoked" ? "refresh token revoked" : "refresh token expired";
      throw mt(e, "needs_reauth", d), new wo(`${a.message} (${d}); sign in again`)
    }
    let l = (r?.failures ?? 0) + 1,
      u = eg[Math.min(l, eg.length) - 1];
    Yd.set(e, {
      failures: l,
      until: Date.now() + u
    });
    let c = a instanceof Error ? a.message : String(a);
    throw C.warn(`chatgpt token refresh failed acct=${e} (retry in ${u/1000}s)`, c), new Yr(c)
  }
}
var x0 = 60000,
  eg, wo, Yr, Kd, Yd;
