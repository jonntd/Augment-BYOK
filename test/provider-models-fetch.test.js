const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const { fetchProviderModels } = require("../payload/extension/out/byok/providers/models");

function startJsonServer(payload, { status = 200 } = {}) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(payload));
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, base: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function withServer(payload, options, fn) {
  const { server, base } = await startJsonServer(payload, options);
  try {
    return await fn(base);
  } finally {
    server.close();
  }
}

test("fetchProviderModels: sorts OpenAI-compatible data[] ids ascending (numeric-aware)", async () => {
  await withServer(
    { data: [{ id: "gpt-4o-mini" }, { id: "a-model" }, { id: "Zed-model" }, { id: "gpt-4o" }] },
    {},
    async (base) => {
      const models = await fetchProviderModels({
        provider: { type: "openai_compatible", baseUrl: base, apiKey: "sk-test" }
      });
      // 数字感知序（localeCompare numeric）：大小写混排按字母序稳定输出，
      // "Zed-model" 不再像纯码位序那样排到最前。
      assert.deepEqual(models, ["a-model", "gpt-4o", "gpt-4o-mini", "Zed-model"]);
    }
  );
});

test("fetchProviderModels: numeric-aware order keeps 4.9 before 4.10", async () => {
  await withServer(
    { data: [{ id: "gpt-5" }, { id: "gpt-4.10" }, { id: "gpt-4.9" }, { id: "gpt-4" }, { id: "claude-10" }, { id: "claude-2" }] },
    {},
    async (base) => {
      const models = await fetchProviderModels({
        provider: { type: "openai_compatible", baseUrl: base, apiKey: "sk-test" }
      });
      // 纯码位序会得到 claude-10 < claude-2 与 gpt-4.10 < gpt-4.9；数字感知序必须反转这两组。
      assert.deepEqual(models, ["claude-2", "claude-10", "gpt-4", "gpt-4.9", "gpt-4.10", "gpt-5"]);
    }
  );
});

test("fetchProviderModels: numeric-aware order across alternative list shapes", async () => {
  // models 数组（对象/字符串混合）与 model_ids 数组都应走同一排序
  await withServer({ models: ["v1.10", "v1.9", "v1.2"] }, {}, async (base) => {
    const models = await fetchProviderModels({
      provider: { type: "openai_compatible", baseUrl: base, apiKey: "sk-test" }
    });
    assert.deepEqual(models, ["v1.2", "v1.9", "v1.10"]);
  });

  await withServer({ model_ids: ["v1.10", "v1.9", "v1.2"] }, {}, async (base) => {
    const models = await fetchProviderModels({
      provider: { type: "openai_compatible", baseUrl: base, apiKey: "sk-test" }
    });
    assert.deepEqual(models, ["v1.2", "v1.9", "v1.10"]);
  });
});

test("fetchProviderModels: sorts Anthropic models list ascending", async () => {
  await withServer(
    { data: [{ id: "claude-sonnet-4" }, { id: "claude-opus-4" }, { id: "claude-haiku-4" }] },
    {},
    async (base) => {
      const models = await fetchProviderModels({
        provider: { type: "anthropic", baseUrl: base, apiKey: "sk-ant-test" }
      });
      assert.deepEqual(models, ["claude-haiku-4", "claude-opus-4", "claude-sonnet-4"]);
    }
  );
});

test("fetchProviderModels: sorts Gemini name-based entries ascending", async () => {
  await withServer(
    { models: [{ name: "models/gemini-2.5-pro" }, { name: "models/gemini-2.0-flash" }, { name: "models/gemini-2.5-flash" }] },
    {},
    async (base) => {
      const models = await fetchProviderModels({
        provider: { type: "gemini_ai_studio", baseUrl: base, apiKey: "g-test" }
      });
      assert.deepEqual(models, [
        "models/gemini-2.0-flash",
        "models/gemini-2.5-flash",
        "models/gemini-2.5-pro"
      ]);
    }
  );
});
