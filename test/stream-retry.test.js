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

test("withStreamStartRetry: default gives two retries (3 attempts total) on persistent start failure", async () => {
  let attempts = 0;
  async function* factory() {
    attempts += 1;
    throw new Error("terminated");
  }

  await assert.rejects(() => collect(withStreamStartRetry(factory, { baseDelayMs: 1 })), /terminated/);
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

test("isTransientNetworkError: fetch failed is narrowed by cause.code (config errors are not transient)", () => {
  // 无 cause 信息时保持旧语义（盲重试一次）
  assert.equal(isTransientNetworkError(new Error("fetch failed")), true);

  const withCode = (code, msg = "boom") => Object.assign(new Error(msg), { code });
  const fetchFailed = (cause) => new TypeError("fetch failed", { cause });

  // 配置类错误：重试不会成功
  assert.equal(isTransientNetworkError(fetchFailed(withCode("ENOTFOUND", "getaddrinfo ENOTFOUND api.example.com"))), false);
  assert.equal(isTransientNetworkError(fetchFailed(withCode("CERT_HAS_EXPIRED", "certificate has expired"))), false);
  assert.equal(
    isTransientNetworkError(fetchFailed(withCode("ERR_TLS_CERT_ALTNAME_INVALID", "Hostname/IP does not match certificate's altnames"))),
    false
  );

  // 真瞬态 cause：保持重试
  assert.equal(isTransientNetworkError(fetchFailed(withCode("ECONNRESET", "read ECONNRESET"))), true);
  assert.equal(isTransientNetworkError(fetchFailed(withCode("EAI_AGAIN", "temporary failure in name resolution"))), true);
});

test("isTransientNetworkError: digs nested cause chains (safeFetch wrap) and flattened messages", () => {
  // safeFetch 会包一层 Error(msg, { cause: err })：undici TypeError 的 .cause 才带 code
  const undiciType = new TypeError("fetch failed", {
    cause: Object.assign(new Error("getaddrinfo ENOTFOUND api.example.com"), { code: "ENOTFOUND" })
  });
  const wrapped = new Error("OpenAI(models) failed: fetch failed", { cause: undiciType });
  assert.equal(isTransientNetworkError(wrapped), false);

  // 上层 rethrow 把 cause 拍平进 message 时的兜底形态
  assert.equal(isTransientNetworkError(new Error("fetch failed: getaddrinfo ENOTFOUND api.example.com")), false);
  assert.equal(isTransientNetworkError(new Error("fetch failed: self-signed certificate in certificate chain")), false);
});

test("withStreamStartRetry: abort during retry wait fails immediately without resending", async () => {
  let attempts = 0;
  async function* factory() {
    attempts += 1;
    throw new Error("terminated");
  }

  const controller = new AbortController();
  setTimeout(() => controller.abort(), 10); // 在 500ms 等待窗口内取消
  await assert.rejects(
    () => collect(withStreamStartRetry(factory, { baseDelayMs: 500, abortSignal: controller.signal })),
    (err) => err && err.name === "AbortError"
  );
  assert.equal(attempts, 1);
});
