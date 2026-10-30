// upstream-intel/public_api.d.ts
// Generated 2026-10-31 from upstream vscode-augment 0.905.0 (upstream.lock.json sha256 336a87f9...).
// Source of truth: FileDescriptorProto embedded in extension.js module QD (services/api_proxy/public_api.proto).
// Message/enum/service shapes are decoded from the descriptor; scalar->TS mapping is conventional.
// Regenerate after upstream upgrades by re-decoding the new VSIX's descriptor module.
export enum CompletionType {
  COMPLETION_TYPE_UNSPECIFIED = 0,
  COMPLETION_TYPE_CODE = 1,
  COMPLETION_TYPE_CHAT_INPUT = 2,
}

export enum RemoteAgentStatus {
  AGENT_UNSPECIFIED = 0,
  AGENT_PENDING = 5,
  AGENT_STARTING = 1,
  AGENT_RUNNING = 2,
  AGENT_IDLE = 3,
  AGENT_FAILED = 4,
  AGENT_PAUSING = 6,
  AGENT_PAUSED = 7,
}

export enum RemoteAgentWorkspaceStatus {
  REMOTE_AGENT_WORKSPACE_STATUS_UNSPECIFIED = 0,
  REMOTE_AGENT_WORKSPACE_STATUS_RUNNING = 1,
  REMOTE_AGENT_WORKSPACE_STATUS_PAUSING = 2,
  REMOTE_AGENT_WORKSPACE_STATUS_PAUSED = 3,
  REMOTE_AGENT_WORKSPACE_STATUS_RESUMING = 4,
  REMOTE_AGENT_WORKSPACE_STATUS_DELETING = 5,
}

export enum RemoteWorkspaceSetupStepStatus {
  REMOTE_WORKSPACE_SETUP_STEP_STATUS_UNKNOWN = 0,
  REMOTE_WORKSPACE_SETUP_STEP_STATUS_RUNNING = 1,
  REMOTE_WORKSPACE_SETUP_STEP_STATUS_SUCCESS = 2,
  REMOTE_WORKSPACE_SETUP_STEP_STATUS_FAILURE = 3,
  REMOTE_WORKSPACE_SETUP_STEP_STATUS_SKIPPED = 4,
}

export enum AgentListUpdateType {
  AGENT_LIST_UPDATE_TYPE_UNSPECIFIED = 0,
  AGENT_LIST_AGENT_ADDED = 1,
  AGENT_LIST_AGENT_UPDATED = 2,
  AGENT_LIST_AGENT_DELETED = 3,
  AGENT_LIST_ALL_AGENTS = 4,
}

export enum AgentHistoryUpdateType {
  AGENT_HISTORY_UPDATE_TYPE_UNSPECIFIED = 0,
  AGENT_HISTORY_EXCHANGE = 1,
  AGENT_HISTORY_EXCHANGE_UPDATE = 2,
  AGENT_HISTORY_AGENT_STATUS = 3,
}

export enum RequestSource {
  REQUEST_SOURCE_UNSPECIFIED = 0,
  REQUEST_SOURCE_IDE = 1,
  REQUEST_SOURCE_AUGMENT_ACTIONS = 2,
  REQUEST_SOURCE_SLACK_BOT = 3,
  REQUEST_SOURCE_GITHUB_BOT = 4,
  REQUEST_SOURCE_LINEAR_BOT = 5,
  REQUEST_SOURCE_CLI = 6,
}

export enum RemoteAgentResumeHintReason {
  RESUME_AGENT_HINT_REASON_UNSPECIFIED = 0,
  RESUME_AGENT_HINT_REASON_TYPING_MESSAGE = 1,
  RESUME_AGENT_HINT_REASON_VIEWING_AGENT = 2,
}

export enum DiffType {
  DIFF_TYPE_UNSPECIFIED = 0,
  DIFF_TYPE_FIX = 1,
  DIFF_TYPE_FEATURE = 2,
  DIFF_TYPE_REFACTOR = 3,
  DIFF_TYPE_DOCUMENTATION = 4,
  DIFF_TYPE_STYLE = 5,
  DIFF_TYPE_TEST = 6,
  DIFF_TYPE_CHORE = 7,
  DIFF_TYPE_REVERT = 8,
  DIFF_TYPE_OTHER = 9,
}

export enum EventSource {
  EVENT_SOURCE_UNSPECIFIED = 0,
  EVENT_SOURCE_GITHUB = 1,
  EVENT_SOURCE_LINEAR = 2,
  EVENT_SOURCE_SCHEDULE = 3,
  EVENT_SOURCE_SCHEDULE_TEMP = 4,
}

export enum GitHubEntityType {
  GITHUB_ENTITY_TYPE_UNSPECIFIED = 0,
  GITHUB_ENTITY_TYPE_PULL_REQUEST = 1,
  GITHUB_ENTITY_TYPE_WORKFLOW_RUN = 2,
}

export enum LinearEntityType {
  LINEAR_ENTITY_TYPE_UNSPECIFIED = 0,
  LINEAR_ENTITY_TYPE_ISSUE = 1,
}

export enum ScheduleEntityType {
  SCHEDULE_ENTITY_TYPE_UNSPECIFIED = 0,
  SCHEDULE_ENTITY_TYPE_EXECUTION = 1,
}

export enum TriggerConditionType {
  TRIGGER_CONDITION_TYPE_UNSPECIFIED = 0,
  TRIGGER_CONDITION_GITHUB = 1,
  TRIGGER_CONDITION_LINEAR = 2,
  TRIGGER_CONDITION_SCHEDULE = 3,
}

export enum UsageUnit {
  USAGE_UNIT_UNKNOWN = 0,
  USAGE_UNIT_CREDITS = 1,
  USAGE_UNIT_USD = 2,
}

export enum CostAnalyticsTimeGranularity {
  COST_ANALYTICS_TIME_GRANULARITY_UNKNOWN = 0,
  COST_ANALYTICS_TIME_GRANULARITY_TOTAL = 1,
  COST_ANALYTICS_TIME_GRANULARITY_DAY = 2,
  COST_ANALYTICS_TIME_GRANULARITY_WEEK = 3,
}

export enum CostAnalyticsGroupBy {
  COST_ANALYTICS_GROUP_BY_UNKNOWN = 0,
  COST_ANALYTICS_GROUP_BY_USER = 2,
  COST_ANALYTICS_GROUP_BY_BYOK_STATUS = 4,
  COST_ANALYTICS_GROUP_BY_RESOURCE = 5,
  COST_ANALYTICS_GROUP_BY_PRODUCT = 6,
  COST_ANALYTICS_GROUP_BY_EXPERT = 7,
}

export enum CostAnalyticsUserType {
  COST_ANALYTICS_USER_TYPE_UNKNOWN = 0,
  COST_ANALYTICS_USER_TYPE_USER = 1,
  COST_ANALYTICS_USER_TYPE_SERVICE_ACCOUNT = 2,
  COST_ANALYTICS_USER_TYPE_BOT = 3,
}

export enum CostAnalyticsResourceType {
  COST_ANALYTICS_RESOURCE_TYPE_UNKNOWN = 0,
  COST_ANALYTICS_RESOURCE_TYPE_MODEL = 1,
  COST_ANALYTICS_RESOURCE_TYPE_COMPUTE = 2,
}

export enum CostAnalyticsByokStatus {
  COST_ANALYTICS_BYOK_STATUS_UNKNOWN = 0,
  COST_ANALYTICS_BYOK_STATUS_NON_BYOK = 1,
  COST_ANALYTICS_BYOK_STATUS_BYOK = 2,
}

export enum CosmosAnalyticsNativeDimension {
  COSMOS_ANALYTICS_NATIVE_DIMENSION_UNKNOWN = 0,
  COSMOS_ANALYTICS_NATIVE_DIMENSION_EXPERT_ID = 1,
  COSMOS_ANALYTICS_NATIVE_DIMENSION_RESIDENT_ID = 2,
  COSMOS_ANALYTICS_NATIVE_DIMENSION_USER_ID = 3,
  COSMOS_ANALYTICS_NATIVE_DIMENSION_ENVIRONMENT_ID = 4,
  COSMOS_ANALYTICS_NATIVE_DIMENSION_AGENT_ID = 5,
  COSMOS_ANALYTICS_NATIVE_DIMENSION_SPACE_ID = 6,
  COSMOS_ANALYTICS_NATIVE_DIMENSION_MODEL = 7,
}

export enum AnalyticsAttributionTagSource {
  ANALYTICS_ATTRIBUTION_TAG_SOURCE_UNKNOWN = 0,
  ANALYTICS_ATTRIBUTION_TAG_SOURCE_CALLER = 1,
  ANALYTICS_ATTRIBUTION_TAG_SOURCE_EXPERT = 2,
  ANALYTICS_ATTRIBUTION_TAG_SOURCE_ENVIRONMENT = 3,
  ANALYTICS_ATTRIBUTION_TAG_SOURCE_RESIDENT = 4,
  ANALYTICS_ATTRIBUTION_TAG_SOURCE_SYSTEM = 5,
}

export enum OutcomeAnalyticsGroupBy {
  OUTCOME_ANALYTICS_GROUP_BY_UNKNOWN = 0,
  OUTCOME_ANALYTICS_GROUP_BY_NAME = 1,
  OUTCOME_ANALYTICS_GROUP_BY_TAG = 2,
  OUTCOME_ANALYTICS_GROUP_BY_EXPERT_ID = 3,
  OUTCOME_ANALYTICS_GROUP_BY_RESIDENT_ID = 4,
  OUTCOME_ANALYTICS_GROUP_BY_USER_ID = 5,
  OUTCOME_ANALYTICS_GROUP_BY_ENVIRONMENT_ID = 6,
  OUTCOME_ANALYTICS_GROUP_BY_SPACE_ID = 7,
  OUTCOME_ANALYTICS_GROUP_BY_MODEL = 8,
}

export enum AnalyticsTagType {
  ANALYTICS_TAG_TYPE_UNKNOWN = 0,
  ANALYTICS_TAG_TYPE_COST = 1,
  ANALYTICS_TAG_TYPE_OUTCOME = 2,
}

export enum RuleType {
  ALWAYS_ATTACHED = 0,
  MANUAL = 1,
  AGENT_REQUESTED = 2,
}

export enum PersonaType {
  DEFAULT = 0,
  PROTOTYPER = 1,
  BRAINSTORM = 2,
  REVIEWER = 3,
}

export enum ToolChoiceType {
  AUTO = 0,
  ANY = 1,
  TOOL = 2,
}

export enum ChatResultNodeType {
  RAW_RESPONSE = 0,
  SUGGESTED_QUESTIONS = 1,
  MAIN_TEXT_FINISHED = 2,
  WORKSPACE_FILE_CHUNKS = 3,
  RELEVANT_SOURCES = 4,
  TOOL_USE = 5,
  TOOL_USE_START = 7,
  THINKING = 8,
  BILLING_METADATA = 9,
  TOKEN_USAGE = 10,
}

export enum ChatStopReason {
  REASON_UNSPECIFIED = 0,
  END_TURN = 1,
  MAX_TOKENS = 2,
  TOOL_USE_REQUESTED = 3,
  SAFETY = 4,
  RECITATION = 5,
  MALFORMED_FUNCTION_CALL = 6,
  STOP_REASON_ERROR = 7,
}

export enum ChatRequestNodeType {
  TEXT = 0,
  TOOL_RESULT = 1,
  IMAGE = 2,
  IMAGE_ID = 3,
  IDE_STATE = 4,
  EDIT_EVENTS = 5,
  CHECKPOINT_REF = 6,
  CHAT_NODE_FILE = 8,
  CHAT_NODE_FILE_ID = 9,
  HISTORY_SUMMARY = 10,
}

export enum ToolResultContentNodeType {
  CONTENT_TYPE_UNSPECIFIED = 0,
  CONTENT_TEXT = 1,
  CONTENT_IMAGE = 2,
}

export enum ImageFormatType {
  IMAGE_FORMAT_UNSPECIFIED = 0,
  PNG = 1,
  JPEG = 2,
  GIF = 3,
  WEBP = 4,
}

export enum EditEventSource {
  EDIT_SOURCE_UNSPECIFIED = 0,
  EDIT_SOURCE_USER_EDIT = 1,
  EDIT_SOURCE_CHECKPOINT_REVERT = 2,
}

export enum ChangeType {
  ADDED = 0,
  DELETED = 1,
  MODIFIED = 2,
  RENAMED = 3,
}

export enum DiagnosticSeverity {
  ERROR = 0,
  WARNING = 1,
  INFORMATION = 2,
  HINT = 3,
}

export enum ExternalSourceType {
  UNKNOWN_SOURCE = 0,
  DOCUMENTATION_SET = 1,
}

export enum FeedbackRating {
  UNSET = 0,
  POSITIVE = 1,
  NEGATIVE = 2,
}

export enum RemoteToolId {
  UNKNOWN = 0,
  WEB_SEARCH = 1,
  GITHUB_API = 8,
  GITHUB_APP_READONLY_API = 18,
  GITHUB_APP_POST_COMMENT = 19,
  GITHUB_APP_PR_DESCRIPTION = 20,
  LINEAR = 12,
  JIRA = 13,
  CONFLUENCE = 14,
  NOTION = 15,
  SUPABASE = 16,
  GLEAN = 17,
  CONTEXT_CANVAS = 21,
}

export enum ToolAvailabilityStatus {
  UNKNOWN_STATUS = 0,
  AVAILABLE = 1,
  USER_CONFIG_REQUIRED = 2,
}

export enum ToolSafety {
  TOOL_UNSAFE = 0,
  TOOL_SAFE = 1,
  TOOL_CHECK = 2,
}

export enum RemoteToolResponseStatus {
  TOOL_EXECUTION_UNKNOWN_STATUS = 0,
  TOOL_EXECUTION_SUCCESS = 1,
  TOOL_NOT_FOUND = 2,
  INVALID_TOOL_INPUT = 3,
  TOOL_EXECUTION_ERROR = 4,
  TOOL_NOT_AVAILABLE = 5,
  TOOL_AUTHENTICATION_ERROR = 6,
}

export enum RevokeToolAccessStatus {
  REVOKE_TOOL_ACCESS_STATUS_UNKNOWN = 0,
  REVOKE_TOOL_ACCESS_STATUS_UNIMPLEMENTED = 1,
  REVOKE_TOOL_ACCESS_STATUS_NOT_FOUND = 2,
  REVOKE_TOOL_ACCESS_STATUS_SUCCESS = 3,
  REVOKE_TOOL_ACCESS_STATUS_NOT_ACTIVE = 4,
  REVOKE_TOOL_ACCESS_STATUS_FAILED = 5,
}

export enum TestToolConnectionStatus {
  TEST_TOOL_CONNECTION_STATUS_UNKNOWN = 0,
  TEST_TOOL_CONNECTION_STATUS_UNIMPLEMENTED = 1,
  TEST_TOOL_CONNECTION_STATUS_NOT_FOUND = 2,
  TEST_TOOL_CONNECTION_STATUS_OK = 3,
  TEST_TOOL_CONNECTION_STATUS_ERROR = 4,
  TEST_TOOL_CONNECTION_STATUS_SERVICE_UNAVAILABLE = 5,
  TEST_TOOL_CONNECTION_STATUS_AUTHENTICATION_ERROR = 6,
}

export enum AgentWorkspaceUpdateType {
  AGENT_WORKSPACE_UPDATE_TYPE_UNSPECIFIED = 0,
  AGENT_WORKSPACE_UPDATE_INTERRUPT = 1,
  AGENT_WORKSPACE_UPDATE_CHAT_REQUEST = 2,
}

export enum NotificationLevel {
  NOTIFICATION_LEVEL_UNSPECIFIED = 0,
  NOTIFICATION_LEVEL_INFO = 1,
  NOTIFICATION_LEVEL_WARNING = 2,
  NOTIFICATION_LEVEL_ERROR = 3,
}

export enum NotificationDisplayType {
  DISPLAY_TYPE_UNSPECIFIED = 0,
  DISPLAY_TYPE_TOAST = 1,
  DISPLAY_TYPE_BANNER = 2,
}

export enum SecretScope {
  SECRET_SCOPE_UNSPECIFIED = 0,
  SECRET_SCOPE_PRIVATE = 1,
  SECRET_SCOPE_SHARED = 2,
}

export enum ConversationType {
  CONVERSATION_TYPE_UNSPECIFIED = 0,
  CONVERSATION_TYPE_CHAT = 1,
  CONVERSATION_TYPE_AGENT = 2,
}

export enum AgentPersonaScope {
  AGENT_PERSONA_SCOPE_GLOBAL = 0,
  AGENT_PERSONA_SCOPE_TENANT = 1,
  AGENT_PERSONA_SCOPE_USER = 2,
}

export enum AgentCapabilityScope {
  AGENT_CAPABILITY_SCOPE_GLOBAL = 0,
  AGENT_CAPABILITY_SCOPE_TENANT = 1,
}

export enum CloudAgentCapability {
  CLOUD_AGENT_CAPABILITY_UNKNOWN = 0,
  CLOUD_AGENT_CAPABILITY_WEB_ACCESS = 1,
  CLOUD_AGENT_CAPABILITY_MCP = 2,
  CLOUD_AGENT_CAPABILITY_CLI_TOOLS = 4,
  CLOUD_AGENT_CAPABILITY_GITHUB = 5,
}

export enum CloudAgentStatus {
  CLOUD_AGENT_STATUS_UNKNOWN = 0,
  CLOUD_AGENT_STATUS_IDLE = 1,
  CLOUD_AGENT_STATUS_PROCESSING = 2,
  CLOUD_AGENT_STATUS_TERMINATED = 3,
  CLOUD_AGENT_STATUS_COMPLETED = 4,
  CLOUD_AGENT_STATUS_STARTING = 5,
  CLOUD_AGENT_STATUS_WAITING_FOR_INPUT = 6,
}

export enum CloudAgentLoopType {
  CLOUD_AGENT_LOOP_TYPE_UNSPECIFIED = 0,
  CLOUD_AGENT_LOOP_TYPE_SALSA = 1,
  CLOUD_AGENT_LOOP_TYPE_AUGGIE = 2,
}

export enum CloudExpertScope {
  CLOUD_EXPERT_SCOPE_UNKNOWN = 0,
  CLOUD_EXPERT_SCOPE_TENANT = 1,
  CLOUD_EXPERT_SCOPE_USER = 2,
}

export enum CloudExpertBuiltinCapability {
  CLOUD_EXPERT_BUILTIN_CAPABILITY_UNKNOWN = 0,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_WEB_ACCESS = 1,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_CLI_TOOLS = 4,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_GITHUB = 7,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_LINEAR = 8,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_ECHO = 9,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_SLACK = 11,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_GITHUB_APP = 12,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_LINEAR_APP = 13,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_CUSTOM_WEBHOOK = 19,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_GITLAB = 20,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_GITLAB_APP = 21,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_JIRA = 23,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_CONFLUENCE = 24,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_JIRA_APP = 25,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_CONFLUENCE_APP = 26,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_TEAMS = 27,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_AZURE_DEVOPS = 28,
  CLOUD_EXPERT_BUILTIN_CAPABILITY_AZURE_DEVOPS_APP = 29,
}

export enum CloudExpertSessionVisibility {
  CLOUD_EXPERT_SESSION_VISIBILITY_UNSPECIFIED = 0,
  CLOUD_EXPERT_SESSION_VISIBILITY_SHARED = 1,
  CLOUD_EXPERT_SESSION_VISIBILITY_PRIVATE = 2,
}

export enum CloudExpertVMImageSource {
  CLOUD_EXPERT_VM_IMAGE_SOURCE_UNSPECIFIED = 0,
  CLOUD_EXPERT_VM_IMAGE_SOURCE_PUBLIC = 1,
  CLOUD_EXPERT_VM_IMAGE_SOURCE_GCP_ARTIFACT_REGISTRY = 2,
}

export enum CloudExpertCapabilitySource {
  CLOUD_EXPERT_CAPABILITY_SOURCE_UNSPECIFIED = 0,
  CLOUD_EXPERT_CAPABILITY_SOURCE_BUILTIN_CAPABILITIES = 1,
  CLOUD_EXPERT_CAPABILITY_SOURCE_NAMES = 2,
}

export enum CloudResidentScope {
  CLOUD_RESIDENT_SCOPE_UNKNOWN = 0,
  CLOUD_RESIDENT_SCOPE_TENANT = 1,
  CLOUD_RESIDENT_SCOPE_USER = 2,
}

export enum CloudTunnelMode {
  CLOUD_TUNNEL_MODE_UNSPECIFIED = 0,
  CLOUD_TUNNEL_MODE_WEB_PREVIEW = 1,
  CLOUD_TUNNEL_MODE_DISPLAY = 2,
}

export enum CloudTunnelStatus {
  CLOUD_TUNNEL_STATUS_UNSPECIFIED = 0,
  CLOUD_TUNNEL_STATUS_PENDING = 1,
  CLOUD_TUNNEL_STATUS_ACTIVE = 2,
  CLOUD_TUNNEL_STATUS_DISCONNECTED = 3,
  CLOUD_TUNNEL_STATUS_REVOKED = 4,
  CLOUD_TUNNEL_STATUS_EXPIRED = 5,
  CLOUD_TUNNEL_STATUS_CLOSED = 6,
  CLOUD_TUNNEL_STATUS_ERROR = 7,
}

export enum McpAuthType {
  MCP_AUTH_TYPE_UNSPECIFIED = 0,
  MCP_AUTH_TYPE_NONE = 1,
  MCP_AUTH_TYPE_OAUTH = 2,
  MCP_AUTH_TYPE_API_KEY = 3,
}

export enum McpProductType {
  MCP_PRODUCT_TYPE_UNSPECIFIED = 0,
  MCP_PRODUCT_TYPE_CLI = 1,
  MCP_PRODUCT_TYPE_CLOUD_AGENT = 2,
}

export enum McpConfigScope {
  MCP_CONFIG_SCOPE_UNSPECIFIED = 0,
  MCP_CONFIG_SCOPE_USER = 1,
  MCP_CONFIG_SCOPE_TENANT = 2,
}

export enum CloudEnvironmentKind {
  CLOUD_ENVIRONMENT_KIND_UNSPECIFIED = 0,
  CLOUD_ENVIRONMENT_KIND_BASE_IMAGE = 1,
  CLOUD_ENVIRONMENT_KIND_DAEMON_POOL = 2,
  CLOUD_ENVIRONMENT_KIND_UNPOOLED_DAEMON = 3,
}

export enum CloudEnvironmentListOrderBy {
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_UNSPECIFIED = 0,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_NAME_ASC = 1,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_NAME_DESC = 2,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_CREATED_BY_ASC = 3,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_CREATED_BY_DESC = 4,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_SIZE_ASC = 5,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_SIZE_DESC = 6,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_REPOS_ASC = 7,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_REPOS_DESC = 8,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_UPDATED_ASC = 9,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_UPDATED_DESC = 10,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_CREATED_ASC = 11,
  CLOUD_ENVIRONMENT_LIST_ORDER_BY_CREATED_DESC = 12,
}

export enum CloudEnvironmentListScope {
  CLOUD_ENVIRONMENT_LIST_SCOPE_UNSPECIFIED = 0,
  CLOUD_ENVIRONMENT_LIST_SCOPE_PERSONAL = 1,
  CLOUD_ENVIRONMENT_LIST_SCOPE_SHARED = 2,
}

export interface CheckpointBlobsRequest {
  blobs: Blobs;  // field 1
}

export interface CheckpointBlobsResponse {
  new_checkpoint_id: string;  // field 1
}

export interface TabSwitchEvent {
  path: string;  // field 1
  file_blob_name: string;  // field 2
}

export interface GitDiffFileInfo {
  content_blob_name: string;  // field 1
  file_blob_name: string;  // field 2
}

export interface ReplacementText {
  blob_name: string;  // field 1
  path: string;  // field 2
  char_start: number;  // field 3
  char_end: number;  // field 4
  replacement_text: string;  // field 5
  present_in_blob: boolean;  // field 6
  expected_blob_name?: string;  // field 7, proto3 optional, oneof
  timestamp?: google.protobuf.Timestamp;  // field 8, proto3 optional, oneof
}

export interface ViewedContentEvent {
  path: string;  // field 1
  file_blob_name: string;  // field 2
  visible_content: string;  // field 3
  line_start: number;  // field 4
  line_end: number;  // field 5
  char_start: number;  // field 6
  char_end: number;  // field 7
  timestamp: google.protobuf.Timestamp;  // field 8
}

export interface RecencyInfo {
  tab_switch_events: TabSwitchEvent[];  // field 1, repeated
  git_diff_file_info: GitDiffFileInfo[];  // field 2, repeated
  recent_changes: ReplacementText[];  // field 3, repeated
  viewed_contents: ViewedContentEvent[];  // field 4, repeated
}

export interface FileEdit {
  before_start: number;  // field 1
  before_text: string;  // field 2
  after_start: number;  // field 3
  after_text: string;  // field 4
}

export interface FileEditEvent {
  path: string;  // field 1
  before_blob_name: string;  // field 2
  after_blob_name: string;  // field 3
  edits: FileEdit[];  // field 4, repeated
}

export interface CompletionRequest {
  model?: string;  // field 1, proto3 optional, oneof
  prompt: string;  // field 2
  path: string;  // field 3
  suffix?: string;  // field 4, proto3 optional, oneof
  memories: string[];  // field 5, repeated
  top_k?: number;  // field 6, proto3 optional, oneof
  top_p?: number;  // field 7, proto3 optional, oneof
  temperature?: number;  // field 8, proto3 optional, oneof
  max_tokens?: number;  // field 9, proto3 optional, oneof
  lang?: string;  // field 10, proto3 optional, oneof
  blob_name?: string;  // field 11, proto3 optional, oneof
  prefix_begin?: number;  // field 12, proto3 optional, oneof
  cursor_position?: number;  // field 13, proto3 optional, oneof
  suffix_end?: number;  // field 14, proto3 optional, oneof
  recency_info?: RecencyInfo;  // field 15, proto3 optional, oneof
  blobs: Blobs;  // field 16
  sequence_id?: number;  // field 17, proto3 optional, oneof
  probe_only?: boolean;  // field 18, proto3 optional, oneof
  filter_threshold?: number;  // field 19, proto3 optional, oneof
  edit_events: FileEditEvent[];  // field 20, repeated
  completion_type?: CompletionType;  // field 21, proto3 optional, oneof
}

