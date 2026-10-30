(function () {
  "use strict";

  const ns = window.__byokCfgPanel;
  const core = ns && typeof ns === "object" ? ns.__byokCfgPanelCore : null;
  if (!ns || typeof ns.qs !== "function" || !core || typeof core.setUiState !== "function") throw new Error("BYOK panel init failed (missing core)");

  const { normalizeStr, defaultBaseUrlForProviderType } = ns;
  const { setUiState, markDirty, setEndpointSearch, gatherConfigFromDom, gatherSelfTestProviderKeysFromDom, postToExtension, setPersistedState } = core;

  function handleRuleChange(el) {
    const ep = normalizeStr(el.getAttribute("data-rule-ep"));
    const key = normalizeStr(el.getAttribute("data-rule-key"));
    const cfg = gatherConfigFromDom();
    cfg.routing = cfg.routing && typeof cfg.routing === "object" ? cfg.routing : {};
    cfg.routing.rules = cfg.routing.rules && typeof cfg.routing.rules === "object" ? cfg.routing.rules : {};

    if (key === "mode") {
      const nextMode = normalizeStr(el.value);
      if (!nextMode) {
        if (cfg.routing.rules[ep]) delete cfg.routing.rules[ep];
        return setUiState({ cfg, status: `Rule cleared: ${ep} (use default, pending save).`, dirty: true }, { preserveEdits: false });
      }
      const r = cfg.routing.rules[ep] && typeof cfg.routing.rules[ep] === "object" ? cfg.routing.rules[ep] : (cfg.routing.rules[ep] = {});
      r.mode = nextMode;
      if (nextMode !== "byok") {
        r.providerId = "";
        r.model = "";
      }
      return setUiState({ cfg, status: `Rule mode changed: ${ep} (pending save).`, dirty: true }, { preserveEdits: false });
    }

    if (key === "providerId") {
      const r = cfg.routing.rules[ep] && typeof cfg.routing.rules[ep] === "object" ? cfg.routing.rules[ep] : (cfg.routing.rules[ep] = {});
      r.mode = "byok";
      const pid = normalizeStr(r.providerId);
      if (!pid) {
        r.model = "";
      } else {
        const ps = Array.isArray(cfg.providers) ? cfg.providers : [];
        const p = ps.find((x) => normalizeStr(x?.id) === pid);
        const models = Array.isArray(p?.models) ? p.models.map((m) => normalizeStr(m)).filter(Boolean) : [];
        const m = normalizeStr(r.model);
        if (m && models.length && !models.includes(m)) r.model = "";
      }
      return setUiState({ cfg, status: `Rule provider changed: ${ep} (pending save).`, dirty: true }, { preserveEdits: false });
    }

    if (key === "model") {
      const r = cfg.routing.rules[ep] && typeof cfg.routing.rules[ep] === "object" ? cfg.routing.rules[ep] : (cfg.routing.rules[ep] = {});
      r.mode = "byok";
      return setUiState({ cfg, status: `Rule model changed: ${ep} (pending save).`, dirty: true }, { preserveEdits: false });
    }

    return setUiState({ cfg, status: `Rule updated: ${ep} (pending save).`, dirty: true }, { preserveEdits: false });
  }

  function handleChange(el) {
    if (!el || typeof el.matches !== "function") return;
    if (el.matches("input[type=\"checkbox\"][data-selftest-provider-key]")) {
      const keys = gatherSelfTestProviderKeysFromDom();
      setPersistedState({ selfTestProviderKeys: keys });
      return setUiState({ selfTestProviderKeys: keys }, { preserveEdits: true });
    }
    if (el.matches("#runtimeEnabledToggle")) {
      const enable = Boolean(el.checked);
      postToExtension({ type: enable ? "enableRuntime" : "disableRuntime" });
      return setUiState({ status: enable ? "Enabling runtime..." : "Disabling runtime..." }, { preserveEdits: true });
    }

    if (el.matches("[data-rule-ep][data-rule-key]")) return handleRuleChange(el);
    if (el.matches("[data-p-key=\"type\"]")) {
      const idx = Number(el.getAttribute("data-p-idx"));
      const nextType = normalizeStr(el.value);
      const cfg = gatherConfigFromDom();
      cfg.providers = Array.isArray(cfg.providers) ? cfg.providers : [];
      const p =
        Number.isFinite(idx) && idx >= 0 && idx < cfg.providers.length && cfg.providers[idx] && typeof cfg.providers[idx] === "object"
          ? cfg.providers[idx]
          : null;
      if (!p) return setUiState({ status: "Provider type changed but provider index invalid." }, { preserveEdits: true });
      if (!normalizeStr(p.baseUrl)) {
        const d = normalizeStr(typeof defaultBaseUrlForProviderType === "function" ? defaultBaseUrlForProviderType(nextType) : "");
        if (d) {
          p.baseUrl = d;
          return setUiState({ cfg, status: "Provider type changed: baseUrl set to default (pending save).", dirty: true }, { preserveEdits: false });
        }
      }
      return setUiState({ cfg, status: "Provider updated (pending save).", dirty: true }, { preserveEdits: false });
    }

    if (el.matches("[data-p-key=\"defaultModel\"],[data-p-key=\"thinkingLevel\"]")) return setUiState({ status: "Provider updated (pending save).", dirty: true }, { preserveEdits: true });
    if (el.matches("#historySummaryEnabled,#historySummaryByokModel,#historySummaryRollingSummary,#historySummaryTriggerStrategy"))
      return markDirty("History summary updated (pending save).");
  }

  function handleInput(el) {
    if (!el || typeof el.matches !== "function") return;
    if (el.matches("#endpointSearch")) return setEndpointSearch(el.value);
    if (el.matches("#modalText")) return;

    // providers: live validation (avoid full rerender on every keystroke)
    if (el.matches("input[data-p-key=\"id\"],input[data-p-key=\"baseUrl\"]")) {
      const idx = Number(el.getAttribute("data-p-idx"));
      const key = el.getAttribute("data-p-key");
      try {
        if (ns && typeof ns.updateProviderFieldValidationFromDom === "function") ns.updateProviderFieldValidationFromDom(idx, key);
      } catch {}
      return markDirty("Edited (pending save).");
    }

    if (el.matches("input[type=\"text\"],input[type=\"number\"],input[type=\"password\"],input[type=\"url\"],textarea")) return markDirty("Edited (pending save).");
  }

  document.addEventListener("change", (ev) => handleChange(ev.target));
  document.addEventListener("input", (ev) => handleInput(ev.target));
})();
