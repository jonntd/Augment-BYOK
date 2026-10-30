(function () {
  "use strict";

  const ns = window.__byokCfgPanel;
  const core = ns && typeof ns === "object" ? ns.__byokCfgPanelCore : null;
  if (!ns || typeof ns.qs !== "function" || !core || typeof core.setUiState !== "function") throw new Error("BYOK panel init failed (missing core)");

  const { qs, normalizeStr, uniq, parseModelsTextarea, parseJsonOrEmptyObject, debugLog, newRequestId, defaultBaseUrlForProviderType } = ns;
  const { getUiState, setUiState, gatherConfigFromDom, gatherSelfTestProviderKeysFromDom, postToExtension, setPersistedState } = core;

  function handleAction(action, btn) {
    const a = normalizeStr(action);
    if (!a) return;
    const idxForLog = btn && typeof btn.getAttribute === "function" ? Number(btn.getAttribute("data-idx")) : NaN;
    if (Number.isFinite(idxForLog)) debugLog("action", { action: a, idx: idxForLog });
    else debugLog("action", { action: a });
    if (a === "toggleProviderCard") {
      const card = btn && btn.closest ? btn.closest("[data-provider-card]") : null;
      if (!card) return;
      card.classList.toggle("is-expanded");
      const key = normalizeStr(card.getAttribute("data-provider-key"));
      if (key) {
        const st = getUiState();
        const next = st.providerExpanded && typeof st.providerExpanded === "object" ? { ...st.providerExpanded } : {};
        next[key] = card.classList.contains("is-expanded");
        st.providerExpanded = next;
        setPersistedState({ providerExpanded: next });
      }
      return;
    }
    if (a === "clearOfficialToken") return setUiState({ clearOfficialToken: true, status: "Official token cleared (pending save).", dirty: true }, { preserveEdits: true });
    if (a === "fetchProviderModels") {
      const idx = btn && typeof btn.getAttribute === "function" ? Number(btn.getAttribute("data-idx")) : NaN;
      const cfg = gatherConfigFromDom();
      cfg.providers = Array.isArray(cfg.providers) ? cfg.providers : [];
      const p = Number.isFinite(idx) && idx >= 0 && idx < cfg.providers.length ? cfg.providers[idx] : null;
      if (!p) return setUiState({ status: "Fetch Models: provider not found." }, { preserveEdits: true });
      const requestId = newRequestId("fetchModels");
      postToExtension({ type: "fetchProviderModels", requestId, idx, provider: p });
      return setUiState({ status: `Fetching models... (Provider #${idx + 1})` }, { preserveEdits: true });
    }
    if (a === "testOfficialGetModels") {
      const requestId = newRequestId("officialGetModels");
      postToExtension({ type: "testOfficialGetModels", requestId, config: gatherConfigFromDom() });
      return setUiState({ status: "Testing Official /get-models...", officialTest: { running: true, ok: null, text: "" } }, { preserveEdits: true });
    }
    if (a === "runSelfTest") {
      const requestId = newRequestId("selfTest");
      postToExtension({ type: "runSelfTest", requestId, config: gatherConfigFromDom(), providerKeys: gatherSelfTestProviderKeysFromDom() });
      return setUiState({ selfTest: { running: true, logs: [], report: null }, status: "Self Test starting..." }, { preserveEdits: true });
    }
    if (a === "cancelSelfTest") {
      postToExtension({ type: "cancelSelfTest" });
      return setUiState({ status: "Canceling Self Test..." }, { preserveEdits: true });
    }
    if (a === "clearSelfTest") return setUiState({ selfTest: { running: false, logs: [], report: null }, status: "Self Test cleared." }, { preserveEdits: true });
    if (a === "selfTestSelectAllProviders") {
      const cfg = gatherConfigFromDom();
      const providers = Array.isArray(cfg.providers) ? cfg.providers : [];
      const keys = uniq(providers.map((p, idx) => normalizeStr(p?.id) || `idx:${idx}`).filter(Boolean));
      setPersistedState({ selfTestProviderKeys: keys });
      return setUiState({ selfTestProviderKeys: keys, status: "Self Test providers: 全选。" }, { preserveEdits: true });
    }
    if (a === "selfTestClearSelectedProviders") {
      setPersistedState({ selfTestProviderKeys: [] });
      return setUiState({ selfTestProviderKeys: [], status: "Self Test providers: 已清空（=全部）。" }, { preserveEdits: true });
    }
    if (a === "editProviderModels") return setUiState({ modal: { kind: "models", idx: Number(btn.getAttribute("data-idx")) } }, { preserveEdits: true });
    if (a === "editProviderHeaders") return setUiState({ modal: { kind: "headers", idx: Number(btn.getAttribute("data-idx")) } }, { preserveEdits: true });
    if (a === "editProviderRequestDefaults") return setUiState({ modal: { kind: "requestDefaults", idx: Number(btn.getAttribute("data-idx")) } }, { preserveEdits: true });
    if (a === "modalCancel") return setUiState({ modal: null, status: "Canceled." }, { preserveEdits: true });
    if (a === "confirmReset") {
      postToExtension({ type: "reset" });
      return setUiState({ modal: null, status: "Resetting..." }, { preserveEdits: true });
    }
    if (a === "modalApply") {
      const st = getUiState();
      const m = st.modal && typeof st.modal === "object" ? st.modal : null;
      const idx = Number(m?.idx);
      const kind = normalizeStr(m?.kind);
      const text = qs("#modalText")?.value ?? "";
      const cfg = gatherConfigFromDom();
      cfg.providers = Array.isArray(cfg.providers) ? cfg.providers : [];
      if (!Number.isFinite(idx) || idx < 0 || idx >= cfg.providers.length)
        return setUiState({ status: "Apply failed: provider index invalid." }, { preserveEdits: true });
      const p = cfg.providers[idx] && typeof cfg.providers[idx] === "object" ? cfg.providers[idx] : (cfg.providers[idx] = {});
      if (kind === "models") p.models = parseModelsTextarea(text);
      else {
        try {
          kind === "headers" ? (p.headers = parseJsonOrEmptyObject(text)) : (p.requestDefaults = parseJsonOrEmptyObject(text));
        } catch {
          return setUiState({ status: "Invalid JSON (kept modal open)." }, { preserveEdits: true });
        }
      }
      return setUiState({ cfg, modal: null, status: "Updated (pending save).", dirty: true }, { preserveEdits: false });
    }
    if (a === "addProvider") {
      const cfg = gatherConfigFromDom();
      cfg.providers = Array.isArray(cfg.providers) ? cfg.providers : [];
      cfg.providers.push({
        id: `provider_${cfg.providers.length + 1}`,
        type: "openai_compatible",
        baseUrl: normalizeStr(typeof defaultBaseUrlForProviderType === "function" ? defaultBaseUrlForProviderType("openai_compatible") : ""),
        apiKey: "",
        models: [],
        defaultModel: "",
        headers: {},
        requestDefaults: {}
      });
      return setUiState({ cfg, status: "Provider added (pending save).", dirty: true }, { preserveEdits: false });
    }
    if (a === "removeProvider") {
      const idx = btn && typeof btn.getAttribute === "function" ? Number(btn.getAttribute("data-idx")) : NaN;
      const cfg = gatherConfigFromDom();
      cfg.providers = Array.isArray(cfg.providers) ? cfg.providers : [];
      if (Number.isFinite(idx) && idx >= 0 && idx < cfg.providers.length) cfg.providers.splice(idx, 1);
      return setUiState({ cfg, status: "Provider removed (pending save).", dirty: true }, { preserveEdits: false });
    }
    if (a === "makeProviderDefault") {
      const idx = btn && typeof btn.getAttribute === "function" ? Number(btn.getAttribute("data-idx")) : NaN;
      const cfg = gatherConfigFromDom();
      cfg.providers = Array.isArray(cfg.providers) ? cfg.providers : [];
      if (!Number.isFinite(idx) || idx <= 0 || idx >= cfg.providers.length)
        return setUiState({ status: "Make Default: provider index invalid." }, { preserveEdits: true });
      const [picked] = cfg.providers.splice(idx, 1);
      cfg.providers.unshift(picked);
      return setUiState({ cfg, status: "Default provider updated (providers[0], pending save).", dirty: true }, { preserveEdits: false });
    }
    if (a === "clearProviderKey") {
      const idx = btn && typeof btn.getAttribute === "function" ? Number(btn.getAttribute("data-idx")) : NaN;
      const cfg = gatherConfigFromDom();
      cfg.providers = Array.isArray(cfg.providers) ? cfg.providers : [];
      if (cfg.providers[idx]) cfg.providers[idx].apiKey = "";
      return setUiState({ cfg, status: "Provider apiKey cleared (pending save).", dirty: true }, { preserveEdits: false });
    }
    if (a === "setProviderBaseUrlDefault") {
      const idx = btn && typeof btn.getAttribute === "function" ? Number(btn.getAttribute("data-idx")) : NaN;
      const cfg = gatherConfigFromDom();
      cfg.providers = Array.isArray(cfg.providers) ? cfg.providers : [];
      const p = cfg.providers[idx] && typeof cfg.providers[idx] === "object" ? cfg.providers[idx] : null;
      if (!p) return setUiState({ status: "Set default Base URL: provider index invalid." }, { preserveEdits: true });
      const t = normalizeStr(p.type);
      const d = normalizeStr(typeof defaultBaseUrlForProviderType === "function" ? defaultBaseUrlForProviderType(t) : "");
      if (!d) return setUiState({ status: `Set default Base URL: unknown provider.type=${t || "(empty)"}` }, { preserveEdits: true });
      p.baseUrl = d;
      return setUiState({ cfg, status: "Provider baseUrl set to default (pending save).", dirty: true }, { preserveEdits: false });
    }

    if (a === "save") {
      postToExtension({ type: "save", config: gatherConfigFromDom() });
      return setUiState({ status: "Saving..." }, { preserveEdits: true });
    }
    if (a === "exportConfig") {
      postToExtension({ type: "exportConfig", config: gatherConfigFromDom() });
      return setUiState({ status: "Exporting..." }, { preserveEdits: true });
    }
    if (a === "importConfig") {
      postToExtension({ type: "importConfig", dirty: Boolean(getUiState()?.dirty) });
      return setUiState({ status: "Importing..." }, { preserveEdits: true });
    }
    if (a === "clearHistorySummaryCache") {
      postToExtension({ type: "clearHistorySummaryCache" });
      return setUiState({ status: "Clearing history summary cache..." }, { preserveEdits: true });
    }
    if (a === "reset") return setUiState({ modal: { kind: "confirmReset" } }, { preserveEdits: true });
    if (a === "reload") {
      postToExtension({ type: "reload" });
      return setUiState({ status: "Reloading..." }, { preserveEdits: true });
    }
    if (a === "reloadWindow") {
      postToExtension({ type: "reloadWindow" });
      return setUiState({ status: "Reload Window requested..." }, { preserveEdits: true });
    }
    debugLog("action.unknown", { action: a });
  }

  document.addEventListener("click", (ev) => {
    const btn = ev.target && ev.target.closest ? ev.target.closest("[data-action]") : null;
    if (btn) handleAction(btn.getAttribute("data-action"), btn);
  });
})();
