"use strict";

const shared = require("../augment-struct");
const { truncateTextMiddle } = require("../../infra/text");
const {
  REQUEST_NODE_TEXT,
  REQUEST_NODE_TOOL_RESULT,
  REQUEST_NODE_HISTORY_SUMMARY,
  RESPONSE_NODE_RAW_RESPONSE,
  RESPONSE_NODE_THINKING,
  RESPONSE_NODE_TOOL_USE
} = require("../augment-protocol");

const { asRecord, asArray, asString, pick, normalizeNodeType } = shared;

const HISTORY_SUMMARY_TOOL_RESULT_MAX_CHARS = 8000;
const HISTORY_SUMMARY_TOOL_RESULT_TAIL_CHARS = 512;
const HISTORY_SUMMARY_TOOL_USE_INPUT_MAX_CHARS = 2000;
const HISTORY_SUMMARY_TOOL_USE_INPUT_TAIL_CHARS = 256;
const HISTORY_SUMMARY_END_PART_FULL_DEFAULT_TAIL_CHARS = 2048;

function buildExchangeRenderCtx(ex) {
  const r = asRecord(ex);
  const requestMessage = asString(pick(r, ["request_message", "requestMessage"])) || "";
  const requestNodes = asArray(pick(r, ["request_nodes", "requestNodes"]));
  const responseNodes = asArray(pick(r, ["response_nodes", "responseNodes"]));
  const responseTextFallback = asString(pick(r, ["response_text", "responseText"])) || "";

  const userMessageFromNodes = requestNodes
    .filter((n) => normalizeNodeType(n) === REQUEST_NODE_TEXT && pick(n, ["text_node", "textNode"]) != null)
    .map((n) => asString(pick(pick(n, ["text_node", "textNode"]), ["content"])))
    .join("\n");
  const userMessage = userMessageFromNodes || requestMessage;

  const toolResults = requestNodes
    .filter((n) => normalizeNodeType(n) === REQUEST_NODE_TOOL_RESULT && pick(n, ["tool_result_node", "toolResultNode"]) != null)
    .map((n) => asRecord(pick(n, ["tool_result_node", "toolResultNode"])))
    .filter((tr) => asString(pick(tr, ["tool_use_id", "toolUseId"])).trim())
    .map((tr) => ({
      id: asString(pick(tr, ["tool_use_id", "toolUseId"])),
      content: truncateTextMiddle(asString(pick(tr, ["content"])), HISTORY_SUMMARY_TOOL_RESULT_MAX_CHARS, { tailChars: HISTORY_SUMMARY_TOOL_RESULT_TAIL_CHARS }),
      isError: Boolean(pick(tr, ["is_error", "isError"]))
    }));

  const thinking = responseNodes
    .filter((n) => normalizeNodeType(n) === RESPONSE_NODE_THINKING && pick(n, ["thinking", "thinking_node", "thinkingNode"]) != null)
    .map((n) => {
      const th = asRecord(pick(n, ["thinking", "thinking_node", "thinkingNode"]));
      return asString(pick(th, ["content", "summary"]));
    })
    .filter((s) => s.length > 0)
    .join("\n");

  const responseTextFromNodes = responseNodes
    .filter((n) => normalizeNodeType(n) === RESPONSE_NODE_RAW_RESPONSE)
    .map((n) => asString(pick(n, ["content"])))
    .join("\n");
  const responseText = responseTextFromNodes || responseTextFallback;

  const toolUses = responseNodes
    .filter((n) => normalizeNodeType(n) === RESPONSE_NODE_TOOL_USE && pick(n, ["tool_use", "toolUse"]) != null)
    .map((n) => asRecord(pick(n, ["tool_use", "toolUse"])))
    .filter((tu) => asString(pick(tu, ["tool_use_id", "toolUseId"])).trim() && asString(pick(tu, ["tool_name", "toolName"])).trim())
    .map((tu) => ({
      name: asString(pick(tu, ["tool_name", "toolName"])),
      id: asString(pick(tu, ["tool_use_id", "toolUseId"])),
      input: truncateTextMiddle(asString(pick(tu, ["input_json", "inputJson"])), HISTORY_SUMMARY_TOOL_USE_INPUT_MAX_CHARS, { tailChars: HISTORY_SUMMARY_TOOL_USE_INPUT_TAIL_CHARS })
    }));

  return {
    user_message: userMessage,
    tool_results: toolResults,
    has_response: Boolean(thinking || responseText || toolUses.length),
    thinking,
    response_text: responseText,
    tool_uses: toolUses
  };
}

