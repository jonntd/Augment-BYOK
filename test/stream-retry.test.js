const test = require("node:test");
const assert = require("node:assert/strict");

const { withStreamStartRetry, isTransientNetworkError } = require("../payload/extension/out/byok/providers/stream-retry");

async function collect(gen) {
  const items = [];
  for await (const item of gen) items.push(item);
  return items;
}

test("isTransientNetworkError: classifies common mid-stream cuts", () => {
  assert.equal(isTransientNetworkError(new Error("terminated")), true);
  assert.equal(isTransientNetworkError(new Error("TypeError: terminated")), true);
  assert.equal(isTransientNetworkError(new Error("Error: premature close")), true);
  assert.equal(isTransientNetworkError(Object.assign(new Error("read ECONNRESET"), { code: "ECONNRESET" })), true);
  assert.equal(isTransientNetworkError(new Error("other side closed")), true);
  assert.equal(isTransientNetworkError(new Error("fetch failed")), true);
});

test("isTransientNetworkError: rejects aborts, upstream HTTP errors and business errors", () => {
  const abortErr = new Error("Aborted");
  abortErr.name = "AbortError";
  assert.equal(isTransientNetworkError(abortErr), false);

  const httpErr = new Error("OpenAI 429: rate limited");
  httpErr.name = "UpstreamHttpError";
  assert.equal(isTransientNetworkError(httpErr), false);

  assert.equal(isTransientNetworkError(new Error("transform failed: bad chunk")), false);
  assert.equal(isTransientNetworkError(new Error("OpenAI(stream) upstream error: bad key")), false);
  assert.equal(isTransientNetworkError(null), false);
});

test("withStreamStartRetry: retries transient failure before any output", async () => {
  let attempts = 0;
  async function* factory() {
    attempts += 1;
    if (attempts === 1) throw new Error("terminated");
    yield "a";
    yield "b";
  }

  const items = await collect(withStreamStartRetry(factory, { baseDelayMs: 1 }));
  assert.deepEqual(items, ["a", "b"]);
  assert.equal(attempts, 2);
});

test("withStreamStartRetry: never retries after output started (no duplicate emission)", async () => {
  let attempts = 0;
  async function* factory() {
    attempts += 1;
    yield "first";
    if (attempts === 1) throw new Error("terminated");
    yield "should-not-appear";
  }

  await assert.rejects(
    () => collect(withStreamStartRetry(factory, { baseDelayMs: 1 })),
    /terminated/
  );
  assert.equal(attempts, 1);
});

test("withStreamStartRetry: does not retry non-transient errors", async () => {
  let attempts = 0;
  async function* factory() {
    attempts += 1;
    throw new Error("OpenAI(stream) upstream error: invalid api key");
  }

  await assert.rejects(
    () => collect(withStreamStartRetry(factory, { baseDelayMs: 1 })),
    /invalid api key/
  );
  assert.equal(attempts, 1);
});

test("withStreamStartRetry: does not retry user aborts", async () => {
  let attempts = 0;
  async function* factory() {
    attempts += 1;
    const err = new Error("Aborted");
    err.name = "AbortError";
    throw err;
  }

  await assert.rejects(
    () => collect(withStreamStartRetry(factory, { baseDelayMs: 1 })),
    (err) => err.name === "AbortError"
  );
  assert.equal(attempts, 1);
});

test("withStreamStartRetry: gives up after maxRetries exhausted", async () => {
  let attempts = 0;
  async function* factory() {
    attempts += 1;
    throw new Error("terminated");
  }

  await assert.rejects(
    () => collect(withStreamStartRetry(factory, { maxRetries: 2, baseDelayMs: 1 })),
    /terminated/
  );
  assert.equal(attempts, 3);
});

test("withStreamStartRetry: respects caller abort signal between attempts", async () => {
  let attempts = 0;
  async function* factory() {
    attempts += 1;
    throw new Error("terminated");
  }

  const abortSignal = AbortSignal.abort();
  await assert.rejects(
    () => collect(withStreamStartRetry(factory, { baseDelayMs: 1, abortSignal })),
    /terminated/
  );
  assert.equal(attempts, 1);
});