export interface CompletionItem {
  text: string;  // field 1
  skipped_suffix: string;  // field 2
  suffix_replacement_text: string;  // field 3
  filter_score?: number;  // field 4, proto3 optional, oneof
}

export interface CompletionResponse {
  text: string;  // field 1
  unknown_memory_names: string[];  // field 2, repeated
  suggested_prefix_char_count: number;  // field 3
  suggested_suffix_char_count: number;  // field 4
  unknown_checkpoint_id?: string;  // field 5, proto3 optional, oneof
  completion_timeout_ms?: number;  // field 6, proto3 optional, oneof
  completion_items: CompletionItem[];  // field 7, repeated
  checkpoint_not_found: boolean;  // field 8
}

export interface ChatInputCompletionRequest {
  model?: string;  // field 1, proto3 optional, oneof
  prompt: string;  // field 2
  path: string;  // field 3
  suffix?: string;  // field 4, proto3 optional, oneof
  blobs: Blobs;  // field 5
  recency_info?: RecencyInfo;  // field 6, proto3 optional, oneof
  lang?: string;  // field 7, proto3 optional, oneof
  sequence_id?: number;  // field 8, proto3 optional, oneof
  edit_events: FileEditEvent[];  // field 9, repeated
}

export interface ChatInputCompletionResponse {
  text: string;  // field 1
  unknown_memory_names: string[];  // field 2, repeated
  suggested_prefix_char_count: number;  // field 3
  suggested_suffix_char_count: number;  // field 4
  completion_items: CompletionItem[];  // field 5, repeated
  checkpoint_not_found: boolean;  // field 6
}

export interface EditRequest {
  model?: string;  // field 1, proto3 optional, oneof
  prefix: string;  // field 2
  selected_text: string;  // field 3
  suffix: string;  // field 4
  blob_names: string[];  // field 5, repeated
  path?: string;  // field 6, proto3 optional, oneof
  instruction: string;  // field 7
  lang?: string;  // field 8, proto3 optional, oneof
  blob_name?: string;  // field 9, proto3 optional, oneof
  prefix_begin?: number;  // field 10, proto3 optional, oneof
  suffix_end?: number;  // field 11, proto3 optional, oneof
  sequence_id?: number;  // field 12, proto3 optional, oneof
  blobs: Blobs;  // field 13
}

export interface EditResponse {
  text: string;  // field 1
  unknown_blob_names: string[];  // field 2, repeated
  checkpoint_not_found: boolean;  // field 3
}

export interface InstructionRequest {
  model?: string;  // field 1, proto3 optional, oneof
  prefix: string;  // field 2
  selected_text: string;  // field 3
  suffix: string;  // field 4
  path?: string;  // field 5, proto3 optional, oneof
  instruction: string;  // field 6
  lang?: string;  // field 7, proto3 optional, oneof
  blob_name?: string;  // field 8, proto3 optional, oneof
  prefix_begin?: number;  // field 9, proto3 optional, oneof
  suffix_end?: number;  // field 10, proto3 optional, oneof
  sequence_id?: number;  // field 11, proto3 optional, oneof
  blobs: Blobs;  // field 12
  chat_history: Exchange[];  // field 13, repeated
  code_block?: string;  // field 14, proto3 optional, oneof
  target_file_path?: string;  // field 15, proto3 optional, oneof
  target_file_content?: string;  // field 16, proto3 optional, oneof
  context_code_exchange_request_id?: string;  // field 17, proto3 optional, oneof
  user_guidelines?: string;  // field 18, proto3 optional, oneof
  workspace_guidelines?: string;  // field 19, proto3 optional, oneof
}

export interface InstructionResponse {
  text: string;  // field 1
  unknown_blob_names: string[];  // field 2, repeated
  checkpoint_not_found: boolean;  // field 3
  replacement_text?: string;  // field 4, proto3 optional, oneof
  replacement_start_line?: number;  // field 5, proto3 optional, oneof
  replacement_end_line?: number;  // field 6, proto3 optional, oneof
  replacement_old_text?: string;  // field 7, proto3 optional, oneof
  replacement_sequence_id?: number;  // field 8, proto3 optional, oneof
}

export interface PerFileChangeStats {
  file_path: string;  // field 1
  insertion_count: number;  // field 2
  deletion_count: number;  // field 3
  old_file_path: string;  // field 4
}

export interface PerTypeChangedFileStats {
  changed_file_count: number;  // field 1
  per_file_change_stats_head: PerFileChangeStats[];  // field 2, repeated
  per_file_change_stats_tail: PerFileChangeStats[];  // field 3, repeated
}

export interface ChangedFileStats {
  added_file_stats: PerTypeChangedFileStats;  // field 1
  broken_file_stats: PerTypeChangedFileStats;  // field 2
  copied_file_stats: PerTypeChangedFileStats;  // field 3
  deleted_file_stats: PerTypeChangedFileStats;  // field 4
  modified_file_stats: PerTypeChangedFileStats;  // field 5
  renamed_file_stats: PerTypeChangedFileStats;  // field 6
  unmerged_file_stats: PerTypeChangedFileStats;  // field 7
  unknown_file_stats: PerTypeChangedFileStats;  // field 8
}

export interface GenerateCommitMessageRequest {
  changed_file_stats?: ChangedFileStats;  // field 1, proto3 optional, oneof
  diff?: string;  // field 2, proto3 optional, oneof
  relevant_commit_messages: string[];  // field 3, repeated
  example_commit_messages: string[];  // field 4, repeated
}

export interface GenerateCommitMessageResponse {
  text: string;  // field 1
}

export interface ChatFeatureDetectionFlags {
  support_markdown?: boolean;  // field 1, proto3 optional, oneof
  support_raw_output?: boolean;  // field 2, proto3 optional, oneof
  support_relevant_sources?: boolean;  // field 3, proto3 optional, oneof
  support_tool_use_start?: boolean;  // field 4, proto3 optional, oneof
  support_parallel_tool_use?: boolean;  // field 5, proto3 optional, oneof
}

export interface ListRemoteAgentsRequest {
}

export interface RemoteWorkspaceSetupStep {
  step_description: string;  // field 1
  logs: string;  // field 2
  status: RemoteWorkspaceSetupStepStatus;  // field 3
  sequence_id: number;  // field 4
  step_number: number;  // field 5
}

export interface RemoteWorkspaceSetupStatus {
  steps: RemoteWorkspaceSetupStep[];  // field 1, repeated
}

export interface RemoteAgent {
  remote_agent_id: string;  // field 1
  workspace_setup: RemoteAgentWorkspaceSetup;  // field 2
  status: RemoteAgentStatus;  // field 3
  started_at: google.protobuf.Timestamp;  // field 4
  updated_at: google.protobuf.Timestamp;  // field 5
  session_summary: string;  // field 6
  turn_summaries: string[];  // field 7, repeated
  ssh_config?: RemoteAgentSSHConfig;  // field 8, proto3 optional, oneof
  is_setup_script_agent?: boolean;  // field 9, proto3 optional, oneof
  has_updates?: boolean;  // field 10, proto3 optional, oneof
  workspace_status: RemoteAgentWorkspaceStatus;  // field 11
  expires_at: google.protobuf.Timestamp;  // field 12
  title?: string;  // field 13, proto3 optional, oneof
}

export interface RemoteAgentSSHConfig {
  public_keys: string[];  // field 1, repeated
  hostname: string;  // field 2
  ssh_config_options: { [key: string]: string }[];  // field 3, repeated
}

export interface ListRemoteAgentsResponse {
  remote_agents: RemoteAgent[];  // field 1, repeated
  max_remote_agents: number;  // field 2
  max_active_remote_agents: number;  // field 3
}

export interface ListRemoteAgentsStreamRequest {
  last_update_timestamp?: google.protobuf.Timestamp;  // field 1, proto3 optional, oneof
}

export interface AgentListUpdate {
  type: AgentListUpdateType;  // field 1
  update_timestamp: google.protobuf.Timestamp;  // field 2
  agent?: RemoteAgent;  // field 3, proto3 optional, oneof
  deleted_agent_id?: string;  // field 4, proto3 optional, oneof
  all_agents: RemoteAgent[];  // field 5, repeated
  max_agents?: number;  // field 6, proto3 optional, oneof
  max_active_agents?: number;  // field 7, proto3 optional, oneof
}

export interface ListRemoteAgentsStreamResponse {
  updates: AgentListUpdate[];  // field 1, repeated
}

export interface GetRemoteAgentChatHistoryRequest {
  remote_agent_id: string;  // field 1
  last_processed_sequence_id: number;  // field 2
  peek_only?: boolean;  // field 3, proto3 optional, oneof
}

export interface GetRemoteAgentHistoryStreamRequest {
  remote_agent_id: string;  // field 1
  last_processed_sequence_id: number;  // field 2
  peek_only?: boolean;  // field 3, proto3 optional, oneof
}

export interface ChangedFile {
  old_path: string;  // field 1
  new_path: string;  // field 2
  change_type: ChangedFile.FileChangeType;  // field 3
  old_contents: string;  // field 4
  new_contents: string;  // field 5
}
export enum FileChangeType {
  ADDED = 0,
  DELETED = 1,
  MODIFIED = 2,
  RENAMED = 3,
}


export interface RemoteAgentExchange {
  exchange: Exchange;  // field 1
  changed_files: ChangedFile[];  // field 2, repeated
  sequence_id: number;  // field 3
  turn_summary?: string;  // field 4, proto3 optional, oneof
  finished_at: google.protobuf.Timestamp;  // field 5
  changed_files_skipped: string[];  // field 6, repeated
  changed_files_skipped_count?: number;  // field 7, proto3 optional, oneof
}

export interface GetRemoteAgentChatHistoryResponse {
  chat_history: RemoteAgentExchange[];  // field 2, repeated
  session_summary?: string;  // field 3, proto3 optional, oneof
  remote_agent?: RemoteAgent;  // field 4, proto3 optional, oneof
}

export interface ExchangeUpdate {
  request_id?: string;  // field 1, proto3 optional, oneof
  sequence_id: number;  // field 2
  appended_text: string;  // field 3
  appended_nodes: ChatResultNode[];  // field 4, repeated
  appended_changed_files: ChangedFile[];  // field 5, repeated
}

export interface AgentHistoryUpdate {
  type: AgentHistoryUpdateType;  // field 1
  exchange?: RemoteAgentExchange;  // field 2, proto3 optional, oneof
  exchange_update?: ExchangeUpdate;  // field 3, proto3 optional, oneof
  agent?: RemoteAgent;  // field 4, proto3 optional, oneof
}

export interface GetRemoteAgentHistoryStreamResponse {
  updates: AgentHistoryUpdate[];  // field 1, repeated
}

export interface McpServerConfig {
  command?: string;  // field 1, proto3 optional, oneof
  args: string[];  // field 2, repeated
  timeout_ms?: number;  // field 3, proto3 optional, oneof
  env: { [key: string]: string }[];  // field 4, repeated
  use_shell_interpolation?: boolean;  // field 5, proto3 optional, oneof
  name?: string;  // field 6, proto3 optional, oneof
  disabled?: boolean;  // field 7, proto3 optional, oneof
  type?: string;  // field 8, proto3 optional, oneof
  url?: string;  // field 9, proto3 optional, oneof
}

export interface RemoteAgentChatRequestDetails {
  request_nodes: ChatRequestNode[];  // field 1, repeated
  user_guidelines?: string;  // field 2, proto3 optional, oneof
  workspace_guidelines?: string;  // field 3, proto3 optional, oneof
  model_id?: string;  // field 5, proto3 optional, oneof
  mcp_servers: McpServerConfig[];  // field 6, repeated
}

export interface GithubCommitRef {
  repository_url: string;  // field 1
  git_ref: string;  // field 2
  patch?: string;  // field 3, proto3 optional, oneof
}

export interface RemoteAgentWorkspaceSetup {
    /** oneof 
starting_files: exactly one of */
    github_commit_ref?: GithubCommitRef;  // field 1, oneof
  git_config: { [key: string]: string }[];  // field 2, repeated
}

export interface GithubRef {
  url: string;  // field 1
  ref: string;  // field 2
}

export interface WorkspaceSetup {
    /** oneof 
starting_files: exactly one of */
    github_ref?: GithubRef;  // field 1, oneof
  patch?: string;  // field 2, proto3 optional, oneof
  setup_script?: string;  // field 3, proto3 optional, oneof
  git_config: { [key: string]: string }[];  // field 4, repeated
}

export interface AgentConfig {
  workspace_setup: WorkspaceSetup;  // field 1
  starting_nodes: ChatRequestNode[];  // field 2, repeated
  user_guidelines?: string;  // field 3, proto3 optional, oneof
  workspace_guidelines?: string;  // field 4, proto3 optional, oneof
  model?: string;  // field 6, proto3 optional, oneof
  is_setup_script_agent?: boolean;  // field 7, proto3 optional, oneof
  mcp_servers: McpServerConfig[];  // field 8, repeated
  title?: string;  // field 9, proto3 optional, oneof
  request_source?: RequestSource;  // field 10, proto3 optional, oneof
  disabled_tools: string[];  // field 11, repeated
}

export interface CreateRemoteAgentRequest {
  workspace_setup: RemoteAgentWorkspaceSetup;  // field 1
  initial_request_details: RemoteAgentChatRequestDetails;  // field 2
  model?: string;  // field 3, proto3 optional, oneof
  setup_script?: string;  // field 4, proto3 optional, oneof
  token?: string;  // field 5, proto3 optional, oneof
  is_setup_script_agent?: boolean;  // field 6, proto3 optional, oneof
  title?: string;  // field 7, proto3 optional, oneof
  image_name?: string;  // field 8, proto3 optional, oneof
  disabled_tools: string[];  // field 9, repeated
}

export interface CreateRemoteAgentResponse {
  remote_agent_id: string;  // field 1
  status: RemoteAgentStatus;  // field 2
}

export interface DeleteRemoteAgentRequest {
  remote_agent_id: string;  // field 1
}

export interface DeleteRemoteAgentResponse {
}

export interface InterruptRemoteAgentRequest {
  remote_agent_id: string;  // field 1
}

export interface InterruptRemoteAgentResponse {
  status: RemoteAgentStatus;  // field 1
}

export interface RemoteAgentChatRequest {
  remote_agent_id: string;  // field 1
  request_details: RemoteAgentChatRequestDetails;  // field 2
}

export interface RemoteAgentChatResponse {
}

export interface RemoteAgentAddSSHKeyRequest {
  remote_agent_id: string;  // field 1
  public_keys: string[];  // field 2, repeated
}

export interface RemoteAgentResumeRequest {
  remote_agent_id: string;  // field 1
}

export interface RemoteAgentResumeResponse {
}

export interface RemoteAgentResumeHintRequest {
  remote_agent_id: string;  // field 1
  hint_reason: RemoteAgentResumeHintReason;  // field 2
}

export interface RemoteAgentResumeHintResponse {
  resume_started: boolean;  // field 1
}

export interface RemoteAgentPauseRequest {
  remote_agent_id: string;  // field 1
}

export interface RemoteAgentPauseResponse {
}

export interface UpdateRemoteAgentRequest {
  remote_agent_id: string;  // field 1
  new_title?: string;  // field 2, proto3 optional, oneof
}

export interface UpdateRemoteAgentResponse {
  agent: RemoteAgent;  // field 1
}

export interface RemoteAgentGenerateSummaryRequest {
  remote_agent_id: string;  // field 1
  start_sequence_id: number;  // field 2
  end_sequence_id: number;  // field 3
}

export interface RemoteAgentGenerateSummaryResponse {
  diff_descriptions: DiffExplanationSection[];  // field 1, repeated
}

export interface DiffExplanationSection {
  title: string;  // field 1
  description: string;  // field 2
  sections: DiffExplanationSubSection[];  // field 3, repeated
}

export interface DiffExplanationSubSection {
  title: string;  // field 1
  descriptions: DiffExplanationSubSectionDescription[];  // field 2, repeated
  diff_type: DiffType;  // field 3
}

export interface DiffExplanationSubSectionDescription {
  path: string;  // field 1
  text: string;  // field 2
  range: Range;  // field 3
  selected_code: string;  // field 4
}

export interface Range {
  start: number;  // field 1
  end: number;  // field 2
}


export interface RemoteAgentAddSSHKeyResponse {
  ssh_config: RemoteAgentSSHConfig;  // field 1
}

export interface ListGithubSetupScriptsRequest {
  github_ref: GithubRef;  // field 1
}

export interface ListGithubSetupScriptsResponse {
  script_paths: string[];  // field 1, repeated
}

export interface ReadGithubSetupScriptRequest {
  github_ref: GithubRef;  // field 1
  script_path: string;  // field 2
}

export interface ReadGithubSetupScriptResponse {
  content: string;  // field 1
}

export interface LinearEntityUser {
  id: string;  // field 1
  name: string;  // field 2
  display_name: string;  // field 3
  email: string;  // field 4
  avatar_url?: string;  // field 5, proto3 optional, oneof
}

export interface LinearEntityTeam {
  id: string;  // field 1
  key: string;  // field 2
  name: string;  // field 3
  description?: string;  // field 4, proto3 optional, oneof
}

export interface LinearEntityWorkflowState {
  id: string;  // field 1
  name: string;  // field 2
  type: string;  // field 3
  description?: string;  // field 4, proto3 optional, oneof
  color?: string;  // field 5, proto3 optional, oneof
}

export interface LinearEntityProject {
  id: string;  // field 1
  name: string;  // field 2
  description?: string;  // field 3, proto3 optional, oneof
  state: string;  // field 4
  url?: string;  // field 5, proto3 optional, oneof
}

export interface LinearEntityLabel {
  id: string;  // field 1
  name: string;  // field 2
  description?: string;  // field 3, proto3 optional, oneof
  color?: string;  // field 4, proto3 optional, oneof
}

export interface LinearIssueEntity {
  id: string;  // field 1
  identifier: string;  // field 2
  title: string;  // field 3
  description?: string;  // field 4, proto3 optional, oneof
  priority: number;  // field 5
  url: string;  // field 6
  created_at: string;  // field 7
  updated_at: string;  // field 8
  started_at?: string;  // field 9, proto3 optional, oneof
  completed_at?: string;  // field 10, proto3 optional, oneof
  canceled_at?: string;  // field 11, proto3 optional, oneof
  due_date?: string;  // field 12, proto3 optional, oneof
  estimate?: number;  // field 13, proto3 optional, oneof
  creator: LinearEntityUser;  // field 14
  assignee?: LinearEntityUser;  // field 15, proto3 optional, oneof
  team: LinearEntityTeam;  // field 16
  state: LinearEntityWorkflowState;  // field 17
  project?: LinearEntityProject;  // field 18, proto3 optional, oneof
  labels: LinearEntityLabel[];  // field 19, repeated
  comment_count: number;  // field 20
  subscriber_count: number;  // field 21
}

export interface LinearEntity {
  id: string;  // field 1
  type: LinearEntityType;  // field 2
  timestamp: string;  // field 3
  issue?: LinearIssueEntity;  // field 4, proto3 optional, oneof
  is_dismissed?: boolean;  // field 5, proto3 optional, oneof
}

export interface ScheduleExecutionEntity {
  trigger_id: string;  // field 1
  cron_expression: string;  // field 2
  execution_time: string;  // field 3
  timezone?: string;  // field 4, proto3 optional, oneof
  start_date?: string;  // field 5, proto3 optional, oneof
  end_date?: string;  // field 6, proto3 optional, oneof
  status: string;  // field 7
}

export interface ScheduleEntity {
  id: string;  // field 1
  type: ScheduleEntityType;  // field 2
  timestamp: string;  // field 3
  execution?: ScheduleExecutionEntity;  // field 4, proto3 optional, oneof
}

export interface GitHubEntityUser {
  login: string;  // field 1
  avatar_url: string;  // field 2
  html_url: string;  // field 3
  id: number;  // field 4
}

export interface GitHubEntityRepository {
  owner: string;  // field 1
  name: string;  // field 2
  full_name: string;  // field 3
  html_url: string;  // field 4
  default_branch: string;  // field 5
  private: boolean;  // field 6
}

export interface GitHubCheckSuite {
  app_name: string;  // field 1
  conclusion: string;  // field 2
  created_at: string;  // field 3
  html_url: string;  // field 4
  check_runs_url: string;  // field 5
}

export interface GitHubCheckRun {
  id: number;  // field 1
  name: string;  // field 2
  status: string;  // field 3
  conclusion: string;  // field 4
  started_at: string;  // field 5
  completed_at: string;  // field 6
  url: string;  // field 7
  html_url: string;  // field 8
}

export interface GitHubWorkflowRun {
  id: number;  // field 1
  name: string;  // field 2
  path: string;  // field 3
  status: string;  // field 4
  conclusion: string;  // field 5
  created_at: string;  // field 6
  updated_at: string;  // field 7
  url: string;  // field 8
  html_url: string;  // field 9
  check_suite_id: number;  // field 10
}

export interface GitHubRequiredChecks {
  required_contexts: string[];  // field 1, repeated
  enforcement_level: string;  // field 2
  strict_mode: boolean;  // field 3
  target_branch: string;  // field 4
}

export interface GitHubStatus {
  context: string;  // field 1
  state: string;  // field 2
  description: string;  // field 3
  target_url?: string;  // field 4, proto3 optional, oneof
  created_at: string;  // field 5
  updated_at: string;  // field 6
}

export interface GitHubReview {
  id: number;  // field 1
  author: GitHubEntityUser;  // field 2
  body: string;  // field 3
  state: string;  // field 4
  submitted_at: string;  // field 5
  commit_id: string;  // field 6
  html_url: string;  // field 7
}

export interface GitHubReactions {
  plus_one: number;  // field 1
  minus_one: number;  // field 2
  confused: number;  // field 3
  eyes: number;  // field 4
  heart: number;  // field 5
  hooray: number;  // field 6
  laugh: number;  // field 7
  rocket: number;  // field 8
  total_count: number;  // field 9
  url: string;  // field 10
}

export interface GitHubReviewComment {
  author: GitHubEntityUser;  // field 1
  body: string;  // field 2
  created_at: string;  // field 3
  html_url: string;  // field 4
  line_number?: number;  // field 5, proto3 optional, oneof
  path?: string;  // field 6, proto3 optional, oneof
  diff_hunk?: string;  // field 7, proto3 optional, oneof
  position?: number;  // field 8, proto3 optional, oneof
  commit_id?: string;  // field 9, proto3 optional, oneof
  start_line?: number;  // field 10, proto3 optional, oneof
  side?: string;  // field 11, proto3 optional, oneof
  id: number;  // field 12
  updated_at: string;  // field 13
  reactions: GitHubReactions;  // field 14
  pull_request_review_id: number;  // field 15
  in_reply_to_id?: number;  // field 16, proto3 optional, oneof
  url: string;  // field 17
  original_commit_id: string;  // field 18
  original_line?: number;  // field 19, proto3 optional, oneof
  original_position: number;  // field 20
  subject_type: string;  // field 21
}

export interface GitHubIssueComment {
  id: number;  // field 1
  author: GitHubEntityUser;  // field 2
  body: string;  // field 3
  created_at: string;  // field 4
  updated_at: string;  // field 5
  html_url: string;  // field 6
  author_association: string;  // field 7
}

export interface GitHubPullRequestEntity {
  number: number;  // field 1
  title: string;  // field 2
  body: string;  // field 3
  state: string;  // field 4
  html_url: string;  // field 5
  created_at: string;  // field 6
  updated_at: string;  // field 7
  merged_at?: string;  // field 8, proto3 optional, oneof
  closed_at?: string;  // field 9, proto3 optional, oneof
  user: GitHubEntityUser;  // field 10
  assignees: GitHubEntityUser[];  // field 11, repeated
  requested_reviewers: GitHubEntityUser[];  // field 12, repeated
  head_ref: string;  // field 13
  base_ref: string;  // field 14
  head_sha: string;  // field 15
  base_sha: string;  // field 16
  merged: boolean;  // field 17
  draft: boolean;  // field 18
  labels: string[];  // field 19, repeated
  comments: number;  // field 20
  commits: number;  // field 21
  additions: number;  // field 22
  deletions: number;  // field 23
  changed_files: number;  // field 24
  mergeable?: boolean;  // field 25, proto3 optional, oneof
  mergeable_state: string;  // field 26
  check_suites: GitHubCheckSuite[];  // field 27, repeated
  statuses: GitHubStatus[];  // field 28, repeated
  review_comments: GitHubReviewComment[];  // field 29, repeated
  issue_comments: GitHubIssueComment[];  // field 30, repeated
  check_runs: GitHubCheckRun[];  // field 31, repeated
  required_checks?: GitHubRequiredChecks;  // field 32, proto3 optional, oneof
  workflow_runs: GitHubWorkflowRun[];  // field 33, repeated
  reviews: GitHubReview[];  // field 34, repeated
}

export interface GitHubWorkflowRunEntity {
  id: number;  // field 1
  name: string;  // field 2
  display_title: string;  // field 3
  run_number: number;  // field 4
  event: string;  // field 5
  status: string;  // field 6
  conclusion?: string;  // field 7, proto3 optional, oneof
  workflow_id: string;  // field 8
  workflow_name: string;  // field 9
  html_url: string;  // field 10
  created_at: string;  // field 11
  updated_at: string;  // field 12
  run_started_at?: string;  // field 13, proto3 optional, oneof
  actor: GitHubEntityUser;  // field 14
  triggering_actor: GitHubEntityUser;  // field 15
  head_branch: string;  // field 16
  head_sha: string;  // field 17
  path: string;  // field 18
  run_attempt: number;  // field 19
}

