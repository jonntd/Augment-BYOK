"use strict";

const { normalizeString, utf8ByteLen } = require("../../../infra/util");
const { MAX_TOKENS_ALIAS_KEYS, normalizePositiveInt, pickPositiveIntFromRecord } = require("../../../providers/request-defaults-util");
const { inferContextWindowTokensFromModelName } = require("../../../core/token-budget/context-window");
const { approxTokenCountFromByteLen, estimateRequestExtraSizeBytes, estimateHistorySizeBytes } = require("../../../core/augment-history-summary/auto/estimate");

function hasConfiguredMaxTokens(requestDefaults) {
  const rd = requestDefaults && typeof requestDefaults === "object" && !Array.isArray(requestDefaults) ? requestDefaults : {};

  // 兼容：不同 provider 对 max tokens 字段支持不一致；这里以“是否存在正整数配置”为准。
  if (pickPositiveIntFromRecord(rd, MAX_TOKENS_ALIAS_KEYS) != null) return true;

  // Gemini 的输出上限在 generationConfig.maxOutputTokens（这里不基于 provider.type 分支，避免分支散落）。
  const gc = rd.generationConfig && typeof rd.generationConfig === "object" && !Array.isArray(rd.generationConfig) ? rd.generationConfig : null;
  if (gc && normalizePositiveInt(gc.maxOutputTokens) != null) return true;

  return false;
}

function estimateAugmentChatRequestTokens(req) {
  const r = req && typeof req === "object" && !Array.isArray(req) ? req : {};
  const history = Array.isArray(r.chat_history) ? r.chat_history : [];

  const msg = typeof r.message === "string" ? r.message : String(r.message ?? "");
  const byokSystem = typeof r.byok_system_prompt === "string" ? r.byok_system_prompt : String(r.byok_system_prompt ?? "");
  const agentMem = typeof r.agent_memories === "string" ? r.agent_memories : String(r.agent_memories ?? "");
  const userGuide = typeof r.user_guidelines === "string" ? r.user_guidelines : String(r.user_guidelines ?? "");
  const workspaceGuide = typeof r.workspace_guidelines === "string" ? r.workspace_guidelines : String(r.workspace_guidelines ?? "");

  const extraBytes = estimateRequestExtraSizeBytes(r);
  const historyBytes = estimateHistorySizeBytes(history);
  const totalBytes =
    utf8ByteLen(msg) +
    utf8ByteLen(byokSystem) +
    utf8ByteLen(agentMem) +
    utf8ByteLen(userGuide) +
    utf8ByteLen(workspaceGuide) +
    extraBytes +
    historyBytes;
  return approxTokenCountFromByteLen(totalBytes);
}

function inferAutoMaxOutputTokens({ model, req } = {}) {
  const DEFAULT_FALLBACK = 8192;
  const HARD_CAP = 65536;
  const SAFETY_MARGIN_TOKENS = 1024;
  const m = normalizeString(model);
  if (!m) return DEFAULT_FALLBACK;

  const cw = inferContextWindowTokensFromModelName(m);
  if (!Number.isFinite(Number(cw)) || Number(cw) <= 0) return DEFAULT_FALLBACK;

  const ctxWindow = Math.floor(Number(cw));
  const promptTokens = estimateAugmentChatRequestTokens(req);
  const remaining = ctxWindow - promptTokens - SAFETY_MARGIN_TOKENS;
  if (!Number.isFinite(Number(remaining)) || Number(remaining) <= 0) return null;

  const out = Math.min(HARD_CAP, Math.floor(Number(remaining)));
  return out >= 256 ? out : 256;
}

function maybeInjectAutoMaxOutputTokensIntoRequestDefaults(requestDefaults, { model, req } = {}) {
  const rd = requestDefaults && typeof requestDefaults === "object" && !Array.isArray(requestDefaults) ? requestDefaults : {};
  if (hasConfiguredMaxTokens(rd)) return rd;
  const inferred = normalizePositiveInt(inferAutoMaxOutputTokens({ model, req }));
  if (inferred == null) return rd;
  return { ...rd, max_output_tokens: inferred };
}

module.exports = {
  maybeInjectAutoMaxOutputTokensIntoRequestDefaults
};
