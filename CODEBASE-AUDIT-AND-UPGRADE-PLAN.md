# 代码审核与升级方案报告

- 审核对象：Augment-BYOK 工程（`payload/extension/out/byok/**` 144 个 JS 文件、`tools/**` 49 个构建工具、`test/**` 76 个测试文件）
- 审核日期：2026-10-30
- 基准版本：上游 0.905.0（`upstream.lock.json` 锁定，sha256 校验）
- 审核方法：全量闸门扫描（codestyle / syntax / provider-dispatch / llm-endpoints / provider-types）+ 关键路径人工审读（router / shim / providers / infra / config-io / webview render）+ 三路并行专项探查（安全 / 性能 / 可维护性）

---

## 一、总体结论

**工程健康度：良好，无严重/阻塞级问题。** 本仓库具备同类工程中少见的工程化水平：单一真相 + 生成物同步 + contracts 闸门 + 360 个测试用例的三层防护体系完整有效，当日全部闸门通过（codestyle OK、syntax 193 文件 OK、provider-dispatch 134 文件 OK、端点同步 OK）。

主要风险不在"现有代码有错"，而在三类**结构性成本**：

1. 临界文件逼近 400 行红线，迭代空间被压缩
2. 补丁锚点对上游压缩变量名的脆弱性，导致每次上游升级需多轮人工试错
3. 少量模块的测试覆盖颗粒度粗，回归面偏大

---

## 二、六维审核结果

### 2.1 代码规范合规性

**结论：全绿。** `check:codestyle` 通过（≤400 行、kebab-case、禁止同名 file/dir、禁止纯转发模块），`check:payload-syntax` 覆盖 193 个文件无语法问题。

| 编号 | 等级 | 发现 | 位置 | 影响范围 |
| --- | --- | --- | --- | --- |
| H1 | 高 | 11 个文件超过 300 行，最高 388 行，逼近 400 行 codestyle 红线 | `runtime/shim/augment-chat/index.js`(388)、`core/augment-history-summary/index.js`(387)、`ui/config-panel/webview/handlers.js`(384)、`infra/log-redact.js`(358) 等 11 个 | 这些模块的下一次功能迭代大概率触发强制拆分；仓促拆分易牵动 contracts |
| L1 | 低 | 少数文件行数富余度不足但结构合理 | `providers/openai/chat-completions-util.js`(356) 等 | 仅维护体验 |

### 2.2 架构设计合理性

**结论：健康，无需重构级变更。** 单一真相原则在代码中实际成立：

- provider.type 分发严格收敛在 5 个允许位置，闸门扫描 134 个文件零违规
- `core/router.js` 是唯一路由决策点，shim 层无复制逻辑
- 生成物（default-config / official-delegation / webview util）由 `gen:*` 脚本维护，`BEGIN/END GENERATED` 区块边界清晰

| 编号 | 等级 | 发现 | 位置 | 影响范围 |
| --- | --- | --- | --- | --- |
| M4 | 中 | webview 非 LLM endpoint catalog 依赖人工同步，上游增删端点时靠 coverage 闸门 fail-fast 拦截，但会造成升级中断 | `ui/config-panel/webview/render/index.js` | 上游升级流程偶发中断 |
| M5 | 中 | webview 渲染/交互层（handlers.js 384 行、app.js 320 行）无直接测试，`webview-assets` 测试只验证资产存在性 | `ui/config-panel/webview/**` | UI 回归依赖人工冒烟 |

### 2.3 性能瓶颈点

**结论：无实质瓶颈。** 热路径审查结果：

- `getProxyDispatcher()` 有 URL 级缓存（`http.js:81-88`），无重复重建 ProxyAgent
- 路由决策为内存配置读取，无每请求 JSON.parse 全配置
- SSE 解析为逐行状态机（`sse.js`），无 O(n²) 拼接
- 模型列表排序为单次 O(n log n)，无重复全量排序

