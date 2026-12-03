// 056-house-rules-md.js
// role: house-rules-md  |  bundle lines 21677-21692 (15 lines)
// require-group wrapper: var Cb = ee(() => { ... })

  Rb = require("B:/~BUN/root/house-rules-6094jsex.md")

function oo() {
  let e = [];
  for (let n of ia()) {
    if (n.visibility === "hide") continue;
    e.push(structuredClone(n))
  }
  let t = e.some((n) => n.slug === tc) ? tc : e[0] ? String(e[0].slug) : "";
  return {
    models: e,
    defaultModel: t
  }
}
