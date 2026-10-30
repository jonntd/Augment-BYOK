"use strict";

const { warn } = require("../infra/log");
const { normalizeString, safeTransform } = require("../infra/util");

function isTransformFailure(err) {
  const m = err instanceof Error ? err.message : "";
  return typeof m === "string" && m.startsWith("transform failed");
}

// 与 providers/stream-retry.js 的 TRANSIENT_NETWORK_ERROR_RE 同源的连接中断特征。
// 这里只做文案增强，不复制重试判定；core 层不反向依赖 providers。
const STREAM_CUT_MSG_RE = /\b(terminated|premature close|ECONNRESET|EPIPE|socket hang up|other side closed)\b/i;
const STREAM_CUT_HINT =
  "（上游/代理连接中断；起步失败已自动重试，输出中途无法安全重试。请重发消息或检查网络/代理稳定性）";

function makeEndpointErrorText(ep, err) {
  const label = normalizeString(ep) || "endpoint";
  const msg = err instanceof Error ? err.message : String(err);
  const m = normalizeString(msg) || "unknown error";
  const hint = STREAM_CUT_MSG_RE.test(m) ? STREAM_CUT_HINT : "";
  return `❌ ${label} 失败: ${m}${hint}`.trim();
}

async function* guardObjectStream({ ep, src, transform, makeErrorChunk, logMeta }) {
  try {
    for await (const raw of src) yield safeTransform(transform, raw, ep);
  } catch (err) {
    if (isTransformFailure(err)) throw err;
    if (logMeta && typeof logMeta === "object") warn(makeEndpointErrorText(ep, err), logMeta);
    else warn(makeEndpointErrorText(ep, err));
    const fallback = typeof makeErrorChunk === "function" ? makeErrorChunk(err) : null;
    if (fallback != null) yield safeTransform(transform, fallback, ep);
  }
}

module.exports = { makeEndpointErrorText, guardObjectStream };
