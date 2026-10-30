# 上游 0.905.0 逆向还原情报（REA + Wakaru）

- **还原日期**：2026-10-31
- **还原对象**：`augment.vscode-augment.latest.vsix` v0.905.0（sha256 `336a87f9…94d`，与 `upstream.lock.json` 一致）
- **工具链**：REA（`open_binary`/`inspect_artifact`/`extract_artifact`/`analyze_javascript_application`/`trace_application_feature`）+ Wakaru 1.15.0（bundle 拆分与反编译）+ `@babel/parser` 自写 esbuild 拆分器
- **完整还原产物**：本地 `.cache/rea-recovered/`（gitignored，约 9.5k 文件；索引见其 `README.md`，可按其工具链说明复现）。本文只沉淀**对仓库长期有用的耐久结论**。

---

## 一、客户端类继承链与 shim 注入面（对应 `patch-callapi-shim.js`）

esbuild scope-hoist 主体（`extension/out/extension.js` 反编译后）中还原出的继承链：

| 类 | 位置（还原源码行号） | 职责 |
| --- | --- | --- |
| `IJe = class wte` | `entry.js:202853` | 基础 API 客户端；`callApiStream(t,r,n,i,a,…,s,o,l,c,u=false)` `:203165`；`callApi(t,r,n,i,a,…,s,o,l,c,u=false,d,h)` **12 形参** `:203345` |
| `N2e = class Nte extends IJe` | `:204512` | BYOK 感知子类：`getBringYourOwnKey` `:204533`、自有 `callApi` `:204576` |
| `kue = class uw extends N2e` | `:206080` | 熔断子类：连续失败阈值 3、冷却 10s；`callApi` `:206091` |

- shim 注入点（`new URL` / `getCompletionURL` / `getAPIToken` 之前）与 `arguments[2]/[3]/[4]/[5]/[6]/[8]/[10]` 透传语义可直接在上述行号核对。
- 三个类的 `callApi` 形参个数不同（12/10/10），patch 的 `injectIntoAsyncMethods` 按方法名匹配、与形参个数无关，行为一致。

## 二、`third_party_override` wire 契约（对应 runtime shim 剥离逻辑）

- 组装点 `entry.js:202955`–`:203025`：`{ ...ie.chat.override, ...thirdPartyOverride }` 合并后取 `providerModelName` / `apiKey` / `baseUrl` 三字段（空串剔除），经 `RJe()`（`:202770`）转 wire snake_case：**`provider_model_name` / `api_key` / `base_url`**。
- 结论：runtime shim 的 `stripUpstreamProviderOverrideKeys()` 需要剥离的键集合与上游完全对应；上游合并语义是"config override 为底、请求级 thirdPartyOverride 覆盖"。

## 三、上游已内置原生 BYOK（与本仓库 overlay 并存，勿混淆）

`getBringYourOwnKey`（`entry.js:204533`）读取 `config.byok.{anthropic,openai,bedrock,bedrock_openai}` 并经模型注册表（`R0r`）解析 payload。0.905.0 的原生 BYOK 是上游自有机制；本仓库的 BYOK 路由（`core/router.js`）与其并存。后续升级若上游扩展 `config.byok` 字段，注意区分两条链路的配置来源。

## 四、官方 gRPC/HTTP API 面（240 RPC / 765 message / 67 enum）→ TypeScript 类型

从 `QD.js` 模块的 base64 `FileDescriptorProto` 解出 `services/api_proxy/public_api.proto`（package `public_api`），并直接生成为 TypeScript 声明：

- **[`upstream-intel/public_api.d.ts`](upstream-intel/public_api.d.ts)** —— 描述符→TS 生成器产物：**765 个 message / 2459 个字段 / 67 个 enum / 240 个 RPC**（含 repeated/oneof/proto3 optional/map 内联/server-streaming 标注，字段编号注释保留）。字段名与类型是从描述符 wire 解码的**权威信息**，不是推断。
- 已验证：反编译出的 `/chat` JSON body 与 `ChatRequest` 逐字段吻合 —— 即 HTTP 端点 body 就是 proto message 的 JSON 序列化，这套类型可直接用于端点 body 的类型化。
- **[`upstream-intel/augment-client.d.ts`](upstream-intel/augment-client.d.ts)** —— 手工整理的客户端面类型（`callApi`/`callApiStream` 位置参数契约、`ThirdPartyOverrideInput/Wire`、`UpstreamByokConfig`、`CallApiInput`），每个成员标注还原证据行号；shim 契约未钉死的位置刻意保持 `unknown`，不做无证据填充。
- 文本版速览清单仍保留在 [`augment-public-api.proto-surface.txt`](augment-public-api.proto-surface.txt)。
- 67 个 enum 中值得注意：`ChatStopReason`、`ToolSafety`、`CostAnalyticsByokStatus`（上游分析后端已有 BYOK 维度）、`SecretScope`。
- **proto 仍声明 `Edit` / `SmartPasteStream` / `PromptEnhancer` 等 RPC，但客户端不再发起这些端点** —— 与本仓库 stale-endpoint 契约（客户端字符串层面禁恢复）不矛盾。

