"use strict";

const shared = require("../augment-struct");
const { REQUEST_NODE_TOOL_RESULT } = require("../augment-protocol");
const { extractHistorySummaryNodeFromNodes } = require("./summary-node");

const { asRecord, asArray, pick, normalizeNodeType } = shared;

const EMERGENCY_CONTEXT_COMPACTION_LEVELS = [
  null,
  { endPartFullMaxChars: 60000, endPartFullTailChars: 12000, maxHistoryEndExchanges: 8, maxChatHistoryExchanges: 12 },
  { endPartFullMaxChars: 30000, endPartFullTailChars: 10000, maxHistoryEndExchanges: 4, maxChatHistoryExchanges: 6 },
  { endPartFullMaxChars: 15000, endPartFullTailChars: 8000, maxHistoryEndExchanges: 2, maxChatHistoryExchanges: 3 },
  { endPartFullMaxChars: 4000, endPartFullTailChars: 2000, maxHistoryEndExchanges: 1, maxChatHistoryExchanges: 1 }
];

function resolveEmergencyContextCompactionPolicy(level) {
  const raw = Number(level);
  if (!Number.isFinite(raw) || raw <= 0) return null;
  const idx = Math.min(EMERGENCY_CONTEXT_COMPACTION_LEVELS.length - 1, Math.floor(raw));
  return EMERGENCY_CONTEXT_COMPACTION_LEVELS[idx] || EMERGENCY_CONTEXT_COMPACTION_LEVELS[EMERGENCY_CONTEXT_COMPACTION_LEVELS.length - 1] || null;
}

function collectRequestNodesFromExchange(exchange) {
  const ex = asRecord(exchange);
  return [...asArray(pick(ex, ["request_nodes", "requestNodes"])), ...asArray(pick(ex, ["structured_request_nodes", "structuredRequestNodes"])), ...asArray(pick(ex, ["nodes"]))];
}

function collectRequestNodesFromReq(req) {
  const r = asRecord(req);
  return [...asArray(pick(r, ["nodes"])), ...asArray(pick(r, ["structured_request_nodes", "structuredRequestNodes"])), ...asArray(pick(r, ["request_nodes", "requestNodes"]))];
}

function exchangeHasToolResults(exchange) {
  const nodes = collectRequestNodesFromExchange(exchange);
  return nodes.some(
    (n) => normalizeNodeType(n) === REQUEST_NODE_TOOL_RESULT && pick(n, ["tool_result_node", "toolResultNode"]) != null
  );
}

function dropToolResultOrphanStart(exchanges) {
  const xs = asArray(exchanges);
  let start = 0;
  while (start < xs.length && exchangeHasToolResults(xs[start])) start += 1;
  return start > 0 ? xs.slice(start) : xs;
}

function findLastHistorySummaryNodeValue(req) {
  const currentNodes = collectRequestNodesFromReq(req);
  const currentNode = extractHistorySummaryNodeFromNodes(currentNodes);
  if (currentNode) return { where: "current", node: currentNode, value: pick(currentNode, ["history_summary_node", "historySummaryNode"]) };

  const history = asArray(pick(asRecord(req), ["chat_history", "chatHistory"]));
  for (let i = history.length - 1; i >= 0; i--) {
    const ex = asRecord(history[i]);
    const nodes = collectRequestNodesFromExchange(ex);
    const node = extractHistorySummaryNodeFromNodes(nodes);
    if (node) return { where: "history", index: i, node: node, value: pick(node, ["history_summary_node", "historySummaryNode"]) };
  }

  return null;
}

function applyEmergencyContextCompactionForRetry(req, { level } = {}) {
  const r = req && typeof req === "object" && !Array.isArray(req) ? req : null;
  const policy = resolveEmergencyContextCompactionPolicy(level);
  if (!r || !policy) return { changed: false, kind: "none" };

  const found = findLastHistorySummaryNodeValue(r);
  if (found && found.value && typeof found.value === "object" && !Array.isArray(found.value)) {
    const v = found.value;
    let changed = false;

    const beforeHistoryEnd = asArray(pick(v, ["history_end", "historyEnd"]));
    let nextHistoryEnd = beforeHistoryEnd;
    const maxEx = Number(policy.maxHistoryEndExchanges);
    if (Number.isFinite(maxEx) && maxEx >= 0) {
      nextHistoryEnd = maxEx === 0 ? [] : beforeHistoryEnd.slice(Math.max(0, beforeHistoryEnd.length - maxEx));
      nextHistoryEnd = dropToolResultOrphanStart(nextHistoryEnd);
    }
    if (nextHistoryEnd.length !== beforeHistoryEnd.length) {
      v.history_end = nextHistoryEnd;
      v.historyEnd = nextHistoryEnd;
      changed = true;
    }

    if (Number.isFinite(Number(policy.endPartFullMaxChars)) && Number(policy.endPartFullMaxChars) > 0) {
      if (Number(pick(v, ["end_part_full_max_chars", "endPartFullMaxChars"])) !== Number(policy.endPartFullMaxChars)) {
        v.end_part_full_max_chars = Number(policy.endPartFullMaxChars);
        v.endPartFullMaxChars = Number(policy.endPartFullMaxChars);
        changed = true;
      }
    }
    if (Number.isFinite(Number(policy.endPartFullTailChars)) && Number(policy.endPartFullTailChars) > 0) {
      if (Number(pick(v, ["end_part_full_tail_chars", "endPartFullTailChars"])) !== Number(policy.endPartFullTailChars)) {
        v.end_part_full_tail_chars = Number(policy.endPartFullTailChars);
        v.endPartFullTailChars = Number(policy.endPartFullTailChars);
        changed = true;
      }
    }

    return {
      changed,
      kind: "summary",
      where: found.where,
      level: Math.floor(Number(level) || 0),
      historyEndBefore: beforeHistoryEnd.length,
      historyEndAfter: nextHistoryEnd.length,
      endPartFullMaxChars: Number(policy.endPartFullMaxChars) || 0
    };
  }

  const beforeHistory = Array.isArray(r.chat_history) ? r.chat_history : asArray(pick(r, ["chat_history", "chatHistory"]));
  const maxKeep = Number(policy.maxChatHistoryExchanges);
  if (!beforeHistory.length || !Number.isFinite(maxKeep) || maxKeep < 0) return { changed: false, kind: "none" };

  const sliced = maxKeep === 0 ? [] : beforeHistory.slice(Math.max(0, beforeHistory.length - Math.floor(maxKeep)));
  const cleaned = dropToolResultOrphanStart(sliced);
  const changed = cleaned.length !== beforeHistory.length;
  if (changed) r.chat_history = cleaned;

  return { changed, kind: "history", level: Math.floor(Number(level) || 0), chatHistoryBefore: beforeHistory.length, chatHistoryAfter: cleaned.length };
}

module.exports = {
  applyEmergencyContextCompactionForRetry
};