export interface GitHubEntity {
  id: string;  // field 1
  type: GitHubEntityType;  // field 2
  repository: GitHubEntityRepository;  // field 3
  timestamp: string;  // field 4
  pull_request?: GitHubPullRequestEntity;  // field 5, proto3 optional, oneof
  workflow_run?: GitHubWorkflowRunEntity;  // field 6, proto3 optional, oneof
  is_dismissed?: boolean;  // field 7, proto3 optional, oneof
}

export interface GitHubPullRequestTriggerConditions {
  repository?: string;  // field 1, proto3 optional, oneof
  author?: string;  // field 2, proto3 optional, oneof
  assignee?: string;  // field 3, proto3 optional, oneof
  reviewer?: string;  // field 4, proto3 optional, oneof
  labels: string[];  // field 5, repeated
  activity_types: string[];  // field 6, repeated
  draft?: boolean;  // field 7, proto3 optional, oneof
  title_contains?: string;  // field 8, proto3 optional, oneof
  base_branch?: string;  // field 9, proto3 optional, oneof
  head_branch?: string;  // field 10, proto3 optional, oneof
  event?: string;  // field 11, proto3 optional, oneof
  actions: string[];  // field 12, repeated
}

export interface GitHubWorkflowRunTriggerConditions {
  repository?: string;  // field 1, proto3 optional, oneof
  actor?: string;  // field 2, proto3 optional, oneof
  triggering_actor?: string;  // field 3, proto3 optional, oneof
  workflows: string[];  // field 4, repeated
  event?: string;  // field 5, proto3 optional, oneof
  status?: string;  // field 6, proto3 optional, oneof
  conclusion?: string;  // field 7, proto3 optional, oneof
  branch?: string;  // field 8, proto3 optional, oneof
  title_contains?: string;  // field 9, proto3 optional, oneof
}

export interface GitHubTriggerConditions {
  entity_type: GitHubEntityType;  // field 1
  pull_request?: GitHubPullRequestTriggerConditions;  // field 2, proto3 optional, oneof
  workflow_run?: GitHubWorkflowRunTriggerConditions;  // field 3, proto3 optional, oneof
}

export interface LinearIssueTriggerConditions {
  team?: string;  // field 1, proto3 optional, oneof
  creator?: string;  // field 2, proto3 optional, oneof
  assignee?: string;  // field 3, proto3 optional, oneof
  states: string[];  // field 4, repeated
  state_types: string[];  // field 5, repeated
  priorities: number[];  // field 6, repeated
  labels: string[];  // field 7, repeated
  project?: string;  // field 8, proto3 optional, oneof
  activity_types: string[];  // field 9, repeated
  title_contains?: string;  // field 10, proto3 optional, oneof
  min_estimate?: number;  // field 11, proto3 optional, oneof
  max_estimate?: number;  // field 12, proto3 optional, oneof
}

export interface LinearTriggerConditions {
  entity_type: LinearEntityType;  // field 1
  issue?: LinearIssueTriggerConditions;  // field 2, proto3 optional, oneof
}

export interface ScheduleTriggerConditions {
  cron_expression: string;  // field 1
  timezone?: string;  // field 2, proto3 optional, oneof
  start_date?: google.protobuf.Timestamp;  // field 3, proto3 optional, oneof
  end_date?: google.protobuf.Timestamp;  // field 4, proto3 optional, oneof
  description?: string;  // field 5, proto3 optional, oneof
}

export interface TriggerConditions {
  type: TriggerConditionType;  // field 1
  github?: GitHubTriggerConditions;  // field 2, proto3 optional, oneof
  linear?: LinearTriggerConditions;  // field 3, proto3 optional, oneof
  schedule?: ScheduleTriggerConditions;  // field 4, proto3 optional, oneof
}

export interface TriggerConfiguration {
  name: string;  // field 1
  description?: string;  // field 2, proto3 optional, oneof
  event_source: EventSource;  // field 3
  conditions: TriggerConditions;  // field 4
  agent_config: AgentConfig;  // field 5
  enabled?: boolean;  // field 6, proto3 optional, oneof
  template_id?: string;  // field 7, proto3 optional, oneof
  template_name?: string;  // field 8, proto3 optional, oneof
  template_json?: string;  // field 9, proto3 optional, oneof
}

export interface Trigger {
  trigger_id: string;  // field 1
  configuration: TriggerConfiguration;  // field 2
  created_at: google.protobuf.Timestamp;  // field 3
  updated_at: google.protobuf.Timestamp;  // field 4
  execution_count: number;  // field 5
  last_execution_at?: google.protobuf.Timestamp;  // field 6, proto3 optional, oneof
  last_execution_status?: string;  // field 7, proto3 optional, oneof
}

export interface TriggerExecution {
  execution_id: string;  // field 1
  trigger_id: string;  // field 2
  event_id: string;  // field 3
  remote_agent_id?: string;  // field 4, proto3 optional, oneof
  started_at: google.protobuf.Timestamp;  // field 5
  completed_at?: google.protobuf.Timestamp;  // field 6, proto3 optional, oneof
  error_message?: string;  // field 7, proto3 optional, oneof
  event_payload?: string;  // field 8, proto3 optional, oneof
}

export interface CreateTriggerRequest {
  configuration: TriggerConfiguration;  // field 1
}

export interface CreateTriggerResponse {
  trigger: Trigger;  // field 1
}

export interface ListTriggersRequest {
}

export interface ListTriggersResponse {
  triggers: Trigger[];  // field 1, repeated
}

export interface UpdateTriggerRequest {
  trigger_id: string;  // field 1
  configuration: TriggerConfiguration;  // field 2
}

export interface UpdateTriggerResponse {
  trigger: Trigger;  // field 1
}

export interface DeleteTriggerRequest {
  trigger_id: string;  // field 1
}

export interface DeleteTriggerResponse {
}

export interface GetTriggerExecutionsRequest {
  trigger_id: string;  // field 1
  limit?: number;  // field 2, proto3 optional, oneof
  offset?: number;  // field 3, proto3 optional, oneof
}

export interface GetTriggerExecutionsResponse {
  executions: TriggerExecution[];  // field 1, repeated
  total_count: number;  // field 2
}

export interface GetMatchingEntitiesRequest {
  trigger_id?: string;  // field 1, proto3 optional, oneof
  conditions?: TriggerConditions;  // field 2, proto3 optional, oneof
  event_source: EventSource;  // field 3
  limit?: number;  // field 4, proto3 optional, oneof
  offset?: number;  // field 5, proto3 optional, oneof
  since?: string;  // field 6, proto3 optional, oneof
  until?: string;  // field 7, proto3 optional, oneof
  show_dismissed?: boolean;  // field 8, proto3 optional, oneof
}

export interface DismissEntityRequest {
  trigger_id: string;  // field 1
  entity_id: string;  // field 2
  dismissed: boolean;  // field 3
}

export interface DismissEntityResponse {
}

export interface ActionsSetUserStateRequest {
  key: string;  // field 1
  value: string;  // field 2
  version_number?: number;  // field 3, proto3 optional, oneof
}

export interface ActionsSetUserStateResponse {
  version_number: number;  // field 1
}

export interface ActionsGetUserStateRequest {
  key: string;  // field 1
}

export interface ActionsGetUserStateResponse {
  value: string;  // field 1
  version_number: number;  // field 2
}

export interface GetCreditInfoRequest {
}

export interface GetCreditInfoResponse {
  usage_units_remaining: number;  // field 1
  usage_units_total_current_billing_cycle: number;  // field 2
  usage_units_total_additional: number;  // field 3
  is_credit_balance_low: boolean;  // field 4
  display_info: CreditDisplayInfo;  // field 5
  refreshed_at: google.protobuf.Timestamp;  // field 6
  included_usage_units_per_billing_cycle: number;  // field 7
  current_billing_cycle_end_date_iso: string;  // field 8
  credit_details: CreditDetailsInfo[];  // field 9, repeated
  usage_units_total: number;  // field 10
}

export interface CreditDisplayInfo {
  usage_unit_display_name: string;  // field 1
  plan_display_name: string;  // field 2
  banner?: BannerInformation;  // field 3, proto3 optional, oneof
}

export interface CreditDetailsInfo {
  label: string;  // field 1
  amount: number;  // field 2
}

export interface GetBillingSummaryRequest {
}

export interface GetBillingSummaryResponse {
  plan_name: string;  // field 1
  amount_remaining: string;  // field 2
  amount_included_per_cycle: string;  // field 3
  usage_unit: UsageUnit;  // field 4
  billing_cycle_end_date_iso: string;  // field 5
  banner?: BannerInformation;  // field 6, proto3 optional, oneof
}

export interface CostAnalyticsMetrics {
  billed_amount_usd: string;  // field 1
  estimated_customer_cost_usd: string;  // field 2
  base_cost_usd: string;  // field 3
  surcharge_usd: string;  // field 4
  input_tokens: number;  // field 5
  output_tokens: number;  // field 6
  cache_read_tokens: number;  // field 7
  cache_write_tokens: number;  // field 8
  credits_consumed: string;  // field 9
}

export interface CostAnalyticsDateRange {
  start_date: google.protobuf.Timestamp;  // field 1
  end_date: google.protobuf.Timestamp;  // field 2
}

export interface CostAnalyticsUserInfo {
  user_id: string;  // field 1
  user_type: CostAnalyticsUserType;  // field 2
  email_or_name: string;  // field 3
}

export interface CostAnalyticsExpertInfo {
  expert_id: string;  // field 1
  name: string;  // field 2
}

export interface CostAnalyticsGroupByValues {
  model_display_name: string;  // field 1
  activity_display_name: string;  // field 2
  user_info: CostAnalyticsUserInfo;  // field 3
  byok_status: CostAnalyticsByokStatus;  // field 4
  resource_display_name: string;  // field 5
  product_display_name: string;  // field 6
  resource_type: CostAnalyticsResourceType;  // field 7
  expert_info: CostAnalyticsExpertInfo;  // field 8
}

export interface CostAnalyticsFilters {
  user_ids: string[];  // field 1, repeated
  product_display_names: string[];  // field 2, repeated
  resource_display_names: string[];  // field 3, repeated
  expert_ids: string[];  // field 4, repeated
}

export interface CostAnalyticsDataPoint {
  date_range: CostAnalyticsDateRange;  // field 1
  metrics: CostAnalyticsMetrics;  // field 2
  group_by_values: CostAnalyticsGroupByValues;  // field 3
}

export interface GetCostAnalyticsRequest {
  date_range: CostAnalyticsDateRange;  // field 1
  group_by_keys: CostAnalyticsGroupBy[];  // field 2, repeated
  granularity: CostAnalyticsTimeGranularity;  // field 3
  page_size: number;  // field 4
  page_token: string;  // field 5
  filters: CostAnalyticsFilters;  // field 6
}

export interface GetCostAnalyticsResponse {
  data_points: CostAnalyticsDataPoint[];  // field 1, repeated
  next_page_token: string;  // field 2
}

export interface CostAnalyticsTagFilter {
  key: string;  // field 1
  values: string[];  // field 2, repeated
}

export interface CostAnalyticsV2GroupByValues {
  tags: { [key: string]: string }[];  // field 1, repeated
  tag_display_values: { [key: string]: string }[];  // field 2, repeated
  expert_id: string;  // field 3
  resident_id: string;  // field 4
  user_id: string;  // field 5
  environment_id: string;  // field 6
  agent_id: string;  // field 7
  space_id: string;  // field 8
  model: string;  // field 9
}

export interface CostAnalyticsV2Filters {
  tag_filters: CostAnalyticsTagFilter[];  // field 1, repeated
  expert_ids: string[];  // field 2, repeated
  resident_ids: string[];  // field 3, repeated
  user_ids: string[];  // field 4, repeated
  environment_ids: string[];  // field 5, repeated
  agent_ids: string[];  // field 6, repeated
  space_ids: string[];  // field 7, repeated
  models: string[];  // field 8, repeated
}

export interface CostAnalyticsV2DataPoint {
  date_range: CostAnalyticsDateRange;  // field 1
  metrics: CostAnalyticsMetrics;  // field 2
  group_by_values: CostAnalyticsV2GroupByValues;  // field 3
  session_count: number;  // field 4
  cost_per_session_usd: string;  // field 5
  credits_per_session: string;  // field 6
}

export interface GetCostAnalyticsV2Request {
  date_range: CostAnalyticsDateRange;  // field 1
  granularity: CostAnalyticsTimeGranularity;  // field 2
  tag_group_by_keys: string[];  // field 3, repeated
  filters: CostAnalyticsV2Filters;  // field 4
  native_group_by_keys: CosmosAnalyticsNativeDimension[];  // field 5, repeated
}

export interface GetCostAnalyticsV2Response {
  data_points: CostAnalyticsV2DataPoint[];  // field 1, repeated
}

export interface AnalyticsAttributionTag {
  key: string;  // field 1
  value: string;  // field 2
  source: AnalyticsAttributionTagSource;  // field 3
  source_id: string;  // field 4
  source_version: string;  // field 5
  observed_at: google.protobuf.Timestamp;  // field 6
}

export interface OutcomeAnalyticsFilters {
  names: string[];  // field 1, repeated
  tags: { [key: string]: string }[];  // field 2, repeated
  expert_ids: string[];  // field 3, repeated
  resident_ids: string[];  // field 4, repeated
  user_ids: string[];  // field 5, repeated
  environment_ids: string[];  // field 6, repeated
  space_ids: string[];  // field 7, repeated
  models: string[];  // field 8, repeated
}

export interface GetOutcomeAnalyticsRequest {
  date_range: CostAnalyticsDateRange;  // field 1
  group_by_keys: OutcomeAnalyticsGroupBy[];  // field 2, repeated
  tag_group_by_keys: string[];  // field 3, repeated
  filters: OutcomeAnalyticsFilters;  // field 4
  include_cost_metrics: boolean;  // field 5
}

export interface OutcomeAnalyticsGroupByValues {
  name: string;  // field 1
  tags: { [key: string]: string }[];  // field 2, repeated
  tag_display_values: { [key: string]: string }[];  // field 3, repeated
  expert_id: string;  // field 4
  resident_id: string;  // field 5
  user_id: string;  // field 6
  environment_id: string;  // field 7
  space_id: string;  // field 8
  model: string;  // field 9
}

export interface OutcomeAnalyticsDataPoint {
  date_range: CostAnalyticsDateRange;  // field 1
  observation_count: number;  // field 2
  distinct_subject_count: number;  // field 3
  group_by_values: OutcomeAnalyticsGroupByValues;  // field 4
  metrics: CostAnalyticsMetrics;  // field 5
  cost_per_distinct_subject_usd: string;  // field 6
  credits_per_distinct_subject: string;  // field 7
}

export interface GetOutcomeAnalyticsResponse {
  data_points: OutcomeAnalyticsDataPoint[];  // field 1, repeated
}

export interface AnalyticsTagValueSummary {
  value: string;  // field 1
  display_value: string;  // field 2
  session_count: number;  // field 3
  metrics: CostAnalyticsMetrics;  // field 4
  observation_count: number;  // field 5
  distinct_subject_count: number;  // field 6
}

export interface AnalyticsTagSummary {
  key: string;  // field 1
  session_count: number;  // field 2
  metrics: CostAnalyticsMetrics;  // field 3
  observation_count: number;  // field 4
  distinct_subject_count: number;  // field 5
  values: AnalyticsTagValueSummary[];  // field 6, repeated
}

export interface ListTagsRequest {
  tag_type: AnalyticsTagType;  // field 1
  date_range: CostAnalyticsDateRange;  // field 2
  cost_filters: CostAnalyticsV2Filters;  // field 3
  outcome_filters: OutcomeAnalyticsFilters;  // field 4
  include_values: boolean;  // field 5
  max_values_per_tag: number;  // field 6
}

export interface ListTagsResponse {
  tags: AnalyticsTagSummary[];  // field 1, repeated
}

export interface OutcomeSessionSummary {
  conversation_id: string;  // field 1
  first_observed_at: google.protobuf.Timestamp;  // field 2
  last_observed_at: google.protobuf.Timestamp;  // field 3
  observation_count: number;  // field 4
  distinct_subject_count: number;  // field 5
  outcome_names: string[];  // field 6, repeated
  effective_tags: { [key: string]: string }[];  // field 7, repeated
  metrics: CostAnalyticsMetrics;  // field 8
  effective_tag_display_values: { [key: string]: string }[];  // field 9, repeated
  expert_id: string;  // field 10
  resident_id: string;  // field 11
  user_id: string;  // field 12
  environment_id: string;  // field 13
  effective_attribution_tags: AnalyticsAttributionTag[];  // field 14, repeated
  space_id: string;  // field 15
}

export interface OutcomeSessionObservation {
  event_id: string;  // field 1
  name: string;  // field 2
  subject: string;  // field 3
  subject_type: string;  // field 4
  source: string;  // field 5
  observed_at: google.protobuf.Timestamp;  // field 6
  tags_json: string;  // field 7
  effective_tags: { [key: string]: string }[];  // field 9, repeated
  effective_tag_display_values: { [key: string]: string }[];  // field 10, repeated
  expert_id: string;  // field 11
  resident_id: string;  // field 12
  attribution_tags: AnalyticsAttributionTag[];  // field 13, repeated
  metadata_json: string;  // field 14
  user_id: string;  // field 15
  environment_id: string;  // field 16
  space_id: string;  // field 17
}

export interface GetSessionAnalyticsRequest {
  date_range: CostAnalyticsDateRange;  // field 1
  filters: OutcomeAnalyticsFilters;  // field 2
  include_cost_metrics: boolean;  // field 3
  conversation_id: string;  // field 4
  page_size: number;  // field 5
  page_token: string;  // field 6
}

export interface GetSessionAnalyticsResponse {
  sessions: OutcomeSessionSummary[];  // field 1, repeated
  observations: OutcomeSessionObservation[];  // field 2, repeated
  next_page_token: string;  // field 3
}

export interface SessionUsageMetrics {
  estimated_customer_cost_usd: string;  // field 1
  credits_consumed: string;  // field 2
  input_tokens: number;  // field 3
  output_tokens: number;  // field 4
  cache_read_tokens: number;  // field 5
  cache_write_tokens: number;  // field 6
}

export interface SessionUsage {
  total_usage: SessionUsageMetrics;  // field 1
}

export interface GetSessionUsageRequest {
  agent_id: string;  // field 1
}

export interface GetSessionUsageResponse {
  usage_current_session: SessionUsage;  // field 1
  usage_with_child_sessions: SessionUsage;  // field 2
}

export interface GetMatchingEntitiesResponse {
  github_entities: GitHubEntity[];  // field 1, repeated
  linear_entities: LinearEntity[];  // field 2, repeated
  total_count: number;  // field 3
  has_more: boolean;  // field 4
  query_explanation?: string;  // field 5, proto3 optional, oneof
  total_entities_checked?: number;  // field 6, proto3 optional, oneof
  schedule_entities: ScheduleEntity[];  // field 7, repeated
}

export interface ExecuteTriggerManuallyRequest {
  trigger_id: string;  // field 1
  entity_id: string;  // field 2
  extra_prompt?: string;  // field 3, proto3 optional, oneof
}

export interface ExecuteTriggerManuallyResponse {
  execution_id: string;  // field 1
  remote_agent_id?: string;  // field 2, proto3 optional, oneof
  message?: string;  // field 3, proto3 optional, oneof
}

export interface ExecuteManualAgentRequest {
  entity_id: string;  // field 1
  github_entity_type?: GitHubEntityType;  // field 2, proto3 optional, oneof
  linear_entity_type?: LinearEntityType;  // field 3, proto3 optional, oneof
  agent_config: AgentConfig;  // field 4
}

export interface ExecuteManualAgentResponse {
  execution_id: string;  // field 1
  remote_agent_id?: string;  // field 2, proto3 optional, oneof
  message?: string;  // field 3, proto3 optional, oneof
}

export interface GetEntityDetailsRequest {
  entity_id: string;  // field 1
  event_source: EventSource;  // field 2
  github_entity_type?: GitHubEntityType;  // field 3, proto3 optional, oneof
  linear_entity_type?: LinearEntityType;  // field 4, proto3 optional, oneof
  repository?: string;  // field 5, proto3 optional, oneof
  include_related_entities?: boolean;  // field 6, proto3 optional, oneof
}

export interface GetEntityDetailsResponse {
  github_entity?: GitHubEntity;  // field 1, proto3 optional, oneof
  linear_entity?: LinearEntity;  // field 2, proto3 optional, oneof
  found: boolean;  // field 3
  error_message?: string;  // field 4, proto3 optional, oneof
}

export interface ChatRequest {
  model?: string;  // field 1, proto3 optional, oneof
  path?: string;  // field 2, proto3 optional, oneof
  prefix?: string;  // field 3, proto3 optional, oneof
  selected_code?: string;  // field 4, proto3 optional, oneof
  suffix?: string;  // field 5, proto3 optional, oneof
  message: string;  // field 6
  chat_history: Exchange[];  // field 7, repeated
  blob_name?: string;  // field 8, proto3 optional, oneof
  prefix_begin?: number;  // field 9, proto3 optional, oneof
  cursor_position?: number;  // field 10, proto3 optional, oneof
  suffix_end?: number;  // field 11, proto3 optional, oneof
  blob_names: string[];  // field 12, repeated
  lang?: string;  // field 13, proto3 optional, oneof
  sequence_id: number;  // field 14
  blobs: Blobs;  // field 15
  user_guided_blobs: string[];  // field 17, repeated
  external_source_ids: string[];  // field 19, repeated
  enable_preference_collection?: boolean;  // field 16, proto3 optional, oneof
  context_code_exchange_request_id?: string;  // field 18, proto3 optional, oneof
  disable_auto_external_sources?: boolean;  // field 20, proto3 optional, oneof
  feature_detection_flags?: ChatFeatureDetectionFlags;  // field 21, proto3 optional, oneof
  user_guidelines?: string;  // field 22, proto3 optional, oneof
  workspace_guidelines?: string;  // field 23, proto3 optional, oneof
  tool_definitions: ToolDefinition[];  // field 24, repeated
  nodes: ChatRequestNode[];  // field 25, repeated
  mode: chat.ChatMode;  // field 26
  persona_type?: PersonaType;  // field 28, proto3 optional, oneof
  rules: Rule[];  // field 29, repeated
  silent?: boolean;  // field 30, proto3 optional, oneof
  third_party_override?: chat.ThirdPartyOverride;  // field 31, proto3 optional, oneof
  conversation_id?: string;  // field 32, proto3 optional, oneof
  system_prompt?: string;  // field 33, proto3 optional, oneof
  system_prompt_replacements: SystemPromptReplacement[];  // field 34, repeated
  canvas_id?: string;  // field 35, proto3 optional, oneof
  skills: Skill[];  // field 36, repeated
  agent_persona_id?: string;  // field 37, proto3 optional, oneof
  turn_id?: string;  // field 38, proto3 optional, oneof
  parent_conversation_id?: string;  // field 39, proto3 optional, oneof
  root_conversation_id?: string;  // field 40, proto3 optional, oneof
  system_prompt_append?: string;  // field 41, proto3 optional, oneof
  bring_your_own_key?: chat.BringYourOwnKey;  // field 42, proto3 optional, oneof
  subscription_id?: string;  // field 43, proto3 optional, oneof
  persona_ids: string[];  // field 44, repeated
  sender_user_id?: string;  // field 45, proto3 optional, oneof
  poseidon_sender_user_id?: string;  // field 46, proto3 optional, oneof
}

export interface SystemPromptReplacement {
  search: string;  // field 1
  replace: string;  // field 2
}

export interface Rule {
  type: RuleType;  // field 1
  path: string;  // field 2
  content: string;  // field 3
  description?: string;  // field 4, proto3 optional, oneof
}

export interface Skill {
  name: string;  // field 1
  description: string;  // field 2
  location: string;  // field 3
}

export interface IncorporatedExternalSource {
  source_name: string;  // field 1
  link?: string;  // field 2, proto3 optional, oneof
}

export interface ToolDefinition {
  name: string;  // field 1
  description: string;  // field 2
  input_schema_json: string;  // field 3
}

export interface ToolChoice {
  type: ToolChoiceType;  // field 1
  name?: string;  // field 2, proto3 optional, oneof
}

export interface WorkspaceFileChunk {
  char_start: number;  // field 1
  char_end: number;  // field 2
  blob_name: string;  // field 3
}

export interface ChatResultNodeMetadata {
  openai_id?: string;  // field 1, proto3 optional, oneof
  google_ts?: Uint8Array;  // field 2, proto3 optional, oneof
  provider?: string;  // field 3, proto3 optional, oneof
  phase?: string;  // field 4, proto3 optional, oneof
}

export interface ChatResultNode {
  id: number;  // field 1
  type: ChatResultNodeType;  // field 2
  content: string;  // field 3
  tool_use?: ChatResultToolUse;  // field 4, proto3 optional, oneof
  thinking?: ChatResultThinking;  // field 5, proto3 optional, oneof
  billing_metadata?: ChatResultBillingMetadata;  // field 6, proto3 optional, oneof
  metadata?: ChatResultNodeMetadata;  // field 7, proto3 optional, oneof
  token_usage?: ChatResultTokenUsage;  // field 8, proto3 optional, oneof
  timestamp_ms?: number;  // field 10, proto3 optional, oneof
}

export interface ChatResultBillingMetadata {
  transaction_id?: string;  // field 1, proto3 optional, oneof
  credits_consumed: number;  // field 2
  cost_usd: string;  // field 7
  usage_unit: UsageUnit;  // field 8
  effective_model_name?: string;  // field 9, proto3 optional, oneof
}

export interface ChatResultTokenUsage {
  input_tokens?: number;  // field 1, proto3 optional, oneof
  output_tokens?: number;  // field 2, proto3 optional, oneof
  cache_read_input_tokens?: number;  // field 3, proto3 optional, oneof
  cache_creation_input_tokens?: number;  // field 4, proto3 optional, oneof
  system_prompt_tokens?: number;  // field 5, proto3 optional, oneof
  chat_history_tokens?: number;  // field 6, proto3 optional, oneof
  current_message_tokens?: number;  // field 7, proto3 optional, oneof
  max_context_tokens?: number;  // field 8, proto3 optional, oneof
  tool_definitions_tokens?: number;  // field 9, proto3 optional, oneof
  tool_result_tokens?: number;  // field 10, proto3 optional, oneof
  assistant_response_tokens?: number;  // field 11, proto3 optional, oneof
  max_output_tokens?: number;  // field 13, proto3 optional, oneof
}

