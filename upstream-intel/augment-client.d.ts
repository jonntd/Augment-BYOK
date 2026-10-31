// upstream-intel/augment-client.d.ts
// Hand-curated TypeScript declarations for the BYOK-relevant upstream client surface.
//
// Provenance: reconstructed from decompiled upstream 0.905.0 source
// (local recovery tree .cache/rea-recovered/extension-modules/01-entry-hoisted.js,
// byte-identical to the shipped extension.js). Every member cites its evidence line.
// Positions not provable from the shipped artifact are typed `unknown` on purpose —
// do not "fill them in" without new evidence.
//
// Request/response payload types live in ./public_api.d.ts (decoded from the embedded
// FileDescriptorProto). Verified: the decompiled /chat JSON body matches
// `ChatRequest` field-for-field (entry.js:2029xx destructure vs ChatRequest fields 1-20+).

import type {
  ChatRequest,
  ChatResponse,
  CompletionRequest,
  CompletionResponse,
  ChatInputCompletionRequest,
  ChatInputCompletionResponse,
  GetModelsResponse,
} from "./public_api.d.ts";

// ---------------------------------------------------------------------------
// third_party_override — wire contract (entry.js:202955-203025, RJe at :202770)
// ---------------------------------------------------------------------------

/** camelCase form as it flows through the client input object (`thirdPartyOverride`). */
export interface ThirdPartyOverrideInput {
  providerModelName?: string;
  apiKey?: string;
  baseUrl?: string;
}

/** snake_case form actually attached to the request body as `third_party_override`. */
export interface ThirdPartyOverrideWire {
  provider_model_name?: string;
  api_key?: string;
  base_url?: string;
}

/** Upstream config-side override (`config.chat.override`), merged as the base under request-level override. */
export interface ChatOverrideConfig extends ThirdPartyOverrideInput {}

// ---------------------------------------------------------------------------
// Upstream native BYOK (entry.js:204512 class N2e; getBringYourOwnKey at :204533)
// Coexists with this repo's own BYOK routing — see UPSTREAM-INTEL-0.905.0.md §3.
// ---------------------------------------------------------------------------

export interface UpstreamByokConfig {
  anthropic?: string;
  openai?: string;
  bedrock?: string;
  bedrock_openai?: string;
}

// ---------------------------------------------------------------------------
// callApi / callApiStream positional contracts
// (entry.js:203345 callApi 12 params, :203165 callApiStream 10 params, base class IJe at :202853)
// Position semantics below are anchored by the runtime shim contract in
// tools/patch/patch-callapi-shim.js: arguments[2]=endpoint, [3]=body, [4]=transform,
// [5]=completionURL, [6]=timeoutMs, [8]=abortSignal, [10]=upstreamApiToken.
// ---------------------------------------------------------------------------

/** Endpoint path strings accepted by the client methods (7 LLM data-plane endpoints). */
export type LlmEndpoint =
  | "/get-models"
  | "/chat"
  | "/completion"
  | "/chat-input-completion"
  | "/chat-stream"
  | "/prompt-enhancer"
  | "/generate-commit-message-stream";

export interface CallApiArgs {
  /** arguments[0] — not pinned by the shim contract. */
  arg0: unknown;
  /** arguments[1] — client input object; destructured into the request body (entry.js:202930-203025). */
  arg1: CallApiInput;
  /** arguments[2] — endpoint path, asserted string by the shim. */
  arg2: LlmEndpoint | (string & {});
  /** arguments[3] — body handed to the shim as `body` (serialization upstream of this line). */
  arg3: ChatRequest | CompletionRequest | ChatInputCompletionRequest | Record<string, unknown>;
  /** arguments[4] — chunk transform, defaults to identity. */
  arg4?: (chunk: unknown) => unknown;
  /** arguments[5] — upstream completion URL (tenant base). */
  arg5?: string;
  /** arguments[6] — timeout in ms. */
  arg6?: number;
  arg7?: unknown;
  /** arguments[8] — abort signal. */
  arg8?: AbortSignal;
  /** arguments[9] — sanitizeStrings flag, forwarded as the 3rd arg of the JSON
   *  serializer (`yte(i, logger, u)`), which repairs split/lone surrogate pairs
   *  when true (defaults false in the class signatures). NOT a retry flag and NOT
   *  a debug flag — the logger always logs surrogate issues via t.debug. */
  arg9?: boolean;
  /** arguments[10] — upstream API token override (shim passes this through). */
  arg10?: string;
  /** arguments[11] — callApi-only 12th param, not pinned by the shim contract. */
  arg11?: unknown;
}

/**
 * The destructured client input consumed at entry.js:202930-202955 (fields as recovered):
 * mode, conversationId, turnId, subscriptionId, senderUserId, bringYourOwnKey,
 * parentConversationId, rootConversationId, thirdPartyOverride, model, systemPrompt,
 * systemPromptAppend, systemPromptReplacements, rules, skills, toolDefinitions, nodes,
 * enableSupportToolUseStart, enableParallelTools, silent, agentPersonaId, personaIds, …
 */
export interface CallApiInput {
  model?: string;
  path?: string;
  prefix?: string;
  suffix?: string;
  message?: string;
  chat_history?: unknown[];
  blobs?: unknown;
  user_guided_blobs?: string[];
  external_source_ids?: string[];
  disable_auto_external_sources?: boolean;
  user_guidelines?: string;
  workspace_guidelines?: string;
  tool_definitions?: unknown[];
  nodes?: unknown[];
  mode?: unknown; // enum `un` (chat | agent | …) — minified; resolve via UPSTREAM-INTEL §1 evidence if needed
  rules?: unknown[];
  skills?: unknown[];
  silent?: boolean;
  enableSupportToolUseStart?: boolean;
  enableParallelTools?: boolean;
  conversationId?: string;
  agentPersonaId?: string;
  personaIds?: string[];
  turnId?: string;
  subscriptionId?: string;
  senderUserId?: string;
  bringYourOwnKey?: boolean;
  parentConversationId?: string;
  rootConversationId?: string;
  /** request-level override; merged over config.chat.override, then snake_cased onto the body. */
  thirdPartyOverride?: ThirdPartyOverrideInput;
  systemPrompt?: string;
  systemPromptAppend?: string;
  systemPromptReplacements?: unknown[];
}

export interface CallApiClient {
  /** entry.js:203345 (base), :204576 (BYOK subclass), :206091 (circuit-breaker subclass). */
  callApi(...args: CallApiArgs[]): Promise<unknown>;
  /** entry.js:203165 (base), :206168 (circuit-breaker subclass). */
  callApiStream(
    ...args: [CallApiArgs] | [
      unknown,
      CallApiInput,
      LlmEndpoint | (string & {}),
      unknown,
      ((chunk: unknown) => unknown)?,
      string?,
      number?,
      unknown?,
      AbortSignal?,
      boolean?,
    ]
  ): AsyncIterable<unknown>;
  /** entry.js:204533 — resolves upstream-native BYOK payload from config.byok + model registry. */
  getBringYourOwnKey?(model: string | undefined, mode: unknown): unknown | undefined;
}
