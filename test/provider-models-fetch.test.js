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

test("fetchProviderModels: sorts OpenAI-compatible data[] ids ascending", async () => {
  await withServer(
    { data: [{ id: "gpt-4o-mini" }, { id: "a-model" }, { id: "Zed-model" }, { id: "gpt-4o" }] },
    {},
    async (base) => {
      const models = await fetchProviderModels({
        provider: { type: "openai_compatible", baseUrl: base, apiKey: "sk-test" }
      });
      assert.deepEqual(models, ["Zed-model", "a-model", "gpt-4o", "gpt-4o-mini"]);
    }
  );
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
