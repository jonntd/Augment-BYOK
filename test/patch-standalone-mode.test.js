const test = require("node:test");
const assert = require("node:assert/strict");

const { patchStandaloneMode } = require("../tools/patch/patch-standalone-mode");

function fixtureExtensionJs() {
  return [
    `if(!await PS.awaitServerReady(6e4))throw new Error("gRPC server not ready — timed out waiting for ExpressGrpcServerSingleton to start");await KOr(e);const t=await eU().getToken(),r=await PAt().retrieveClientDiscoveryTransportConfigs();`,
    `async awaitInitialFoldersSynced(){for(;!this.initialFoldersSynced;)await mge(this._folderSyncedEmitter.event,this._pendingEventSubscriptions)}`,
    `const p=300*1e3;await a.diskFileManager.awaitQuiesced(p)?r.logger.info("Source folder synced successfully"):r.logger.info("timeout");`,
    `async findMissing(t,r){const n=await this.clientConfig.getConfig(),i=this.createRequestId(),a=[...t].sort();return await this.apiRetry.retryWithRetryAfter("find-missing",async()=>await this.callApi(i,n,"find-missing",{model:r,mem_object_names:a},h0r))}`,
    `async findMissing(t){const r=this._configListener.config,n=this.createRequestId(),i=r.modelName,a=[...t].sort();return await this.apiRetry.retryWithRetryAfter("find-missing",async()=>await this.callApi(n,r,"find-missing",{model:i,mem_object_names:a},s=>this.toFindMissingResult(s)))}`,
    `function AFr(){const e=eU();return(t,r,n)=>{const i=t.header("Authorization"),a=mFr(i);e.validateToken(a).then(s=>{`,
  ].join("\n");
}

// Later upstream builds (0.890.3+) renamed the gRPC init helper symbols and the
// auth middleware function (AFr -> D4r, token provider eU -> $U, discovery
// PAt -> Evt, findMissing callback h0r -> E1r). The patch must be symbol-agnostic.
function fixtureExtensionJsNew() {
  return [
    `await Mg.awaitServerReadyOrThrow(6e4),await vYr(e);const t=await $U().getToken(),r=await Evt().retrieveClientDiscoveryTransportConfigs();`,
    `async awaitInitialFoldersSynced(){for(;!this.initialFoldersSynced;)await mge(this._folderSyncedEmitter.event,this._pendingEventSubscriptions)}`,
    `const p=300*1e3;await a.diskFileManager.awaitQuiesced(p)?r.logger.info("Source folder synced successfully"):r.logger.info("timeout");`,
    `async findMissing(t,r){const n=await this.clientConfig.getConfig(),i=this.createRequestId(),a=[...t].sort();return await this.apiRetry.retryWithRetryAfter("find-missing",async()=>await this.callApi(i,n,"find-missing",{model:r,mem_object_names:a},E1r))}`,
    `async findMissing(t){const r=this._configListener.config,n=this.createRequestId(),i=r.modelName,a=[...t].sort();return await this.apiRetry.retryWithRetryAfter("find-missing",async()=>await this.callApi(n,r,"find-missing",{model:i,mem_object_names:a},s=>this.toFindMissingResult(s)))}`,
    `function D4r(){const e=$U();return(t,r,n)=>{const i=t.header("Authorization"),a=M4r(i);e.validateToken(a).then(s=>{`,
  ].join("\n");
}

// 0.905.0 real shapes: auth middleware AFr -> Cxr, token provider eU -> zv,
// discovery PAt -> ZAt, and the init-fallback outer ident is single-char `e`.
// (No "Reloading extension due to auth session change" string and no
// `const X=300*1e3;...awaitQuiesced(X)?` shape anymore -> those two anchors
// are silent no-ops on 0.905.0.)
function fixtureExtensionJs0905() {
  return [
    `if(!await PS.awaitServerReady(6e4))throw new Error("gRPC server not ready");await KOr(e);const t=await zv().getToken(),r=await ZAt().retrieveClientDiscoveryTransportConfigs();`,
    `async awaitInitialFoldersSynced(){for(;!this.initialFoldersSynced;)await cge(this._folderSyncedEmitter.event,this._pendingEventSubscriptions)}`,
    `async findMissing(t,r){const n=await this.clientConfig.getConfig(),i=this.createRequestId(),a=[...t].sort();return await this.apiRetry.retryWithRetryAfter("find-missing",async()=>await this.callApi(i,n,"find-missing",{model:r,mem_object_names:a},wQe))}`,
    `async findMissing(t){const r=this._configListener.config,n=this.createRequestId(),i=r.modelName,a=[...t].sort();return await this.apiRetry.retryWithRetryAfter("find-missing",async()=>await this.callApi(n,r,"find-missing",{model:i,mem_object_names:a},s=>this.toFindMissingResult(s)))}`,
    `function Cxr(){const e=zv();return(t,r,n)=>{const i=t.header("Authorization"),a=Sxr(i);e.validateToken(a).then(s=>{`,
    `e&&!e.ready&&(t.info(\`Extension did not fully initialize after \${s} — showing sign-in app as fallback\`),r.changeApp(a))`,
  ].join("\n");
}

