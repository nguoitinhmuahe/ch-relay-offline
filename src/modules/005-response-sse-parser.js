// 005-response-sse-parser.js
// role: response-sse-parser  |  bundle lines 1245-1771 (526 lines)
// require-group wrapper: var ze = ee(() => { ... })

  yd = {
    debug: 10,
    info: 20,
    warn: 30,
    error: 40
  }, fv = yd[process.env.CH_LOG ?? "info"] ?? yd.info, Fl = [];
  C = {
    debug: (e, t) => Ll("debug", e, t),
    info: (e, t) => Ll("info", e, t),
    warn: (e, t) => Ll("warn", e, t),
    error: (e, t) => Ll("error", e, t),
    recent: () => Fl.slice()
  }
class Cs {
  decoder = new TextDecoder;
  buffer = "";
  cursor = 0;
  raw = [];
  data = [];
  event;
  push(e) {
    return this.buffer += typeof e === "string" ? e : this.decoder.decode(e, {
      stream: !0
    }), this.scan(!1)
  }
  finish() {
    this.buffer += this.decoder.decode();
    let e = this.scan(!0);
    if (this.buffer) this.line(this.buffer, this.buffer), this.buffer = "", this.cursor = 0;
    if (this.raw.length) e.push(this.frame());
    return e
  }
  scan(e) {
    let t = [],
      n = 0;
    while (this.cursor < this.buffer.length) {
      let o = this.buffer[this.cursor];
      if (o !== `
` && o !== "\r") {
        this.cursor++;
        continue
      }
      if (o === "\r" && this.cursor + 1 === this.buffer.length && !e) break;
      let s = this.cursor + (o === "\r" && this.buffer[this.cursor + 1] === `
` ? 2 : 1),
        r = this.buffer.slice(n, this.cursor);
      if (this.line(r, this.buffer.slice(n, s)), !r) t.push(this.frame());
      this.cursor = s, n = s
    }
    if (n) this.buffer = this.buffer.slice(n), this.cursor -= n;
    return t
  }
  line(e, t) {
    if (this.raw.push(t), !e || e.startsWith(":")) return;
    let n = e.indexOf(":"),
      o = n < 0 ? e : e.slice(0, n),
      s = n < 0 ? "" : e.slice(n + 1);
    if (s.startsWith(" ")) s = s.slice(1);
    if (o === "data") this.data.push(s);
    else if (o === "event") this.event = s
  }
  frame() {
    let e = {
      raw: this.raw.join(""),
      event: this.event,
      data: this.data.join(`
`),
      hasData: this.data.length > 0
    };
    return this.raw = [], this.data = [], this.event = void 0, e
  }
}

function $n(e) {
  let t;
  try {
    let n = JSON.parse(e.data);
    if (n && typeof n === "object" && !Array.isArray(n)) t = n
  } catch {}
  return {
    raw: e.raw,
    type: typeof t?.type === "string" ? t.type : e.event ?? "",
    json: t
  }
}

function Un(e) {
  let t = e.getReader(),
    n = new Cs,
    o = en(),
    s, r = !1,
    a = !1,
    l = () => {
      if (a) return;
      try {
        t.releaseLock(), a = !0
      } catch {}
    };
  return {
    async read() {
      if (r) return null;
      try {
        s ??= t.read();
        let c = await s;
        if (s = void 0, r) return null;
        if (c.done) {
          r = !0, l();
          let d = n.finish();
          return d.length ? d : null
        }
        return n.push(c.value)
      } catch (c) {
        if (s = void 0, l(), r) return null;
        throw r = !0, c
      }
    },
    cancel: (c) => {
      if (r) return;
      r = !0;
      let d = () => {
        t.cancel(c).catch(() => {}).finally(l), l()
      };
      if (o && s) s.then(d, d);
      else d()
    },
    finish() {
      if (r) return;
      r = !0, l(), setTimeout(() => {
        if (!e.locked) e.cancel("SSE terminal consumed").catch(() => {})
      }, 0)
    }
  }
}
var Qi = () => {};
async function* Pr(e) {
  let t = Un(e);
  try {
    while (!0) {
      let n = await t.read();
      if (!n) break;
      for (let o of n)
        if (o.hasData) yield {
          event: o.event,
          data: o.data
        }
    }
  } finally {
    t.cancel("SSE iterator finished")
  }
}

