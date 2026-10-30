"use strict";

const { debug } = require("../infra/log");

// 瞬态网络错误特征：SSE 流式读取中途被代理/上游掐断的常见报错形态。
// terminated / premature close 来自 undici；ECONNRESET/EPIPE/socket hang up 来自底层 socket。
const TRANSIENT_NETWORK_ERROR_RE =
  /\b(terminated|premature close|ECONNRESET|EPIPE|socket hang up|other side closed|fetch failed)\b/i;

function isTransientNetworkError(err) {
  if (!err || typeof err !== "object") return false;
  // 用户手动取消 / 请求超时 / 上游已定性的 HTTP 错误都不属于瞬态网络抖动
  if (err.name === "AbortError") return false;
  if (err.name === "UpstreamHttpError") return false;
  const m = err instanceof Error ? err.message : String(err ?? "");
  return TRANSIENT_NETWORK_ERROR_RE.test(String(m || ""));
}

function sleepMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 流式请求的“起步失败”重试：如果连接在吐出任何内容之前被瞬态网络错误打断
// （代理抖动、keep-alive 复用被对端关闭等），透明地重发整个请求。
// 已输出过内容则绝不重试——重发会导致重复输出，只能把错误抛给 guard 层。
// 重试次数语义：maxRetries=1 指“整个 fetch 循环”最多重发 1 次（不是单次 fetch）；
// 与连接级重试（request-util.js fetchWithRetry，maxAttempts 默认 3）叠加时，
// 持续瞬态故障的最坏连接尝试次数 = 2 × maxAttempts（默认 6）。
async function* withStreamStartRetry(factory, { maxRetries = 1, baseDelayMs = 300, abortSignal } = {}) {
  const retries = Number.isFinite(Number(maxRetries)) && Number(maxRetries) >= 0 ? Math.floor(Number(maxRetries)) : 1;
  const base = Number.isFinite(Number(baseDelayMs)) && Number(baseDelayMs) >= 0 ? Number(baseDelayMs) : 300;

  for (let attempt = 0; ; attempt++) {
    let emitted = false;
    try {
      for await (const item of factory()) {
        emitted = true;
        yield item;
      }
      return;
    } catch (err) {
      if (emitted) throw err;
      if (abortSignal && abortSignal.aborted) throw err;
      if (!isTransientNetworkError(err)) throw err;
      if (attempt >= retries) throw err;
      const waitMs = base * (attempt + 1);
      const msg = err instanceof Error ? err.message : String(err);
      debug(`[stream-retry] transient network error before any output (${msg}); retrying in ${waitMs}ms (attempt ${attempt + 1}/${retries + 1})`);
      await sleepMs(waitMs);
    }
  }
}

module.exports = { withStreamStartRetry, isTransientNetworkError };