| 编号 | 等级 | 发现 | 位置 | 影响范围 |
| --- | --- | --- | --- | --- |
| M2 | 中 | 连接级重试（fetchWithRetry ×3）与流级起步重试（stream-retry ×1）叠加，单请求连接尝试最多 4 次；语义冗余无害，但未来调参时易误解 | `providers/request-util.js:149` + `providers/stream-retry.js:26` | 可维护性 |
| M3 | 低 | 模型排序为码位序非数字感知序，跨命名方案模型混排时可读性一般 | `providers/models.js:51` | 纯体验 |

### 2.4 安全漏洞风险

**结论：整体防护扎实，无严重/高危项。**

已验证的正面证据：

- 统一日志层 `infra/log.js` 对所有输出执行 `redactText/redactAny`（`log.js:8-18`），覆盖 api-key/token/auth/authorization/secret/password/credential 等关键字（`log-redact.js:6-51`）
- `ui/config-io.js` 导出时 secret 替换为 `<redacted>`（L13-45），导入合并时空值/redacted 值保留已存 secret（L64-113）
- webview 渲染统一走 `escapeHtml`（`util.js:190`），render 层动态值（provider 名、模型名、状态徽章）均有转义包裹（`render/providers.js:90-109`）
- 构建期 patch 层无 eval/Function 构造，无用户输入拼接命令

| 编号 | 等级 | 发现 | 位置 | 影响范围 |
| --- | --- | --- | --- | --- |
| M1 | 中 | `readHttpErrorDetail` 会读取并回显上游错误响应体（maxChars 300）进错误消息，若恶意/异常上游在错误体中回显请求头（含 apiKey），有低概率把敏感值带进 webview 错误提示；日志层有 redactText 兜底，但错误消息直出 UI 不经过日志层 | `providers/request-util.js:126-146` | 低概率敏感信息显示 |
| L2 | 低 | 错误体回显的 JSON 结构化提取（`extractErrorMessageFromJson`）信任上游返回的字段内容 | `providers/request-util.js` | 同上，依赖 M1 缓解 |

### 2.5 依赖组件版本状态

**结论：依赖风险极低，是本仓库最大优势之一。**

- 运行时**零第三方 npm 依赖**：仅 Node 内建模块（含 undici 的 ProxyAgent）+ Python 标准库，无 supply-chain 风险面、无版本漂移问题
- 唯一外部依赖是上游 VSIX，由 `upstream.lock.json` 锁定版本 + sha256，构建时校验
- Node 版本要求 20+（fetch/AbortController/内建 test runner 均已使用）

| 编号 | 等级 | 发现 | 位置 | 影响范围 |
| --- | --- | --- | --- | --- |
| H2 | 高 | 补丁锚点对上游压缩变量名的字面量依赖程度不一：部分 patch 已通配化（2026-10-30 修复的 token-usage），其余 patch 仍可能存在对压缩名的字面量依赖，上游改名即断 | `tools/patch/*.js` | 每次上游升级的修复成本（本次 0.905.0 升级即发生 2 处漂移） |

### 2.6 可维护性与可扩展性

**结论：防护体系成熟，薄弱点集中在测试颗粒度。**

- 76 个测试文件 / 360+ 用例，命名与模块/风险点对齐，定向测试命令在 AGENTS.md 有映射表
- 新增 provider 类型 / 端点 / 配置字段均有标准化 Change Order 流程
- contracts 闸门能在构建期捕获产物布局、marker、stale endpoint、路由语义漂移

| 编号 | 等级 | 发现 | 位置 | 影响范围 |
| --- | --- | --- | --- | --- |
| H3 | 高 | 最大的 shim 模块（388 行）与测试颗粒度不匹配：`runtime-boundary` / `callapi-shim-contract` 测试验证边界契约，但 augment-chat shim 内部的消息整形分支缺少细粒度用例 | `runtime/shim/augment-chat/index.js` | 改 shim 行为时回归面大，需人工多轮验证 |
| L3 | 低 | history-summary provider dispatch 测试仅覆盖 `openai_responses` 默认值，`gemini_ai_studio` 分支无用例 | `test/history-summary-provider-dispatch.test.js` | 低频路径回归风险 |

