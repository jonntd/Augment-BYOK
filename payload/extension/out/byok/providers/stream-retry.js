"use strict";

const { debug, warn } = require("../infra/log");
const { sleepMs } = require("./http");

// 瞬态网络错误特征：SSE 流式读取中途被代理/上游掐断的常见报错形态。
// terminated / premature close 来自 undici；ECONNRESET/EPIPE/socket hang up 来自底层 socket。
// 注意 fetch failed 不在此列：它是 undici/safeFetch 对一切网络错误的总称
// （DNS 解析失败、证书错误也在内），单独按 cause.code 细分（见下），避免配置类错误白打一轮重试。
const TRANSIENT_NETWORK_ERROR_RE =
  /\b(terminated|premature close|ECONNRESET|EPIPE|socket hang up|other side closed)\b/i;

// fetch failed 的这些 cause.code 属于“配置/环境问题”，重试不会成功：
// ENOTFOUND = DNS 域名不存在；CERT_*/UNABLE_*/ERR_TLS_* = TLS 证书无效。
const NON_TRANSIENT_FETCH_CAUSE_CODES = new Set([
  "ENOTFOUND",
  "CERT_HAS_EXPIRED",
  "CERT_SIGNATURE_FAILURE",
  "DEPTH_ZERO_SELF_SIGNED_CERT",
  "SELF_SIGNED_CERT_IN_CHAIN",
  "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
  "UNABLE_TO_GET_ISSUER_CERT",
  "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
  "ERR_TLS_CERT_ALTNAME_INVALID"
]);

// 兜底：上层 rethrow 可能把 cause 拍平进 message（cause 链丢失时的配置类错误特征）。
const NON_TRANSIENT_FETCH_MSG_RE = /\b(ENOTFOUND|certificate|self-signed)\b/i;

function causeErrorCode(err) {
  let cur = err;
  for (let depth = 0; cur && typeof cur === "object" && depth < 3; depth += 1) {
    if (typeof cur.code === "string" && cur.code) return cur.code;
    cur = cur.cause;
  }
  return "";
}

function isTransientNetworkError(err) {
  if (!err || typeof err !== "object") return false;
  // 用户手动取消 / 请求超时 / 上游已定性的 HTTP 错误都不属于瞬态网络抖动
  if (err.name === "AbortError") return false;
  if (err.name === "UpstreamHttpError") return false;
  const m = String((err instanceof Error ? err.message : err) || "");
  if (TRANSIENT_NETWORK_ERROR_RE.test(m)) return true;
  if (!/\bfetch failed\b/i.test(m)) return false;
  if (NON_TRANSIENT_FETCH_CAUSE_CODES.has(causeErrorCode(err.cause))) return false;
  if (NON_TRANSIENT_FETCH_MSG_RE.test(m)) return false;
  return true;
}

// 流式请求的“起步失败”重试：如果连接在吐出任何内容之前被瞬态网络错误打断
// （代理抖动、keep-alive 复用被对端关闭等），透明地重发整个请求。
// 已输出过内容则绝不重试——重发会导致重复输出，只能把错误抛给 guard 层。
// 重试次数语义：maxRetries 指“整个 fetch 循环”最多重发 N 次（不是单次 fetch）；
// 默认 2 次——中继/代理对起步 SSE 的掐断常有瞬时性，单次重试实测不够。
// 与连接级重试（request-util.js fetchWithRetry，maxAttempts 默认 3）叠加时，
// 持续瞬态故障的最坏连接尝试次数 = 3 × maxAttempts（默认 9）。
async function* withStreamStartRetry(factory, { maxRetries = 2, baseDelayMs = 300, abortSignal } = {}) {
  const retries = Number.isFinite(Number(maxRetries)) && Number(maxRetries) >= 0 ? Math.floor(Number(maxRetries)) : 2;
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
      const msg = err instanceof Error ? err.message : String(err);
      if (attempt >= retries) {
        // 放弃重试时用 warn 级别留痕（debug 受 AUGMENT_BYOK_DEBUG 门控，默认不可见），
        // 让 capture:logs 能区分“起步重试耗尽”与“输出中途被掐”（后者无此日志）。
        warn(`[stream-retry] stream start failed after ${attempt + 1} attempt(s): ${msg}`);
        throw err;
      }
      const waitMs = base * (attempt + 1);
      debug(`[stream-retry] transient network error before any output (${msg}); retrying in ${waitMs}ms (attempt ${attempt + 1}/${retries + 1})`);
      // sleep 可被 abort 打断：等待窗口内用户取消 → 立即以 AbortError 失败，不重发请求。
      await sleepMs(waitMs, abortSignal);
    }
  }
}

module.exports = { withStreamStartRetry, isTransientNetworkError };
