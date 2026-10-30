const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const { fetchProviderModels } = require("../payload/extension/out/byok/providers/models");

function startModelsServer(payload) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(payload));
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}/v1` });
    });
  });
}

async function fetchSortedModels(payload) {
  const { server, baseUrl } = await startModelsServer(payload);
  try {
    return await fetchProviderModels({
      provider: { id: "p1", type: "openai_compatible", baseUrl, apiKey: "sk-test" },
      timeoutMs: 2000,
      abortSignal: null
    });
  } finally {
    await new Promise((r) => server.close(r));
  }
}

test("fetchProviderModels: sorts model ids with numeric-aware order (4.9 before 4.10)", async () => {
  const models = await fetchSortedModels({
    data: [{ id: "gpt-5" }, { id: "gpt-4.10" }, { id: "gpt-4.9" }, { id: "gpt-4" }, { id: "claude-10" }, { id: "claude-2" }]
  });

  // 纯码位序会得到 claude-10 < claude-2 与 gpt-4.10 < gpt-4.9；数字感知序必须反转这两组。
  assert.deepEqual(models, ["claude-2", "claude-10", "gpt-4", "gpt-4.9", "gpt-4.10", "gpt-5"]);
});

test("fetchProviderModels: numeric sort keeps plain prefix before suffixed variants", async () => {
  const models = await fetchSortedModels({
    data: [{ id: "gpt-4-turbo" }, { id: "gpt-4" }, { id: "model-v10" }, { id: "model-v2" }]
  });

  assert.deepEqual(models, ["gpt-4", "gpt-4-turbo", "model-v2", "model-v10"]);
});

test("fetchProviderModels: numeric sort is stable across alternative list shapes", async () => {
  // models 数组（对象/字符串混合）与 model_ids 数组都应走同一排序
  const fromObjects = await fetchSortedModels({ models: ["v1.10", "v1.9", "v1.2"] });
  const fromIds = await fetchSortedModels({ model_ids: ["v1.10", "v1.9", "v1.2"] });

  assert.deepEqual(fromObjects, ["v1.2", "v1.9", "v1.10"]);
  assert.deepEqual(fromIds, ["v1.2", "v1.9", "v1.10"]);
});