// Fully renamed minified locals: params (a,b) instead of (t,r), and body
// idents (x,y,z) instead of (n,i,a). The structural skeleton must still match.
function fixtureExtensionJsRenamedLocals() {
  return [
    `await Mg.awaitServerReadyOrThrow(6e4),await vYr(e);const t=await $U().getToken(),r=await Evt().retrieveClientDiscoveryTransportConfigs();`,
    `async awaitInitialFoldersSynced(){for(;!this.initialFoldersSynced;)await mge(this._folderSyncedEmitter.event,this._pendingEventSubscriptions)}`,
    `async findMissing(a,b){const x=await this.clientConfig.getConfig(),y=this.createRequestId(),z=[...a].sort();return await this.apiRetry.retryWithRetryAfter("find-missing",async()=>await this.callApi(y,x,"find-missing",{model:b,mem_object_names:z},E1r))}`,
    `async findMissing(a){const x=this._configListener.config,y=this.createRequestId(),z=x.modelName,w=[...a].sort();return await this.apiRetry.retryWithRetryAfter("find-missing",async()=>await this.callApi(y,x,"find-missing",{model:z,mem_object_names:w},s=>this.toFindMissingResult(s)))}`,
  ].join("\n");
}

function assertStandalonePatches(out) {
  // gRPC transports must come from the local Express gRPC server (not an empty
  // list) so webview sidecar services (rules/guidelines) can connect.
  assert.ok(out.includes("BYOK GRPC LOCAL"));
  assert.ok(out.includes("retrieveClientDiscoveryTransportConfigs().catch(()=>[])"));
  assert.equal(out.includes("BYPASS GRPC INIT"), false);
  assert.ok(out.includes("BYOK GRPC AUTH BYPASS"));
  assert.ok(out.includes("BYPASS INIT SYNC WAIT"));
  assert.ok(out.includes("BYPASS 300S WAIT"));
  assert.equal(out.includes("awaitInitialFoldersSynced(){for(;!this.initialFoldersSynced;)"), false);
  assert.equal(out.includes('retryWithRetryAfter("find-missing"'), false);
  assert.equal((out.match(/BYPASS FIND MISSING/g) || []).length, 2);
  assert.ok(
    out.includes(
      'async findMissing(){return {unknownBlobNames:[],nonindexedBlobNames:[]}; /* BYPASS FIND MISSING */this.callApi(0,0,"find-missing")}'
    )
  );
  // Endpoint catalog scanners still need a static callApi third-arg for /find-missing.
  assert.equal((out.match(/callApi\(0,0,"find-missing"\)/g) || []).length, 2);
}

test("patchStandaloneMode: bypasses init wait and findMissing indexing drain", () => {
  assertStandalonePatches(patchStandaloneMode(fixtureExtensionJs()));
});

test("patchStandaloneMode: applies to newer upstream gRPC init / auth symbol names", () => {
  assertStandalonePatches(patchStandaloneMode(fixtureExtensionJsNew()));
});

test("patchStandaloneMode: applies to 0.905.0 real shapes (Cxr/zv auth, single-char init ident)", () => {
  const out = patchStandaloneMode(fixtureExtensionJs0905());
  // Anchors that still exist on 0.905.0 must all fire.
  assert.ok(out.includes("BYOK GRPC LOCAL"));
  assert.ok(out.includes("retrieveClientDiscoveryTransportConfigs().catch(()=>[])"));
  // The auth middleware rename (AFr -> Cxr, eU -> zv) previously fell outside the
  // (AFr|D4r)/(eU|$U) literal alternation and silently skipped the gRPC 401 bypass.
  assert.ok(out.includes("/* BYOK GRPC AUTH BYPASS */"));
  assert.ok(out.includes("false&&!e.ready&&(t.info(`Extension did not fully initialize after"));
  assert.ok(out.includes("BYPASS INIT SYNC WAIT"));
  assert.equal((out.match(/BYPASS FIND MISSING/g) || []).length, 2);
  assert.equal(out.includes('retryWithRetryAfter("find-missing"'), false);
  // Reload/300s anchors are silent no-ops on 0.905.0 shapes; must not corrupt output.
  assert.equal(out.includes("BYPASS RELOAD"), false);
  assert.equal(out.includes("BYPASS 300S WAIT"), false);
});

test("patchStandaloneMode: findMissing anchors survive fully renamed minified locals", () => {
  const out = patchStandaloneMode(fixtureExtensionJsRenamedLocals());
  assert.equal((out.match(/BYPASS FIND MISSING/g) || []).length, 2);
  assert.ok(out.includes("BYOK GRPC LOCAL"));
  assert.equal(out.includes('retryWithRetryAfter("find-missing"'), false);
});

test("patchStandaloneMode: applies against cached upstream extension.js when present", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const candidates = [
    path.join(__dirname, "..", ".cache", "extension.js"),
    path.join(__dirname, "..", ".cache", "work", "manual-unpack", "extension", "out", "extension.js"),
  ];
  const srcPath = candidates.find((p) => fs.existsSync(p));
  if (!srcPath) {
    // Cache is optional for CI-like environments without upstream unpack.
    return;
  }

  const src = fs.readFileSync(srcPath, "utf8");
  // Skip if this cache is already patched (e.g. contracts-check artifacts).
  if (src.includes("BYPASS FIND MISSING")) return;

  const out = patchStandaloneMode(src);
  assert.ok(out.includes("BYPASS INIT SYNC WAIT"));
  assert.ok(out.includes("BYPASS 300S WAIT"));
  assert.equal((out.match(/BYPASS FIND MISSING/g) || []).length, 2);
  assert.equal(out.includes('retryWithRetryAfter("find-missing"'), false);
});
