const test = require("node:test");
const assert = require("node:assert/strict");

const { defaultConfig } = require("../payload/extension/out/byok/config/default-config");
const {
  maybeSummarizeAndCompactAugmentChatRequest
} = require("../payload/extension/out/byok/core/augment-history-summary/auto");
const { REQUEST_NODE_HISTORY_SUMMARY } = require("../payload/extension/out/byok/core/augment-protocol");
const { makeBaseAugmentChatRequest } = require("../payload/extension/out/byok/core/self-test/builders");

function ex({ id, msg, resp } = {}) {
  return {
    request_id: typeof id === "string" ? id : "",
    request_message: typeof msg === "string" ? msg : "",
    response_text: typeof resp === "string" ? resp : "",
    request_nodes: [],
    structured_request_nodes: [],
    nodes: [],
    response_nodes: [],
    structured_output_nodes: []
  };
}

function makeCompactCfg() {
  const cfg = defaultConfig();
  cfg.historySummary.enabled = true;
  cfg.historySummary.triggerOnHistorySizeChars = 1;
  cfg.historySummary.historyTailSizeCharsToExclude = 1000000;
  cfg.historySummary.minTailExchanges = 2;
  cfg.historySummary.providerId = "";
  cfg.historySummary.model = "";
  return cfg;
}

function summaryNodeOf(req) {
  return req.request_nodes.find((n) => n && n.type === REQUEST_NODE_HISTORY_SUMMARY);
}

// 每个交换 = 1000B msg + 1000B resp = 2000B（无节点交换按 msg+resp 字节精确计）。
// 窗口 16000 tokens：targetCharsBudget=16000*0.55*4=35200；overhead=10000+1024*4+4096=18192；
// 尾部上限 = 35200-18192-8("continue")=17000 → 从尾保留 8 个交换（16000<17000），其余 22 个进 dropped head。
test("historySummary: chars strategy caps fixed tail by context window target budget", async () => {
  const cfg = makeCompactCfg();
  cfg.historySummary.triggerStrategy = "chars";
  cfg.historySummary.contextWindowTokensOverrides = { "test-cap-model": 16000 };

  const history = Array.from({ length: 30 }, (_, i) => ex({ id: `r${i}`, msg: "z".repeat(1000), resp: "z".repeat(1000) }));
  const req = makeBaseAugmentChatRequest({
    message: "continue",
    conversationId: "conv-tail-window-cap",
    chatHistory: history
  });

  const injected = await maybeSummarizeAndCompactAugmentChatRequest({
    cfg,
    req,
    requestedModel: "byok:openai:test-cap-model",
    fallbackProvider: null,
    fallbackModel: "",
    timeoutMs: 1000,
    abortSignal: null
  });

  assert.equal(injected, true, "window-capped tail must leave a dropped head for compaction");
  const node = summaryNodeOf(req);
  assert.ok(node);
  assert.equal(node.history_summary_node.history_end.length, 8);
});

// 窗口未知（gpt-4o-mini 无覆盖/内置窗口）时保持旧行为：固定 tail 配置不被缩放。
test("historySummary: chars strategy keeps configured tail when context window is unknown", async () => {
  const cfg = makeCompactCfg();
  cfg.historySummary.triggerStrategy = "chars";
  cfg.historySummary.contextWindowTokensOverrides = {};

  const history = Array.from({ length: 30 }, (_, i) => ex({ id: `r${i}`, msg: "z".repeat(1000), resp: "z".repeat(1000) }));
  const req = makeBaseAugmentChatRequest({
    message: "continue",
    conversationId: "conv-tail-unknown-window",
    chatHistory: history
  });

  const injected = await maybeSummarizeAndCompactAugmentChatRequest({
    cfg,
    req,
    requestedModel: "byok:openai:gpt-4o-mini",
    fallbackProvider: null,
    fallbackModel: "",
    timeoutMs: 1000,
    abortSignal: null
  });

  assert.equal(injected, false, "uncapped configured tail keeps all exchanges so no dropped head exists");
});

// ratio 路径预留新 message 字节：cap = 35200-18192-10000 = 7008 → 从尾保留 3 个交换（无预留时为 8）。
test("historySummary: ratio strategy reserves current message bytes in tail budget", async () => {
  const cfg = makeCompactCfg();
  cfg.historySummary.triggerStrategy = "ratio";
  cfg.historySummary.contextWindowTokensOverrides = { "test-cap-model": 16000 };

  const history = Array.from({ length: 20 }, (_, i) => ex({ id: `r${i}`, msg: "z".repeat(1000), resp: "z".repeat(1000) }));
  const req = makeBaseAugmentChatRequest({
    message: "m".repeat(10000),
    conversationId: "conv-tail-message-reserve",
    chatHistory: history
  });

  const injected = await maybeSummarizeAndCompactAugmentChatRequest({
    cfg,
    req,
    requestedModel: "byok:openai:test-cap-model",
    fallbackProvider: null,
    fallbackModel: "",
    timeoutMs: 1000,
    abortSignal: null
  });

  assert.equal(injected, true);
  const node = summaryNodeOf(req);
  assert.ok(node);
  assert.equal(node.history_summary_node.history_end.length, 3);
});