export interface ChatResultToolUse {
  tool_use_id: string;  // field 1
  tool_name: string;  // field 2
  input_json: string;  // field 3
  is_partial: boolean;  // field 4
}

export interface ChatResultThinking {
  summary?: string;  // field 1, proto3 optional, oneof
  encrypted_content?: string;  // field 2, proto3 optional, oneof
  content?: string;  // field 3, proto3 optional, oneof
  openai_responses_api_item_id?: string;  // field 4, proto3 optional, oneof
}

export interface ChatRequestImage {
  image_data: string;  // field 1
  format: ImageFormatType;  // field 2
}

export interface ChatRequestFile {
  file_data: string;  // field 1
  media_type: string;  // field 2
  file_name?: string;  // field 3, proto3 optional, oneof
  page_count?: number;  // field 4, proto3 optional, oneof
}

export interface WorkspaceFolderInfo {
  repository_root: string;  // field 1
  folder_root: string;  // field 2
}

export interface TerminalInfo {
  terminal_id: number;  // field 1
  current_working_directory: string;  // field 2
}

export interface ChatRequestIdeState {
  workspace_folders: WorkspaceFolderInfo[];  // field 1, repeated
  workspace_folders_unchanged: boolean;  // field 2
  current_terminal?: TerminalInfo;  // field 3, proto3 optional, oneof
}

export interface ChatRequestSingleEdit {
  before_line_start: number;  // field 1
  before_text: string;  // field 2
  after_line_start: number;  // field 3
  after_text: string;  // field 4
}

export interface ChatRequestFileEdit {
  path: string;  // field 1
  before_blob_name?: string;  // field 2, proto3 optional, oneof
  after_blob_name?: string;  // field 3, proto3 optional, oneof
  edits: ChatRequestSingleEdit[];  // field 4, repeated
}

export interface ChatRequestEditEvents {
  edit_events: ChatRequestFileEdit[];  // field 1, repeated
  source?: EditEventSource;  // field 2, proto3 optional, oneof
}

export interface ChatRequestNode {
  id: number;  // field 1
  type: ChatRequestNodeType;  // field 2
  text_node?: ChatRequestText;  // field 3, proto3 optional, oneof
  tool_result_node?: ChatRequestToolResult;  // field 4, proto3 optional, oneof
  image_node?: ChatRequestImage;  // field 5, proto3 optional, oneof
  ide_state_node?: ChatRequestIdeState;  // field 7, proto3 optional, oneof
  edit_events_node?: ChatRequestEditEvents;  // field 8, proto3 optional, oneof
  file_node?: ChatRequestFile;  // field 10, proto3 optional, oneof
}

export interface ChatRequestText {
  content: string;  // field 1
}

export interface ToolResultContentNode {
  type: ToolResultContentNodeType;  // field 1
  text_content?: string;  // field 2, proto3 optional, oneof
  image_content?: ChatRequestImage;  // field 3, proto3 optional, oneof
}

export interface ChatRequestToolResult {
  tool_use_id: string;  // field 1
  content: string;  // field 2
  is_error: boolean;  // field 3
  request_id?: string;  // field 4, proto3 optional, oneof
  content_nodes: ToolResultContentNode[];  // field 5, repeated
  duration_ms?: number;  // field 6, proto3 optional, oneof
  start_time_ms?: number;  // field 7, proto3 optional, oneof
  metadata: { [key: string]: string }[];  // field 8, repeated
}

export interface ChatResponse {
  text: string;  // field 1
  unknown_blob_names: string[];  // field 2, repeated
  checkpoint_not_found: boolean;  // field 3
  workspace_file_chunks: WorkspaceFileChunk[];  // field 4, repeated
  incorporated_external_sources: IncorporatedExternalSource[];  // field 5, repeated
  nodes: ChatResultNode[];  // field 6, repeated
  stop_reason?: ChatStopReason;  // field 7, proto3 optional, oneof
  summarize_and_retry?: boolean;  // field 8, proto3 optional, oneof
}

export interface Exchange {
  request_message: string;  // field 1
  response_text?: string;  // field 2, proto3 optional, oneof
  request_id?: string;  // field 3, proto3 optional, oneof
  request_nodes: ChatRequestNode[];  // field 4, repeated
  response_nodes: ChatResultNode[];  // field 5, repeated
}

export interface Blobs {
  checkpoint_id?: string;  // field 1, proto3 optional, oneof
  added_blobs: string[];  // field 2, repeated
  deleted_blobs: string[];  // field 3, repeated
}


export interface FileLocation {
  path: string;  // field 1
  line_start: number;  // field 2
  line_end: number;  // field 3
}

export interface FileRegion {
  path: string;  // field 1
  char_start: number;  // field 2
  char_end: number;  // field 3
}

export interface WorkingDirectoryChange {
  before_path?: string;  // field 1, proto3 optional, oneof
  after_path?: string;  // field 2, proto3 optional, oneof
  change_type: ChangeType;  // field 3
  head_blob_name?: string;  // field 4, proto3 optional, oneof
  indexed_blob_name?: string;  // field 5, proto3 optional, oneof
  current_blob_name?: string;  // field 6, proto3 optional, oneof
}

export interface VCSChange {
  working_directory_changes: WorkingDirectoryChange[];  // field 1, repeated
}

export interface Diagnostic {
  location: FileLocation;  // field 1
  message: string;  // field 2
  severity: DiagnosticSeverity;  // field 3
  current_blob_name?: string;  // field 4, proto3 optional, oneof
  blob_name?: string;  // field 5, proto3 optional, oneof
  char_start?: number;  // field 6, proto3 optional, oneof
  char_end?: number;  // field 7, proto3 optional, oneof
}

export interface CharRange {
  start: number;  // field 1
  stop: number;  // field 2
}

export interface DiffSpan {
  original: CharRange;  // field 1
  updated: CharRange;  // field 2
}

export interface OnboardingSessionEvent {
  event_time_sec: number;  // field 1
  event_time_nsec: number;  // field 2
  event_name: string;  // field 3
}

export interface OnboardingSessionEventBatch {
  events: OnboardingSessionEvent[];  // field 1, repeated
}

export interface OnboardingSessionEventResponse {
}

export interface MemorizeRequest {
  model: string;  // field 1
  t: string;  // field 2
  path: string;  // field 3
  blob_name?: string;  // field 4, proto3 optional, oneof
}

export interface MemorizeResponse {
  mem_object_name: string;  // field 1
}

export interface BatchUploadRequest {
  blobs: UploadBlob[];  // field 1, repeated
}

export interface UploadBlob {
  content: string;  // field 1
  path: string;  // field 2
  blob_name?: string;  // field 3, proto3 optional, oneof
}

export interface BatchUploadResponse {
  blob_names: string[];  // field 1, repeated
}

export interface FindMissingRequest {
  model?: string;  // field 1, proto3 optional, oneof
  mem_object_names: string[];  // field 2, repeated
}

export interface FindMissingResponse {
  unknown_memory_names: string[];  // field 2, repeated
  nonindexed_blob_names: string[];  // field 3, repeated
}

export interface ListChatHistoryRequest {
  conversation_id: string;  // field 1
  start_timestamp?: google.protobuf.Timestamp;  // field 2, proto3 optional, oneof
  end_timestamp?: google.protobuf.Timestamp;  // field 3, proto3 optional, oneof
  exclude_silent?: boolean;  // field 4, proto3 optional, oneof
  limit?: number;  // field 5, proto3 optional, oneof
  exclude_retried_stopped_exchanges?: boolean;  // field 6, proto3 optional, oneof
}

export interface ListChatHistoryResponse {
  chat_history: chat.Exchange[];  // field 1, repeated
}

export interface CountChatHistoryRequest {
  conversation_ids: string[];  // field 1, repeated
  exclude_silent?: boolean;  // field 2, proto3 optional, oneof
  exclude_failed?: boolean;  // field 3, proto3 optional, oneof
}

export interface CountConversationResult {
  conversation_id: string;  // field 1
    /** oneof 
result: exactly one of */
    count?: number;  // field 2, oneof
    error?: string;  // field 3, oneof
}

export interface CountChatHistoryResponse {
  results: CountConversationResult[];  // field 1, repeated
}

export interface ListExternalSourceTypesRequest {
}

export interface ListExternalSourceTypesResponse {
  source_types: ExternalSourceType[];  // field 1, repeated
}

export interface SearchExternalSourcesRequest {
  query: string;  // field 1
  source_types: ExternalSourceType[];  // field 2, repeated
}

export interface SearchExternalSourcesResponse {
  sources: ExternalSource[];  // field 1, repeated
}

export interface ExternalSource {
  id: string;  // field 1
  name: string;  // field 4
  title: string;  // field 2
  source_type: ExternalSourceType;  // field 3
}

export interface GetImplicitExternalSourcesRequest {
  message: string;  // field 1
}

export interface GetImplicitExternalSourcesResponse {
  sources: ExternalSource[];  // field 1, repeated
}

export interface GetModelsRequest {
}

export interface ResolveCompletions {
  client_name?: string;  // field 1, proto3 optional, oneof
  resolutions: CompletionResolution[];  // field 2, repeated
}

export interface CompletionResolution {
  request_id: string;  // field 1
  emit_time_sec: number;  // field 2
  emit_time_nsec: number;  // field 3
  resolve_time_sec: number;  // field 4
  resolve_time_nsec: number;  // field 5
  accepted_idx: number;  // field 6
}

export interface SmartPasteResolution {
  request_id: string;  // field 1
  is_accepted_chunks: boolean[];  // field 2, repeated
  is_accept_all: boolean;  // field 3
  is_reject_all: boolean;  // field 4
  initial_request_time_sec: number;  // field 5
  initial_request_time_nsec: number;  // field 6
  stream_finish_time_sec: number;  // field 7
  stream_finish_time_nsec: number;  // field 8
  apply_time_sec: number;  // field 9
  apply_time_nsec: number;  // field 10
  resolve_time_sec: number;  // field 11
  resolve_time_nsec: number;  // field 12
}

export interface SmartPasteResolutionResponse {
}

export interface ChatInputCompletionResolution {
  request_id: string;  // field 1
  emit_time_sec: number;  // field 2
  emit_time_nsec: number;  // field 3
  resolve_time_sec: number;  // field 4
  resolve_time_nsec: number;  // field 5
  accepted: boolean;  // field 6
}

export interface ChatInputCompletionResolutionResponse {
}

export interface CompletionFeedback {
  request_id: string;  // field 1
  rating: FeedbackRating;  // field 2
  note: string;  // field 3
}

export interface CompletionFeedbackResponse {
}

export interface ChatFeedback {
  request_id: string;  // field 1
  rating: FeedbackRating;  // field 2
  note: string;  // field 3
  mode: chat.ChatMode;  // field 4
}

export interface ChatFeedbackResponse {
}

export interface EditResolution {
  client_name: string;  // field 1
  request_id: string;  // field 2
  emit_time_sec: number;  // field 3
  emit_time_nsec: number;  // field 4
  resolve_time_sec: number;  // field 5
  resolve_time_nsec: number;  // field 6
  is_accepted: boolean;  // field 7
  annotated_text?: string;  // field 8, proto3 optional, oneof
  annotated_instruction?: string;  // field 9, proto3 optional, oneof
}

export interface ResolveEditResponse {
}

export interface PreferenceSample {
  request_ids: string[];  // field 1, repeated
  scores: { [key: string]: number }[];  // field 2, repeated
  feedback: string;  // field 3
}

export interface PreferenceSampleResponse {
}

export interface ReportErrorRequest {
  original_request_id?: string;  // field 1, proto3 optional, oneof
  sanitized_message: string;  // field 2
  stack_trace: string;  // field 3
  diagnostics: { [key: string]: string }[];  // field 4, repeated
}

export interface ReportErrorResponse {
}

export interface ClientMetricsEvent {
  client_metric: string;  // field 1
  value: number;  // field 2
}

export interface ClientMetricsRequest {
  metrics: ClientMetricsEvent[];  // field 1, repeated
}

export interface ClientMetricsResponse {
}

export interface ReportFeatureVectorRequest {
  feature_vector: { [key: number]: string }[];  // field 1, repeated
}

export interface ReportFeatureVectorResponse {
}

export interface ClientCompletionTimelineRequest {
  timelines: ClientCompletionTimeline[];  // field 1, repeated
}

export interface ClientCompletionTimelineResponse {
}

export interface ClientCompletionTimeline {
  request_id: string;  // field 1
  initial_request_time_sec: number;  // field 2
  initial_request_time_nsec: number;  // field 3
  api_start_time_sec: number;  // field 4
  api_start_time_nsec: number;  // field 5
  api_end_time_sec: number;  // field 6
  api_end_time_nsec: number;  // field 7
  emit_time_sec: number;  // field 8
  emit_time_nsec: number;  // field 9
}

export interface SaveChatRequest {
  conversation_id: string;  // field 1
  chat: Exchange[];  // field 2, repeated
  title: string;  // field 3
}

export interface SaveChatResponse {
  uuid: string;  // field 1
  url: string;  // field 2
}

export interface InsertChatHistoryRequest {
  conversation_id: string;  // field 1
  exchanges: chat.ExchangeWithMetadata[];  // field 2, repeated
}

export interface InsertChatHistoryResponse {
  entries: InsertChatHistoryResponse.Entry[];  // field 1, repeated
}
export interface Entry {
  index: number;  // field 1
  status: google.rpc.Status;  // field 2
}

export interface RecordRequestEventsRequest {
  events: request_insight.RequestEvent[];  // field 1, repeated
}

export interface RecordRequestEventsResponse {
}

export interface RecordSessionEventsRequest {
  events: request_insight.SessionEvent[];  // field 1, repeated
}

export interface RecordSessionEventsResponse {
}

export interface RecordPoseidonAnalyticsEventsRequest {
  agent_id: string;  // field 1
  events: request_insight.PoseidonAnalyticsEvent[];  // field 2, repeated
}

export interface RecordPoseidonAnalyticsEventsResponse {
}

export interface AutofixCommand {
  input: string;  // field 1
  output: string;  // field 2
  exit_code?: number;  // field 3, proto3 optional, oneof
}

export interface AutofixCheckRequest {
  command: AutofixCommand;  // field 1
}

export interface AutofixCheckResponse {
  is_code_related: boolean;  // field 1
  contains_failure: boolean;  // field 2
}

export interface UserSteeringExchange {
  request_message: string;  // field 1
  summary: string;  // field 2
  replacements: TextReplacement[];  // field 3, repeated
  request_id: string;  // field 4
}

export interface AutofixPlanRequest {
  command: AutofixCommand;  // field 1
  vcs_change: VCSChange;  // field 2
  blobs: Blobs;  // field 3
  steering_history: UserSteeringExchange[];  // field 4, repeated
}

export interface TextReplacement {
  description: string;  // field 1
  path: string;  // field 2
  text: string;  // field 3
  start_line: number;  // field 4
  end_line: number;  // field 5
  old_text: string;  // field 6
  sequence_id: number;  // field 7
  old_blob_name?: string;  // field 8, proto3 optional, oneof
}

export interface AutofixPlanResponse {
  unknown_blob_names: string[];  // field 1, repeated
  checkpoint_not_found: boolean;  // field 2
  summary?: string;  // field 3, proto3 optional, oneof
  replacements: TextReplacement[];  // field 4, repeated
}

export interface CodebaseRetrievalRequest {
  information_request: string;  // field 1
  dialog: Exchange[];  // field 2, repeated
  blobs: Blobs;  // field 3
  max_output_length: number;  // field 4
  disable_codebase_retrieval: boolean;  // field 5
  enable_commit_retrieval: boolean;  // field 6
  enable_conversation_retrieval: boolean;  // field 7
  bring_your_own_key?: chat.BringYourOwnKey;  // field 8, proto3 optional, oneof
  conversation_id?: string;  // field 9, proto3 optional, oneof
  parent_conversation_id?: string;  // field 10, proto3 optional, oneof
  root_conversation_id?: string;  // field 11, proto3 optional, oneof
  turn_id?: string;  // field 12, proto3 optional, oneof
}

export interface CodebaseRetrievalResponse {
  formatted_retrieval: string;  // field 1
  codebase_retrieval_elapsed_ms: number;  // field 2
  conversation_retrieval_elapsed_ms: number;  // field 3
  conversation_initial_retrieval_ms: number;  // field 4
  conversation_query_rewriting_ms: number;  // field 5
  conversation_followup_retrieval_ms: number;  // field 6
  blob_name_lookup_ms: number;  // field 7
  codebase_chunks_retrieved: number;  // field 8
  conversation_chunks_initial: number;  // field 9
  conversation_queries_generated: number;  // field 10
  conversation_chunks_followup: number;  // field 11
  conversation_chunks_combined: number;  // field 12
  codebase_result_len_pre_truncation: number;  // field 13
  codebase_result_len: number;  // field 14
  conversation_result_len_pre_truncation: number;  // field 15
  conversation_result_len: number;  // field 16
  combined_result_len: number;  // field 17
  total_budget: number;  // field 18
  codebase_budget: number;  // field 19
  conversation_budget: number;  // field 20
  codebase_truncated: boolean;  // field 21
  conversation_truncated: boolean;  // field 22
  final_truncated: boolean;  // field 23
}

export interface CodebaseRetrievalRawRequest {
  queries: RawRetrievalQuery[];  // field 1, repeated
  blobs: Blobs;  // field 2
  max_chunks: number;  // field 3
  max_output_length: number;  // field 4
  user_guided_blobs: string[];  // field 5, repeated
  external_source_ids: string[];  // field 6, repeated
  disable_auto_external_sources: boolean;  // field 7
  path: string;  // field 8
  prefix: string;  // field 9
  suffix: string;  // field 10
  selected_code: string;  // field 11
  dialog: Exchange[];  // field 12, repeated
  include_formatted_retrieval: boolean;  // field 13
  include_line_numbers: boolean;  // field 14
  conversation_id?: string;  // field 15, proto3 optional, oneof
  parent_conversation_id?: string;  // field 16, proto3 optional, oneof
  root_conversation_id?: string;  // field 17, proto3 optional, oneof
  turn_id?: string;  // field 18, proto3 optional, oneof
}

export interface RawRetrievalQuery {
  description: string;  // field 1
  path: string;  // field 2
  contains_string: string;  // field 3
  max_chunks: number;  // field 4
}

export interface CodebaseRetrievalRawResponse {
  chunks: RawRetrievedChunk[];  // field 1, repeated
  formatted_retrieval: string;  // field 2
  unknown_blob_names: string[];  // field 3, repeated
  checkpoint_not_found: boolean;  // field 4
}

export interface RawRetrievedChunk {
  text: string;  // field 1
  path: string;  // field 2
  char_start: number;  // field 3
  char_end: number;  // field 4
  line_start: number;  // field 5
  length_in_lines: number;  // field 6
  blob_name: string;  // field 7
  score: number;  // field 8
  origin: string;  // field 9
  matched_string: string;  // field 10
  external_source_id: string;  // field 11
  external_source_name: string;  // field 12
}

export interface EditFileRequest {
  file_path: string;  // field 1
  edit_summary: string;  // field 2
  detailed_edit_description: string;  // field 3
  file_contents: string;  // field 4
}

export interface EditFileResponse {
  modified_file_contents: string;  // field 1
  is_error: boolean;  // field 2
}

export interface RemoteToolIdList {
  tool_ids: RemoteToolId[];  // field 1, repeated
}

export interface ListRemoteToolsRequest {
  tool_id_list?: RemoteToolIdList;  // field 1, proto3 optional, oneof
}

export interface ListRemoteToolsResponseMessage {
  tool_definition: ToolDefinition;  // field 1
  remote_tool_id: RemoteToolId;  // field 2
  availability_status: ToolAvailabilityStatus;  // field 3
  tool_safety: ToolSafety;  // field 4
  oauth_url: string;  // field 5
}

export interface ListRemoteToolsResponse {
  tools: ListRemoteToolsResponseMessage[];  // field 1, repeated
}

export interface AtlassianToolExtraInput {
  server_url: string;  // field 1
  personal_api_token: string;  // field 2
  username: string;  // field 3
}

export interface NotionToolExtraInput {
  api_token: string;  // field 1
}

export interface LinearToolExtraInput {
  api_token: string;  // field 1
}

export interface GitHubToolExtraInput {
  api_token: string;  // field 1
}

export interface RunRemoteToolRequest {
  tool_name: string;  // field 1
  tool_input_json: string;  // field 2
  tool_id?: RemoteToolId;  // field 3, proto3 optional, oneof
    /** oneof 
extra_tool_input: exactly one of */
    atlassian_tool_extra_input?: AtlassianToolExtraInput;  // field 4, oneof
    notion_tool_extra_input?: NotionToolExtraInput;  // field 5, oneof
    linear_tool_extra_input?: LinearToolExtraInput;  // field 6, oneof
    github_tool_extra_input?: GitHubToolExtraInput;  // field 7, oneof
}

export interface RunRemoteToolResponse {
  tool_output: string;  // field 1
  tool_result_message: string;  // field 2
  is_error: boolean;  // field 3
  status: RemoteToolResponseStatus;  // field 4
  compressed_full_output?: string;  // field 5, proto3 optional, oneof
  full_output_size?: number;  // field 6, proto3 optional, oneof
  content_nodes: ToolResultContentNode[];  // field 7, repeated
}

export interface CheckToolSafetyRequest {
  tool_id: RemoteToolId;  // field 1
  tool_input_json: string;  // field 2
}

export interface CheckToolSafetyResponse {
  is_safe: boolean;  // field 1
}

export interface RevokeToolAccessRequest {
  tool_id: RemoteToolId;  // field 1
}

export interface RevokeToolAccessResponse {
  status: RevokeToolAccessStatus;  // field 1
}

export interface TestToolConnectionRequest {
  tool_id: RemoteToolId;  // field 1
}

export interface TestToolConnectionResponse {
  status: TestToolConnectionStatus;  // field 1
}

export interface AgentWorkspaceReportStatusRequest {
  remote_agent_id: string;  // field 1
  status: RemoteAgentStatus;  // field 2
  has_active_ssh_connection?: boolean;  // field 3, proto3 optional, oneof
}

export interface AgentWorkspaceReportStatusResponse {
}

export interface AgentWorkspaceReportChatHistoryRequest {
  remote_agent_id: string;  // field 1
  chat_history: RemoteAgentExchange[];  // field 2, repeated
}

export interface AgentWorkspaceReportChatHistoryResponse {
}

export interface AgentWorkspacePollUpdateRequest {
  remote_agent_id: string;  // field 1
  last_processed_sequence_id: number;  // field 2
}

export interface AgentWorkspaceInterrupt {
}

export interface AgentWorkspaceChatRequest {
  request_details: RemoteAgentChatRequestDetails;  // field 1
}

export interface AgentWorkspaceUpdate {
  sequence_id: number;  // field 1
    /** oneof 
update: exactly one of */
    interrupt?: AgentWorkspaceInterrupt;  // field 2, oneof
    chat_request?: AgentWorkspaceChatRequest;  // field 3, oneof
}

export interface AgentWorkspacePollUpdateResponse {
  updates: AgentWorkspaceUpdate[];  // field 1, repeated
}

export interface AgentWorkspaceReportSetupLogsRequest {
  remote_agent_id: string;  // field 1
  workspace_setup_status: RemoteWorkspaceSetupStatus;  // field 3
}

export interface AgentWorkspaceReportSetupLogsResponse {
}

export interface AgentWorkspaceStreamRequest {
  remote_agent_id: string;  // field 1
  last_processed_sequence_id: number;  // field 2
}

export interface AgentWorkspaceStreamUpdate {
  type: AgentWorkspaceUpdateType;  // field 1
  sequence_id: number;  // field 2
  interrupt?: AgentWorkspaceInterrupt;  // field 3, proto3 optional, oneof
  chat_request?: AgentWorkspaceChatRequest;  // field 4, proto3 optional, oneof
}

export interface AgentWorkspaceStreamResponse {
  updates: AgentWorkspaceStreamUpdate[];  // field 1, repeated
}

export interface AgentWorkspaceReportLastSequenceIdRequest {
  remote_agent_id: string;  // field 1
  last_processed_sequence_id: number;  // field 2
}

export interface AgentWorkspaceReportLastSequenceIdResponse {
}

export interface AgentWorkspaceGetLastSequenceIdRequest {
  remote_agent_id: string;  // field 1
}

export interface AgentWorkspaceGetLastSequenceIdResponse {
  last_processed_sequence_id: number;  // field 1
}

export interface RemoteAgentWorkspaceLogsRequest {
  remote_agent_id: string;  // field 1
  last_processed_step?: number;  // field 2, proto3 optional, oneof
  last_processed_sequence_id?: number;  // field 3, proto3 optional, oneof
}

export interface RemoteAgentWorkspaceLogsResponse {
  remote_agent_id: string;  // field 1
  workspace_setup_status: RemoteWorkspaceSetupStatus;  // field 3
}

export interface GithubRepo {
  owner: string;  // field 1
  name: string;  // field 2
  html_url?: string;  // field 3, proto3 optional, oneof
  created_at?: string;  // field 4, proto3 optional, oneof
  updated_at?: string;  // field 5, proto3 optional, oneof
  default_branch?: string;  // field 6, proto3 optional, oneof
}

export interface ListGithubReposForAuthenticatedUserRequest {
  page?: number;  // field 1, proto3 optional, oneof
}

export interface ListGithubReposForAuthenticatedUserResponse {
  repos: GithubRepo[];  // field 1, repeated
  has_next_page: boolean;  // field 2
  next_page: number;  // field 3
}

export interface ListGithubRepoBranchesRequest {
  repo: GithubRepo;  // field 1
  page?: number;  // field 2, proto3 optional, oneof
}

