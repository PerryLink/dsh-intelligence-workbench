# dsh-intelligence-workbench

DeepSeek Harness 的**行业研究与投研工作台**（skill-only 插件）。它只注册 `intelligence-industry` 和 `intelligence-investment` 两个 skill、`/intelligence` 命令，以及一个基于宿主既有插件的 `Industry & investment research` 预设，把已安装的行业/基金研究工具串成“问题 → 证据 → 报告/数据包”的只读流程；不新增工具、存储、网络或模型调用。

> **非官方声明**：社区插件，与 DeepSeek 官方无关，未经官方审核、认证或安全审计。
> English: [README-en.md](README-en.md)

最近一次核验：2026-12-19 · DeepSeek Harness `0.3.0-rc.4`（`dsh --version`）· Node `v24.22.3`。

## 安装（npm）

0.1.2 起可从 npm 安装：

```sh
dsh plugin --profile <name> add dsh-intelligence-workbench@0.1.2
```

也可以下载 [最新 Release](https://github.com/PerryLink/dsh-intelligence-workbench/releases/latest) 的 `dsh-intelligence-workbench-0.1.2.tgz` 后离线安装：

```sh
dsh plugin --profile <name> add ./dsh-intelligence-workbench-0.1.2.tgz
```

前置包：

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-suite
dsh plugin --profile <name> add dsh-industry-research
dsh plugin --profile <name> add dsh-fund-research
dsh plugin --profile <name> add dsh-deliverables
```

行业/基金包当前若尚未发布到 npm，按其 README 的固定 GitHub commit 方式安装。需要跨报告证据时再安装 `dsh-research-report`。

## 3–5 分钟快速开始

1. 安装本包和上面的前置包。
2. 启动 profile（例如 `dsh web`），在预设列表选择 **Industry & investment research**（如果宿主显示该预设），或继续用 **Standard** + `/intelligence`。
3. 输入 `/intelligence industry 新型储能行业研究` 或 `/intelligence investment 基金对比`，并提供 `samples/industry-input.md`、`samples/fund-input.csv`（使用前先通过 `fund_search` 确认基金代码与类型）。
4. 期望行为：先锁定行业、地区、时间窗、比较组和输出格式；每个数字带来源与日期；保留 `verified`/`mismatch`/`not_found` 状态和显式缺口；缺工具时写“未运行”。
5. 边界：不预测价格/收益，不荐股，不进行交易；不抓取付费/登录/受限来源；不把模型知识当来源。
6. `Industry & investment research` 预设只组合宿主已有插件并追加角色约束（`cordis.patch.yml` 的 `preset-intelligence`，`id: intelligence`），不实现 UI，也不新增工具。更多合成样例与验收步骤见 [samples/README.md](samples/README.md)。

## 它做什么

- `intelligence-industry`：行业地图、政策/新闻跟踪、公司扫描、行业报告；每条数字要求来源与日期。
- `intelligence-investment`：基金/公司研究、快照、对比、组合分析与投资 memo；保留核验状态与缺口。
- 通过 `dsh-deliverables` 的 `research-deliver` 生成 HTML/Word/PPT；未安装时保留报告文件与 Markdown。
- 所有输入、来源、快照和缺口显式记录。

## 安全、权限与数据

- **skill-only + 既有插件预设**：运行时代码只加载 skill、注册命令；预设只组合宿主已有插件，不定义新工具或存储，也没有外部端点。
- **权限**：只调用已安装的行业/基金研究工具；不抓取付费/登录/受限来源；实际权限由前置包与 DSH 权限模型决定。
- **凭据**：不读取、保存或传递密码、OTP、验证码、API key。
- **数据**：本包自身不向外发送数据；原始付费材料、内部机密和个人信息不进入模型、日志或截图。预设复用的宿主 web/fs 等工具受 DSH 与 profile 权限控制。
- **遥测**：无。没有统计、分析、崩溃上报或外部端点。

## 边界

- 不做通用 deep research、搜索/抓取替代、投资建议、荐股、交易或收益预测。
- 不使用付费/登录/受限来源；数字必须有来源与日期，缺口必须显式。
- 不把模型估计值写成事实；不隐藏 `verified` / `mismatch` / `not_found` 状态。
- 不替代分析师/投资决策；不承诺回报或准确性。

## 兼容性与验证

- `engines.node`：`^22.19.0 || >=24.0.0`；`engines.dsh`：覆盖 `0.2.x` 到 `<0.4.0-0`。本机使用 DeepSeek Harness `0.3.0-rc.4`、Node `v24.22.3` 核验；截至 2026-12-19 未发布 `0.3.0` 正式版，因此不声称已验证 `0.3.0` final。
- 2026-12-19：`npm test` **11/11 通过**（skill 加载、frontmatter 边界、命令注册与回退、包元数据）。
- 2026-12-19：在临时 `DSH_HOME` 中安装本包 tarball 并核对 `--dump-config` 插件行；五个 workbench 包均可安装。
- 未运行真实联网研究或模型驱动研究；`samples/` 为合成样例，`demo.html` 是静态演示页，不是 DSH 运行截图，也不构成投资建议。仓库自带 `scripts/e2e.mjs` 可用于安装链冒烟。

## License

Apache-2.0
