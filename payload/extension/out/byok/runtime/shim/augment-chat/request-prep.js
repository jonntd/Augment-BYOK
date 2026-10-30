"use strict";

const { warn } = require("../../../infra/log");
const { normalizeString } = require("../../../infra/util");
const { maybeSummarizeAndCompactAugmentChatRequest, deleteHistorySummaryCache } = require("../../../core/augment-history-summary/auto");
const { maybeInjectOfficialCodebaseRetrieval } = require("../../official/codebase-retrieval");
const { maybeInjectOfficialContextCanvas } = require("../../official/context-canvas");
const { maybeInjectOfficialExternalSources } = require("../../official/external-sources");
const { maybeHydrateAssetNodesFromUpstream } = require("../../upstream/assets");
const { maybeHydrateCheckpointNodesFromUpstream } = require("../../upstream/checkpoints");
const { deriveWorkspaceFileChunksFromRequest } = require("../../workspace/file-chunks");

async function prepareAugmentChatRequestForByok({
  cfg,
  req,
  requestedModel,
  fallbackProvider,
  fallbackModel,
  timeoutMs,
  abortSignal,
  upstreamCompletionURL,
  upstreamApiToken,
  requestId
}) {
  const rid = normalizeString(requestId);
  const meta = { checkpointNotFound: false, workspaceFileChunks: [] };
  const convId = normalizeString(req?.conversation_id ?? req?.conversationId ?? req?.conversationID);
  const requestIdOverride = normalizeString(req?.request_id_override ?? req?.requestIdOverride);

  const runStep = async (label, fn) => {
    try {
      return await fn();
    } catch (err) {
      warn(label, { requestId: rid, error: err instanceof Error ? err.message : String(err) });
      return null;
    }
  };

  await runStep("upstream assets hydrate failed (ignored)", async () => await maybeHydrateAssetNodesFromUpstream(req, { timeoutMs, abortSignal }));

  // Editable History：当用户编辑历史对话并重新发送时，上游可能会复用 conversationId，但 chat_history 内容已“分叉/回退”。
  // 即使 boundary requestId 不变，rolling summary 也可能失效（造成上下文回退不一致）。
  // 兜底：检测到 request_id_override 时直接删除该对话的 summary cache。
  if (convId && requestIdOverride) {
    await runStep("historySummary cache invalidate after request_id_override failed (ignored)", async () => await deleteHistorySummaryCache(convId));
  }

  const checkpointRes = await runStep("upstream checkpoints hydrate failed (ignored)", async () => await maybeHydrateCheckpointNodesFromUpstream(req, { timeoutMs, abortSignal }));
  if (checkpointRes && typeof checkpointRes === "object" && checkpointRes.checkpointNotFound === true) meta.checkpointNotFound = true;

  // Editable History / 用户修改历史：上游可能通过 checkpointManager 注入 user-modified changes 到 chat_history。
  // 这会让 rolling summary 的缓存失效（即使 boundary requestId 没变，内容也可能变了）。
  // 兜底：一旦检测到 injected>0，直接按 conversationId 失效该对话的 History Summary cache。
  if (convId && checkpointRes && typeof checkpointRes === "object" && Number(checkpointRes.injected) > 0) {
    await runStep("historySummary cache invalidate after editable history failed (ignored)", async () => await deleteHistorySummaryCache(convId));
  }

  await runStep("historySummary failed (ignored)", async () =>
    await maybeSummarizeAndCompactAugmentChatRequest({
      cfg,
      req,
      requestedModel,
      fallbackProvider,
      fallbackModel,
      timeoutMs,
      abortSignal
    })
  );

  await runStep("official codebase retrieval inject failed (ignored)", async () =>
    await maybeInjectOfficialCodebaseRetrieval({ req, timeoutMs, abortSignal, upstreamCompletionURL, upstreamApiToken })
  );
  await runStep("official context canvas inject failed (ignored)", async () =>
    await maybeInjectOfficialContextCanvas({ req, timeoutMs, abortSignal, upstreamCompletionURL, upstreamApiToken })
  );
  await runStep("official external sources inject failed (ignored)", async () =>
    await maybeInjectOfficialExternalSources({ req, timeoutMs, abortSignal, upstreamCompletionURL, upstreamApiToken })
  );

  try {
    meta.workspaceFileChunks = deriveWorkspaceFileChunksFromRequest(req, { maxChunks: 80 });
  } catch {
    meta.workspaceFileChunks = [];
  }

  return meta;
}

module.exports = {
  prepareAugmentChatRequestForByok
};
