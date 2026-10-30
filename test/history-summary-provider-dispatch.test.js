const test = require("node:test");
const assert = require("node:assert/strict");

const { normalizeProviderRequestDefaults } = require("../payload/extension/out/byok/core/augment-history-summary/provider-dispatch");

test("historySummary provider-dispatch: strips reasoning/thinking and tool keys", () => {
  const provider = {
    type: "openai_responses",
    requestDefaults: {
      temperature: 0.2,
      max_tokens: 123,
      reasoning: { effort: "high", summary: "auto" },
      thinking: { type: "enabled", budget_tokens: 2048 },
      tools: [{ type: "function", function: { name: "x", parameters: {} } }],
      tool_choice: "auto",
      toolChoice: "auto"
    }
  };

  const out = normalizeProviderRequestDefaults(provider, 321);

  assert.equal(out.temperature, 0.2);
  assert.equal(out.max_output_tokens, 321);
  assert.equal("max_tokens" in out, false);
  assert.equal("maxTokens" in out, false);

  assert.equal("reasoning" in out, false);
  assert.equal("thinking" in out, false);
  assert.equal("tools" in out, false);
  assert.equal("tool_choice" in out, false);
  assert.equal("toolChoice" in out, false);
});

test("historySummary provider-dispatch: gemini_ai_studio maps maxTokens into generationConfig.maxOutputTokens", () => {
  const provider = {
    type: "gemini_ai_studio",
    requestDefaults: {
      temperature: 0.5,
      max_tokens: 123,
      maxTokens: 456,
      generationConfig: { topP: 0.9, stopSequences: ["END"] },
      thinking: { type: "enabled", budget_tokens: 2048 },
      tools: [{ type: "function", function: { name: "x", parameters: {} } }]
    }
  };

  const out = normalizeProviderRequestDefaults(provider, 1024);

  assert.equal(out.temperature, 0.5);
  assert.deepEqual(out.generationConfig, { topP: 0.9, stopSequences: ["END"], maxOutputTokens: 1024 });
  assert.equal("max_tokens" in out, false);
  assert.equal("maxTokens" in out, false);
  assert.equal("thinking" in out, false);
  assert.equal("tools" in out, false);
});

test("historySummary provider-dispatch: default branch (openai_compatible) maps maxTokens into max_tokens", () => {
  const provider = {
    type: "openai_compatible",
    requestDefaults: { max_tokens: 123, reasoning_effort: "high" }
  };

  const out = normalizeProviderRequestDefaults(provider, 2048);

  assert.equal(out.max_tokens, 2048);
  assert.equal("max_output_tokens" in out, false);
  assert.equal("generationConfig" in out, false);
  assert.equal("reasoning_effort" in out, false);
});

