const test = require("node:test");
const assert = require("node:assert/strict");

const { defaultConfig } = require("../payload/extension/out/byok/config/default-config");
const {
  maybeSummarizeAndCompactAugmentChatRequest,
  setHistorySummaryStorage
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

function makeFallbackCfg() {
  const cfg = defaultConfig();
  cfg.historySummary.enabled = true;
  cfg.historySummary.triggerStrategy = "chars";
  cfg.historySummary.triggerOnHistorySizeChars = 1;
  cfg.historySummary.historyTailSizeCharsToExclude = 0;
  cfg.historySummary.minTailExchanges = 2;
  cfg.historySummary.providerId = "";
  cfg.historySummary.model = "";
  return cfg;
}

function summaryTextOf(req) {
  const node = req.request_nodes.find((n) => n && n.type === REQUEST_NODE_HISTORY_SUMMARY);
  assert.ok(node, "expected an injected history summary node");
  return node.history_summary_node.summary_text;
}

async function runCompaction({ cfg, conversationId, history }) {
  const req = makeBaseAugmentChatRequest({ message: "continue", conversationId, chatHistory: history });
  const injected = await maybeSummarizeAndCompactAugmentChatRequest({
    cfg,
    req,
    requestedModel: "byok:openai:gpt-4o-mini",
    fallbackProvider: null,
    fallbackModel: "",
    timeoutMs: 1000,
    abortSignal: null
  });
  return { injected, req };
}

test("historySummary: fallback summary includes recent dropped user message excerpts", async () => {
  setHistorySummaryStorage(null);
  try {
    const cfg = makeFallbackCfg();
    const long = "y".repeat(200);
    const history = Array.from({ length: 5 }, (_, i) =>
      ex({ id: `r${i}`, msg: `EXCERPT_MARKER_${i} ${long}`, resp: `a${i} ${long}` })
    );

    const { injected, req } = await runCompaction({ cfg, conversationId: "conv-fallback-excerpts", history });
    assert.equal(injected, true);

    // minTailExchanges=2 → dropped head 为 r0..r2，tail 为 r3..r4
    const text = summaryTextOf(req);
    assert.match(text, /Context was compacted without an LLM summary \(dropped_exchanges=3 kept_exchanges=2\)/);
    assert.match(text, /- EXCERPT_MARKER_0 /);
    assert.match(text, /- EXCERPT_MARKER_2 /);
    assert.doesNotMatch(text, /EXCERPT_MARKER_3/);
    // 摘录必须中置截断，原始 200 字符长文本不得整段进入 summary_text
    assert.ok(!text.includes(long), "excerpt must be truncated, not forwarded in full");
  } finally {
    setHistorySummaryStorage(null);
  }
});

test("historySummary: fallback summary caps excerpts and notes omitted count", async () => {
  setHistorySummaryStorage(null);
  try {
    const cfg = makeFallbackCfg();
    const long = "y".repeat(200);
    const history = Array.from({ length: 23 }, (_, i) =>
      ex({ id: `r${i}`, msg: `EXCERPT_MARKER_${i} ${long}`, resp: `a${i} ${long}` })
    );

    const { injected, req } = await runCompaction({ cfg, conversationId: "conv-fallback-excerpt-cap", history });
    assert.equal(injected, true);

    // minTailExchanges=2 → dropped head 为 r0..r20（21 条）；只摘录最近 20 条（r1..r20）
    const text = summaryTextOf(req);
    assert.match(text, /dropped_exchanges=21 kept_exchanges=2/);
    assert.match(text, /- EXCERPT_MARKER_1 /);
    assert.match(text, /- EXCERPT_MARKER_20 /);
    assert.match(text, /\.\.\. 1 earlier exchanges not listed\./);
    assert.ok(!text.includes("EXCERPT_MARKER_0 "), "excerpts beyond the cap must be omitted");
  } finally {
    setHistorySummaryStorage(null);
  }
});