---

## 三、问题汇总（按等级）

| 等级 | 数量 | 编号 |
| --- | --- | --- |
| 严重 | 0 | — |
| 高 | 3 | H1 临界文件行数、H2 补丁锚点脆弱性、H3 shim 测试颗粒度 |
| 中 | 5 | M1 错误体回显、M2 重试语义冗余、M3 排序非数字感知、M4 非 LLM catalog 人工同步、M5 UI 层无测试 |
| 低 | 3 | L1 行数富余、L2 错误体结构化提取信任上游、L3 history-summary gemini 分支无用例 |

---

## 四、分阶段升级实施方案

### Phase 1：代码质量收尾（第 1 周）

**目标**：解除 400 行红线临界压力，为后续迭代留出空间。

| 步骤 | 内容 | 兼容策略 | 回滚预案 |
| --- | --- | --- | --- |
| 1.1 | 拆分 `runtime/shim/augment-chat/index.js`(388) → 按职责拆为消息整形 / 请求编排 / chunk 组装子模块 | 模块导出签名不变，外部只 `require` 目录入口；contracts `requiredRelFiles` 同步更新 | 单独提交，`git revert` 即恢复 |
| 1.2 | 拆分 `core/augment-history-summary/index.js`(387) → summary 编排 / cache / provider 调用 | 同上 | 同上 |
| 1.3 | 拆分 `ui/config-panel/webview/handlers.js`(384) → 按交互域拆分（provider 表单 / 拉取动作 / 自测触发） | webview 事件绑定 ID 不变 | 同上 |
| 1.4 | `infra/log-redact.js`(358) 规则表外置为数据常量文件 | 无接口变化 | 同上 |

**测试验证**：每步拆分后跑 `npm run check:fast`（含 360 用例）+ `npm run check:contracts`；拆分属"改 JS 结构不改行为"，另跑对应模块定向测试。

**验收标准**：全部文件 ≤350 行（预留 50 行缓冲）；所有闸门绿灯；无行为变化（测试全绿即证明）。

### Phase 2：结构加固（第 2-3 周）

**目标**：降低上游升级成本（H2）、补齐测试颗粒度（H3、M5、L3）。

| 步骤 | 内容 | 兼容策略 | 回滚预案 |
| --- | --- | --- | --- |
| 2.1 | **补丁锚点通配化审计**：盘点 `tools/patch/*.js` 全部 needle，按"注入强依赖的标识符保持字面量、其余压缩名用 `\w+` 通配"的统一模式分级改造（沿用 0.905.0 修复验证过的方案） | 每个 patch 的替换语义与产出不变，marker 不动 | 每个 patch 独立提交 |
| 2.2 | **改名变体测试**：为每个改造的 patch 补"上游压缩变量改名"fixture 用例，把"响亮失败"原则固化为测试资产 | — | 同上 |
| 2.3 | **shim 子模块测试加密**：Phase 1 拆出的子模块逐个补消息整形用例（边界：空消息、超长上下文、tool 结果、图片块） | — | — |
| 2.4 | **UI 渲染快照测试**：render 层为纯函数输出 HTML 字符串，新增用例断言动态值均被 escapeHtml 包裹（覆盖 M5 的 XSS 回归面） | — | — |
| 2.5 | 补 `gemini_ai_studio` history-summary 默认值用例（L3）；`readHttpErrorDetail` 输出前置入 `redactText` 脱敏（M1）；重试次数语义写入注释与 debug 日志（M2） | M1 改动需同步受影响的消息断言测试 | 同上 |

**测试验证**：每步独立跑定向测试；整阶段完成后跑 `npm run upstream:analyze && npm run check`（完整链路）。