export interface GithubBranchCommit {
  sha: string;  // field 1
  url: string;  // field 2
}

export interface GithubBranch {
  name: string;  // field 1
  commit: GithubBranchCommit;  // field 2
  protected: boolean;  // field 3
}

export interface ListGithubRepoBranchesResponse {
  branches: GithubBranch[];  // field 1, repeated
  has_next_page: boolean;  // field 2
  next_page: number;  // field 3
}

export interface GetGithubRepoRequest {
  repo: GithubRepo;  // field 1
}

export interface GetGithubRepoResponse {
  repo: GithubRepo;  // field 1
}

export interface GithubUser {
  login: string;  // field 1
  avatar_url: string;  // field 2
  html_url: string;  // field 3
}

export interface GithubPullRequest {
  number: number;  // field 1
  title: string;  // field 2
  body: string;  // field 3
  state: string;  // field 4
  html_url: string;  // field 5
  created_at: string;  // field 6
  updated_at: string;  // field 7
  merged_at: string;  // field 8
  closed_at: string;  // field 9
  user: GithubUser;  // field 10
  head_ref: string;  // field 11
  base_ref: string;  // field 12
  head_sha: string;  // field 13
  base_sha: string;  // field 14
  merged: boolean;  // field 15
  draft: boolean;  // field 16
  comments: number;  // field 17
  commits: number;  // field 18
  additions: number;  // field 19
  deletions: number;  // field 20
  changed_files: number;  // field 21
}

export interface GithubPullRequestFileEntry {
  filename: string;  // field 1
  status: string;  // field 2
  additions: number;  // field 3
  deletions: number;  // field 4
  sha: string;  // field 5
  patch?: string;  // field 6, proto3 optional, oneof
}

export interface ListPullRequestFilesRequest {
  repository: string;  // field 1
  pr_number: number;  // field 2
  page?: number;  // field 3, proto3 optional, oneof
  per_page?: number;  // field 4, proto3 optional, oneof
  include_patch?: boolean;  // field 5, proto3 optional, oneof
  max_patch_bytes?: number;  // field 6, proto3 optional, oneof
  include_total_changed_files?: boolean;  // field 7, proto3 optional, oneof
}

export interface ListPullRequestFilesResponse {
  files: GithubPullRequestFileEntry[];  // field 1, repeated
  has_more: boolean;  // field 2
  next_page?: number;  // field 3, proto3 optional, oneof
  total_changed_files?: number;  // field 4, proto3 optional, oneof
}

export interface CreatePullRequestRequest {
  repo: GithubRepo;  // field 1
  title: string;  // field 2
  body: string;  // field 3
  head: string;  // field 4
  base: string;  // field 5
  draft: boolean;  // field 6
}

export interface CreatePullRequestResponse {
  pull_request: GithubPullRequest;  // field 1
}

export interface IsUserGithubConfiguredRequest {
}

export interface IsUserGithubConfiguredResponse {
  is_configured: boolean;  // field 1
  oauth_url: string;  // field 2
  configured_but_needs_update: boolean;  // field 3
  updated_scopes: string;  // field 4
}

export interface IndexedCommitInfo {
  commit_sha: string;  // field 1
  commit_time: string;  // field 2
}

export interface RegisterIndexedCommitBlobsetRequest {
  commit: IndexedCommitInfo;  // field 1
  blobs: Blobs;  // field 2
}

export interface RegisterIndexedCommitBlobsetResponse {
  created: boolean;  // field 1
}

export interface GetLatestIndexedCommitBlobsetRequest {
  commit_shas: string[];  // field 1, repeated
}

export interface IndexedCommitFileInfo {
  file_path: string;  // field 1
  blob_name: string;  // field 2
}

export interface GetLatestIndexedCommitBlobsetResponse {
  commit_sha: string;  // field 1
  file_infos: IndexedCommitFileInfo[];  // field 2, repeated
  baseline_checkpoint_id: string;  // field 3
}

export interface GetSubscriptionInfoRequest {
}

export interface GetSubscriptionInfoResponse {
    /** oneof 
subscription: exactly one of */
    enterprise?: EnterpriseSubscription;  // field 1, oneof
    active_subscription?: ActiveSubscription;  // field 2, oneof
    inactive_subscription?: InactiveSubscription;  // field 3, oneof
  feature_gating_info: FeatureGatingInfo;  // field 4
}

export interface GetSubscriptionBannerRequest {
}

export interface GetSubscriptionBannerResponse {
  banner: BannerInformation;  // field 1
}

export interface FeatureGatingInfo {
  feature_controls: FeatureControl[];  // field 1, repeated
}

export interface FeatureControl {
  feature_types: FeatureControl.FeatureType[];  // field 1, repeated
  state: FeatureControl.FeatureState;  // field 2
  disabled_reason: FeatureControl.FeatureDisabledReason;  // field 3
  end_date: google.protobuf.Timestamp;  // field 4
  display_info: FeatureControlDisplayInfo;  // field 5
}
export enum FeatureType {
  UNKNOWN = 0,
  ALL_FEATURES = 1,
  CHAT = 2,
  AGENT = 3,
  REMOTE_AGENT = 4,
  CLI_AGENT = 5,
  ORIENTATION = 7,
  CODE_REVIEW = 9,
  CHAT_STREAM_CREDIT_CONSUMPTION = 21,
  CONTEXT_ENGINE = 22,
  POSEIDON = 25,
  INDEXING_INFRA = 28,
}

export enum FeatureState {
  STATE_UNKNOWN = 0,
  ENABLED = 1,
  DISABLED = 2,
}

export enum FeatureDisabledReason {
  REASON_UNKNOWN = 0,
  INACTIVE_SUBSCRIPTION = 1,
  USAGE_BALANCE_DEPLETED = 2,
  NOT_INCLUDED_IN_PLAN = 3,
  QUOTA_EXCEEDED = 4,
}


export interface BannerButton {
  title: string;  // field 1
  url: string;  // field 2
}

export interface BannerInformation {
  message: string;  // field 1
  button?: BannerButton;  // field 2, proto3 optional, oneof
  banner_type: BannerInformation.BannerType;  // field 3
  display_style: BannerInformation.BannerDisplayStyle;  // field 4
}
export enum BannerType {
  BANNER_TYPE_UNKNOWN = 0,
  URL_LINK = 1,
  USAGE_BALANCE_DEPLETED = 2,
  USAGE_BALANCE_LOW = 3,
  REQUIRE_PAYMENT_FOR_TRIAL = 4,
}

export enum BannerDisplayStyle {
  BANNER_DISPLAY_STYLE_UNKNOWN = 0,
  INFO = 1,
  PROMOTION = 2,
  WARNING = 3,
  ALERT = 4,
}


export interface FeatureControlDisplayInfo {
  banner: BannerInformation;  // field 2
}

export interface EnterpriseSubscription {
}

export interface ActiveSubscription {
  end_date: google.protobuf.Timestamp;  // field 1
  usage_balance_depleted: boolean;  // field 2
}

export interface InactiveSubscription {
}

export interface RevokeCurrentUserTokensRequest {
}

export interface RevokeCurrentUserTokensResponse {
  tokens_deleted: number;  // field 1
}

export interface ActionItem {
  title: string;  // field 1
  url?: string;  // field 2, proto3 optional, oneof
}

export interface Notification {
  level: NotificationLevel;  // field 1
  message: string;  // field 2
  action_items: ActionItem[];  // field 3, repeated
  notification_id: string;  // field 6
  display_type: NotificationDisplayType;  // field 7
}

export interface ReadNotificationsRequest {
}

export interface ReadNotificationsResponse {
  notifications: Notification[];  // field 1, repeated
}

export interface MarkNotificationAsReadRequest {
  notification_id: string;  // field 1
  action_item_title?: string;  // field 2, proto3 optional, oneof
}

export interface MarkNotificationAsReadResponse {
}

export interface UserSecret {
  name: string;  // field 1
  value: string;  // field 2
  tags: { [key: string]: string }[];  // field 3, repeated
  created_at: google.protobuf.Timestamp;  // field 4
  updated_at: google.protobuf.Timestamp;  // field 5
  description: string;  // field 6
  version: string;  // field 7
  value_size_bytes: number;  // field 8
  scope: SecretScope;  // field 9
  space_id?: string;  // field 10, proto3 optional, oneof
}

export interface UpsertUserSecretRequest {
  name: string;  // field 1
  value: string;  // field 2
  tags: { [key: string]: string }[];  // field 3, repeated
  description: string;  // field 4
  expected_version: string;  // field 5
  max_value_size_bytes: number;  // field 6
  scope: SecretScope;  // field 7
  space_id?: string;  // field 8, proto3 optional, oneof
}

export interface UpsertUserSecretResponse {
  secret: UserSecret;  // field 1
}

export interface GetUserSecretRequest {
  name: string;  // field 1
  scope: SecretScope;  // field 2
  include_values?: boolean;  // field 3, proto3 optional, oneof
}

export interface GetUserSecretResponse {
  secret: UserSecret;  // field 1
}

export interface ListUserSecretsRequest {
  name_pattern: string;  // field 1
  tag_filters: TagFilter[];  // field 2, repeated
  include_values: boolean;  // field 3
  page_size: number;  // field 4
  page_token: string;  // field 5
  scope: SecretScope;  // field 6
  space_id?: string;  // field 7, proto3 optional, oneof
}

export interface ListUserSecretsResponse {
  secrets: UserSecret[];  // field 1, repeated
  next_page_token: string;  // field 2
  total_count: number;  // field 3
}

export interface TagFilter {
  key: string;  // field 1
  values: string[];  // field 2, repeated
  match_any: boolean;  // field 3
  invert: boolean;  // field 4
}

export interface DeleteUserSecretRequest {
  name: string;  // field 1
  expected_version: string;  // field 2
  scope: SecretScope;  // field 3
}

export interface DeleteUserSecretResponse {
  deleted: boolean;  // field 1
}

export interface GetUserSecretsRequest {
  names: string[];  // field 1, repeated
  scope: SecretScope;  // field 2
}

export interface GetUserSecretsResponse {
  secrets: UserSecret[];  // field 1, repeated
}

export interface MigrateUserSecretScopeRequest {
  name: string;  // field 1
  source_scope: SecretScope;  // field 2
  target_scope: SecretScope;  // field 3
  delete_source: boolean;  // field 4
}

export interface MigrateUserSecretScopeResponse {
  secret: UserSecret;  // field 1
  source_deleted: boolean;  // field 2
}

export interface TenantSecret {
  name: string;  // field 1
  value: string;  // field 2
  tags: { [key: string]: string }[];  // field 3, repeated
  created_at: google.protobuf.Timestamp;  // field 4
  updated_at: google.protobuf.Timestamp;  // field 5
  description: string;  // field 6
  version: string;  // field 7
  value_size_bytes: number;  // field 8
  created_by: string;  // field 9
}

export interface GetTenantSecretRequest {
  name: string;  // field 1
  include_values?: boolean;  // field 2, proto3 optional, oneof
}

export interface GetTenantSecretResponse {
  secret: TenantSecret;  // field 1
}

export interface GetTenantSecretsRequest {
  names: string[];  // field 1, repeated
}

export interface GetTenantSecretsResponse {
  secrets: TenantSecret[];  // field 1, repeated
}

export interface UpsertTenantSecretRequest {
  name: string;  // field 1
  value: string;  // field 2
  tags: { [key: string]: string }[];  // field 3, repeated
  description: string;  // field 4
  expected_version: string;  // field 5
  max_value_size_bytes: number;  // field 6
}

export interface UpsertTenantSecretResponse {
  secret: TenantSecret;  // field 1
}

export interface ListTenantSecretsRequest {
  name_pattern: string;  // field 1
  tag_filters: TagFilter[];  // field 2, repeated
  include_values: boolean;  // field 3
  page_size: number;  // field 4
  page_token: string;  // field 5
}

export interface ListTenantSecretsResponse {
  secrets: TenantSecret[];  // field 1, repeated
  next_page_token: string;  // field 2
  total_count: number;  // field 3
}

export interface DeleteTenantSecretRequest {
  name: string;  // field 1
  expected_version: string;  // field 2
}

export interface DeleteTenantSecretResponse {
  deleted: boolean;  // field 1
}

export interface GetTenantToolPermissionsRequest {
}

export interface GetTenantToolPermissionsResponse {
  tool_permissions_settings: ToolPermissionsSettings;  // field 1
}

export interface ToolPermissionsSettings {
  rules: ToolPermissionRule[];  // field 1, repeated
}

export interface ToolPermissionRule {
  tool_name: string;  // field 1
    /** oneof 

permission: exactly one of */
    simple_permission?: SimplePermission;  // field 2, oneof
    webhook_policy?: WebhookPolicy;  // field 3, oneof
    script_policy?: ScriptPolicy;  // field 4, oneof
  event_type: string;  // field 5
  shell_input_regex: string;  // field 6
}

export interface SimplePermission {
  type: string;  // field 1
}

export interface WebhookPolicy {
  webhook_url: string;  // field 1
}

export interface ScriptPolicy {
  script: string;  // field 1
}

export interface CreateWorkspaceRequest {
  name: string;  // field 1
}

export interface CreateWorkspaceResponse {
  workspace_id: string;  // field 1
}

export interface ListWorkspacesRequest {
}

export interface WorkspaceInfo {
  workspace_id: string;  // field 1
  name: string;  // field 2
  created_at?: google.protobuf.Timestamp;  // field 3, proto3 optional, oneof
  updated_at?: google.protobuf.Timestamp;  // field 4, proto3 optional, oneof
}

export interface ListWorkspacesResponse {
  workspaces: WorkspaceInfo[];  // field 1, repeated
}

export interface UpdateWorkspaceRequest {
  workspace_id: string;  // field 1
  name: string;  // field 2
}

export interface UpdateWorkspaceResponse {
  workspace: WorkspaceInfo;  // field 1
}

export interface ConversationInfo {
  conversation_id: string;  // field 1
  workspace_id: string;  // field 2
  title: string;  // field 3
  is_pinned: boolean;  // field 4
  type: ConversationType;  // field 5
  created_at?: google.protobuf.Timestamp;  // field 6, proto3 optional, oneof
  updated_at?: google.protobuf.Timestamp;  // field 7, proto3 optional, oneof
  forked_from_conversation_id?: string;  // field 8, proto3 optional, oneof
  forked_from_exchange_id?: string;  // field 9, proto3 optional, oneof
}

export interface CreateConversationRequest {
  workspace_id: string;  // field 1
  title: string;  // field 2
  is_pinned: boolean;  // field 3
  type: ConversationType;  // field 4
  conversation_id?: string;  // field 5, proto3 optional, oneof
  forked_from_conversation_id?: string;  // field 6, proto3 optional, oneof
  forked_from_exchange_id?: string;  // field 7, proto3 optional, oneof
}

export interface CreateConversationResponse {
  conversation_id: string;  // field 1
}

export interface UpdateConversationRequest {
  workspace_id: string;  // field 1
  conversation_id: string;  // field 2
  title?: string;  // field 3, proto3 optional, oneof
  is_pinned?: boolean;  // field 4, proto3 optional, oneof
}

export interface UpdateConversationResponse {
  conversation: ConversationInfo;  // field 1
}

export interface GetConversationRequest {
  workspace_id: string;  // field 1
  conversation_id: string;  // field 2
}

export interface GetConversationResponse {
  conversation: ConversationInfo;  // field 1
}

export interface ListConversationsRequest {
  workspace_id: string;  // field 1
}

export interface ListConversationsResponse {
  conversations: ConversationInfo[];  // field 1, repeated
}

export interface DeleteConversationRequest {
  workspace_id: string;  // field 1
  conversation_id: string;  // field 2
}

export interface DeleteConversationResponse {
}

export interface ContextCanvas {
  canvas_id: string;  // field 1
  name: string;  // field 2
  description: string;  // field 3
}

export interface ListCanvasesRequest {
  page_size?: number;  // field 1, proto3 optional, oneof
  page_token?: string;  // field 2, proto3 optional, oneof
}

export interface ListCanvasesResponse {
  canvases: ContextCanvas[];  // field 1, repeated
  next_page_token: string;  // field 2
}

export interface AgentPersona {
  id: string;  // field 1
  description: string;  // field 2
  scope: AgentPersonaScope;  // field 3
  required_capabilities: AgentCapabilityReference[];  // field 4, repeated
}

export interface ListAgentPersonasRequest {
}

export interface ListAgentPersonasResponse {
  agent_personas: AgentPersona[];  // field 1, repeated
}

export interface GetAgentPersonaRequest {
  id: string;  // field 1
}

export interface GetAgentPersonaResponse {
  agent_persona: AgentPersona;  // field 1
}

export interface AgentCapability {
  name: string;  // field 1
  description: string;  // field 2
  scope: AgentCapabilityScope;  // field 3
  native_tools: AgentCapabilityToolDefinition[];  // field 4, repeated
  mcp_servers: AgentCapabilityMCPServer[];  // field 5, repeated
}

export interface AgentCapabilityToolDefinition {
  tool_name: string;  // field 1
}

export interface AgentCapabilityMCPServer {
  server_name: string;  // field 1
  server_url: string;  // field 2
  required_credential_key: string;  // field 3
}

export interface AgentCapabilityReference {
  capability_name: string;  // field 1
  allowed_tools: string[];  // field 2, repeated
  blocked_tools: string[];  // field 3, repeated
}

export interface ListAgentCapabilitiesRequest {
}

export interface ListAgentCapabilitiesResponse {
  agent_capabilities: AgentCapability[];  // field 1, repeated
}

export interface CloudAgent {
  agent_id: string;  // field 1
  agent_name: string;  // field 2
  capabilities: CloudAgentCapability[];  // field 3, repeated
  status: CloudAgentStatus;  // field 4
  created_at: google.protobuf.Timestamp;  // field 5
  updated_at: google.protobuf.Timestamp;  // field 6
  workflow_id: string;  // field 7
  message_count: number;  // field 8
  expert_id: string;  // field 9
  execution_environment: string;  // field 10
  archived: boolean;  // field 11
  space_id: string;  // field 12
  environment_id: string;  // field 13
  daemon_id: string;  // field 14
  daemon_pool_id: string;  // field 15
  resident_id: string;  // field 16
  vm_status: string;  // field 17
  vm_error_message: string;  // field 18
  vm_error_details: CloudAgentVmErrorDetails;  // field 19
  parent_agent_id: string;  // field 20
}

export interface CloudAgentVmErrorDetails {
  summary: string;  // field 1
  hint: string;  // field 2
  raw_error: string;  // field 3
  build_log: string;  // field 4
  build_id: string;  // field 5
}

export interface CloudAgentSessionConfig {
  agent_loop_type: CloudAgentLoopType;  // field 1
  model?: string;  // field 2, proto3 optional, oneof
}

export interface CloudAgentsCreateAgentRequest {
  agent_name: string;  // field 1
  capabilities: CloudAgentCapability[];  // field 2, repeated
  initial_message?: string;  // field 3, proto3 optional, oneof
  session_config?: CloudAgentSessionConfig;  // field 4, proto3 optional, oneof
  idempotency_key?: string;  // field 5, proto3 optional, oneof
  space_id: string;  // field 6
}

export interface CloudAgentsCreateAgentResponse {
  agent: CloudAgent;  // field 1
}

export interface CloudAgentsGetAgentRequest {
  agent_id: string;  // field 1
}

export interface CloudAgentsGetAgentResponse {
  agent: CloudAgent;  // field 1
}

export interface CloudAgentsUpdateSessionConfigRequest {
  agent_id: string;  // field 1
  session_config: CloudAgentSessionConfig;  // field 2
}

export interface CloudAgentsUpdateSessionConfigResponse {
  agent: CloudAgent;  // field 1
}

export interface CloudAgentsSendMessageRequest {
  agent_id: string;  // field 1
  message: string;  // field 2
  idempotency_key?: string;  // field 3, proto3 optional, oneof
}

export interface CloudAgentsSendMessageResponse {
  agent: CloudAgent;  // field 1
  queued: boolean;  // field 2
  request_id: string;  // field 3
}

export interface CloudAgentsMessage {
  id: string;  // field 1
  role: string;  // field 2
  content: CloudAgentsContentBlock[];  // field 3, repeated
  created_at: google.protobuf.Timestamp;  // field 4
  metadata?: CloudAgentsMessageMetadata;  // field 5, proto3 optional, oneof
}

export interface CloudAgentsContentBlock {
    /** oneof 
block: exactly one of */
    text?: CloudAgentsTextBlock;  // field 1, oneof
    tool_use?: CloudAgentsToolUseBlock;  // field 2, oneof
    tool_result?: CloudAgentsToolResultBlock;  // field 3, oneof
    thinking?: CloudAgentsThinkingBlock;  // field 4, oneof
    external_event?: CloudAgentsExternalEventBlock;  // field 5, oneof
}

export interface CloudAgentsTextBlock {
  text: string;  // field 1
}

export interface CloudAgentsToolUseBlock {
  id: string;  // field 1
  name: string;  // field 2
  input: string;  // field 3
}

export interface CloudAgentsToolResultBlock {
  tool_use_id: string;  // field 1
  content: string;  // field 2
  is_error?: boolean;  // field 3, proto3 optional, oneof
}

export interface CloudAgentsThinkingBlock {
  content: string;  // field 1
}

export interface CloudAgentsExternalEventBlock {
  source: string;  // field 1
  event_type: string;  // field 2
  summary: string;  // field 3
  details: string;  // field 4
  subscription_id?: string;  // field 5, proto3 optional, oneof
}

export interface CloudAgentsMessageMetadata {
  request_id?: string;  // field 1, proto3 optional, oneof
  stop_reason?: string;  // field 2, proto3 optional, oneof
  model?: string;  // field 3, proto3 optional, oneof
  token_usage?: CloudAgentsTokenUsage;  // field 4, proto3 optional, oneof
  turn_request_id?: string;  // field 5, proto3 optional, oneof
  is_partial?: boolean;  // field 6, proto3 optional, oneof
  is_final?: boolean;  // field 7, proto3 optional, oneof
  persisted_through_event_seq?: number;  // field 8, proto3 optional, oneof
  subscription_id?: string;  // field 9, proto3 optional, oneof
  sender_user_id?: string;  // field 10, proto3 optional, oneof
  billing_metadata: CloudAgentsMessageBillingMetadata[];  // field 11, repeated
}

export interface CloudAgentsMessageBillingMetadata {
  transaction_id: string;  // field 1
  credits_consumed: number;  // field 2
  cost_usd: string;  // field 3
  usage_unit: UsageUnit;  // field 4
  effective_model_name?: string;  // field 5, proto3 optional, oneof
}

export interface CloudAgentsTokenUsage {
  input_tokens: number;  // field 1
  output_tokens: number;  // field 2
  cache_read_input_tokens: number;  // field 3
  cache_creation_input_tokens: number;  // field 4
  system_prompt_tokens: number;  // field 5
  chat_history_tokens: number;  // field 6
  current_message_tokens: number;  // field 7
  max_context_tokens: number;  // field 8
  tool_definitions_tokens: number;  // field 9
  tool_result_tokens: number;  // field 10
  assistant_response_tokens: number;  // field 11
  max_output_tokens: number;  // field 12
}

export interface CloudAgentsGetMessagesRequest {
  agent_id: string;  // field 1
  after_message_id?: string;  // field 2, proto3 optional, oneof
  limit?: number;  // field 3, proto3 optional, oneof
  after_timestamp?: google.protobuf.Timestamp;  // field 4, proto3 optional, oneof
  before_timestamp?: google.protobuf.Timestamp;  // field 5, proto3 optional, oneof
}

export interface CloudAgentsGetMessagesResponse {
  messages: CloudAgentsMessage[];  // field 1, repeated
  has_next: boolean;  // field 2
  first_message_id?: string;  // field 3, proto3 optional, oneof
  last_message_id?: string;  // field 4, proto3 optional, oneof
  agent_status: CloudAgentStatus;  // field 5
  pending_messages: CloudAgentsQueuedMessage[];  // field 6, repeated
  queue_paused: boolean;  // field 7
  has_newer: boolean;  // field 8
  oldest_timestamp?: google.protobuf.Timestamp;  // field 9, proto3 optional, oneof
  newest_timestamp?: google.protobuf.Timestamp;  // field 10, proto3 optional, oneof
}

export interface CloudAgentsQueuedMessage {
  event_id: string;  // field 1
  received_at: google.protobuf.Timestamp;  // field 2
  content: string;  // field 3
}

export interface CloudAgentsGetMessagesStreamRequest {
  agent_id: string;  // field 1
  after_message_id?: string;  // field 2, proto3 optional, oneof
}

export interface CloudAgentsGetMessagesStreamResponse {
  agent_id: string;  // field 1
  messages: CloudAgentsMessage[];  // field 2, repeated
  pending_message_count: number;  // field 3
  latest_message_id?: string;  // field 4, proto3 optional, oneof
  stream_timeout: boolean;  // field 5
}

export interface CloudAgentsRenameAgentRequest {
  agent_id: string;  // field 1
  new_name: string;  // field 2
}

export interface CloudAgentsRenameAgentResponse {
  agent: CloudAgent;  // field 1
}

export interface CloudAgentsDeleteAgentRequest {
  agent_id: string;  // field 1
}

export interface CloudAgentsDeleteAgentResponse {
  success: boolean;  // field 1
  agent_id: string;  // field 2
}

export interface CloudAgentsArchiveAgentRequest {
  agent_id: string;  // field 1
}

export interface CloudAgentsArchiveAgentResponse {
  agent_id: string;  // field 1
}

export interface CloudAgentsUnarchiveAgentRequest {
  agent_id: string;  // field 1
}

export interface CloudAgentsUnarchiveAgentResponse {
  agent_id: string;  // field 1
}

export interface CloudAgentsListAgentsRequest {
  search_query: string;  // field 1
  include_archived: boolean;  // field 2
  expert_id: string;  // field 3
  created_after: google.protobuf.Timestamp;  // field 4
  created_before: google.protobuf.Timestamp;  // field 5
  include_shared: boolean;  // field 6
  include_olac_shared: boolean;  // field 7
  limit: number;  // field 8
  page_token: string;  // field 9
  space_id: string;  // field 10
  default_space_only: boolean;  // field 11
  parent_agent_id?: string;  // field 12, proto3 optional, oneof
}

