"use strict";

// log-redact 的规则表/数据常量单一来源：只放数据与 key 分类谓词，不含脱敏管线逻辑。

const MAX_LOG_STRING_BYTES = 4000;
const MAX_LOG_DEPTH = 6;
const MAX_LOG_ARRAY = 40;
const SENSITIVE_URL_PARAM_VALUE_RE =
  /([?&#;](?:key|api[-_]?key|x[-_]?api[-_]?key|x[-_]?goog[-_]?api[-_]?key|api[-_]?token|auth(?:entication)?[-_]?token|token|access[-_]?token|refresh[-_]?token|client[-_]?secret|secret|password|passwd|auth|authorization|proxy[-_]?authorization|credential)=)[^&#;\s]+/gi;
const SENSITIVE_INLINE_PARAM_VALUE_RE =
  /([ \t](?:api[-_]?key|x[-_]?api[-_]?key|x[-_]?goog[-_]?api[-_]?key|api[-_]?token|auth(?:entication)?[-_]?token|token|access[-_]?token|refresh[-_]?token|client[-_]?secret|secret|password|passwd|auth|authorization|proxy[-_]?authorization|credential)=)(?:"(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*'|[^&#;\s]+)/gi;

const OMIT_KEYS = new Set(["prefix","suffix","selected_code","selectedcode","blobs","chat_history","chathistory","nodes","request_nodes","requestnodes","response_nodes","responsenodes","structured_request_nodes","structuredrequestnodes","structured_output_nodes","structuredoutputnodes","rules","tool_definitions","tooldefinitions","arguments","arguments_json","argumentsjson","args","args_json","argsjson","input","input_json","inputjson","partial_json","partialjson","tool_arguments","toolarguments","tool_arguments_json","toolargumentsjson","tool_input","toolinput","tool_input_json","toolinputjson","function_arguments","functionarguments","function_arguments_json","functionargumentsjson"]);

function shouldOmitKey(keyLower) {
  return OMIT_KEYS.has(String(keyLower || "").trim().toLowerCase());
}

function shouldRedactKey(keyLower) {
  const k = String(keyLower || "").trim().toLowerCase();
  const compact = k.replace(/[^a-z0-9]/g, "");
  if (k === "authorization" || compact === "authorization" || compact === "proxyauthorization") return true;
  if (k === "x-api-key" || k === "api-key" || k === "x-goog-api-key") return true;
  if (compact.includes("apikey")) return true;
  if (compact.includes("apitoken")) return true;
  if (compact.endsWith("token")) return true;
  if (compact.includes("authentication")) return true;
  if (/(^|[^a-z0-9])auth($|[^a-z0-9])/.test(k)) return true;
  if (compact.includes("credential")) return true;
  if (compact.includes("secret")) return true;
  if (compact.includes("password")) return true;
  if (compact === "passwd") return true;
  if (compact === "cookie" || compact === "setcookie") return true;
  if (k === "encrypted_data" || k === "encrypteddata") return true;
  if (k === "iv") return true;
  return false;
}

module.exports = {
  MAX_LOG_STRING_BYTES,
  MAX_LOG_DEPTH,
  MAX_LOG_ARRAY,
  SENSITIVE_URL_PARAM_VALUE_RE,
  SENSITIVE_INLINE_PARAM_VALUE_RE,
  shouldOmitKey,
  shouldRedactKey
};