**验收标准**：新增 fixture 测试全绿；模拟"上游压缩变量改名"场景下全部 patch 通过或按预期响亮失败；`check:fast` 全绿。

### Phase 3：机制升级（第 4 周起，持续）

**目标**：把上游追踪从"人工发现"变为"自动预警"。

| 步骤 | 内容 | 兼容策略 | 回滚预案 |
| --- | --- | --- | --- |
| 3.1 | CI schedule 定时跑 `upstream:analyze` + 全 patch dry-run，锚点漂移自动开 issue（复用现有 `.github/workflows/upstream-check.yml` 加 cron） | 不改本地命令契约，workflow 与 package.json 双边同步 | 删除 cron 触发器即回滚 |
| 3.2 | 模型排序升级为数字感知序（`localeCompare` + numeric，M3），顺手处理 `sort()` 到位排序语义注释 | `gen:*` 产物不受影响 | 单提交 revert |
| 3.3 | 上游升级 SOP 文档化：analyze → 锚点修复（按 2.1 模式）→ contracts → build → 真实冒烟，沉淀进 AGENTS.md | — | — |

**版本兼容策略（全局原则）**：上游锁定 `upstream.lock.json`（版本 + sha256），升级只通过脚本链推进，禁止手改 lock；Node ≥20 为运行时底线；零第三方依赖策略保持不变——新功能优先用 Node 内建能力，引入依赖需走 Stop Conditions。

**回滚预案（全局）**：所有阶段均为小步独立提交，每个提交可通过 `git revert` 单独回滚；VSIX 产物按版本号留存于 `dist/`，安装侧回滚 = 重装旧 VSIX（本地保留上一版本产物至少 2 个）。

---

## 五、测试验证要求与上线注意事项

### 测试验证要求（按改动类型）

| 改动区域 | 必跑命令 |
| --- | --- |
| 任何 JS 结构变更 | `npm run check:payload-syntax && npm run check:codestyle` |
| Phase 1 拆分 | `npm run check:fast` + `npm run check:contracts`（需缓存上游 VSIX） |
| Phase 2 补丁改造 | 对应 `test/patch-*.test.js` + `test/callapi-shim-contract.test.js` + 完整 `check` |
| Phase 3 CI/workflow | 本地与 workflow 命令序列双边一致性人工核对 |

### 上线注意事项（本仓库"上线" = 构建 VSIX 并安装）

1. 构建前确认 `.cache/upstream/*.vsix` 与 lock sha256 一致，禁止跳过校验
2. 构建产物先过 `check:contracts`（ALL CONTRACTS OK）再安装
3. 安装后必须真实冒烟：`/get-models` 拉取（验证排序）、`/chat-stream`（验证流式 + 重试）、配置导出→导入（验证 secret 保留）、`npm run check:official-delegation -- --require-all`（验证官方拼接 7 端点全 hit）
4. 保留上一版本 VSIX，异常时可立即回滚安装

### 升级后效果验收标准

- 全部闸门绿灯（codestyle / syntax / provider-dispatch / llm-endpoints / provider-types / contracts）
- 360+ 测试用例 0 失败
- >300 行文件数量从 11 个降至 ≤8 个（Phase 1 后应 ≤8，Phase 2 后应 ≤6）
- 上游模拟升级演练（改一个压缩变量名重跑 patch）100% 通过或按预期响亮失败
- 真实冒烟 4 项全过
- 错误提示在代理故障场景下能给出 DIRECT 规则排查指引（已具备，回归验证）

---

## 六、遗留观察项（不立项，持续观察）

- `sort()` 到位排序依赖 `parseModelIds` 返回新数组的事实约定，若未来改为返回缓存数组需重新评估
- webview CSP 策略未在本次审核范围内深挖（escapeHtml 已全覆盖动态值，风险可控）
- `standalone-edits-panel`、`BYOK-test` 等空目录已于当日清理，后续新目录应即建即用