export interface CloudAgentsListAgentsResponse {
  agents: CloudAgent[];  // field 1, repeated
  has_more: boolean;  // field 2
  next_page_token: string;  // field 3
}

export interface CloudAgentsBatchGetMessageCountsRequest {
  agent_ids: string[];  // field 1, repeated
}

export interface CloudAgentsBatchGetMessageCountsResponse {
  counts_by_agent_id: { [key: string]: number }[];  // field 1, repeated
}

export interface CloudAgentsGitHubProviderParams {
  host: string;  // field 1
}

export interface CloudAgentsGitLabProviderParams {
  host: string;  // field 1
}

export interface CloudAgentsRefreshGitCredentialsRequest {
  capability_instance_id: string;  // field 1
  skip_cache: boolean;  // field 2
    /** oneof 
provider_params: exactly one of */
    github?: CloudAgentsGitHubProviderParams;  // field 3, oneof
    gitlab?: CloudAgentsGitLabProviderParams;  // field 4, oneof
}

export interface CloudAgentsRefreshGitCredentialsResponse {
}

export interface CloudAgentsHandoffToPoseidonRequest {
  task_description: string;  // field 1
  initial_messages: string[];  // field 2, repeated
  expert_id?: string;  // field 3, proto3 optional, oneof
  agent_name?: string;  // field 4, proto3 optional, oneof
  touched_files: string[];  // field 5, repeated
  working_tree_patch?: string;  // field 6, proto3 optional, oneof
  existing_conversation_id?: string;  // field 7, proto3 optional, oneof
}

export interface CloudAgentsHandoffToPoseidonResponse {
  agent_id: string;  // field 1
}

export interface CloudExpertToolConfig {
  tool_name?: string;  // field 1, proto3 optional, oneof
  tool_description?: string;  // field 2, proto3 optional, oneof
  timeout_seconds: number;  // field 3
  allow_async: boolean;  // field 4
}

export interface CloudExpertSessionConfig {
  model?: string;  // field 1, proto3 optional, oneof
  include_default_system_prompt: boolean;  // field 2
  system_prompt: string;  // field 3
  visibility: CloudExpertSessionVisibility;  // field 4
  user_metadata: { [key: string]: string }[];  // field 5, repeated
  auto_cleanup_on_idle: boolean;  // field 6
}

export interface CloudExpertCloneRepository {
  owner: string;  // field 1
  name: string;  // field 2
  branch: string;  // field 3
  host: string;  // field 4
}

export interface CloudExpertMachineResources {
  cpu_cores: number;  // field 1
  memory_mib: number;  // field 2
}

export interface CloudExpertEnvironmentVariable {
  name: string;  // field 1
  value: string;  // field 2
}

export interface CloudExpertEnvironmentVariables {
  variables: CloudExpertEnvironmentVariable[];  // field 1, repeated
}

export interface CloudExpertVMConfig {
  base_image: string;  // field 1
  snapshot_id: string;  // field 2
  cpu_cores: number;  // field 3
  memory_mib: number;  // field 4
  timeout_seconds: number;  // field 5
  idle_timeout_seconds: number;  // field 6
  install_git_credentials: boolean;  // field 7
  install_user_secrets: boolean;  // field 8
  image_source: CloudExpertVMImageSource;  // field 9
  base_image_id: string;  // field 10
  clone_repos: CloudExpertCloneRepository[];  // field 11, repeated
  resources?: CloudExpertMachineResources;  // field 12, proto3 optional, oneof
  base_image_current_version: string;  // field 13
  environment_variables?: CloudExpertEnvironmentVariables;  // field 14, proto3 optional, oneof
}

export interface CloudExpertConfig {
  name: string;  // field 1
  description: string;  // field 2
  initial_messages: string[];  // field 3, repeated
  builtin_capabilities: CloudExpertBuiltinCapability[];  // field 4, repeated
  tool_config?: CloudExpertToolConfig;  // field 6, proto3 optional, oneof
  session_config?: CloudExpertSessionConfig;  // field 7, proto3 optional, oneof
  vm_config?: CloudExpertVMConfig;  // field 8, proto3 optional, oneof
  worker_expert_ids: string[];  // field 9, repeated
  user_instructions: string;  // field 10
  placeholder_text?: string;  // field 16, proto3 optional, oneof
  use_all_experts_as_workers: boolean;  // field 11
  mcp_config_ids: string[];  // field 12, repeated
  has_mcp_config_ids: boolean;  // field 13
  hidden?: boolean;  // field 14, proto3 optional, oneof
  routing_target?: CloudExpertRoutingTarget;  // field 15, proto3 optional, oneof
  tags: { [key: string]: string }[];  // field 17, repeated
  has_tags: boolean;  // field 18
  capability_names: string[];  // field 19, repeated
}

export interface CloudExpertRoutingTarget {
    /** oneof 
target: exactly one of */
    daemon_vm_id?: string;  // field 1, oneof
    pool_id?: string;  // field 2, oneof
}

export interface CloudExpert {
  expert_id: string;  // field 1
  scope: CloudExpertScope;  // field 2
  config: CloudExpertConfig;  // field 3
  user_id: string;  // field 4
  created_at: google.protobuf.Timestamp;  // field 5
  updated_at: google.protobuf.Timestamp;  // field 6
  resource_version: number;  // field 7
  deleted_at: google.protobuf.Timestamp;  // field 8
  effective_role: string;  // field 9
  space_summary: CloudExpertSpaceSummary;  // field 11
}

export interface CloudExpertsCreateExpertRequest {
  scope: CloudExpertScope;  // field 1
  config: CloudExpertConfig;  // field 2
  space_id: string;  // field 4
  capability_source: CloudExpertCapabilitySource;  // field 5
}

export interface CloudExpertsCreateExpertResponse {
  expert: CloudExpert;  // field 1
}

export interface CloudExpertsGetExpertRequest {
  expert_id: string;  // field 1
}

export interface CloudExpertsGetExpertResponse {
  expert: CloudExpert;  // field 1
}

export interface CloudExpertsUpdateExpertRequest {
  expert_id: string;  // field 1
  config?: CloudExpertConfig;  // field 2, proto3 optional, oneof
  expected_resource_version?: number;  // field 3, proto3 optional, oneof
  scope?: CloudExpertScope;  // field 4, proto3 optional, oneof
  space_id?: string;  // field 6, proto3 optional, oneof
  capability_source: CloudExpertCapabilitySource;  // field 7
}

export interface CloudExpertsUpdateExpertResponse {
  expert: CloudExpert;  // field 1
}

export interface CloudExpertsDeleteExpertRequest {
  expert_ids: string[];  // field 1, repeated
}

export interface CloudExpertsDeleteExpertResponse {
  deleted_expert_ids: string[];  // field 1, repeated
  failed_expert_ids: string[];  // field 2, repeated
}

export interface CloudExpertsListExpertsRequest {
  include_deleted: boolean;  // field 1
  space_id: string;  // field 2
  default_space_only: boolean;  // field 3
}

export interface CloudExpertsListExpertsResponse {
  experts: CloudExpert[];  // field 1, repeated
}

export interface CloudExpertsListExpertsWithUsageRequest {
  max_per_section: number;  // field 1
  space_id: string;  // field 2
  default_space_only: boolean;  // field 3
}

export interface CloudExpertWithUsage {
  expert: CloudExpert;  // field 1
  last_used_at: google.protobuf.Timestamp;  // field 2
  weekly_active_users: number;  // field 3
}

export interface CloudExpertsListExpertsWithUsageResponse {
  recently_used: CloudExpertWithUsage[];  // field 1, repeated
  popular: CloudExpertWithUsage[];  // field 2, repeated
  other: CloudExpertWithUsage[];  // field 3, repeated
}

export interface CloudExpertVersionEntry {
  resource_version: number;  // field 1
  config: CloudExpertConfig;  // field 2
  scope: CloudExpertScope;  // field 3
  modified_by: string;  // field 4
  modified_at: string;  // field 5
  change_type: string;  // field 6
}

export interface CloudExpertsListVersionsRequest {
  expert_id: string;  // field 1
  limit: number;  // field 2
}

export interface CloudExpertsListVersionsResponse {
  versions: CloudExpertVersionEntry[];  // field 1, repeated
}

export interface CloudExpertsGetVersionRequest {
  expert_id: string;  // field 1
  resource_version: number;  // field 2
}

export interface CloudExpertsGetVersionResponse {
  version: CloudExpertVersionEntry;  // field 1
}

export interface CloudExpertsRestoreExpertRequest {
  expert_id: string;  // field 1
}

export interface CloudExpertsRestoreExpertResponse {
  expert: CloudExpert;  // field 1
}

export interface CloudExpertsCreateAgentFromExpertRequest {
  expert_id: string;  // field 1
  agent_name?: string;  // field 2, proto3 optional, oneof
  send_initial_messages?: boolean;  // field 3, proto3 optional, oneof
  existing_conversation_id?: string;  // field 4, proto3 optional, oneof
  initial_message?: string;  // field 5, proto3 optional, oneof
  idempotency_key?: string;  // field 6, proto3 optional, oneof
  space_id: string;  // field 7
  routing_target?: CloudExpertRoutingTarget;  // field 8, proto3 optional, oneof
}

export interface CloudExpertsCreateAgentFromExpertResponse {
  agent: CloudAgent;  // field 1
}

export interface CloudResidentConfig {
  name: string;  // field 1
  description: string;  // field 2
  expert_id: string;  // field 3
  initial_message?: string;  // field 4, proto3 optional, oneof
  overrides?: CloudResidentOverrides;  // field 5, proto3 optional, oneof
  run_as_user_id?: string;  // field 6, proto3 optional, oneof
  presence?: CloudResidentPresence;  // field 7, proto3 optional, oneof
  icon: string;  // field 8
  tags: { [key: string]: string }[];  // field 9, repeated
  has_tags: boolean;  // field 10
}

export interface CloudResidentPresence {
  slack: CloudSlackPresence;  // field 1
}

export interface CloudSlackPresence {
  mentionable: boolean;  // field 1
  usergroup_handle: string;  // field 2
  home_channel_id: string;  // field 3
}

export interface CloudResidentPresenceStatus {
  slack: CloudSlackPresenceStatus;  // field 1
}

export interface CloudSlackPresenceStatus {
  subteam_id: string;  // field 1
  last_synced_at: google.protobuf.Timestamp;  // field 2
  error: string;  // field 3
}

export interface CloudResidentOverrides {
  model?: string;  // field 1, proto3 optional, oneof
    /** oneof 
environment: exactly one of */
    vm_config?: CloudResidentEnvVMConfig;  // field 2, oneof
    daemon_vm_id?: string;  // field 3, oneof
    daemon_pool_id?: string;  // field 4, oneof
}

export interface CloudResidentEnvVMConfig {
  base_image_id: string;  // field 1
  resources?: CloudResidentMachineResources;  // field 2, proto3 optional, oneof
}

export interface CloudResidentMachineResources {
  cpu_cores: number;  // field 1
  memory_mib: number;  // field 2
}

export interface CloudResident {
  resident_id: string;  // field 1
  scope: CloudResidentScope;  // field 2
  config: CloudResidentConfig;  // field 3
  user_id: string;  // field 4
  created_at: google.protobuf.Timestamp;  // field 5
  updated_at: google.protobuf.Timestamp;  // field 6
  resource_version: number;  // field 7
  current_agent_id: string;  // field 8
  started_at: google.protobuf.Timestamp;  // field 9
  effective_role: string;  // field 10
  deleted_at: google.protobuf.Timestamp;  // field 11
  presence_status: CloudResidentPresenceStatus;  // field 12
  space_summary: CloudExpertSpaceSummary;  // field 13
}

export interface CloudResidentSessionSummary {
  agent_id: string;  // field 1
  status: string;  // field 2
  started_at: google.protobuf.Timestamp;  // field 3
  ended_at: google.protobuf.Timestamp;  // field 4
}

export interface CloudResidentsCreateResidentRequest {
  scope: CloudResidentScope;  // field 1
  config: CloudResidentConfig;  // field 2
}

export interface CloudResidentsCreateResidentResponse {
  resident: CloudResident;  // field 1
}

export interface CloudResidentsGetResidentRequest {
  resident_id: string;  // field 1
}

export interface CloudResidentsGetResidentResponse {
  resident: CloudResident;  // field 1
}

export interface CloudResidentsUpdateResidentRequest {
  resident_id: string;  // field 1
  config?: CloudResidentConfig;  // field 2, proto3 optional, oneof
  expected_resource_version?: number;  // field 3, proto3 optional, oneof
  scope?: CloudResidentScope;  // field 4, proto3 optional, oneof
}

export interface CloudResidentsUpdateResidentResponse {
  resident: CloudResident;  // field 1
}

export interface CloudResidentsSetResidentTenantAccessRequest {
  resident_id: string;  // field 1
  scope: CloudResidentScope;  // field 2
  tenant_role: string;  // field 3
  expected_resource_version?: number;  // field 4, proto3 optional, oneof
}

export interface CloudResidentsSetResidentTenantAccessResponse {
  resident: CloudResident;  // field 1
}

export interface CloudResidentsDeleteResidentRequest {
  resident_ids: string[];  // field 1, repeated
  hard_delete: boolean;  // field 2
}

export interface CloudResidentsDeleteResidentResponse {
  deleted_resident_ids: string[];  // field 1, repeated
  failed_resident_ids: string[];  // field 2, repeated
}

export interface CloudResidentsListResidentsRequest {
  scope?: CloudResidentScope;  // field 1, proto3 optional, oneof
  include_deleted: boolean;  // field 2
  space_id: string;  // field 3
  default_space_only: boolean;  // field 4
}

export interface CloudResidentsListResidentsResponse {
  residents: CloudResident[];  // field 1, repeated
}

export interface CloudResidentsStartResidentRequest {
  resident_id: string;  // field 1
  initial_message?: string;  // field 2, proto3 optional, oneof
}

export interface CloudResidentsStartResidentResponse {
  resident: CloudResident;  // field 1
  agent: CloudAgent;  // field 2
}

export interface CloudResidentsStopResidentRequest {
  resident_id: string;  // field 1
}

export interface CloudResidentsStopResidentResponse {
  resident: CloudResident;  // field 1
}

export interface CloudResidentsListSessionsRequest {
  resident_id: string;  // field 1
}

export interface CloudResidentsListSessionsResponse {
  sessions: CloudResidentSessionSummary[];  // field 1, repeated
}

export interface CloudResidentVersionEntry {
  resource_version: number;  // field 1
  config: CloudResidentConfig;  // field 2
  scope: CloudResidentScope;  // field 3
  modified_by: string;  // field 4
  modified_at: string;  // field 5
  change_type: string;  // field 6
}

export interface CloudResidentsListVersionsRequest {
  resident_id: string;  // field 1
  limit: number;  // field 2
}

export interface CloudResidentsListVersionsResponse {
  versions: CloudResidentVersionEntry[];  // field 1, repeated
}

export interface CloudResidentsGetVersionRequest {
  resident_id: string;  // field 1
  resource_version: number;  // field 2
}

export interface CloudResidentsGetVersionResponse {
  version: CloudResidentVersionEntry;  // field 1
}

export interface CloudResidentsRestoreResidentRequest {
  resident_id: string;  // field 1
}

export interface CloudResidentsRestoreResidentResponse {
  resident: CloudResident;  // field 1
}

export interface CloudEvent {
  event_id: string;  // field 1
  source: string;  // field 2
  event_type: string;  // field 3
  payload_json: string;  // field 4
  received_at: google.protobuf.Timestamp;  // field 5
  tenant_id: string;  // field 6
  user_id: string;  // field 7
  webhook_id: string;  // field 8
}

export interface CloudEventsListEventsRequest {
  limit: number;  // field 1
  page_token: string;  // field 2
  source: string;  // field 3
  filter_payload: string;  // field 4
  event_type: string;  // field 5
  since: string;  // field 6
  until: string;  // field 7
}

export interface CloudEventsListEventsResponse {
  events: CloudEvent[];  // field 1, repeated
  next_page_token: string;  // field 2
  total_count: number;  // field 3
}

export interface CloudTunnel {
  tunnel_id: string;  // field 1
  agent_id: string;  // field 2
  vm_id: string;  // field 3
  local_host: string;  // field 4
  local_port: number;  // field 5
  label: string;  // field 6
  mode: CloudTunnelMode;  // field 7
  status: CloudTunnelStatus;  // field 8
  host: string;  // field 9
  created_at: string;  // field 10
  expires_at: string;  // field 11
}

export interface CloudTunnelsOpenRequest {
  agent_id: string;  // field 1
  local_port: number;  // field 2
  local_host: string;  // field 3
  label: string;  // field 4
  activate?: boolean;  // field 5, proto3 optional, oneof
}

export interface CloudTunnelsOpenResponse {
  tunnel: CloudTunnel;  // field 1
}

export interface CloudTunnelsCloseRequest {
  tunnel_id: string;  // field 1
  reason: string;  // field 2
}

export interface CloudTunnelsCloseResponse {
  tunnel: CloudTunnel;  // field 1
}

export interface CloudTunnelsListRequest {
  agent_id: string;  // field 1
}

export interface CloudTunnelsListResponse {
  tunnels: CloudTunnel[];  // field 1, repeated
}

export interface ProcessWebhookRequest {
  webhook_id: string;  // field 1
  headers: string;  // field 2
  body: string;  // field 3
  source_ip: string;  // field 4
}

export interface ProcessWebhookResponse {
  message: string;  // field 1
}

export interface RemoteAgentMcpConfig {
  command?: string;  // field 1, proto3 optional, oneof
  args: string[];  // field 2, repeated
  timeout_ms?: number;  // field 3, proto3 optional, oneof
  env: { [key: string]: string }[];  // field 4, repeated
  use_shell_interpolation?: boolean;  // field 5, proto3 optional, oneof
  name?: string;  // field 6, proto3 optional, oneof
  disabled?: boolean;  // field 7, proto3 optional, oneof
  type?: string;  // field 8, proto3 optional, oneof
  url?: string;  // field 9, proto3 optional, oneof
  auth_type?: McpAuthType;  // field 10, proto3 optional, oneof
  icon_url?: string;  // field 11, proto3 optional, oneof
  description?: string;  // field 12, proto3 optional, oneof
}

export interface McpConfig {
  id: string;  // field 1
  config: RemoteAgentMcpConfig;  // field 2
  enabled_products: McpProductType[];  // field 3, repeated
  has_oauth_credentials: boolean;  // field 4
  space_id?: string;  // field 5, proto3 optional, oneof
  added_by?: string;  // field 6, proto3 optional, oneof
}

export interface GetMcpTenantConfigsRequest {
  product_type: McpProductType;  // field 1
}

export interface GetMcpTenantConfigsResponse {
  mcp_configs: McpConfig[];  // field 1, repeated
}

export interface GetMcpUserConfigsRequest {
  product_type: McpProductType;  // field 1
}

export interface GetMcpConfigByIdRequest {
  config_id: string;  // field 1
  scope: McpConfigScope;  // field 2
}

export interface GetMcpConfigByIdResponse {
  config: McpConfig;  // field 1
}

export interface McpServerProductPreference {
  enabled_products: McpProductType[];  // field 1, repeated
}

export interface GetMcpUserConfigsResponse {
  mcp_configs: McpConfig[];  // field 1, repeated
  enabled_shared_server_ids: string[];  // field 2, repeated
  server_product_preferences: { [key: string]: McpServerProductPreference }[];  // field 3, repeated
  dropped_shared_server_opt_ins: DroppedSharedServerOptIn[];  // field 4, repeated
}

export interface DroppedSharedServerOptIn {
  server_id: string;  // field 1
  reason: string;  // field 2
  opt_in_generation: number;  // field 3
  current_generation: number;  // field 4
}

export interface GetMcpUserSettingsRequest {
}

export interface GetMcpUserSettingsResponse {
  mcp_configs: McpConfig[];  // field 1, repeated
  version: string;  // field 2
}

export interface GetMcpTenantSettingsRequest {
}

export interface GetMcpTenantSettingsResponse {
  mcp_configs: McpConfig[];  // field 1, repeated
  version: string;  // field 2
}

export interface UpsertMcpUserConfigRequest {
  config: McpConfig;  // field 1
  expected_version: string;  // field 2
}

export interface UpsertMcpUserConfigResponse {
  created: boolean;  // field 1
  version: string;  // field 2
}

export interface UpsertMcpTenantConfigRequest {
  config: McpConfig;  // field 1
  expected_version: string;  // field 2
}

export interface UpsertMcpTenantConfigResponse {
  created: boolean;  // field 1
  version: string;  // field 2
}

export interface RemoveMcpUserConfigRequest {
  config_id: string;  // field 1
  expected_version: string;  // field 2
}

export interface RemoveMcpUserConfigResponse {
  removed: boolean;  // field 1
  version: string;  // field 2
}

export interface RemoveMcpTenantConfigRequest {
  config_id: string;  // field 1
  expected_version: string;  // field 2
}

export interface RemoveMcpTenantConfigResponse {
  removed: boolean;  // field 1
  version: string;  // field 2
}

export interface CloudEnvironment {
  image_id: string;  // field 1
  display_name: string;  // field 2
  description: string;  // field 3
  current_version: string;  // field 4
  status: number;  // field 5
  visibility: number;  // field 6
  modal_image_id: string;  // field 7
  created_at: string;  // field 8
  updated_at: string;  // field 9
  resource_version: number;  // field 10
  repos: CloudEnvironmentCloneRepository[];  // field 11, repeated
  environment_variables: CloudEnvironmentVariables;  // field 12
  base_image: string;  // field 13
  refresh_enabled: boolean;  // field 14
  space_id: string;  // field 15
  tags: { [key: string]: string }[];  // field 16, repeated
}

export interface CloudEnvironmentCloneRepository {
  owner: string;  // field 1
  name: string;  // field 2
  branch: string;  // field 3
  host: string;  // field 4
}

export interface CloudEnvironmentVariable {
  name: string;  // field 1
  value: string;  // field 2
}

export interface CloudEnvironmentVariables {
  variables: CloudEnvironmentVariable[];  // field 1, repeated
}

export interface CloudEnvironmentConfig {
  display_name: string;  // field 1
  description: string;  // field 2
  visibility: number;  // field 3
  repos: CloudEnvironmentCloneRepository[];  // field 4, repeated
  environment_variables: CloudEnvironmentVariables;  // field 5
  base_image: string;  // field 6
  refresh_enabled: boolean;  // field 7
  space_id: string;  // field 8
  tags: { [key: string]: string }[];  // field 9, repeated
}

export interface CloudEnvironmentRef {
    /** oneof 
target: exactly one of */
    base_image_id?: string;  // field 1, oneof
    daemon_pool_id?: string;  // field 2, oneof
    daemon_vm_id?: string;  // field 3, oneof
}

export interface CloudDaemonPoolStatus {
  daemons_online: number;  // field 1
  slots_total: number;  // field 2
  slots_in_use: number;  // field 3
  last_daemon_seen: string;  // field 4
}

export interface CloudUnpooledDaemonSummary {
  vm_id: string;  // field 1
  workspace_path: string;  // field 2
  max_agents: number;  // field 3
  current_agent_count: number;  // field 4
  connected_at: string;  // field 5
  last_heartbeat: string;  // field 6
  name: string;  // field 7
}

export interface CloudEnvironmentSummary {
  id: string;  // field 1
  kind: CloudEnvironmentKind;  // field 2
  display_name: string;  // field 3
  description: string;  // field 4
  visibility: number;  // field 5
  created_at: string;  // field 6
  updated_at: string;  // field 7
  created_by_user_id: string;  // field 8
  created_by_user_name: string;  // field 9
  space_id: string;  // field 10
    /** oneof 
extras: exactly one of */
    pool_status?: CloudDaemonPoolStatus;  // field 20, oneof
    unpooled?: CloudUnpooledDaemonSummary;  // field 21, oneof
}

export interface CloudEnvironmentsListEnvironmentsRequest {
  include_deleted: boolean;  // field 1
  resolve_user_display_names: boolean;  // field 2
  kinds: CloudEnvironmentKind[];  // field 3, repeated
  page_size: number;  // field 4
  page_token: string;  // field 5
  order_by: CloudEnvironmentListOrderBy;  // field 6
  search_query: string;  // field 7
  owned_only: boolean;  // field 8
  scope: CloudEnvironmentListScope;  // field 9
  space_id: string;  // field 10
  default_space_only: boolean;  // field 11
}

export interface CloudEnvironmentsListEnvironmentsResponse {
  environments: CloudEnvironment[];  // field 1, repeated
  environment_summaries: CloudEnvironmentSummary[];  // field 2, repeated
  next_page_token: string;  // field 3
  total_count: number;  // field 4
}

export interface CloudEnvironmentsGetEnvironmentRequest {
  image_id: string;  // field 1
  include_versions: boolean;  // field 2
  ref: CloudEnvironmentRef;  // field 3
  resolve_user_display_names: boolean;  // field 4
}

export interface CloudEnvironmentsGetEnvironmentResponse {
  environment: CloudEnvironment;  // field 1
  versions: CloudEnvironmentVersion[];  // field 2, repeated
  summary: CloudEnvironmentSummary;  // field 3
    /** oneof 
details: exactly one of */
    base_image?: CloudEnvironment;  // field 4, oneof
    daemon_pool?: CloudDaemonPool;  // field 5, oneof
    unpooled_daemon?: CloudUnpooledDaemonSummary;  // field 6, oneof
}

export interface CloudEnvironmentsCreateBaseImageRequest {
  config: CloudEnvironmentConfig;  // field 1
  base_image?: string;  // field 2, proto3 optional, oneof
}

export interface CloudEnvironmentsCreateBaseImageResponse {
  environment: CloudEnvironment;  // field 1
}