### TS 还原的边界（诚实声明）

- **可真实还原**：proto 描述符内的类型结构（上面两份 `.d.ts`）；这是编译进产物的二进制类型信息。
- **不可还原**：9.5k 个反编译 JS 模块的"原始 TS"。局部变量名在压缩时丢失、类型注解在编译时擦除、注释不进产物；对它们批量加类型只会产出貌似源码的编造。需要可读性时用 `.cache/rea-recovered/` 的反编译 JS + 符号索引（`entry-hoisted.symbols.txt`），需要类型时用 `upstream-intel/` 的两份声明文件。

## 五、0.905.0 锚点漂移验证（两路独立确认）

1. 仓库真实构建链路（`applyByokPatches()` 16 个 patch + `runByokContractChecks()`）对 0.905.0 解包副本全绿（required files 95、callApi 签名、47/7 端点覆盖、stale endpoint 5 个缺席、router 等）。
2. 常规验证链：patch 定向测试 38/38、`check:fast` 401/401、`npm run check` 全绿。
- 结论：0.871.0 → 0.905.0 升级平滑（lock 已在 `94a2057` 落定，产物 `dist/augment.vscode-augment.0.905.0.byok.vsix` 已含全部 10 个 extension.js marker + 8 个 `__byok_upstream` 注入点 + webview cache-bust 重命名）。

## 六、符号规范命名（证据驱动）

还原产物（本地 `.cache/rea-recovered/`）在反编译基础上做了两层**证据驱动**命名，产物语法均校验通过：

1. **拆分模块文件名**（`extension-modules-named/`，2331 个）：内容签名识别（如 `disallowed_STD3_valid`→`idna-uts46-table.js`、`self.UTIF`→`utif-tiff-decoder.js`、`third_party_override`→`augment-chat-request-builder.js`），35 个获得内容名，其余保留工厂变量名；证据逐条记录于 `RENAME-MANIFEST.json`。
2. **主体符号名**（`entry-named/entry.named.js`，基于 `extension-core-inspect/entry.js`）：从类成员 logger 前缀（`_logger = Wt("AuthSessionStore")`）与 `static commandID` 提取身份，token 级替换（跳过属性访问 `.`/`?.` 与属性键 `:` 位置，绝不触碰字符串/正则/模板字面量）。**112/1315 个类**获得证据名（`Up_*` 前缀标记推断命名；如 `Up_AuthSessionStore`、`Up_OAuthFlow`、`Up_AnalyticsManager`、`N2e→Up_AugmentExtension`），logger 实例命名 `log_*`（工厂名从类级证据自校准）。全部映射（原符号 → 规范名 → 证据行号）见 `SYMBOL-MAP.md` / `SYMBOL-MAP.json`。

命名纪律（诚实边界）：
- 只重命名**有内容证据**的符号；logger 工厂名（`Wt`/`It`）从类级证据自校准，不做猜测式扩充。
- token 级统一替换对被遮蔽的同名局部变量同样生效（语义保持，但会把无关局部绑定改成相同新名）——这是无作用域分析替换的已知特性，已记录。
- 语义验证边界：`node --check` 语法级 + 抽样人工核对；未做运行时等价性验证（与 wakaru 产物同一免责声明）。

## 七、还原方法学与工程教训（供下次升级复用）

- **大单体边界**：esbuild 把 ESM 模块 scope-hoist 压平后，压平部分（0.905.0 约 3.6MB / 5809 条顶层语句）静态不可再分，只能以可读单文件 + 符号索引（`entry-hoisted.symbols.txt`：460 class + 3893 function）导航；`te`/`ee`（`__commonJS`/`__esm`）注册的 2331 个模块可完整拆出（覆盖 55.4%）。
- **REA 单源语义分析上限**：≥8MB 单文件在 per-source 600s deadline 内无法完成 semantic 阶段；拆成小模块后即可完整建图（migration-engine 树 3955 模块全密封为证）。
- **APFS 大小写不敏感卷陷阱**：压缩变量名 `Xt.js` 与 `xt.js` 互覆，拆分输出必须做大小写唯一化（冲突名追加原 bundle 字节偏移），否则静默丢文件。
- **webview 资产**：rollup chunk 由 wakaru auto 模式完整拆分（362 模块全过 ESM 语法校验）；shiki 语法包 / mermaid / katex 等纯第三方库无还原价值，已跳过。
- **本地工具**：macOS 上 REA 的 Wakaru 提供方硬性要求 Linux x64，需直接运行 `wakaru`（`npm i -g @wakaru/cli`）；babel parser 可从 `rea-agents` 安装目录复用。
