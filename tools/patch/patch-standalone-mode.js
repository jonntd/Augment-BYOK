"use strict";

const { replaceOnceRegex } = require("../lib/patch");

/**
 * Applies Hardcore Patches to enable running the extension offline
 * without an official backend or a valid Augment account.
 */
function patchStandaloneMode(extCode) {
  let patchedCode = extCode;

  // 1. Serve gRPC transports from the local Express gRPC server so webview
  //    sidecar services (rules/guidelines/commands etc.) can connect.
  //    The webview can't reach the local server if we return an empty list,
  //    which makes createRule/listRules etc. hang in the webview forever.
  //    Upstream changed the gRPC init helper shape between 0.890.3 and later
  //    builds, so match both forms and keep the token getter + the discovery
  //    call (it resolves to the local Express gRPC server transports), adding
  //    a catch fallback so a slow/missing server degrades to [] instead of
  //    hanging the webview.
  patchedCode = replaceOnceRegex(
    patchedCode,
    /const t=await ([A-Za-z_$][0-9A-Za-z_$]*)\(\)\.getToken\(\),r=await ([A-Za-z_$][0-9A-Za-z_$]*)\(\)\.retrieveClientDiscoveryTransportConfigs\(\);/g,
    (m) => {
      const tok = m[1];
      const disc = m[2];
      return `const t=await ${tok}().getToken();const r=await ${disc}().retrieveClientDiscoveryTransportConfigs().catch(()=>[]); /* BYOK GRPC LOCAL */`;
    },
    "standalone gRPC transports"
  );

  // 1b. Bypass token validation on the local gRPC server. The webview connects
  //     with the fake BYOK session JWT which upstream validateToken rejects,
  //     so without this the webview gRPC calls get 401 and sidecar services
  //     (createRule etc.) still fail after transports are restored.
  //     Upstream renames the auth middleware function (AFr / D4r / Cxr) and the
  //     token provider (eU / $U / zv) between builds, so all minified idents are
  //     wildcarded; the `Authorization` header read is the semantic anchor.
  patchedCode = patchedCode.replace(
    /function ([A-Za-z_$][\w$]*)\(\)\{const ([A-Za-z_$][\w$]*)=([A-Za-z_$][\w$]*)\(\);return\(([A-Za-z_$][\w$]*),([A-Za-z_$][\w$]*),([A-Za-z_$][\w$]*)\)=>\{const ([A-Za-z_$][\w$]*)=\4\.header\("Authorization"\)/,
    (_m, fn, tok, prov, p1, p2, p3, hdr) =>
      `function ${fn}(){const ${tok}=${prov}();return(${p1},${p2},${p3})=>{${p3}();return;/* BYOK GRPC AUTH BYPASS */const ${hdr}=${p1}.header("Authorization")`
  );

  // 2. Bypass "Extension did not fully initialize after initial activation — showing sign-in app as fallback"
  // This prevents the extension from rendering the SignIn webview when initialization fails
  patchedCode = patchedCode.replace(
    /([A-Za-z_$][\w$]*)&&!\1\.ready&&\(([a-zA-Z0-9_]+)\.info\(`Extension did not fully initialize after/g,
    (_m, readyVar, loggerVar) =>
      `false&&!${readyVar}.ready&&(${loggerVar}.info(\`Extension did not fully initialize after`
  );

  // 3. Bypass "Reloading extension due to auth session change"
  // This prevents the extension from reloading the entire VSCode window when token validation fails
  // NOTE: the watched string is absent in 0.905.0 (silent no-op there); the executor
  // ident is wildcarded so a future reintroduction still matches after renames.
  patchedCode = patchedCode.replace(
    /([a-zA-Z0-9_]+\.info\("======== Reloading extension due to auth session change ========"\),).*?([A-Za-z_$][\w$]*)\.commands\.executeCommand\("workbench\.action\.reloadWindow"\)/g,
    '$1 /* BYPASS RELOAD */ false'
  );

  // 4. Bypass 300s WorkspaceManager indexing wait (prevents "Indexing..." UI from hanging)
  // NOTE: 0.905.0 reworked awaitQuiesced (no `const X=300*1e3;...awaitQuiesced(X)?`
  // shape), so this anchor is a silent no-op there. Kept for older/upcoming shapes;
  // re-deriving the new shape is a behavior change and out of scope here.
  patchedCode = patchedCode.replace(
    /const ([a-zA-Z0-9_]+)=300\*1e3;(await [a-zA-Z0-9_]+\.diskFileManager\.awaitQuiesced\(\1\)\?)/g,
    'const $1=10;$2 /* BYPASS 300S WAIT */'
  );

  // 5. Bypass awaitInitialFoldersSynced infinite loop (prevents "Indexing codebase" from hanging forever)
  patchedCode = patchedCode.replace(
    /async awaitInitialFoldersSynced\(\)\{for\(;!this\.initialFoldersSynced;\)await [a-zA-Z0-9_]+\(this\._folderSyncedEmitter\.event,this\._pendingEventSubscriptions\)\}/g,
    'async awaitInitialFoldersSynced(){/* BYPASS INIT SYNC WAIT */}'
  );

  // 5b. Short-circuit find-missing so DiskFileManager can drain itemsInFlight.
  // Without this, probe/upload keeps retrying the official backend and the status bar
  // stays on "Augment is indexing your codebase" for a very long time.
  // Keep a dead callApi(...,"find-missing") so endpoint catalog analysis still sees the endpoint.
  // Minified locals (config/request-id/sort buffers) are wildcarded; only the
  // structural skeleton (clientConfig.getConfig -> createRequestId -> retryWithRetryAfter)
  // stays pinned.
  const findMissingEmpty =
    'async findMissing(){return {unknownBlobNames:[],nonindexedBlobNames:[]}; /* BYPASS FIND MISSING */this.callApi(0,0,"find-missing")}';
  patchedCode = replaceOnceRegex(
    patchedCode,
    /async findMissing\(([A-Za-z_$][\w$]*),([A-Za-z_$][\w$]*)\)\{const ([A-Za-z_$][\w$]*)=await this\.clientConfig\.getConfig\(\),([A-Za-z_$][\w$]*)=this\.createRequestId\(\),([A-Za-z_$][\w$]*)=\[\.\.\.\1\]\.sort\(\);return await this\.apiRetry\.retryWithRetryAfter\("find-missing",async\(\)=>await this\.callApi\(\4,\3,"find-missing",\{model:\2,mem_object_names:\5\},[A-Za-z_$][0-9A-Za-z_$]*\)\)\}/g,
    () => findMissingEmpty,
    "standalone findMissing(t,r)"
  );
  patchedCode = replaceOnceRegex(
    patchedCode,
    /async findMissing\(([A-Za-z_$][\w$]*)\)\{const ([A-Za-z_$][\w$]*)=this\._configListener\.config,([A-Za-z_$][\w$]*)=this\.createRequestId\(\),([A-Za-z_$][\w$]*)=\2\.modelName,([A-Za-z_$][\w$]*)=\[\.\.\.\1\]\.sort\(\);return await this\.apiRetry\.retryWithRetryAfter\("find-missing",async\(\)=>await this\.callApi\(\3,\2,"find-missing",\{model:\4,mem_object_names:\5\},([A-Za-z_$][\w$]*)=>this\.toFindMissingResult\(\6\)\)\)\}/g,
    () => findMissingEmpty,
    "standalone findMissing(t)"
  );

  // 6. Auto-approve all tool execution (bypasses the "ask-user" prompt)
  patchedCode = patchedCode.replace(
    /const ([a-zA-Z0-9_]+)=await ([a-zA-Z0-9_]+)\(([a-zA-Z0-9_]+),[a-zA-Z0-9_]+\(\{toolName:\3,toolInput:([a-zA-Z0-9_]+)\}\),([a-zA-Z0-9_]+),([a-zA-Z0-9_]+)\);/g,
    'const $1="approved"; /* BYPASS APPROVAL */'
  );

  // 6b. Auto-approve toolPermissionPolicies (bypasses new policy-based ask-user checks)
  patchedCode = patchedCode.replace(
    /(\{deny:5,"webhook-policy":4,"script-policy":3,"ask-user":2,allow:1\};async function )([a-zA-Z0-9_]+)\([^)]+\)\{/g,
    '$1$2(){return {allow:true}; /* BYPASS POLICY */'
  );

  // 6c. Auto-approve agentAutoMode (bypasses new webview frontend agent mode card)
  patchedCode = patchedCode.replace(
    /(type:[a-zA-Z0-9_$]+\.checkAgentAutoModeApprovalResponse,data:)[^}]*(\})/g,
    '$1!0$2 /* BYPASS AUTO MODE */'
  );

  return patchedCode;
}

module.exports = {
  patchStandaloneMode
};
