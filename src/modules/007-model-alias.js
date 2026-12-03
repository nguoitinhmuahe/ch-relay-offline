// 007-model-alias.js
// role: model-alias  |  bundle lines 1813-1837 (24 lines)
// require-group wrapper: var Bl = ee(() => { ... })

  dn();
  Et()
var st = "1.2.28";

function Gm(e, t) {
  let n = Y().query("SELECT alias, provider, wire FROM model_alias").all();
  for (let o of n)
    if (Lt(o.provider) === e && Lt(o.wire) === t) return o.alias;
  return null
}

function Rs(e) {
  let t = zm.get(e);
  if (t) return t;
  let n = Y().query("SELECT provider, wire FROM model_alias WHERE alias = ?").get(e);
  if (!n) return null;
  let o = {
    provider: Lt(n.provider),
    wire: Lt(n.wire)
  };
  return zm.set(e, o), o
}
var zm;
