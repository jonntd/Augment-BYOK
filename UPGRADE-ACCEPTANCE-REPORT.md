# Augment-BYOK 升级效果验收报告

- **验收日期**：2026-10-31
- **验收对象**：[CODEBASE-AUDIT-AND-UPGRADE-PLAN.md](CODEBASE-AUDIT-AND-UPGRADE-PLAN.md) Phase 1-3 全部变更
- **基线提交**：`3578c2f`（audit 基准，上游 0.905.0，`upstream.lock.json` 未漂移）
- **升级提交**：15 个独立提交（每个可单独 `git revert`），合计 30 files changed，+1506 / −819
- **验证环境**：本地 macOS，Node 内建 test runner，零第三方依赖不变

---

## 一、验收标准对照（方案第五节逐项）

| # | 验收标准 | 实测结果 | 结论 |
| --- | --- | --- | --- |
| 1 | 全部闸门绿灯（codestyle / syntax / provider-dispatch / llm-endpoints / provider-types / contracts） | `npm run check:fast` 通过（含 6 项闸门 + 全量单测）；`npm run check:contracts` 输出 `ALL CONTRACTS OK` | **通过** |
| 2 | 360+ 测试用例 0 失败 | **390 / 390 pass，0 fail**（测试文件 76 → 78） | **通过** |
| 3 | >300 行文件从 11 个降至 ≤8 个（Phase 1 后 ≤8，Phase 2 后 ≤6） | 基线实测 11 个 → 当前 **8 个**（最高 356 行）；全部 < 400 行，`check:codestyle` 绿灯 | **≤8 达标**；≤6 见第三节偏差说明 |
| 4 | 上游模拟升级演练（改压缩变量名重跑 patch）100% 通过或响亮失败 | 演练以改名 fixture 测试永久固化（非一次性手工）：patch-standalone-mode（renamed-locals + 0.905.0 real-shape）、tasklist auto-root（`w.markdown`）、reorganize-noop（`x.markdown`）、callapi-shim-contract，共 **13 / 13 通过** | **通过** |
| 5 | 真实冒烟 4 项全过 | **未执行**（需安装新 VSIX 的 VS Code 真实环境），待人工执行，清单见第四节 | **待人工** |
| 6 | 代理故障场景错误提示含 DIRECT 规则排查指引（回归验证） | `test/request-util.test.js` 断言：经系统代理 5xx 时消息含「经系统代理转发…DIRECT 直连规则」、直连路径不含该提示；包含在 390 全绿内 | **通过** |

---

## 二、各阶段落地清单

### Phase 1：代码质量收尾（4 提交）

| 提交 | 内容 |
| --- | --- |
| `a2f7d86` | 拆分 augment-chat shim（388 行）→ index / request-inspect / request-prep / auto-max-tokens 子模块 |
| `680c754` | 拆分 core/augment-history-summary/index.js（387 行）→ summary-node / emergency-compaction 子模块 |
| `f0091db` | 拆分 webview handlers.js（384 行）→ messages / actions / forms 三个脚本 |
| `68c7d2d` | log-redact（358 行）规则表外置为 `log-redact-rules.js` 数据常量 |

### Phase 2：结构加固（6 提交）

| 提交 | 内容 |
| --- | --- |
| `e4f581c` | standalone patch 5 处锚点通配化（捕获组 `[\w$]*` + 捕获名重建），1b auth-bypass 在 0.905.0 恢复生效；3/4 静默 no-op 文档化 |
| `f139667` | tasklist 两个 patch 的 markdown 源标识捕获化 + 内部组号重排 |
| `8073305` | fully-renamed-locals fixture（形参 a,b + 局部 x,y,z,w 全改名） |
| `895504e` | augment-chat shim 子模块 13 个边界用例（hasNodes 数字语义、HARD_CAP=65536、kimi-k2 128k 上下文等） |
| `21dc850` | webview render 层 escapeHtml 回归测试：vm 沙箱加载真实 util.js + render/*.js，4 个渲染面板动态值全断言；期望转义形态硬编码（无循环验证） |
| `5a396a8` | M1：`readHttpErrorDetail` 先对错误体套 `redactText` 再提取（防上游回显 apiKey/token；避开良性 `type: message` 误伤）；M2：两层重试叠加语义注释 + 失败尝试号入日志；L3：gemini_ai_studio / default 分支用例 |

### Phase 3：机制升级（5 提交）

| 提交 | 内容 |
| --- | --- |
| `cd1cc57` + `3b67c5b` + `2e9628d` | M3：模型排序升级 `localeCompare({numeric:true})`（`gpt-4.9` 排在 `gpt-4.10` 前），契约测试合并进既有 provider-models-fetch |
| `4bb01ad` | CI 锚点漂移预警：upstream-check 失败自动开 issue（幂等追加评论，不重复开单） |
| `c7fe63d` | Upstream Upgrade SOP 沉淀进 AGENTS.md（analyze → 锚点修复模式 → 验证 → 构建 → 4 项冒烟 → 提交纪律） |

---

## 三、量化指标与偏差说明

| 指标 | 基线 | 当前 | 变化 |
| --- | --- | --- | --- |
| >300 行 payload 文件 | 11 | **8** | −3（三个临界文件拆分后均 <300） |
| >300 行 tools 文件 | 2（patch.js 334 / contracts main.js 333，历史即如此） | 2 | 不变，均 < 400 |
| 测试文件 / 用例 | 76 / 360+ | **78 / 390** | +2 / +30 |
| 闸门状态 | — | 全绿 | — |

**偏差说明（≤6 目标）**：方案验收标准中「Phase 2 后应 ≤6」与 Phase 2 实际范围（2.1-2.5 均为锚点/测试/脱敏加固，不含拆分项）不一致，当前 8 个未达该数字。当前 8 个文件全部低于 400 行硬闸门，其中 4 个（356/345/338/334）如需进一步压缩可作为后续独立小阶段处理，不阻塞本次验收。

---

## 四、待人工执行项：真实冒烟（安装新 VSIX 后）

按 SOP 第 5-6 步执行：

```bash
npm run build:vsix          # 产物在 dist/，lock sha256 校验
# 安装 dist/*.vsix 后逐项验证：
# 1. /get-models 拉取（本次重点回归：数字感知排序）
# 2. /chat-stream（流式 + 重试）
# 3. 配置导出 → 导入（secret 保留）
npm run capture:logs
npm run check:official-delegation -- --require-all   # 4. 官方拼接 7 端点全 hit
```

---

## 五、遗留观察项（方案第六节，持续观察）

- `sort()` 到位排序依赖 `parseModelIds` 返回新数组的事实约定（已在 models.js 注释固化）
- webview CSP 策略未深挖（escapeHtml 已全覆盖动态值，且有回归测试兜底）
- 已清理空目录的「即建即用」约定

---

## 六、结论

自动化可验证的 6 项验收标准中 **5 项通过、1 项待人工**（真实冒烟，环境依赖）；量化指标 ≤8 达标、≤6 记录为偏差。全部变更按小步独立提交推进，可逐提交回滚；闸门体系（syntax / codestyle / provider-dispatch / llm-endpoints / provider-types / contracts）全绿，390 用例 0 失败。
