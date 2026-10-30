const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const WEBVIEW_DIR = path.resolve(__dirname, "../payload/extension/out/byok/ui/config-panel/webview");

// util.js 必须先加载（提供 escapeHtml/normalizeStr 等真实实现），
// render/*.js 在 IIFE 加载期从 ns 解构这些依赖。
const RENDER_FILES = [
  "util.js",
  "render/index.js",
  "render/providers.js",
  "render/endpoints.js",
  "render/history-summary.js",
  "render/app.js"
];

function loadRenderSandbox() {
  const windowObj = {};
  const sandbox = { window: windowObj, URL, console };
  vm.createContext(sandbox);
  for (const rel of RENDER_FILES) {
    const code = fs.readFileSync(path.join(WEBVIEW_DIR, ...rel.split("/")), "utf8");
    vm.runInContext(code, sandbox, { filename: `webview/${rel}` });
  }
  const ns = windowObj.__byokCfgPanel;
  assert.ok(ns && typeof ns.escapeHtml === "function", "webview namespace should expose escapeHtml after loading util.js + render scripts");
  assert.equal(typeof ns.renderProvidersPanel, "function");
  assert.equal(typeof ns.renderEndpointRulesPanel, "function");
  assert.equal(typeof ns.renderHistorySummaryPanel, "function");
  assert.equal(typeof ns.renderApp, "function");
  return ns;
}

// XSS canary 与“期望的转义形态”都硬编码在这里：
// - 断言原始 canary 绝不出现在输出里（等价于动态值必须包 escapeHtml）
// - 断言转义形态确实出现（若 escapeHtml 自身回归——例如漏掉单引号——测试会失败，
//   因为期望值不是从 ns.escapeHtml 派生的，不构成循环验证）
const CANARY_SCRIPT_RAW = "<script>byokxss_b</script>";
const CANARY_SCRIPT_ESCAPED = "&lt;script&gt;byokxss_b&lt;/script&gt;";
const CANARY_IMG_RAW = '<img src=x onerror="byokxss_a">';
const CANARY_IMG_ONERROR_RAW = 'onerror="byokxss_a';
const CANARY_IMG_ESCAPED = "&lt;img src=x onerror=&quot;byokxss_a&quot;&gt;";
const CANARY_QUOTE_ONMOUSEOVER_RAW = 'onmouseover="byokxss_c';
const CANARY_QUOTE_ONMOUSEOVER_ESCAPED = "onmouseover=&quot;byokxss_c";
const CANARY_TAG_RAW = "<b>byokxss_d</b>";
const CANARY_TAG_ESCAPED = "&lt;b&gt;byokxss_d&lt;/b&gt;";
const CANARY_AMP_RAW = "a&b";
const CANARY_AMP_ESCAPED = "a&amp;b";
const CANARY_SQUOTE_RAW = "it's";
const CANARY_SQUOTE_ESCAPED = "it&#39;s";

function assertNoRawCanary(html, label) {
  assert.ok(!html.includes("<script>"), `${label}: raw <script> tag must never appear in rendered HTML`);
  assert.ok(!html.includes(CANARY_SCRIPT_RAW), `${label}: raw script canary must not appear`);
  assert.ok(!html.includes(CANARY_IMG_RAW), `${label}: raw img canary must not appear`);
  assert.ok(!html.includes(CANARY_IMG_ONERROR_RAW), `${label}: raw onerror attribute must not appear`);
  assert.ok(!html.includes(CANARY_QUOTE_ONMOUSEOVER_RAW), `${label}: raw quote-break attribute must not appear`);
  assert.ok(!html.includes(CANARY_TAG_RAW), `${label}: raw <b> canary must not appear`);
  assert.ok(!html.includes("<script"), `${label}: no raw <script prefix at all`);
}

test("webview render: escapeHtml escapes all HTML-significant characters", () => {
  const ns = loadRenderSandbox();
  assert.equal(ns.escapeHtml('&<>"\''), "&amp;&lt;&gt;&quot;&#39;");
  assert.equal(ns.escapeHtml(null), "");
  assert.equal(ns.escapeHtml(undefined), "");
  assert.equal(ns.escapeHtml(0), "0");
});