function $l(e) {
  return `${e}_${crypto.randomUUID().replace(/-/g,"")}`
}

function wd(e) {
  let t = e?.inputTokens ?? 0,
    n = e?.outputTokens ?? 0;
  return {
    input_tokens: t,
    input_tokens_details: {
      cached_tokens: e?.cachedInputTokens ?? 0
    },
    output_tokens: n,
    output_tokens_details: {
      reasoning_tokens: e?.reasoningOutputTokens ?? 0
    },
    total_tokens: t + n
  }
}
class Ji {
  model;
  responseId = $l("resp");
  seq = 0;
  started = !1;
  finished = !1;
  open = null;
  output = [];
  usage;
  createdAt = Math.floor(Date.now() / 1000);
  constructor(e) {
    this.model = e
  }
  get isFinished() {
    return this.finished
  }
  get hasOutput() {
    return this.output.length > 0 || this.open !== null
  }
  get finalUsage() {
    return this.usage
  }
  ev(e, t) {
    return `event: ${e}
data: ${JSON.stringify({type:e,sequence_number:this.seq++,...t})}

`
  }
  responseObj(e, t = {}) {
    return {
      id: this.responseId,
      object: "response",
      created_at: this.createdAt,
      status: e,
      model: this.model,
      output: e === "in_progress" ? [] : this.output,
      usage: e === "in_progress" ? null : wd(this.usage),
      ...t
    }
  }
  start() {
    if (this.started) return "";
    return this.started = !0, this.ev("response.created", {
      response: this.responseObj("in_progress")
    }) + this.ev("response.in_progress", {
      response: this.responseObj("in_progress")
    })
  }
  closeOpen() {
    let e = this.open;
    if (!e) return "";
    if (this.open = null, e.kind === "message") {
      let n = {
        id: e.id,
        type: "message",
        status: "completed",
        role: "assistant",
        content: [{
          type: "output_text",
          text: e.text,
          annotations: []
        }]
      };
      return this.output.push(n), this.ev("response.output_text.done", {
        item_id: e.id,
        output_index: e.index,
        content_index: 0,
        text: e.text
      }) + this.ev("response.content_part.done", {
        item_id: e.id,
        output_index: e.index,
        content_index: 0,
        part: {
          type: "output_text",
          text: e.text,
          annotations: []
        }
      }) + this.ev("response.output_item.done", {
        output_index: e.index,
        item: n
      })
    }
    let t = {
      id: e.id,
      type: "reasoning",
      summary: [{
        type: "summary_text",
        text: e.text
      }]
    };
    return this.output.push(t), this.ev("response.reasoning_summary_text.done", {
      item_id: e.id,
      output_index: e.index,
      summary_index: 0,
      text: e.text
    }) + this.ev("response.reasoning_summary_part.done", {
      item_id: e.id,
      output_index: e.index,
      summary_index: 0,
      part: {
        type: "summary_text",
        text: e.text
      }
    }) + this.ev("response.output_item.done", {
      output_index: e.index,
      item: t
    })
  }
  nextIndex() {
    return this.output.length + (this.open ? 1 : 0)
  }
  push(e) {
    if (this.finished) return "";
    let t = this.start();
    switch (e.type) {
      case "text_delta": {
        if (!e.text) return t;
        if (this.open?.kind !== "message") {
          t += this.closeOpen();
          let o = $l("msg"),
            s = this.nextIndex();
          this.open = {
            kind: "message",
            id: o,
            index: s,
            text: ""
          }, t += this.ev("response.output_item.added", {
            output_index: s,
            item: {
              id: o,
              type: "message",
              status: "in_progress",
              role: "assistant",
              content: []
            }
          }) + this.ev("response.content_part.added", {
            item_id: o,
            output_index: s,
            content_index: 0,
            part: {
              type: "output_text",
              text: "",
              annotations: []
            }
          })
        }
        let n = this.open;
        return n.text += e.text, t += this.ev("response.output_text.delta", {
          item_id: n.id,
          output_index: n.index,
          content_index: 0,
          delta: e.text
        }), t
      }
      case "reasoning_delta": {
        if (!e.text) return t;
        if (this.open?.kind !== "reasoning") {
          t += this.closeOpen();
          let o = $l("rs"),
            s = this.nextIndex();
          this.open = {
            kind: "reasoning",
            id: o,
            index: s,
            text: ""
          }, t += this.ev("response.output_item.added", {
            output_index: s,
            item: {
              id: o,
              type: "reasoning",
              summary: []
            }
          }) + this.ev("response.reasoning_summary_part.added", {
            item_id: o,
            output_index: s,
            summary_index: 0,
            part: {
              type: "summary_text",
              text: ""
            }
          })
        }
        let n = this.open;
        return n.text += e.text, t += this.ev("response.reasoning_summary_text.delta", {
          item_id: n.id,
          output_index: n.index,
          summary_index: 0,
          delta: e.text
        }), t
      }
      case "tool_call": {
        t += this.closeOpen();
        let n = $l("fc"),
          o = this.nextIndex(),
          s = {
            id: n,
            type: "function_call",
            call_id: e.callId,
            name: e.name,
            ...e.extra ?? {}
          },
          r = {
            ...s,
            arguments: e.arguments,
            status: "completed"
          };
        return this.output.push(r), t += this.ev("response.output_item.added", {
          output_index: o,
          item: {
            ...s,
            arguments: "",
            status: "in_progress"
          }
        }) + this.ev("response.function_call_arguments.delta", {
          item_id: n,
          output_index: o,
          delta: e.arguments
        }) + this.ev("response.function_call_arguments.done", {
          item_id: n,
          output_index: o,
          arguments: e.arguments
        }) + this.ev("response.output_item.done", {
          output_index: o,
          item: r
        }), t
      }
      case "usage":
        return this.usage = e.usage, t;
      case "finish": {
        if (t += this.closeOpen(), this.finished = !0, e.reason === "stop") return t + this.ev("response.completed", {
          response: this.responseObj("completed")
        });
        let n = e.reason === "length" ? "max_output_tokens" : "content_filter";
        return t + this.ev("response.incomplete", {
          response: this.responseObj("incomplete", {
            incomplete_details: {
              reason: n
            }
          })
        })
      }
      case "error":
        return t += this.closeOpen(), this.finished = !0, t + this.ev("response.failed", {
          response: this.responseObj("failed", {
            error: {
              code: e.code ?? "upstream_error",
              message: e.message
            }
          })
        })
    }
  }
}