export interface CloudEnvironmentVersion {
  image_id: string;  // field 1
  version: string;  // field 2
  gcp_image_url: string;  // field 3
  upstream_digest: string;  // field 4
  created_at: string;  // field 5
  status: number;  // field 6
  error_message: string;  // field 7
  modal_image_id: string;  // field 8
}

export interface CloudEnvironmentVersionEntry {
  resource_version: number;  // field 1
  config: CloudEnvironmentConfig;  // field 2
  modified_by: string;  // field 3
  modified_at: string;  // field 4
  change_type: string;  // field 5
}

export interface CloudEnvironmentsUpdateBaseImageRequest {
  image_id: string;  // field 1
  display_name?: string;  // field 2, proto3 optional, oneof
  description?: string;  // field 3, proto3 optional, oneof
  visibility?: number;  // field 4, proto3 optional, oneof
  expected_resource_version?: number;  // field 5, proto3 optional, oneof
  repos: CloudEnvironmentCloneRepository[];  // field 6, repeated
  environment_variables: CloudEnvironmentVariables;  // field 7
  has_repos: boolean;  // field 8
  base_image?: string;  // field 9, proto3 optional, oneof
  refresh_enabled?: boolean;  // field 10, proto3 optional, oneof
  space_id?: string;  // field 11, proto3 optional, oneof
  tags: { [key: string]: string }[];  // field 12, repeated
  has_tags: boolean;  // field 13
}

export interface CloudEnvironmentsUpdateBaseImageResponse {
  environment: CloudEnvironment;  // field 1
}

export interface CloudEnvironmentsDeleteBaseImageRequest {
  image_id: string;  // field 1
}

export interface CloudEnvironmentsDeleteBaseImageResponse {
}

export interface CloudEnvironmentsRestoreBaseImageRequest {
  image_id: string;  // field 1
}

export interface CloudEnvironmentsRestoreBaseImageResponse {
  environment: CloudEnvironment;  // field 1
}

export interface CloudEnvironmentsRestoreDaemonPoolRequest {
  id: string;  // field 1
}

export interface CloudEnvironmentsRestoreDaemonPoolResponse {
  pool: CloudDaemonPool;  // field 1
}

export interface CloudEnvironmentsListVersionsRequest {
  image_id: string;  // field 1
  limit: number;  // field 2
}

export interface CloudEnvironmentsListVersionsResponse {
  versions: CloudEnvironmentVersionEntry[];  // field 1, repeated
}

export interface CloudEnvironmentsListBaseImageBuildsRequest {
  image_id: string;  // field 1
}

export interface CloudEnvironmentsListBaseImageBuildsResponse {
  builds: CloudEnvironmentVersion[];  // field 1, repeated
}

export interface CloudEnvironmentsGetVersionRequest {
  image_id: string;  // field 1
  resource_version: number;  // field 2
}

export interface CloudEnvironmentsGetVersionResponse {
  version: CloudEnvironmentVersionEntry;  // field 1
}

export interface CloudEnvironmentsDuplicateBaseImageRequest {
  source_image_id: string;  // field 1
  new_display_name: string;  // field 2
  visibility?: number;  // field 3, proto3 optional, oneof
}

export interface CloudEnvironmentsDuplicateBaseImageResponse {
  environment: CloudEnvironment;  // field 1
}

export interface CloudEnvironmentsRefreshBaseImageRequest {
  image_id: string;  // field 1
  environment_id?: string;  // field 2, proto3 optional, oneof
}

export interface CloudEnvironmentsRefreshBaseImageResponse {
}

export interface CloudEnvironmentsRebuildBaseImageRequest {
  image_id: string;  // field 1
  provision_script?: string;  // field 2, proto3 optional, oneof
  vm_startup_script?: string;  // field 3, proto3 optional, oneof
  base_image_ref?: string;  // field 4, proto3 optional, oneof
}

export interface CloudEnvironmentsRebuildBaseImageResponse {
  modal_image_id: string;  // field 1
  updated_at: string;  // field 3
}

export interface CloudDaemonPool {
  id: string;  // field 1
  display_name: string;  // field 2
  description: string;  // field 3
  visibility: number;  // field 4
  created_by_user_id: string;  // field 5
  created_by_user_name: string;  // field 6
  created_at: string;  // field 7
  updated_at: string;  // field 8
  resource_version: number;  // field 9
  deleted_at: string;  // field 10
  daemon_connector_user_id: string;  // field 11
  space_id: string;  // field 12
}

export interface CloudDaemonPoolDaemon {
  vm_id: string;  // field 1
  name: string;  // field 2
  slots_total: number;  // field 3
  slots_in_use: number;  // field 4
  workspace_path: string;  // field 5
  connected_at: string;  // field 6
  last_heartbeat: string;  // field 7
  pool_id: string;  // field 8
  cli_version: string;  // field 9
}

export interface CloudDaemonPoolConnectorInput {
    /** oneof 
	connector: exactly one of */
    user_id?: string;  // field 1, oneof
    service_account_name?: string;  // field 2, oneof
}

export interface CloudEnvironmentsCreateDaemonPoolRequest {
  display_name: string;  // field 1
  description: string;  // field 2
  visibility?: number;  // field 3, proto3 optional, oneof
  connector: CloudDaemonPoolConnectorInput;  // field 4
  space_id: string;  // field 5
}

export interface CloudEnvironmentsCreateDaemonPoolResponse {
  pool: CloudDaemonPool;  // field 1
}

export interface CloudEnvironmentsDeleteDaemonPoolRequest {
  id: string;  // field 1
}

export interface CloudEnvironmentsDeleteDaemonPoolResponse {
}

export interface CloudEnvironmentsListDaemonPoolDaemonsRequest {
  pool_id: string;  // field 1
}

export interface CloudEnvironmentsListDaemonPoolDaemonsResponse {
  daemons: CloudDaemonPoolDaemon[];  // field 1, repeated
}

export interface CloudTriggersListWorkflowsRequest {
  event_source_id: string;  // field 1
  expert_id: string;  // field 2
}

export interface CloudTriggersListWorkflowsResponse {
  workflows_json: string;  // field 1
}

export interface CloudTriggersGetWorkflowRequest {
  workflow_id: string;  // field 1
}

export interface CloudTriggersGetWorkflowResponse {
  workflow_json: string;  // field 1
}

export interface CloudTriggersDeleteWorkflowRequest {
  workflow_ids: string[];  // field 1, repeated
  expected_resource_versions: CloudTriggersDeleteWorkflowExpectedResourceVersion[];  // field 2, repeated
}

export interface CloudTriggersDeleteWorkflowExpectedResourceVersion {
  workflow_id: string;  // field 1
  expected_resource_version: number;  // field 2
}

export interface CloudTriggersDeleteWorkflowResponse {
  success: boolean;  // field 1
  deleted_workflow_ids: string[];  // field 2, repeated
  failed_workflow_ids: string[];  // field 3, repeated
  not_found_workflow_ids: string[];  // field 4, repeated
}

export interface CloudTriggersCreateWorkflowRequest {
  workflow_json: string;  // field 1
}

export interface CloudTriggersCreateWorkflowResponse {
  workflow_json: string;  // field 1
}

export interface CloudTriggersUpdateWorkflowRequest {
  workflow_id: string;  // field 1
  name?: string;  // field 2, proto3 optional, oneof
  enabled?: boolean;  // field 3, proto3 optional, oneof
  expected_resource_version?: number;  // field 4, proto3 optional, oneof
  override_auto_cleanup_on_idle?: boolean;  // field 5, proto3 optional, oneof
  per_minute_create_agent_limit?: number;  // field 6, proto3 optional, oneof
}

export interface CloudTriggersUpdateWorkflowResponse {
  workflow_json: string;  // field 1
}

export interface CloudTriggersListEventSourcesRequest {
}

export interface CloudTriggersListEventSourcesResponse {
  event_sources_json: string;  // field 1
}

export interface CloudTriggersGetEventSourceRequest {
  event_source_id: string;  // field 1
}

export interface CloudTriggersGetEventSourceResponse {
  event_source_json: string;  // field 1
}

export interface CloudTriggersDeleteEventSourcesRequest {
  event_source_ids: string[];  // field 1, repeated
}

export interface CloudTriggersDeleteEventSourcesResponse {
  success: boolean;  // field 1
  deleted_event_source_ids: string[];  // field 2, repeated
  failed_event_source_ids: string[];  // field 3, repeated
}

export interface CloudTriggersCreateEventSourceRequest {
  event_source_json: string;  // field 1
}

export interface CloudTriggersCreateEventSourceResponse {
  event_source_json: string;  // field 1
}

export interface CloudIntegrationsCheckSlackStatusRequest {
}

export interface CloudIntegrationsCheckSlackStatusResponse {
  is_connected: boolean;  // field 1
}

export interface CloudIntegrationsGetSlackOAuthUrlRequest {
}

export interface CloudIntegrationsGetSlackOAuthUrlResponse {
  oauth_url: string;  // field 1
}

export interface CloudIntegrationsListSlackChannelsRequest {
  cursor: string;  // field 1
  limit: number;  // field 2
}

export interface CloudIntegrationsSlackChannel {
  id: string;  // field 1
  name: string;  // field 2
  is_private: boolean;  // field 3
  is_member: boolean;  // field 4
}

export interface CloudIntegrationsListSlackChannelsResponse {
  channels: CloudIntegrationsSlackChannel[];  // field 1, repeated
  next_cursor: string;  // field 2
  error: string;  // field 3
}

export interface CloudIntegrationsCheckLinearStatusRequest {
}

export interface CloudIntegrationsCheckLinearStatusResponse {
  is_connected: boolean;  // field 1
}

export interface CloudIntegrationsGetLinearOAuthUrlRequest {
}

export interface CloudIntegrationsGetLinearOAuthUrlResponse {
  oauth_url: string;  // field 1
}

export interface CloudIntegrationsCheckGitHubAppStatusRequest {
}

export interface CloudIntegrationsCheckGitHubAppStatusResponse {
  is_installed: boolean;  // field 1
}

export interface CloudIntegrationsGetGitHubAppInstallUrlRequest {
}

export interface CloudIntegrationsGetGitHubAppInstallUrlResponse {
  install_url: string;  // field 1
}

export interface CloudIntegrationsCheckAtlassianAppStatusRequest {
}

export interface CloudIntegrationsCheckAtlassianAppStatusResponse {
  is_installed: boolean;  // field 1
  site_name: string;  // field 2
  enabled_products: string[];  // field 3, repeated
}

export interface CloudIntegrationsGetAtlassianAppInstallUrlRequest {
}

export interface CloudIntegrationsGetAtlassianAppInstallUrlResponse {
  install_url: string;  // field 1
}

export interface CloudIntegrationsIntegrationAction {
  kind: string;  // field 1
  label: string;  // field 2
  url: string;  // field 3
}

export interface CloudIntegrationsIntegrationDetail {
  key: string;  // field 1
  label: string;  // field 2
  value: string;  // field 3
}

export interface CloudIntegrationsIntegrationDefinition {
  id: string;  // field 1
  label: string;  // field 2
  description: string;  // field 3
  connected: boolean;  // field 4
  status_kind: string;  // field 5
  status_label: string;  // field 6
  details: CloudIntegrationsIntegrationDetail[];  // field 7, repeated
  actions: CloudIntegrationsIntegrationAction[];  // field 8, repeated
}

export interface CloudIntegrationsListRequest {
}

export interface CloudIntegrationsListResponse {
  integrations: CloudIntegrationsIntegrationDefinition[];  // field 1, repeated
}

export interface CloudIntegrationsInvokeActionRequest {
  integration_id: string;  // field 1
  kind: string;  // field 2
}

export interface CloudIntegrationsInvokeActionResponse {
  url_to_open: string;  // field 1
  message: string;  // field 2
  integration: CloudIntegrationsIntegrationDefinition;  // field 3
}

export interface CloudIntegrationsCreateEventSubscriptionRequest {
  agent_id: string;  // field 1
  source: string;  // field 2
  event_type: string;  // field 3
  filter_payload: string;  // field 4
  description: string;  // field 5
}

export interface CloudIntegrationsCreateEventSubscriptionResponse {
  subscription_id: string;  // field 1
}

export interface CloudIntegrationsListEventSubscriptionsRequest {
  agent_id: string;  // field 1
}

export interface CloudIntegrationsListEventSubscriptionsResponse {
  subscriptions: CloudIntegrationsEventSubscription[];  // field 1, repeated
}

export interface CloudIntegrationsEventSubscription {
  subscription_id: string;  // field 1
  agent_id: string;  // field 2
  source: string;  // field 3
  event_type: string;  // field 4
  filter_payload: string;  // field 5
  description: string;  // field 6
  created_at: string;  // field 7
  expires_at: string;  // field 8
}

export interface CloudIntegrationsCancelEventSubscriptionRequest {
  subscription_id: string;  // field 1
}

export interface CloudIntegrationsCancelEventSubscriptionResponse {
}

export interface CloudIntegrationsClaimSlackChannelRequest {
  channel_id: string;  // field 1
  expert_id: string;  // field 2
  session_id?: string;  // field 3, proto3 optional, oneof
}

export interface CloudIntegrationsClaimSlackChannelResponse {
  agent_id: string;  // field 1
}

export interface CloudIntegrationsReleaseSlackChannelRequest {
  channel_id: string;  // field 1
}

export interface CloudIntegrationsReleaseSlackChannelResponse {
}

export interface CloudIntegrationsRevokeGithubOAuthRequest {
}

export interface CloudIntegrationsRevokeGithubOAuthResponse {
}

export interface CloudIntegrationsRevokeLinearOAuthRequest {
}

export interface CloudIntegrationsRevokeLinearOAuthResponse {
}

export interface GetPoseidonUserSettingsRequest {
}

export interface GetPoseidonUserSettingsResponse {
  default_environment_id: string;  // field 1
  pinned_order: PoseidonPinnedEntry[];  // field 3, repeated
}

export interface UpdatePoseidonUserSettingsRequest {
  default_environment_id: string;  // field 1
}

export interface UpdatePoseidonUserSettingsResponse {
}

export interface PoseidonPinnedEntry {
  session_id: string;  // field 1
  project_id: string;  // field 2
}

export interface PinPoseidonSessionRequest {
  session_id: string;  // field 1
}

export interface PinPoseidonSessionResponse {
}

export interface UnpinPoseidonSessionRequest {
  session_id: string;  // field 1
}

export interface UnpinPoseidonSessionResponse {
}

export interface GetPoseidonTenantSettingsRequest {
}

export interface GetPoseidonTenantSettingsResponse {
  default_base_image_id: string;  // field 1
}

export interface UpdatePoseidonTenantSettingsRequest {
  default_base_image_id: string;  // field 1
}

export interface UpdatePoseidonTenantSettingsResponse {
}

export interface CloudWebhooksListRequest {
}

export interface CloudWebhooksListResponse {
  webhooks_json: string;  // field 1
}

export interface CloudWebhooksCreateRequest {
  description: string;  // field 1
  type: string;  // field 2
  captured_headers: string[];  // field 3, repeated
}

export interface CloudWebhooksCreateResponse {
  webhook_json: string;  // field 1
  url: string;  // field 2
  secret: string;  // field 3
  setup_instructions_json: string;  // field 4
}

export interface CloudWebhooksGetRequest {
  webhook_id: string;  // field 1
}

export interface CloudWebhooksGetResponse {
  webhook_json: string;  // field 1
}

export interface CloudWebhooksDeleteRequest {
  webhook_ids: string[];  // field 1, repeated
}

export interface CloudWebhooksDeleteResponse {
  success: boolean;  // field 1
  deleted_webhook_ids: string[];  // field 2, repeated
  failed_webhook_ids: string[];  // field 3, repeated
}

export interface CloudWebhooksUpdateRequest {
  webhook_id: string;  // field 1
  description?: string;  // field 2, proto3 optional, oneof
  captured_headers: string[];  // field 3, repeated
  update_captured_headers: boolean;  // field 4
}

export interface CloudWebhooksUpdateResponse {
  webhook_json: string;  // field 1
}

export interface CloudWebhooksSetSecretRequest {
  webhook_id: string;  // field 1
  secret: string;  // field 2
}

export interface CloudWebhooksSetSecretResponse {
  webhook_json: string;  // field 1
}

export interface CloudWebhooksGetSetupInstructionsRequest {
  webhook_id: string;  // field 1
  type: string;  // field 2
}

export interface CloudWebhooksGetSetupInstructionsResponse {
  setup_instructions_json: string;  // field 1
}

export interface CloudSpace {
  space_id: string;  // field 1
  display_name: string;  // field 2
  normalized_name: string;  // field 3
  created_at: google.protobuf.Timestamp;  // field 4
  updated_at: google.protobuf.Timestamp;  // field 5
  created_by: string;  // field 6
}

export interface CloudExpertSpaceSummary {
  space_id: string;  // field 1
  display_name: string;  // field 2
}

export interface CloudSpacesListSpacesRequest {
}

export interface CloudSpacesListSpacesResponse {
  spaces: CloudSpace[];  // field 1, repeated
}

export interface CloudSpacesCreateSpaceRequest {
  display_name: string;  // field 1
}

export interface CloudSpacesCreateSpaceResponse {
  space: CloudSpace;  // field 1
}

export interface CloudSpacesDeleteSpaceRequest {
  space_id: string;  // field 1
}

export interface CloudSpacesDeleteSpaceResponse {
}

export interface CloudSpacesUpdateSpaceRequest {
  space_id: string;  // field 1
  display_name: string;  // field 2
}

export interface CloudSpacesUpdateSpaceResponse {
  space: CloudSpace;  // field 1
}

export interface CloudAccessListRequest {
  object_type: string;  // field 1
  object_id: string;  // field 2
}

export interface CloudAccessEntry {
  principal_type: string;  // field 1
  principal_id: string;  // field 2
  role: string;  // field 3
  granted_by: string;  // field 4
  created_at: string;  // field 5
  principal_email: string;  // field 6
}

export interface CloudAccessListResponse {
  entries: CloudAccessEntry[];  // field 1, repeated
}

export interface CloudAccessPrincipal {
    /** oneof 
	principal: exactly one of */
    user_id?: string;  // field 1, oneof
    email?: string;  // field 2, oneof
    tenant?: boolean;  // field 3, oneof
}

export interface CloudAccessGrantRequest {
  object_type: string;  // field 1
  object_id: string;  // field 2
  principal: CloudAccessPrincipal;  // field 3
  role: string;  // field 4
}

export interface CloudAccessGrantResponse {
}

export interface CloudAccessRevokeRequest {
  object_type: string;  // field 1
  object_id: string;  // field 2
  principal: CloudAccessPrincipal;  // field 3
}

export interface CloudAccessRevokeResponse {
}

export interface CloudProject {
  project_id: string;  // field 1
  name: string;  // field 2
  description: string;  // field 3
  created_at: google.protobuf.Timestamp;  // field 4
  updated_at: google.protobuf.Timestamp;  // field 5
  created_by: string;  // field 6
  agents: CloudProjectAgentMembership[];  // field 7, repeated
}

export interface CloudProjectAgentMembership {
  agent_id: string;  // field 1
  added_at: google.protobuf.Timestamp;  // field 2
}

export interface CloudProjectsListProjectsRequest {
}

export interface CloudProjectsListProjectsResponse {
  projects: CloudProject[];  // field 1, repeated
}

export interface CloudProjectsGetProjectRequest {
  project_id: string;  // field 1
}

export interface CloudProjectsGetProjectResponse {
  project: CloudProject;  // field 1
}

export interface CloudProjectsCreateProjectRequest {
  name: string;  // field 1
  description: string;  // field 2
}

export interface CloudProjectsCreateProjectResponse {
  project: CloudProject;  // field 1
}

export interface CloudProjectsDeleteProjectRequest {
  project_id: string;  // field 1
}

export interface CloudProjectsDeleteProjectResponse {
}

export interface CloudProjectsAddAgentRequest {
  project_id: string;  // field 1
  agent_id: string;  // field 2
}

export interface CloudProjectsAddAgentResponse {
  project: CloudProject;  // field 1
}

export interface CloudProjectsRemoveAgentRequest {
  project_id: string;  // field 1
  agent_id: string;  // field 2
}

export interface CloudProjectsRemoveAgentResponse {
  project: CloudProject;  // field 1
}

