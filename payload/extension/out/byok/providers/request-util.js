"use strict";

const { normalizeString } = require("../infra/util");
const { debug } = require("../infra/log");
const { redactText } = require("../infra/log-redact");
const { createAbortError, safeFetch, VIA_PROXY_FLAG } = require("./http");

const DEFAULT_RETRYABLE_HTTP_STATUSES = new Set([408, 409, 425, 429, 500, 502, 503, 504]);

function isAbortError(err) {
  return Boolean(err && typeof err === "object" && err.name === "AbortError");
}

function isTimeoutAbortError(err) {
  if (!isAbortError(err)) return false;
  const msg = err instanceof Error ? err.message : "";
  return /\btimeout\b/i.test(String(msg || ""));
}

function parseRetryAfterMs(resp) {
  const raw = normalizeString(resp?.headers?.get?.("retry-after"));
  if (!raw) return null;

  // seconds (most common)
  const seconds = Number(raw);
  if (Number.isFinite(seconds) && seconds >= 0) return Math.round(seconds * 1000);

  // HTTP-date
  const at = Date.parse(raw);
  if (!Number.isNaN(at)) {
    const delta = at - Date.now();
    return delta > 0 ? delta : 0;
  }
  return null;
}

function computeBackoffMs(retryIndex, { baseDelayMs, maxDelayMs } = {}) {
  const base = Number.isFinite(Number(baseDelayMs)) && Number(baseDelayMs) >= 0 ? Number(baseDelayMs) : 250;
  const cap = Number.isFinite(Number(maxDelayMs)) && Number(maxDelayMs) > 0 ? Number(maxDelayMs) : 4000;
  const exp = Math.min(cap, base * 2 ** Math.max(0, Math.floor(retryIndex)));
  const jitter = exp * (0.2 * Math.random()); // 0~20%
  return Math.max(0, Math.round(exp + jitter));
}

async function sleepMs(ms, abortSignal) {
  const delay = Number.isFinite(Number(ms)) && Number(ms) > 0 ? Math.floor(Number(ms)) : 0;
  if (!delay) return;

  if (abortSignal && abortSignal.aborted) throw createAbortError("Aborted");
  await new Promise((resolve, reject) => {
    const hasSignal = abortSignal && typeof abortSignal.addEventListener === "function";
    const onAbort = () => {
      clearTimeout(timer);
      if (hasSignal) {
        try { abortSignal.removeEventListener("abort", onAbort); } catch {}
      }
      reject(createAbortError("Aborted"));
    };

    const timer = setTimeout(() => {
      if (hasSignal) {
        try { abortSignal.removeEventListener("abort", onAbort); } catch {}
      }
      resolve();
    }, delay);

    if (hasSignal) abortSignal.addEventListener("abort", onAbort, { once: true });
  });
}

