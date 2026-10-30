const test = require("node:test");
const assert = require("node:assert/strict");

const {
  resolveSupportToolUseStart,
  resolveSupportParallelToolUse
} = require("../payload/extension/out/byok/runtime/shim/augment-chat");
const {
  summarizeAugmentChatRequest,
  isAugmentChatRequestEmpty,
  resolveUnderlyingModelOverride
} = require("../payload/extension/out/byok/runtime/shim/augment-chat/request-inspect");
const { maybeInjectAutoMaxOutputTokensIntoRequestDefaults } = require("../payload/extension/out/byok/runtime/shim/augment-chat/auto-max-tokens");
const {
  UNDERLYING_MODEL_NONE,
  UNDERLYING_MODEL_TITLE_GENERATION,
  UNDERLYING_MODEL_SUMMARY
} = require("../payload/extension/out/byok/core/augment-chat");

const TITLE_KEYWORD = "Please provide a clear and concise summary of our conversation so far.";
const SUMMARY_KEYWORD = "IN THIS MODE YOU ONLY ANALYZE THE MESSAGE AND DECIDE IF IT HAS INFORMATION WORTH REMEMBERING";

function makeProvider(mapping) {
  return { id: "p1", type: "openai_compatible", underlyingModelMapping: mapping };
}

test("resolveSupportToolUseStart/Parallel: accepts snake_case and camelCase flags", () => {
  assert.equal(resolveSupportToolUseStart({ feature_detection_flags: { support_tool_use_start: true } }), true);
  assert.equal(resolveSupportToolUseStart({ feature_detection_flags: { supportToolUseStart: true } }), true);
  assert.equal(resolveSupportParallelToolUse({ feature_detection_flags: { support_parallel_tool_use: true } }), true);
  assert.equal(resolveSupportParallelToolUse({ feature_detection_flags: { supportParallelToolUse: true } }), true);
});

test("resolveSupportToolUseStart/Parallel: rejects missing, false, and malformed flags", () => {
  for (const req of [null, undefined, {}, { feature_detection_flags: null }, { feature_detection_flags: "x" }]) {
    assert.equal(resolveSupportToolUseStart(req), false, `tool_use_start ${JSON.stringify(req)}`);
    assert.equal(resolveSupportParallelToolUse(req), false, `parallel_tool_use ${JSON.stringify(req)}`);
  }
  assert.equal(resolveSupportToolUseStart({ feature_detection_flags: { support_tool_use_start: false } }), false);
  assert.equal(resolveSupportParallelToolUse({ feature_detection_flags: { support_parallel_tool_use: 1 } }), false);
});

test("resolveUnderlyingModelOverride: non-silent requests never override", () => {
  const provider = makeProvider({ titleGeneration: "gpt-title", summary: "gpt-sum" });
  for (const req of [null, {}, { silent: false, message: TITLE_KEYWORD }, { silent: true }, { silent: true, message: "hello" }]) {
    const out = resolveUnderlyingModelOverride(provider, req);
    assert.equal(out.modelType, UNDERLYING_MODEL_NONE, JSON.stringify(req));
    assert.equal(out.overrideModel, "", JSON.stringify(req));
  }
});

test("resolveUnderlyingModelOverride: title keyword maps to titleGeneration override", () => {
  const out = resolveUnderlyingModelOverride(makeProvider({ titleGeneration: "gpt-title", summary: "gpt-sum" }), {
    silent: true,
    message: TITLE_KEYWORD
  });
  assert.equal(out.modelType, UNDERLYING_MODEL_TITLE_GENERATION);
  assert.equal(out.overrideModel, "gpt-title");
});

test("resolveUnderlyingModelOverride: summary keyword maps to summary override", () => {
  const out = resolveUnderlyingModelOverride(makeProvider({ titleGeneration: "gpt-title", summary: "gpt-sum" }), {
    silent: true,
    message: `prefix ${SUMMARY_KEYWORD} suffix`
  });
  assert.equal(out.modelType, UNDERLYING_MODEL_SUMMARY);
  assert.equal(out.overrideModel, "gpt-sum");
});

test("resolveUnderlyingModelOverride: accepts snake_case mapping keys and tolerates empty mapping", () => {
  const snake = resolveUnderlyingModelOverride(makeProvider({ title_generation: "t9", summary: "s9" }), {
    silent: true,
    message: TITLE_KEYWORD
  });
  assert.equal(snake.overrideModel, "t9");

  const missing = resolveUnderlyingModelOverride(makeProvider({}), { silent: true, message: TITLE_KEYWORD });
  assert.equal(missing.modelType, UNDERLYING_MODEL_TITLE_GENERATION);
  assert.equal(missing.overrideModel, "");

  const malformed = resolveUnderlyingModelOverride(null, { silent: true, message: TITLE_KEYWORD });
  assert.equal(malformed.overrideModel, "");
});