test("webview render: renderProvidersPanel escapes provider id/type/baseUrl/models/defaultModel", () => {
  const ns = loadRenderSandbox();
  const html = ns.renderProvidersPanel({
    providers: [
      {
        id: CANARY_IMG_RAW,
        type: CANARY_SCRIPT_RAW,
        baseUrl: `https://x/${CANARY_QUOTE_ONMOUSEOVER_RAW}`,
        apiKey: "sk-test",
        models: [CANARY_AMP_RAW],
        defaultModel: CANARY_SQUOTE_RAW
      }
    ],
    providerExpanded: {}
  });

  assertNoRawCanary(html, "providers panel");
  assert.ok(html.includes(CANARY_SCRIPT_ESCAPED), "provider type must be escaped (badge/input/option)");
  assert.ok(html.includes(CANARY_IMG_ESCAPED), "provider id must be escaped (title/key/value)");
  assert.ok(html.includes(CANARY_QUOTE_ONMOUSEOVER_ESCAPED), "baseUrl must be escaped including quotes");
  assert.ok(html.includes(CANARY_AMP_ESCAPED), "model option value must be escaped (&)");
  assert.ok(html.includes(CANARY_SQUOTE_ESCAPED), "defaultModel option must be escaped (single quote)");
});

test("webview render: renderEndpointRulesPanel escapes rule endpoint/providerId/model/search text", () => {
  const ns = loadRenderSandbox();
  const cfg = {
    providers: [],
    routing: {
      rules: {
        [`/ep${CANARY_IMG_RAW}`]: { mode: "byok", providerId: CANARY_SCRIPT_RAW, model: `x ${CANARY_QUOTE_ONMOUSEOVER_RAW}` }
      }
    }
  };
  const html = ns.renderEndpointRulesPanel({ cfg, endpointSearchText: CANARY_SCRIPT_RAW });

  assertNoRawCanary(html, "endpoint rules panel");
  assert.ok(html.includes(CANARY_IMG_ESCAPED), "unknown rule endpoint must be escaped (row/data attrs/mono text)");
  assert.ok(html.includes(CANARY_SCRIPT_ESCAPED), "unknown providerId option and search input must be escaped");
  assert.ok(html.includes(CANARY_QUOTE_ONMOUSEOVER_ESCAPED), "model option must be escaped including quotes");
});

test("webview render: renderHistorySummaryPanel escapes prompt/overrides/provider ids/models", () => {
  const ns = loadRenderSandbox();
  const cfg = {
    historySummary: {
      enabled: true,
      prompt: CANARY_SCRIPT_RAW,
      contextWindowTokensOverrides: { [CANARY_TAG_RAW]: 400000 }
    }
  };
  const providers = [
    {
      id: `<optgroup ${CANARY_QUOTE_ONMOUSEOVER_RAW}>`,
      defaultModel: CANARY_AMP_RAW,
      models: [CANARY_AMP_RAW]
    }
  ];
  const html = ns.renderHistorySummaryPanel({ cfg, providers });

  assertNoRawCanary(html, "history summary panel");
  assert.ok(html.includes(CANARY_SCRIPT_ESCAPED), "prompt textarea content must be escaped");
  assert.ok(html.includes(CANARY_TAG_ESCAPED), "contextWindowTokensOverrides JSON must be escaped");
  assert.ok(html.includes(CANARY_QUOTE_ONMOUSEOVER_ESCAPED), "provider id in optgroup label / option value must be escaped");
  assert.ok(html.includes(CANARY_AMP_ESCAPED), "model option value must be escaped (&)");
});

test("webview render: renderApp escapes status/official/selfTest/modal/provider sections", () => {
  const ns = loadRenderSandbox();
  const cfg = {
    official: { completionUrl: CANARY_AMP_RAW, apiToken: "", disableContextInjection: false },
    providers: [
      {
        id: CANARY_IMG_RAW,
        type: CANARY_SCRIPT_RAW,
        baseUrl: `https://x/${CANARY_QUOTE_ONMOUSEOVER_RAW}`,
        apiKey: "sk-test",
        models: ["m1"],
        defaultModel: "m1",
        headers: { [CANARY_TAG_RAW]: "v" }
      }
    ],
    historySummary: {},
    routing: { rules: {} }
  };
  const html = ns.renderApp({
    cfg,
    runtimeEnabled: true,
    status: CANARY_SCRIPT_RAW,
    modal: { kind: "headers", idx: 0 },
    dirty: false,
    endpointSearch: "",
    selfTest: { logs: [CANARY_SCRIPT_RAW], report: null },
    selfTestProviderKeys: [],
    officialTest: { ok: false, text: CANARY_SQUOTE_RAW },
    providerExpanded: {}
  });

  assertNoRawCanary(html, "app shell");
  assert.ok(html.includes("&lt;script&gt;byokxss_b&lt;/script&gt;"), "status bar / selfTest log / type badge must be escaped");
  assert.ok(html.includes(CANARY_AMP_ESCAPED), "official completionUrl input value must be escaped");
  assert.ok(html.includes(CANARY_SQUOTE_ESCAPED), "officialTest result text must be escaped (inline + title attr)");
  assert.ok(html.includes(CANARY_TAG_ESCAPED), "modal textarea (headers JSON) must be escaped");
  assert.ok(html.includes(CANARY_IMG_ESCAPED), "self-test provider checkbox key/title must be escaped");
});