function renderExchangeFull(ctx) {
  const c = ctx && typeof ctx === "object" ? ctx : {};
  const out = [];
  out.push("<exchange>");
  out.push("  <user_request_or_tool_results>");
  out.push(asString(c.user_message));
  for (const tr of asArray(c.tool_results)) {
    out.push(`    <tool_result tool_use_id="${asString(tr?.id)}" is_error="${tr?.isError ? "true" : "false"}">`);
    out.push(asString(tr?.content));
    out.push("    </tool_result>");
  }
  out.push("  </user_request_or_tool_results>");
  if (c.has_response) {
    out.push("  <agent_response_or_tool_uses>");
    if (asString(c.thinking)) {
      out.push("    <thinking>");
      out.push(asString(c.thinking));
      out.push("    </thinking>");
    }
    out.push(asString(c.response_text));
    for (const tu of asArray(c.tool_uses)) {
      out.push(`    <tool_use name="${asString(tu?.name)}" tool_use_id="${asString(tu?.id)}">`);
      out.push(asString(tu?.input));
      out.push("    </tool_use>");
    }
    out.push("  </agent_response_or_tool_uses>");
  }
  out.push("</exchange>");
  return out.join("\n").trim();
}

function replacePlaceholders(template, repl) {
  const t = asString(template);
  const pairs = Array.isArray(repl) ? repl : [];
  if (!pairs.length) return t;

  const map = Object.create(null);
  for (const [k, v] of pairs) {
    const key = asString(k);
    if (!key) continue;
    map[key] = asString(v);
  }

  const keys = Object.keys(map);
  if (!keys.length) return t;

  const escapeRegExp = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(keys.map(escapeRegExp).join("|"), "g");
  return t.replace(re, (m) => (Object.prototype.hasOwnProperty.call(map, m) ? map[m] : m));
}

function normalizeHistoryEndExchange(raw) {
  const r = asRecord(raw);
  return {
    request_message: asString(pick(r, ["request_message", "requestMessage"])),
    response_text: asString(pick(r, ["response_text", "responseText"])),
    request_nodes: asArray(pick(r, ["request_nodes", "requestNodes"])),
    response_nodes: asArray(pick(r, ["response_nodes", "responseNodes"]))
  };
}

function renderHistorySummaryNodeValue(v, extraToolResults) {
  const r = asRecord(v);
  const messageTemplate = asString(pick(r, ["message_template", "messageTemplate"]));
  if (!messageTemplate.trim()) return null;

  const summaryText = asString(pick(r, ["summary_text", "summaryText"]));
  const summarizationRequestId = asString(pick(r, ["summarization_request_id", "summarizationRequestId"]));
  const historyBeginningDroppedNumExchanges = Number(pick(r, ["history_beginning_dropped_num_exchanges", "historyBeginningDroppedNumExchanges"])) || 0;
  const historyMiddleAbridgedText = asString(pick(r, ["history_middle_abridged_text", "historyMiddleAbridgedText"]));
  const historyEnd = asArray(pick(r, ["history_end", "historyEnd"])).map(normalizeHistoryEndExchange);
  const extra = asArray(extraToolResults);
  if (extra.length) historyEnd.push({ request_message: "", response_text: "", request_nodes: extra, response_nodes: [] });

  const endPartFull = historyEnd.map(buildExchangeRenderCtx).map(renderExchangeFull).join("\n");
  const endPartFullMaxChars = Number(pick(r, ["end_part_full_max_chars", "endPartFullMaxChars"])) || 0;
  const endPartFullTailChars = Number(pick(r, ["end_part_full_tail_chars", "endPartFullTailChars"])) || 0;
  const endPartFullFinal =
    endPartFullMaxChars > 0
      ? truncateTextMiddle(endPartFull, endPartFullMaxChars, {
          tailChars: endPartFullTailChars > 0 ? endPartFullTailChars : HISTORY_SUMMARY_END_PART_FULL_DEFAULT_TAIL_CHARS
        })
      : endPartFull;
  const abridged = historyMiddleAbridgedText;

  return replacePlaceholders(messageTemplate, [
    ["{summary}", summaryText],
    ["{summarization_request_id}", summarizationRequestId],
    ["{beginning_part_dropped_num_exchanges}", String(historyBeginningDroppedNumExchanges)],
    ["{middle_part_abridged}", abridged],
    ["{end_part_full}", endPartFullFinal],
  ]);
}

function hasHistorySummaryNode(nodes) {
  return asArray(nodes).some((n) => normalizeNodeType(n) === REQUEST_NODE_HISTORY_SUMMARY && pick(n, ["history_summary_node", "historySummaryNode"]) != null);
}

function chatHistoryItemHasSummary(item) {
  const it = asRecord(item);
  return hasHistorySummaryNode(pick(it, ["request_nodes", "requestNodes"])) || hasHistorySummaryNode(pick(it, ["structured_request_nodes", "structuredRequestNodes"])) || hasHistorySummaryNode(pick(it, ["nodes"]));
}

function extractHistorySummaryNodeFromNodes(nodes) {
  return asArray(nodes).find((n) => normalizeNodeType(n) === REQUEST_NODE_HISTORY_SUMMARY && pick(n, ["history_summary_node", "historySummaryNode"]) != null) || null;
}

module.exports = {
  renderHistorySummaryNodeValue,
  chatHistoryItemHasSummary,
  extractHistorySummaryNodeFromNodes
};