test("summarizeAugmentChatRequest: counts each payload surface and tolerates malformed values", () => {
  assert.deepEqual(summarizeAugmentChatRequest(null), { msg: "", hasNodes: false, hasHistory: false, hasReqNodes: false, toolDefs: 0 });
  assert.deepEqual(
    summarizeAugmentChatRequest({ message: 123, nodes: "x", chat_history: 1, tool_definitions: "y" }),
    { msg: "", hasNodes: false, hasHistory: false, hasReqNodes: false, toolDefs: 0 }
  );
  assert.deepEqual(summarizeAugmentChatRequest({ message: " hi " }), {
    msg: "hi",
    hasNodes: false,
    hasHistory: false,
    hasReqNodes: false,
    toolDefs: 0
  });
  assert.equal(summarizeAugmentChatRequest({ nodes: [{}] }).hasNodes, 1);
  assert.equal(summarizeAugmentChatRequest({ chat_history: [{}] }).hasHistory, 1);
  assert.equal(summarizeAugmentChatRequest({ structured_request_nodes: [{}] }).hasReqNodes, 1);
  assert.equal(summarizeAugmentChatRequest({ request_nodes: [{}] }).hasReqNodes, 1);
  assert.equal(summarizeAugmentChatRequest({ tool_definitions: [1, 2] }).toolDefs, 2);
});

test("isAugmentChatRequestEmpty: only whitespace-free content counts as non-empty", () => {
  assert.equal(isAugmentChatRequestEmpty(null), true);
  assert.equal(isAugmentChatRequestEmpty(summarizeAugmentChatRequest({})), true);
  assert.equal(isAugmentChatRequestEmpty(summarizeAugmentChatRequest({ message: "   " })), true);
  assert.equal(isAugmentChatRequestEmpty(summarizeAugmentChatRequest({ message: "hi" })), false);
  for (const key of ["nodes", "chat_history", "structured_request_nodes", "request_nodes"]) {
    assert.equal(isAugmentChatRequestEmpty(summarizeAugmentChatRequest({ [key]: [{}] })), false, key);
  }
});

test("auto max_output_tokens: unknown model name falls back to default 8192", () => {
  const out = maybeInjectAutoMaxOutputTokensIntoRequestDefaults({}, { model: "totally-unknown-model", req: { message: "hi" } });
  assert.equal(out.max_output_tokens, 8192);
});

test("auto max_output_tokens: clamps to 256 floor when remaining budget is tiny", () => {
  // kimi-k2 -> 128000 ctx; message of 507504 bytes ~= 126876 tokens;
  // remaining = 128000 - 126876 - 1024 = 100 -> floored to 256.
  const req = { message: "a".repeat(507504) };
  const out = maybeInjectAutoMaxOutputTokensIntoRequestDefaults({}, { model: "kimi-k2", req });
  assert.equal(out.max_output_tokens, 256);
});

test("auto max_output_tokens: skips injection when prompt already exhausts the window", () => {
  const req = { message: "a".repeat(600000) };
  const out = maybeInjectAutoMaxOutputTokensIntoRequestDefaults({}, { model: "kimi-k2", req });
  assert.deepEqual(out, {});
});

test("auto max_output_tokens: never overrides explicit max token config", () => {
  for (const rd of [{ max_tokens: 123 }, { max_output_tokens: 321 }, { maxOutputTokens: 77 }, { generationConfig: { maxOutputTokens: 99 } }]) {
    const out = maybeInjectAutoMaxOutputTokensIntoRequestDefaults(rd, { model: "kimi-k2", req: { message: "hi" } });
    assert.equal(out, rd, JSON.stringify(rd));
  }
});

test("auto max_output_tokens: tolerates missing requestDefaults and empty model", () => {
  // kimi-k2 with a tiny prompt hits the 65536 HARD_CAP, not the unknown-model fallback.
  const withNull = maybeInjectAutoMaxOutputTokensIntoRequestDefaults(null, { model: "kimi-k2", req: { message: "hi" } });
  assert.equal(withNull.max_output_tokens, 65536);

  // Unknown/empty model names cannot infer a context window -> DEFAULT_FALLBACK.
  const noModel = maybeInjectAutoMaxOutputTokensIntoRequestDefaults({}, { model: "", req: { message: "hi" } });
  assert.equal(noModel.max_output_tokens, 8192);

  const noArgs = maybeInjectAutoMaxOutputTokensIntoRequestDefaults();
  assert.equal(noArgs.max_output_tokens, 8192);
});