function ho(e, t) {
  return gv.encode(`

event: error
data: ${JSON.stringify({type:"error",error:{code:e,message:t}})}

`)
}

function Er(e) {
  let t = e.getReader(),
    n = en(),
    o = !1,
    s, r = () => {
      try {
        t.releaseLock()
      } catch {}
    };
  return new ReadableStream({
    async pull(a) {
      try {
        while (!o) {
          s = t.read();
          let {
            done: l,
            value: u
          } = await s;
          if (s = void 0, o) return;
          if (l) {
            r(), a.close();
            return
          }
          if (u?.byteLength) {
            a.enqueue(u);
            return
          }
        }
      } catch (l) {
        if (s = void 0, r(), o) return;
        let u = re(l instanceof Error ? l.message : String(l)) || "Stream disconnected before completion.";
        try {
          a.enqueue(ho("stream_disconnected", u)), a.close()
        } catch {}
      }
    },
    cancel(a) {
      o = !0;
      let l = () => {
        t.cancel(a).catch(() => {}).finally(r), r()
      };
      if (n && s) s.then(l, l);
      else l()
    }
  })
}

function Bm(e, t) {
  let n = new TextEncoder,
    o = null,
    s = new ReadableStream({
      async pull(r) {
        o ??= e[Symbol.asyncIterator]();
        try {
          let {
            value: a,
            done: l
          } = await o.next();
          if (l) r.close();
          else if (a) r.enqueue(n.encode(a))
        } catch (a) {
          let l = re(a instanceof Error ? a.message : String(a)) || "Stream disconnected before completion.";
          try {
            r.enqueue(ho("stream_disconnected", l)), r.close()
          } catch {}
        }
      },
      async cancel() {
        t?.(), await o?.return?.()
      }
    });
  return new Response(s, {
    status: 200,
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache"
    }
  })
}

function q(e, t, n = "code_hole_error") {
  return Response.json({
    error: {
      message: t,
      type: n,
      code: n
    }
  }, {
    status: e
  })
}
var gv;
