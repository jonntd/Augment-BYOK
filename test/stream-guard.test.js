const test = require("node:test");
const assert = require("node:assert/strict");

const { makeEndpointErrorText } = require("../payload/extension/out/byok/core/stream-guard");

test("stream-guard: appends actionable hint for upstream connection-cut errors", () => {
  const text = makeEndpointErrorText("/chat-stream", new Error("terminated"));
  assert.match(text, /^❌ \/chat-stream 失败: terminated/);
  assert.match(text, /上游\/代理连接中断/);
  assert.match(text, /重发消息或检查网络\/代理稳定性/);

  for (const msg of ["premature close", "read ECONNRESET", "socket hang up", "other side closed"]) {
    assert.match(makeEndpointErrorText("/chat-stream", new Error(msg)), /上游\/代理连接中断/, msg);
  }
});

test("stream-guard: leaves non-cut errors untouched", () => {
  assert.equal(makeEndpointErrorText("/chat-stream", new Error("OpenAI(chat-stream) upstream error: invalid api key")), "❌ /chat-stream 失败: OpenAI(chat-stream) upstream error: invalid api key");
  assert.equal(makeEndpointErrorText("/chat-stream", null), "❌ /chat-stream 失败: null");
  assert.equal(makeEndpointErrorText("/chat-stream", ""), "❌ /chat-stream 失败: unknown error");
});
