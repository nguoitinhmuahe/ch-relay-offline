// 076-node-bootstrap.js
// role: node-bootstrap  |  bundle lines 30411-30473 (62 lines)
// require-group wrapper: var mx = ee(() => { ... })

  Vb();
  Zb();
  tk();
  ok();
  zs();
  aa();
  Jo();
  dn();
  Vt();
  Vi();
  ze();
  Zl();
  ct();
  Dr();
  rs();
  Hs();
  Ti();
  eo();
  lk();
  sl();
  Et();
  Zt();
  pc();
  ko();
  Xn();
  Ch();
  pi();
  kt();
  Ms();
  _o();
  Ls();
  dk();
  yk();
  Bl();
  Ik();
  ol();
  Mk();
  Nk();
  Fc();
  fa();
  nx = require("bun:sqlite"), $o = require("fs"), Kh = require("path"), zh = require("crypto");
  NT = /^(autocut|client-abort|downstream-stalled|upstream error)/;
  process.on("unhandledRejection", (e) => {
    let t = String(e instanceof Error ? e.message : e);
    if (NT.test(t)) {
      C.info(`share stray cancel reason=${t}`);
      return
    }
    C.error(`unhandled rejection: ${t}`)
  });
  process.on("uncaughtException", (e) => {
    let t = String(e instanceof Error ? e.stack ?? e.message : e);
    C.error(`uncaught exception (kept serving): ${t}`)
  });
  LT = /^(retry-after|x-codex-.*)$/i, ws = new Map, bs = new WeakMap;
  Ei = new Map;
  qi = new Map;
  ml = new Map, Xk = new Map, Zk = new Map;
  JT = /^https?:\/\/[A-Za-z0-9.-]+(:\d+)?(\/[A-Za-z0-9._~\/-]*)?$/;
  Fo = new Map
var gx;
