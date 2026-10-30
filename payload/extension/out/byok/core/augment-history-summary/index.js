"use strict";

const shared = require("../augment-struct");
const { REQUEST_NODE_TEXT, REQUEST_NODE_TOOL_RESULT, REQUEST_NODE_HISTORY_SUMMARY } = require("../augment-protocol");
const { renderHistorySummaryNodeValue, chatHistoryItemHasSummary, extractHistorySummaryNodeFromNodes } = require("./summary-node");
const { applyEmergencyContextCompactionForRetry } = require("./emergency-compaction");

const { asRecord, asArray, asString, pick, normalizeNodeType } = shared;

function compactHistorySummaryExchange(exchange) {
  const ex = asRecord(exchange);
  const reqNodesAll = [...asArray(ex.request_nodes), ...asArray(ex.structured_request_nodes), ...asArray(ex.nodes)];
  const summaryNode = asRecord(extractHistorySummaryNodeFromNodes(reqNodesAll));
  const summaryValue = pick(summaryNode, ["history_summary_node", "historySummaryNode"]);
  if (!summaryValue) return exchange;

  const summaryId = Number(pick(summaryNode, ["id"])) || 0;
  const toolResults = reqNodesAll.filter((n) => normalizeNodeType(n) === REQUEST_NODE_TOOL_RESULT && pick(n, ["tool_result_node", "toolResultNode"]) != null);
  const otherNodes = reqNodesAll.filter((n) => {
    const t = normalizeNodeType(n);
    return t !== REQUEST_NODE_HISTORY_SUMMARY && t !== REQUEST_NODE_TOOL_RESULT;
  });

  const text = renderHistorySummaryNodeValue(summaryValue, toolResults);
  if (!text) return { ...exchange, request_nodes: otherNodes, structured_request_nodes: [], nodes: [] };

  const summaryTextNode = { id: summaryId, type: REQUEST_NODE_TEXT, content: "", text_node: { content: asString(text) } };
  return { ...exchange, request_nodes: [summaryTextNode, ...otherNodes], structured_request_nodes: [], nodes: [] };
}

function preprocessHistoryNew(exchanges) {
  const list = asArray(exchanges);
  if (!list.length) return list;

  let start = -1;
  for (let i = list.length - 1; i >= 0; i--) {
    if (chatHistoryItemHasSummary(list[i])) { start = i; break; }
  }
  if (start === -1) return list;

  const out = list.slice(start);
  if (!out.length) return out;
  out[0] = compactHistorySummaryExchange(out[0]);
  return out;
}

function getChatHistoryAndRequestNodesForAPI(req) {
  const r = asRecord(req);
  const history = asArray(pick(r, ["chat_history", "chatHistory"]));
  const currentNodesAll = [...asArray(pick(r, ["nodes"])), ...asArray(pick(r, ["structured_request_nodes", "structuredRequestNodes"])), ...asArray(pick(r, ["request_nodes", "requestNodes"]))];

  const currentExchange = {
    request_id: "",
    request_message: "",
    response_text: "",
    request_nodes: currentNodesAll,
    structured_request_nodes: [],
    nodes: [],
    response_nodes: [],
    structured_output_nodes: []
  };

  const combined = history.concat([currentExchange]);
  const processed = preprocessHistoryNew(combined);
  if (!processed.length) return { processedHistory: history, processedRequestNodes: currentNodesAll };

  const last = asRecord(processed[processed.length - 1]);
  const processedRequestNodes = asArray(pick(last, ["request_nodes", "requestNodes"]));
  processed.pop();
  return { processedHistory: processed, processedRequestNodes: processedRequestNodes.length ? processedRequestNodes : currentNodesAll };
}

module.exports = { renderHistorySummaryNodeValue, getChatHistoryAndRequestNodesForAPI, applyEmergencyContextCompactionForRetry };