function tryParseJson(text) {
  const s = normalizeString(text);
  if (!s) return null;
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

function extractErrorMessageFromJson(json) {
  const obj = json && typeof json === "object" ? json : null;
  if (!obj) return "";

  // OpenAI: { error: { message, type, code, ... } }
  // Anthropic: { type: "error", error: { type, message } }
  // Gemini: { error: { message, status, code } }
  const errObj = obj.error && typeof obj.error === "object" ? obj.error : null;
  if (typeof obj.error === "string" && obj.error.trim()) return obj.error.trim();

  const msg =
    normalizeString(errObj?.message) ||
    normalizeString(obj.message) ||
    normalizeString(obj.error?.message) ||
    "";
  const type = normalizeString(errObj?.type) || normalizeString(errObj?.status) || normalizeString(obj.type) || "";
  const code = normalizeString(errObj?.code) || "";

  if (type && msg) return code ? `${type}/${code}: ${msg}` : `${type}: ${msg}`;
  if (msg) return msg;

  const detail = normalizeString(errObj?.error?.message) || normalizeString(obj.detail) || "";
  if (detail) return detail;
  return "";
}

function getRequestId(resp) {
  if (!resp || !resp.headers || typeof resp.headers.get !== "function") return "";
  return normalizeString(
    resp.headers.get("x-request-id") ||
      resp.headers.get("request-id") ||
      resp.headers.get("x-amzn-requestid") ||
      resp.headers.get("x-amz-request-id")
  );
}

async function readErrorBodyText(resp) {
  return await resp.text().catch(() => "");
}

function previewText(raw, maxChars) {
  const lim = Number.isFinite(Number(maxChars)) && Number(maxChars) > 0 ? Number(maxChars) : 500;
  const s = typeof raw === "string" ? raw : String(raw ?? "");
  return s.length > lim ? s.slice(0, lim) + "…" : s;
}

async function readHttpErrorDetail(resp, { maxChars } = {}) {
  // 上游错误体可能回显请求头/URL（含 apiKey/token/authorization）；错误消息会直出 webview
  // 错误提示，不经过日志层脱敏。这里先对原始 body 套 redactText（与 infra/log.js 同一规则表），
  // 再做 JSON 结构化提取/预览。先脱敏后拼接的原因：如果对拼好的 "type: message" 出口套
  // redactText，行内赋值规则会把 `authentication_error: invalid API key` 这类良性形态
  // 误判成敏感 key:value 整段打码；先在 JSON 原文上脱敏则只命中真实回显的 secret。
  const raw = await readErrorBodyText(resp);
  const safe = redactText(raw);
  const json = tryParseJson(safe);
  const structured = extractErrorMessageFromJson(json);
  const preview = previewText(safe, maxChars);
  const plain = normalizeString(structured) || normalizeString(preview) || "<empty body>";
  const requestId = getRequestId(resp);
  return requestId ? `${plain} (request_id=${requestId})` : plain;
}

async function makeUpstreamHttpError(resp, { label, maxChars } = {}) {
  const lab = normalizeString(label) || "HTTP";
  const detail = await readHttpErrorDetail(resp, { maxChars });
  // 请求走了本机代理时，5xx/空响应体往往来自代理本身而非上游，
  // 在错误信息里直接给出排查方向，避免把代理故障误判为中转/上游故障。
  const viaProxy = resp && typeof resp === "object" && resp[VIA_PROXY_FLAG] === true;
  const proxyHint = viaProxy ? " （经系统代理转发；若持续失败请检查本机代理，或为该域名添加 DIRECT 直连规则）" : "";
  const err = new Error(`${lab} ${resp?.status ?? ""}: ${detail}${proxyHint}`.trim());
  err.name = "UpstreamHttpError";
  if (resp && typeof resp === "object" && Number.isFinite(Number(resp.status))) err.status = resp.status;
  return err;
}

async function fetchWithRetry(url, init, { timeoutMs, abortSignal, label, maxAttempts, retryableStatuses, baseDelayMs, maxDelayMs } = {}) {
  // 重试次数语义：maxAttempts 是“总尝试次数”（含首次请求），默认 3 = 1 次原始请求 + 最多 2 次重试。
  // 它与流级起步重试（stream-retry.js withStreamStartRetry，maxRetries=1）是两层独立机制：
  // 本层在单次 fetch 循环内重试；流级只覆盖“未输出任何内容前的瞬态网络错误”，会把整个
  // fetch 循环再跑一遍，因此持续瞬态故障的最坏连接尝试次数 = 2 × maxAttempts（默认 6）。
  // 调参时两层要一起看，不要只改其一。
  const attempts = Number.isFinite(Number(maxAttempts)) && Number(maxAttempts) > 0 ? Math.floor(Number(maxAttempts)) : 3;
  const retryStatuses = retryableStatuses instanceof Set ? retryableStatuses : DEFAULT_RETRYABLE_HTTP_STATUSES;
  const lab = normalizeString(label) || "fetch";

  for (let attempt = 0; attempt < attempts; attempt++) {
    const attemptNo = attempt + 1;
    try {
      const resp = await safeFetch(url, init, { timeoutMs, abortSignal, label: lab });
      if (resp.ok) return resp;

      const canRetry = retryStatuses.has(resp.status) && attemptNo < attempts;
      if (!canRetry) return resp;

      const retryAfter = parseRetryAfterMs(resp);
      const backoff = computeBackoffMs(attempt, { baseDelayMs, maxDelayMs });
      const waitMs = retryAfter != null ? Math.max(retryAfter, backoff) : backoff;
      debug(`${lab} HTTP ${resp.status}: attempt ${attemptNo}/${attempts} failed, retrying after ${waitMs}ms`);
      try { await resp.text(); } catch {}
      await sleepMs(waitMs, abortSignal);
      continue;
    } catch (err) {
      // 用户手动取消：不要重试
      if (isAbortError(err) && !isTimeoutAbortError(err)) throw err;
      const canRetry = attemptNo < attempts;
      if (!canRetry) throw err;

      const backoff = computeBackoffMs(attempt, { baseDelayMs, maxDelayMs });
      const msg = err instanceof Error ? err.message : String(err);
      debug(`${lab} attempt ${attemptNo}/${attempts} failed: ${msg}; retrying after ${backoff}ms`);
      await sleepMs(backoff, abortSignal);
    }
  }

  // should be unreachable
  return await safeFetch(url, init, { timeoutMs, abortSignal, label: lab });
}

async function fetchOkWithRetry(url, init, opts) {
  const resp = await fetchWithRetry(url, init, opts);
  if (resp.ok) return resp;
  throw await makeUpstreamHttpError(resp, opts);
}

module.exports = {
  fetchWithRetry,
  fetchOkWithRetry,
  extractErrorMessageFromJson,
  makeUpstreamHttpError,
  readHttpErrorDetail
};