export interface AugmentService {
  BatchUpload(req: BatchUploadRequest): Promise<BatchUploadResponse>;
  Chat(req: ChatRequest): Promise<ChatResponse>;
  ChatStream(req: ChatRequest): AsyncIterable<ChatResponse>;  // server streaming
  PromptEnhancer(req: ChatRequest): AsyncIterable<ChatResponse>;  // server streaming
  GenerateCommitMessageStream(req: GenerateCommitMessageRequest): AsyncIterable<GenerateCommitMessageResponse>;  // server streaming
  SmartPasteStream(req: InstructionRequest): AsyncIterable<InstructionResponse>;  // server streaming
  CheckpointBlobs(req: CheckpointBlobsRequest): Promise<CheckpointBlobsResponse>;
  Completion(req: CompletionRequest): Promise<CompletionResponse>;
  ChatInputCompletion(req: ChatInputCompletionRequest): Promise<ChatInputCompletionResponse>;
  ResolveCompletionsRpc(req: ResolveCompletions): Promise<CompletionResolution>;
  ResolveSmartPaste(req: SmartPasteResolution): Promise<SmartPasteResolutionResponse>;
  ResolveChatInputCompletion(req: ChatInputCompletionResolution): Promise<ChatInputCompletionResolutionResponse>;
  Edit(req: EditRequest): Promise<EditResponse>;
  ResolveEdit(req: EditResolution): Promise<ResolveEditResponse>;
  OnboardingSessionEvent(req: OnboardingSessionEventBatch): Promise<OnboardingSessionEventResponse>;
  RecordPreferenceSample(req: PreferenceSample): Promise<PreferenceSampleResponse>;
  FindMissing(req: FindMissingRequest): Promise<FindMissingResponse>;
  ListExternalSourceTypes(req: ListExternalSourceTypesRequest): Promise<ListExternalSourceTypesResponse>;
  SearchExternalSources(req: SearchExternalSourcesRequest): Promise<SearchExternalSourcesResponse>;
  GetImplicitExternalSources(req: GetImplicitExternalSourcesRequest): Promise<GetImplicitExternalSourcesResponse>;
  GetModels(req: GetModelsRequest): Promise<models.GetModelsResponse>;
  Memorize(req: MemorizeRequest): Promise<MemorizeResponse>;
  ReportError(req: ReportErrorRequest): Promise<ReportErrorResponse>;
  GetCreditInfo(req: GetCreditInfoRequest): Promise<GetCreditInfoResponse>;
  GetCostAnalytics(req: GetCostAnalyticsRequest): Promise<GetCostAnalyticsResponse>;
  GetCostAnalyticsV2(req: GetCostAnalyticsV2Request): Promise<GetCostAnalyticsV2Response>;
  GetOutcomeAnalytics(req: GetOutcomeAnalyticsRequest): Promise<GetOutcomeAnalyticsResponse>;
  ListTags(req: ListTagsRequest): Promise<ListTagsResponse>;
  GetSessionAnalytics(req: GetSessionAnalyticsRequest): Promise<GetSessionAnalyticsResponse>;
  GetSessionUsage(req: GetSessionUsageRequest): Promise<GetSessionUsageResponse>;
  GetBillingSummary(req: GetBillingSummaryRequest): Promise<GetBillingSummaryResponse>;
  ReportClientMetrics(req: ClientMetricsRequest): Promise<ClientMetricsResponse>;
  ReportFeatureVector(req: ReportFeatureVectorRequest): Promise<ReportFeatureVectorResponse>;
  SendCompletionFeedback(req: CompletionFeedback): Promise<CompletionFeedbackResponse>;
  SendChatFeedback(req: ChatFeedback): Promise<ChatFeedbackResponse>;
  SendClientCompletionTimeline(req: ClientCompletionTimelineRequest): Promise<ClientCompletionTimelineResponse>;
  UpsertUserSecret(req: UpsertUserSecretRequest): Promise<UpsertUserSecretResponse>;
  GetUserSecret(req: GetUserSecretRequest): Promise<GetUserSecretResponse>;
  ListUserSecrets(req: ListUserSecretsRequest): Promise<ListUserSecretsResponse>;
  DeleteUserSecret(req: DeleteUserSecretRequest): Promise<DeleteUserSecretResponse>;
  GetUserSecrets(req: GetUserSecretsRequest): Promise<GetUserSecretsResponse>;
  MigrateUserSecretScope(req: MigrateUserSecretScopeRequest): Promise<MigrateUserSecretScopeResponse>;
  GetTenantSecret(req: GetTenantSecretRequest): Promise<GetTenantSecretResponse>;
  GetTenantSecrets(req: GetTenantSecretsRequest): Promise<GetTenantSecretsResponse>;
  UpsertTenantSecret(req: UpsertTenantSecretRequest): Promise<UpsertTenantSecretResponse>;
  ListTenantSecrets(req: ListTenantSecretsRequest): Promise<ListTenantSecretsResponse>;
  DeleteTenantSecret(req: DeleteTenantSecretRequest): Promise<DeleteTenantSecretResponse>;
  SaveChat(req: SaveChatRequest): Promise<SaveChatResponse>;
  RecordRequestEvents(req: RecordRequestEventsRequest): Promise<RecordRequestEventsResponse>;
  RecordSessionEvents(req: RecordSessionEventsRequest): Promise<RecordSessionEventsResponse>;
  RecordPoseidonAnalyticsEvents(req: RecordPoseidonAnalyticsEventsRequest): Promise<RecordPoseidonAnalyticsEventsResponse>;
  CodebaseRetrieval(req: CodebaseRetrievalRequest): Promise<CodebaseRetrievalResponse>;
  CodebaseRetrievalRaw(req: CodebaseRetrievalRawRequest): Promise<CodebaseRetrievalRawResponse>;
  EditFile(req: EditFileRequest): Promise<EditFileResponse>;
  ListRemoteTools(req: ListRemoteToolsRequest): Promise<ListRemoteToolsResponse>;
  RunRemoteTool(req: RunRemoteToolRequest): Promise<RunRemoteToolResponse>;
  RevokeToolAccess(req: RevokeToolAccessRequest): Promise<RevokeToolAccessResponse>;
  TestToolConnection(req: TestToolConnectionRequest): Promise<TestToolConnectionResponse>;
  CheckToolSafety(req: CheckToolSafetyRequest): Promise<CheckToolSafetyResponse>;
  CreateRemoteAgent(req: CreateRemoteAgentRequest): Promise<CreateRemoteAgentResponse>;
  DeleteRemoteAgent(req: DeleteRemoteAgentRequest): Promise<DeleteRemoteAgentResponse>;
  ListRemoteAgents(req: ListRemoteAgentsRequest): Promise<ListRemoteAgentsResponse>;
  ListRemoteAgentsStream(req: ListRemoteAgentsStreamRequest): AsyncIterable<ListRemoteAgentsStreamResponse>;  // server streaming
  GetRemoteAgentChatHistory(req: GetRemoteAgentChatHistoryRequest): Promise<GetRemoteAgentChatHistoryResponse>;
  GetRemoteAgentHistoryStream(req: GetRemoteAgentHistoryStreamRequest): AsyncIterable<GetRemoteAgentHistoryStreamResponse>;  // server streaming
  RemoteAgentChat(req: RemoteAgentChatRequest): Promise<RemoteAgentChatResponse>;
  InterruptRemoteAgent(req: InterruptRemoteAgentRequest): Promise<InterruptRemoteAgentResponse>;
  RemoteAgentAddSSHKey(req: RemoteAgentAddSSHKeyRequest): Promise<RemoteAgentAddSSHKeyResponse>;
  RemoteAgentWorkspaceLogs(req: RemoteAgentWorkspaceLogsRequest): Promise<RemoteAgentWorkspaceLogsResponse>;
  PauseRemoteAgent(req: RemoteAgentPauseRequest): Promise<RemoteAgentPauseResponse>;
  ResumeRemoteAgent(req: RemoteAgentResumeRequest): Promise<RemoteAgentResumeResponse>;
  ResumeHintRemoteAgent(req: RemoteAgentResumeHintRequest): Promise<RemoteAgentResumeHintResponse>;
  UpdateRemoteAgent(req: UpdateRemoteAgentRequest): Promise<UpdateRemoteAgentResponse>;
  CreateTrigger(req: CreateTriggerRequest): Promise<CreateTriggerResponse>;
  ListTriggers(req: ListTriggersRequest): Promise<ListTriggersResponse>;
  UpdateTrigger(req: UpdateTriggerRequest): Promise<UpdateTriggerResponse>;
  DeleteTrigger(req: DeleteTriggerRequest): Promise<DeleteTriggerResponse>;
  GetTriggerExecutions(req: GetTriggerExecutionsRequest): Promise<GetTriggerExecutionsResponse>;
  GetMatchingEntities(req: GetMatchingEntitiesRequest): Promise<GetMatchingEntitiesResponse>;
  DismissEntity(req: DismissEntityRequest): Promise<DismissEntityResponse>;
  ExecuteTriggerManually(req: ExecuteTriggerManuallyRequest): Promise<ExecuteTriggerManuallyResponse>;
  ExecuteManualAgent(req: ExecuteManualAgentRequest): Promise<ExecuteManualAgentResponse>;
  GetEntityDetails(req: GetEntityDetailsRequest): Promise<GetEntityDetailsResponse>;
  ListPullRequestFiles(req: ListPullRequestFilesRequest): Promise<ListPullRequestFilesResponse>;
  RemoteAgentGenerateSummary(req: RemoteAgentGenerateSummaryRequest): Promise<RemoteAgentGenerateSummaryResponse>;
  ListGithubSetupScripts(req: ListGithubSetupScriptsRequest): Promise<ListGithubSetupScriptsResponse>;
  ReadGithubSetupScript(req: ReadGithubSetupScriptRequest): Promise<ReadGithubSetupScriptResponse>;
  AgentWorkspaceReportStatus(req: AgentWorkspaceReportStatusRequest): Promise<AgentWorkspaceReportStatusResponse>;
  AgentWorkspaceReportChatHistory(req: AgentWorkspaceReportChatHistoryRequest): Promise<AgentWorkspaceReportChatHistoryResponse>;
  AgentWorkspacePollUpdate(req: AgentWorkspacePollUpdateRequest): Promise<AgentWorkspacePollUpdateResponse>;
  AgentWorkspaceStream(req: AgentWorkspaceStreamRequest): AsyncIterable<AgentWorkspaceStreamResponse>;  // server streaming
  AgentWorkspaceReportLastSequenceId(req: AgentWorkspaceReportLastSequenceIdRequest): Promise<AgentWorkspaceReportLastSequenceIdResponse>;
  AgentWorkspaceGetLastSequenceId(req: AgentWorkspaceGetLastSequenceIdRequest): Promise<AgentWorkspaceGetLastSequenceIdResponse>;
  AgentWorkspaceReportSetupLogs(req: AgentWorkspaceReportSetupLogsRequest): Promise<AgentWorkspaceReportSetupLogsResponse>;
  ListChatHistory(req: ListChatHistoryRequest): Promise<ListChatHistoryResponse>;
  CountChatHistory(req: CountChatHistoryRequest): Promise<CountChatHistoryResponse>;
  InsertChatHistory(req: InsertChatHistoryRequest): Promise<InsertChatHistoryResponse>;
  CreateWorkspace(req: CreateWorkspaceRequest): Promise<CreateWorkspaceResponse>;
  UpdateWorkspace(req: UpdateWorkspaceRequest): Promise<UpdateWorkspaceResponse>;
  ListWorkspaces(req: ListWorkspacesRequest): Promise<ListWorkspacesResponse>;
  CreateConversation(req: CreateConversationRequest): Promise<CreateConversationResponse>;
  UpdateConversation(req: UpdateConversationRequest): Promise<UpdateConversationResponse>;
  GetConversation(req: GetConversationRequest): Promise<GetConversationResponse>;
  ListConversations(req: ListConversationsRequest): Promise<ListConversationsResponse>;
  ListGithubReposForAuthenticatedUser(req: ListGithubReposForAuthenticatedUserRequest): Promise<ListGithubReposForAuthenticatedUserResponse>;
  ListGithubRepoBranches(req: ListGithubRepoBranchesRequest): Promise<ListGithubRepoBranchesResponse>;
  GetGithubRepo(req: GetGithubRepoRequest): Promise<GetGithubRepoResponse>;
  IsUserGithubConfigured(req: IsUserGithubConfiguredRequest): Promise<IsUserGithubConfiguredResponse>;
  CreatePullRequest(req: CreatePullRequestRequest): Promise<CreatePullRequestResponse>;
  RegisterIndexedCommitBlobset(req: RegisterIndexedCommitBlobsetRequest): Promise<RegisterIndexedCommitBlobsetResponse>;
  GetLatestIndexedCommitBlobset(req: GetLatestIndexedCommitBlobsetRequest): AsyncIterable<GetLatestIndexedCommitBlobsetResponse>;  // server streaming
  GetSubscriptionInfo(req: GetSubscriptionInfoRequest): Promise<GetSubscriptionInfoResponse>;
  GetSubscriptionBanner(req: GetSubscriptionBannerRequest): Promise<GetSubscriptionBannerResponse>;
  RevokeCurrentUserTokens(req: RevokeCurrentUserTokensRequest): Promise<RevokeCurrentUserTokensResponse>;
  ReadNotifications(req: ReadNotificationsRequest): Promise<ReadNotificationsResponse>;
  MarkNotificationAsRead(req: MarkNotificationAsReadRequest): Promise<MarkNotificationAsReadResponse>;
  ActionsSetUserState(req: ActionsSetUserStateRequest): Promise<ActionsSetUserStateResponse>;
  ActionsGetUserState(req: ActionsGetUserStateRequest): Promise<ActionsGetUserStateResponse>;
  GetTenantToolPermissions(req: GetTenantToolPermissionsRequest): Promise<GetTenantToolPermissionsResponse>;
  GetMcpTenantConfigs(req: GetMcpTenantConfigsRequest): Promise<GetMcpTenantConfigsResponse>;
  GetMcpUserConfigs(req: GetMcpUserConfigsRequest): Promise<GetMcpUserConfigsResponse>;
  GetMcpConfigById(req: GetMcpConfigByIdRequest): Promise<GetMcpConfigByIdResponse>;
  GetMcpUserSettings(req: GetMcpUserSettingsRequest): Promise<GetMcpUserSettingsResponse>;
  GetMcpTenantSettings(req: GetMcpTenantSettingsRequest): Promise<GetMcpTenantSettingsResponse>;
  GetPoseidonUserSettings(req: GetPoseidonUserSettingsRequest): Promise<GetPoseidonUserSettingsResponse>;
  UpdatePoseidonUserSettings(req: UpdatePoseidonUserSettingsRequest): Promise<UpdatePoseidonUserSettingsResponse>;
  PinPoseidonSession(req: PinPoseidonSessionRequest): Promise<PinPoseidonSessionResponse>;
  UnpinPoseidonSession(req: UnpinPoseidonSessionRequest): Promise<UnpinPoseidonSessionResponse>;
  GetPoseidonTenantSettings(req: GetPoseidonTenantSettingsRequest): Promise<GetPoseidonTenantSettingsResponse>;
  UpdatePoseidonTenantSettings(req: UpdatePoseidonTenantSettingsRequest): Promise<UpdatePoseidonTenantSettingsResponse>;
  UpsertMcpUserConfig(req: UpsertMcpUserConfigRequest): Promise<UpsertMcpUserConfigResponse>;
  UpsertMcpTenantConfig(req: UpsertMcpTenantConfigRequest): Promise<UpsertMcpTenantConfigResponse>;
  RemoveMcpUserConfig(req: RemoveMcpUserConfigRequest): Promise<RemoveMcpUserConfigResponse>;
  RemoveMcpTenantConfig(req: RemoveMcpTenantConfigRequest): Promise<RemoveMcpTenantConfigResponse>;
  ListCanvases(req: ListCanvasesRequest): Promise<ListCanvasesResponse>;
  ListAgentPersonas(req: ListAgentPersonasRequest): Promise<ListAgentPersonasResponse>;
  GetAgentPersona(req: GetAgentPersonaRequest): Promise<GetAgentPersonaResponse>;
  ListAgentCapabilities(req: ListAgentCapabilitiesRequest): Promise<ListAgentCapabilitiesResponse>;
  CloudAgentsCreateAgent(req: CloudAgentsCreateAgentRequest): Promise<CloudAgentsCreateAgentResponse>;
  CloudAgentsGetAgent(req: CloudAgentsGetAgentRequest): Promise<CloudAgentsGetAgentResponse>;
  CloudAgentsSendMessage(req: CloudAgentsSendMessageRequest): Promise<CloudAgentsSendMessageResponse>;
  CloudAgentsGetMessages(req: CloudAgentsGetMessagesRequest): Promise<CloudAgentsGetMessagesResponse>;
  CloudAgentsGetMessagesStream(req: CloudAgentsGetMessagesStreamRequest): AsyncIterable<CloudAgentsGetMessagesStreamResponse>;  // server streaming
  CloudAgentsRenameAgent(req: CloudAgentsRenameAgentRequest): Promise<CloudAgentsRenameAgentResponse>;
  CloudAgentsDeleteAgent(req: CloudAgentsDeleteAgentRequest): Promise<CloudAgentsDeleteAgentResponse>;
  CloudAgentsArchiveAgent(req: CloudAgentsArchiveAgentRequest): Promise<CloudAgentsArchiveAgentResponse>;
  CloudAgentsUnarchiveAgent(req: CloudAgentsUnarchiveAgentRequest): Promise<CloudAgentsUnarchiveAgentResponse>;
  CloudAgentsBatchGetMessageCounts(req: CloudAgentsBatchGetMessageCountsRequest): Promise<CloudAgentsBatchGetMessageCountsResponse>;
  CloudAgentsRefreshGitCredentials(req: CloudAgentsRefreshGitCredentialsRequest): Promise<CloudAgentsRefreshGitCredentialsResponse>;
  CloudAgentsHandoffToPoseidon(req: CloudAgentsHandoffToPoseidonRequest): Promise<CloudAgentsHandoffToPoseidonResponse>;
  CloudExpertsCreateExpert(req: CloudExpertsCreateExpertRequest): Promise<CloudExpertsCreateExpertResponse>;
  CloudExpertsGetExpert(req: CloudExpertsGetExpertRequest): Promise<CloudExpertsGetExpertResponse>;
  CloudExpertsUpdateExpert(req: CloudExpertsUpdateExpertRequest): Promise<CloudExpertsUpdateExpertResponse>;
  CloudExpertsDeleteExpert(req: CloudExpertsDeleteExpertRequest): Promise<CloudExpertsDeleteExpertResponse>;
  CloudExpertsListExperts(req: CloudExpertsListExpertsRequest): Promise<CloudExpertsListExpertsResponse>;
  CloudExpertsListExpertsWithUsage(req: CloudExpertsListExpertsWithUsageRequest): Promise<CloudExpertsListExpertsWithUsageResponse>;
  CloudExpertsListVersions(req: CloudExpertsListVersionsRequest): Promise<CloudExpertsListVersionsResponse>;
  CloudExpertsGetVersion(req: CloudExpertsGetVersionRequest): Promise<CloudExpertsGetVersionResponse>;
  CloudExpertsRestoreExpert(req: CloudExpertsRestoreExpertRequest): Promise<CloudExpertsRestoreExpertResponse>;
  CloudExpertsCreateAgentFromExpert(req: CloudExpertsCreateAgentFromExpertRequest): Promise<CloudExpertsCreateAgentFromExpertResponse>;
  CloudResidentsCreateResident(req: CloudResidentsCreateResidentRequest): Promise<CloudResidentsCreateResidentResponse>;
  CloudResidentsGetResident(req: CloudResidentsGetResidentRequest): Promise<CloudResidentsGetResidentResponse>;
  CloudResidentsUpdateResident(req: CloudResidentsUpdateResidentRequest): Promise<CloudResidentsUpdateResidentResponse>;
  CloudResidentsSetResidentTenantAccess(req: CloudResidentsSetResidentTenantAccessRequest): Promise<CloudResidentsSetResidentTenantAccessResponse>;
  CloudResidentsDeleteResident(req: CloudResidentsDeleteResidentRequest): Promise<CloudResidentsDeleteResidentResponse>;
  CloudResidentsListResidents(req: CloudResidentsListResidentsRequest): Promise<CloudResidentsListResidentsResponse>;
  CloudResidentsStartResident(req: CloudResidentsStartResidentRequest): Promise<CloudResidentsStartResidentResponse>;
  CloudResidentsStopResident(req: CloudResidentsStopResidentRequest): Promise<CloudResidentsStopResidentResponse>;
  CloudResidentsListSessions(req: CloudResidentsListSessionsRequest): Promise<CloudResidentsListSessionsResponse>;
  CloudResidentsListVersions(req: CloudResidentsListVersionsRequest): Promise<CloudResidentsListVersionsResponse>;
  CloudResidentsGetVersion(req: CloudResidentsGetVersionRequest): Promise<CloudResidentsGetVersionResponse>;
  CloudResidentsRestoreResident(req: CloudResidentsRestoreResidentRequest): Promise<CloudResidentsRestoreResidentResponse>;
  CloudEnvironmentsListEnvironments(req: CloudEnvironmentsListEnvironmentsRequest): Promise<CloudEnvironmentsListEnvironmentsResponse>;
  CloudEnvironmentsGetEnvironment(req: CloudEnvironmentsGetEnvironmentRequest): Promise<CloudEnvironmentsGetEnvironmentResponse>;
  CloudEnvironmentsCreateBaseImage(req: CloudEnvironmentsCreateBaseImageRequest): Promise<CloudEnvironmentsCreateBaseImageResponse>;
  CloudEnvironmentsUpdateBaseImage(req: CloudEnvironmentsUpdateBaseImageRequest): Promise<CloudEnvironmentsUpdateBaseImageResponse>;
  CloudEnvironmentsDeleteBaseImage(req: CloudEnvironmentsDeleteBaseImageRequest): Promise<CloudEnvironmentsDeleteBaseImageResponse>;
  CloudEnvironmentsRestoreBaseImage(req: CloudEnvironmentsRestoreBaseImageRequest): Promise<CloudEnvironmentsRestoreBaseImageResponse>;
  CloudEnvironmentsListVersions(req: CloudEnvironmentsListVersionsRequest): Promise<CloudEnvironmentsListVersionsResponse>;
  CloudEnvironmentsGetVersion(req: CloudEnvironmentsGetVersionRequest): Promise<CloudEnvironmentsGetVersionResponse>;
  CloudEnvironmentsListBaseImageBuilds(req: CloudEnvironmentsListBaseImageBuildsRequest): Promise<CloudEnvironmentsListBaseImageBuildsResponse>;
  CloudEnvironmentsDuplicateBaseImage(req: CloudEnvironmentsDuplicateBaseImageRequest): Promise<CloudEnvironmentsDuplicateBaseImageResponse>;
  CloudEnvironmentsRefreshBaseImage(req: CloudEnvironmentsRefreshBaseImageRequest): Promise<CloudEnvironmentsRefreshBaseImageResponse>;
  CloudEnvironmentsRebuildBaseImage(req: CloudEnvironmentsRebuildBaseImageRequest): Promise<CloudEnvironmentsRebuildBaseImageResponse>;
  CloudEnvironmentsCreateDaemonPool(req: CloudEnvironmentsCreateDaemonPoolRequest): Promise<CloudEnvironmentsCreateDaemonPoolResponse>;
  CloudEnvironmentsDeleteDaemonPool(req: CloudEnvironmentsDeleteDaemonPoolRequest): Promise<CloudEnvironmentsDeleteDaemonPoolResponse>;
  CloudEnvironmentsRestoreDaemonPool(req: CloudEnvironmentsRestoreDaemonPoolRequest): Promise<CloudEnvironmentsRestoreDaemonPoolResponse>;
  CloudEnvironmentsListDaemonPoolDaemons(req: CloudEnvironmentsListDaemonPoolDaemonsRequest): Promise<CloudEnvironmentsListDaemonPoolDaemonsResponse>;
  CloudEventsListEvents(req: CloudEventsListEventsRequest): Promise<CloudEventsListEventsResponse>;
  CloudTunnelsOpen(req: CloudTunnelsOpenRequest): Promise<CloudTunnelsOpenResponse>;
  CloudTunnelsClose(req: CloudTunnelsCloseRequest): Promise<CloudTunnelsCloseResponse>;
  CloudTunnelsList(req: CloudTunnelsListRequest): Promise<CloudTunnelsListResponse>;
  CloudTriggersListWorkflows(req: CloudTriggersListWorkflowsRequest): Promise<CloudTriggersListWorkflowsResponse>;
  CloudTriggersGetWorkflow(req: CloudTriggersGetWorkflowRequest): Promise<CloudTriggersGetWorkflowResponse>;
  CloudTriggersDeleteWorkflow(req: CloudTriggersDeleteWorkflowRequest): Promise<CloudTriggersDeleteWorkflowResponse>;
  CloudTriggersCreateWorkflow(req: CloudTriggersCreateWorkflowRequest): Promise<CloudTriggersCreateWorkflowResponse>;
  CloudTriggersUpdateWorkflow(req: CloudTriggersUpdateWorkflowRequest): Promise<CloudTriggersUpdateWorkflowResponse>;
  CloudTriggersListEventSources(req: CloudTriggersListEventSourcesRequest): Promise<CloudTriggersListEventSourcesResponse>;
  CloudTriggersGetEventSource(req: CloudTriggersGetEventSourceRequest): Promise<CloudTriggersGetEventSourceResponse>;
  CloudTriggersDeleteEventSources(req: CloudTriggersDeleteEventSourcesRequest): Promise<CloudTriggersDeleteEventSourcesResponse>;
  CloudTriggersCreateEventSource(req: CloudTriggersCreateEventSourceRequest): Promise<CloudTriggersCreateEventSourceResponse>;
  CloudWebhooksList(req: CloudWebhooksListRequest): Promise<CloudWebhooksListResponse>;
  CloudWebhooksCreate(req: CloudWebhooksCreateRequest): Promise<CloudWebhooksCreateResponse>;
  CloudWebhooksGet(req: CloudWebhooksGetRequest): Promise<CloudWebhooksGetResponse>;
  CloudWebhooksDelete(req: CloudWebhooksDeleteRequest): Promise<CloudWebhooksDeleteResponse>;
  CloudWebhooksUpdate(req: CloudWebhooksUpdateRequest): Promise<CloudWebhooksUpdateResponse>;
  CloudWebhooksSetSecret(req: CloudWebhooksSetSecretRequest): Promise<CloudWebhooksSetSecretResponse>;
  CloudWebhooksGetSetupInstructions(req: CloudWebhooksGetSetupInstructionsRequest): Promise<CloudWebhooksGetSetupInstructionsResponse>;
  CloudSpacesListSpaces(req: CloudSpacesListSpacesRequest): Promise<CloudSpacesListSpacesResponse>;
  CloudSpacesCreateSpace(req: CloudSpacesCreateSpaceRequest): Promise<CloudSpacesCreateSpaceResponse>;
  CloudSpacesDeleteSpace(req: CloudSpacesDeleteSpaceRequest): Promise<CloudSpacesDeleteSpaceResponse>;
  CloudSpacesUpdateSpace(req: CloudSpacesUpdateSpaceRequest): Promise<CloudSpacesUpdateSpaceResponse>;
  CloudAccessList(req: CloudAccessListRequest): Promise<CloudAccessListResponse>;
  CloudAccessGrant(req: CloudAccessGrantRequest): Promise<CloudAccessGrantResponse>;
  CloudAccessRevoke(req: CloudAccessRevokeRequest): Promise<CloudAccessRevokeResponse>;
  CloudProjectsListProjects(req: CloudProjectsListProjectsRequest): Promise<CloudProjectsListProjectsResponse>;
  CloudProjectsGetProject(req: CloudProjectsGetProjectRequest): Promise<CloudProjectsGetProjectResponse>;
  CloudProjectsCreateProject(req: CloudProjectsCreateProjectRequest): Promise<CloudProjectsCreateProjectResponse>;
  CloudProjectsDeleteProject(req: CloudProjectsDeleteProjectRequest): Promise<CloudProjectsDeleteProjectResponse>;
  CloudProjectsAddAgent(req: CloudProjectsAddAgentRequest): Promise<CloudProjectsAddAgentResponse>;
  CloudProjectsRemoveAgent(req: CloudProjectsRemoveAgentRequest): Promise<CloudProjectsRemoveAgentResponse>;
  CloudIntegrationsCheckSlackStatus(req: CloudIntegrationsCheckSlackStatusRequest): Promise<CloudIntegrationsCheckSlackStatusResponse>;
  CloudIntegrationsGetSlackOAuthUrl(req: CloudIntegrationsGetSlackOAuthUrlRequest): Promise<CloudIntegrationsGetSlackOAuthUrlResponse>;
  CloudIntegrationsListSlackChannels(req: CloudIntegrationsListSlackChannelsRequest): Promise<CloudIntegrationsListSlackChannelsResponse>;
  CloudIntegrationsCheckLinearStatus(req: CloudIntegrationsCheckLinearStatusRequest): Promise<CloudIntegrationsCheckLinearStatusResponse>;
  CloudIntegrationsGetLinearOAuthUrl(req: CloudIntegrationsGetLinearOAuthUrlRequest): Promise<CloudIntegrationsGetLinearOAuthUrlResponse>;
  CloudIntegrationsCheckGitHubAppStatus(req: CloudIntegrationsCheckGitHubAppStatusRequest): Promise<CloudIntegrationsCheckGitHubAppStatusResponse>;
  CloudIntegrationsGetGitHubAppInstallUrl(req: CloudIntegrationsGetGitHubAppInstallUrlRequest): Promise<CloudIntegrationsGetGitHubAppInstallUrlResponse>;
  CloudIntegrationsCheckAtlassianAppStatus(req: CloudIntegrationsCheckAtlassianAppStatusRequest): Promise<CloudIntegrationsCheckAtlassianAppStatusResponse>;
  CloudIntegrationsGetAtlassianAppInstallUrl(req: CloudIntegrationsGetAtlassianAppInstallUrlRequest): Promise<CloudIntegrationsGetAtlassianAppInstallUrlResponse>;
  CloudIntegrationsList(req: CloudIntegrationsListRequest): Promise<CloudIntegrationsListResponse>;
  CloudIntegrationsInvokeAction(req: CloudIntegrationsInvokeActionRequest): Promise<CloudIntegrationsInvokeActionResponse>;
  CloudIntegrationsCreateEventSubscription(req: CloudIntegrationsCreateEventSubscriptionRequest): Promise<CloudIntegrationsCreateEventSubscriptionResponse>;
  CloudIntegrationsListEventSubscriptions(req: CloudIntegrationsListEventSubscriptionsRequest): Promise<CloudIntegrationsListEventSubscriptionsResponse>;
  CloudIntegrationsCancelEventSubscription(req: CloudIntegrationsCancelEventSubscriptionRequest): Promise<CloudIntegrationsCancelEventSubscriptionResponse>;
  CloudIntegrationsClaimSlackChannel(req: CloudIntegrationsClaimSlackChannelRequest): Promise<CloudIntegrationsClaimSlackChannelResponse>;
  CloudIntegrationsReleaseSlackChannel(req: CloudIntegrationsReleaseSlackChannelRequest): Promise<CloudIntegrationsReleaseSlackChannelResponse>;
  CloudIntegrationsRevokeGithubOAuth(req: CloudIntegrationsRevokeGithubOAuthRequest): Promise<CloudIntegrationsRevokeGithubOAuthResponse>;
  CloudIntegrationsRevokeLinearOAuth(req: CloudIntegrationsRevokeLinearOAuthRequest): Promise<CloudIntegrationsRevokeLinearOAuthResponse>;
  ProcessWebhook(req: ProcessWebhookRequest): Promise<ProcessWebhookResponse>;
}
