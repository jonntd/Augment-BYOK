(function () {
  "use strict";

  const ns = window.__byokCfgPanel;
  const core = ns && typeof ns === "object" ? ns.__byokCfgPanelCore : null;
  if (!ns || typeof ns.qs !== "function" || !core || typeof core.setUiState !== "function") throw new Error("BYOK panel init failed (missing core)");

  const { normalizeStr, uniq, debugLog } = ns;
  const { getUiState, setUiState, gatherConfigFromDom, summarizeMessageForLog } = core;

  function coerceSelfTestState(v) {
    const st = v && typeof v === "object" ? v : {};
    return {
      running: Boolean(st.running),
      logs: Array.isArray(st.logs) ? st.logs : [],
      report: st.report || null
    };
  }

  function getSelfTestState() {
    return coerceSelfTestState(getUiState()?.selfTest);
  }

  function handleMessage(msg) {
    const t = msg && typeof msg === "object" ? msg.type : "";
    if (t && t !== "selfTestLog" && t !== "status") debugLog("onMessage", summarizeMessageForLog(msg));

    if (t === "status") {
      setUiState({ status: msg.status || "" }, { preserveEdits: true });
      return;
    }
    if (t === "render") {
      setUiState({ cfg: msg.config || {}, runtimeEnabled: msg.runtimeEnabled === true, clearOfficialToken: false, modal: null, dirty: false }, { preserveEdits: false });
      return;
    }
    if (t === "providerModelsFetched") {
      const idx = Number(msg.idx);
      const models = Array.isArray(msg.models) ? msg.models : [];
      const cfg = gatherConfigFromDom();
      cfg.providers = Array.isArray(cfg.providers) ? cfg.providers : [];
      if (!Number.isFinite(idx) || idx < 0 || idx >= cfg.providers.length)
        return setUiState({ status: "Models fetched but provider index invalid." }, { preserveEdits: true });
      cfg.providers[idx] = cfg.providers[idx] && typeof cfg.providers[idx] === "object" ? cfg.providers[idx] : {};
      cfg.providers[idx].models = uniq(models);
      const dm = normalizeStr(cfg.providers[idx].defaultModel);
      if (dm && !cfg.providers[idx].models.includes(dm)) cfg.providers[idx].models = uniq(cfg.providers[idx].models.concat([dm]));
      if (!dm) cfg.providers[idx].defaultModel = cfg.providers[idx].models[0] || "";
      return setUiState({ cfg, status: "Models fetched (pending save).", dirty: true }, { preserveEdits: false });
    }
    if (t === "providerModelsFailed") return setUiState({ status: msg.error || "Fetch models failed." }, { preserveEdits: true });
    if (t === "selfTestStarted") return setUiState({ selfTest: { running: true, logs: [], report: null }, status: "Self Test started..." }, { preserveEdits: true });
    if (t === "selfTestLog") {
      const line = normalizeStr(msg?.line);
      const prev = getSelfTestState();
      const logs = prev.logs.slice();
      if (line) logs.push(line);
      while (logs.length > 600) logs.shift();
      return setUiState({ selfTest: { ...prev, logs } }, { preserveEdits: true });
    }
    if (t === "selfTestDone") {
      const prev = getSelfTestState();
      return setUiState({ selfTest: { ...prev, running: false, report: msg?.report || null }, status: "Self Test finished." }, { preserveEdits: true });
    }
    if (t === "selfTestFailed") {
      const prev = getSelfTestState();
      const err = normalizeStr(msg?.error);
      return setUiState(
        { selfTest: { ...prev, running: false }, status: err ? `Self Test failed: ${err}` : "Self Test failed." },
        { preserveEdits: true }
      );
    }
    if (t === "selfTestCanceled") {
      const prev = getSelfTestState();
      return setUiState({ selfTest: { ...prev, running: false }, status: "Self Test canceled." }, { preserveEdits: true });
    }
    if (t === "officialGetModelsOk") {
      const modelsCount = Number.isFinite(Number(msg?.modelsCount)) ? Number(msg.modelsCount) : 0;
      const defaultModel = normalizeStr(msg?.defaultModel);
      const featureFlagsCount = Number.isFinite(Number(msg?.featureFlagsCount)) ? Number(msg.featureFlagsCount) : 0;
      const elapsedMs = Number.isFinite(Number(msg?.elapsedMs)) ? Math.max(0, Math.floor(Number(msg.elapsedMs))) : 0;
      const parts = [`models=${modelsCount}`];
      if (defaultModel) parts.push(`default=${defaultModel}`);
      if (featureFlagsCount) parts.push(`flags=${featureFlagsCount}`);
      if (elapsedMs) parts.push(`${elapsedMs}ms`);
      const text = parts.join(" ");
      return setUiState({ status: "Official /get-models OK.", officialTest: { running: false, ok: true, text } }, { preserveEdits: true });
    }
    if (t === "officialGetModelsFailed") {
      let err = normalizeStr(msg?.error) || "Official /get-models failed.";
      err = err.replace(/^Official\s+\/get-models\s+failed:\s*/i, "");
      return setUiState({ status: "Official /get-models failed.", officialTest: { running: false, ok: false, text: err } }, { preserveEdits: true });
    }
  }

  window.addEventListener("message", (ev) => handleMessage(ev.data));
})();
