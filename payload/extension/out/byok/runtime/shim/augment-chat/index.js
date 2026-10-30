"use strict";

const { debug } = require("../../../infra/log");
const { normalizeString } = require("../../../infra/util");
const { normalizeAugmentChatRequest } = require("../../../core/augment-chat");
const { shouldRequestThinking, stripThinkingAndReasoningFromRequestDefaults } = require("../../../core/thinking-control");
const { mergeChatResponseMeta } = require("../../../core/chat-response-meta");
const { maybeBuildDelegatedAugmentChatRequest } = require("../../upstream/official-chat-delegation");
const { auditDelegationHit, auditDelegationFailure, normalizeDelegationSource } = require("../../upstream/official-delegation-shared");
const { providerLabel, providerRequestContext } = require("../common");
const { maybeInjectAutoMaxOutputTokensIntoRequestDefaults } = require("./auto-max-tokens");
const { prepareAugmentChatRequestForByok } = require("./request-prep");
const {
  captureAugmentChatToolDefinitions,
  summarizeAugmentChatRequest,
  isAugmentChatRequestEmpty,
  logAugmentChatStart,
  resolveUnderlyingModelOverride
} = require("./request-inspect");

function resolveSupportToolUseStart(req) {
  const r = req && typeof req === "object" ? req : {};
  const fdf = r.feature_detection_flags && typeof r.feature_detection_flags === "object" ? r.feature_detection_flags : {};
  return fdf.support_tool_use_start === true || fdf.supportToolUseStart === true;
}

function resolveSupportParallelToolUse(req) {
  const r = req && typeof req === "object" ? req : {};
  const fdf = r.feature_detection_flags && typeof r.feature_detection_flags === "object" ? r.feature_detection_flags : {};
  return fdf.support_parallel_tool_use === true || fdf.supportParallelToolUse === true;
}

async function buildByokAugmentChatContext({
  kind,
  endpoint,
  cfg,
  provider,
  model,
  requestedModel,
  body,
  timeoutMs,
  abortSignal,
  upstreamCompletionURL,
  upstreamApiToken,
  requestId
}) {
  const label = normalizeString(kind) === "chat-stream" ? "chat-stream" : "chat";
  const ep = normalizeString(endpoint) || (label === "chat-stream" ? "/chat-stream" : "/chat");

  const prc = providerRequestContext(provider);
  const { type, baseUrl, apiKey, extraHeaders } = prc;
  let requestDefaults = prc.requestDefaults;
  let req = normalizeAugmentChatRequest(body);
  const rid = normalizeString(requestId);
  let delegatedSource = "";
  let delegatedMeta = null;
  const delegated = await maybeBuildDelegatedAugmentChatRequest({
    endpoint: ep,
    body
  });
  if (!(delegated && delegated.ok && delegated.req && typeof delegated.req === "object")) {
    const message = auditDelegationFailure("official assembler delegation failed", delegated?.reason);
    throw new Error(message);
  }
  req = normalizeAugmentChatRequest(delegated.req);
  delegatedSource = normalizeDelegationSource(delegated.source);
  delegatedMeta = delegated.meta && typeof delegated.meta === "object" ? delegated.meta : null;
  auditDelegationHit(`[${label}] delegated official assembler hit:`, delegatedSource, { fallbackSource: "unknown" });

  const conversationId = normalizeString(req?.conversation_id ?? req?.conversationId ?? req?.conversationID);

  let effectiveModel = normalizeString(model);
  const { modelType: underlyingModelType, overrideModel } = resolveUnderlyingModelOverride(provider, req);
  if (overrideModel) {
    debug(
      `[${label}] underlying model override: type=${underlyingModelType} provider=${providerLabel(provider)} model=${effectiveModel || "unknown"} -> ${overrideModel}`
    );
    effectiveModel = overrideModel;
  }

  // 非用户对话轮次（例如工具回填后的 continuation）不需要上游“thinking/reasoning”，避免多次思考导致开销/中断。
  if (!shouldRequestThinking(req)) {
    requestDefaults = stripThinkingAndReasoningFromRequestDefaults(requestDefaults);
  }

  captureAugmentChatToolDefinitions({
    endpoint: ep,
    req,
    provider,
    providerType: type,
    requestedModel,
    conversationId,
    requestId: rid
  });

  const summary = summarizeAugmentChatRequest(req);
  logAugmentChatStart({ kind: label, requestId: rid, provider, providerType: type, model: effectiveModel, requestedModel, conversationId, summary });

  const traceLabel = `[${label}] upstream${rid ? ` rid=${rid}` : ""} provider=${providerLabel(provider)} type=${type || "unknown"} model=${effectiveModel || "unknown"}${delegatedSource ? ` delegate=${delegatedSource}` : ""}`;

  if (isAugmentChatRequestEmpty(summary)) {
    const responseMeta = mergeChatResponseMeta();
    return {
      kind: label,
      ep,
      rid,
      conversationId,
      type,
      baseUrl,
      apiKey,
      model: effectiveModel,
      extraHeaders,
      requestDefaults,
      req,
      summary,
      checkpointNotFound: responseMeta.checkpointNotFound,
      workspaceFileChunks: responseMeta.workspaceFileChunks,
      responseMeta,
      traceLabel,
      empty: true
    };
  }

  const prep = await prepareAugmentChatRequestForByok({
    cfg,
    req,
    requestedModel,
    fallbackProvider: provider,
    fallbackModel: effectiveModel,
    timeoutMs,
    abortSignal,
    upstreamCompletionURL,
    upstreamApiToken,
    requestId: rid
  });
  const responseMeta = mergeChatResponseMeta(delegatedMeta, prep);
  const checkpointNotFound = responseMeta.checkpointNotFound;
  const workspaceFileChunks = responseMeta.workspaceFileChunks;

  // 自动推断输出上限：仅在用户未配置任何 max tokens 时注入，避免破坏用户意图。
  // 与固定默认值不同，这里会尝试基于 model 的上下文窗口（从名称推断）与 prompt 体积动态计算。
  const beforeDefaults = requestDefaults;
  requestDefaults = maybeInjectAutoMaxOutputTokensIntoRequestDefaults(requestDefaults, { model: effectiveModel, req });
  if (requestDefaults !== beforeDefaults) {
    debug(
      `[${label}] injected auto max_output_tokens=${Number(requestDefaults.max_output_tokens) || 0} (provider=${providerLabel(provider)} type=${type || "unknown"} model=${effectiveModel || "unknown"})`
    );
  }

  return {
    kind: label,
    ep,
    rid,
    conversationId,
    type,
    baseUrl,
    apiKey,
    model: effectiveModel,
    extraHeaders,
    requestDefaults,
    req,
    summary,
    checkpointNotFound,
    workspaceFileChunks,
    responseMeta,
    traceLabel,
    empty: false
  };
}

module.exports = {
  resolveSupportToolUseStart,
  resolveSupportParallelToolUse,
  buildByokAugmentChatContext
};
