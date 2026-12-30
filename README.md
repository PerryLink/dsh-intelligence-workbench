# dsh-intelligence-workbench

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README-en.md)

面向 DeepSeek Harness（DSH）的行业研究与投研工作台（skill-only + 既有插件预设），注册 `intelligence-industry`、`intelligence-investment` 两个技能、`/intelligence` 命令与 `Industry & investment research` 预设，将已安装的行业与基金研究工具串联为可溯源的只读研究流程。


### 装完后第一句试试

> 在 Industry & investment research 或 Standard 预设下发送 `/intelligence industry 新型储能行业研究` 启动只读研究流程。

## 简介

`dsh-intelligence-workbench` 面向行业分析与基金/公司投研场景，把宿主中已安装的研究工具编排为「锁定范围 → 证据采集与核验 → 报告/数据包交付」的标准化只读流程。工作台要求每条数字附带来源与日期，显式保留 `verified` / `mismatch` / `not_found` 核验状态与缺口，并在缺少前置工具时如实标注「未运行」。本包自身不新增工具、独立存储、网络端点或模型调用。

## 快速上手

1. 安装本工作台及前置研究插件：

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
dsh plugin --profile <name> add dsh-research-pack
dsh plugin --profile <name> add dsh-industry-research
dsh plugin --profile <name> add dsh-fund-research
dsh plugin --profile <name> add dsh-deliverables
```

2. 启动 `dsh web` 或 `dsh tui`，在预设列表选择 **Industry & investment research**（或在 **Standard** 预设下使用 `/intelligence`）。

3. 在会话中输入：

```text
/intelligence industry 新型储能行业研究
/intelligence investment 基金对比
```

> **使用前注意**：本工作台及 `dsh-deliverables` 均为**纯技能插件（CLI 安装，Desktop GUI 列表显示 `not-bundle` 属正常现象）**；前置研究套件推荐安装 `dsh-research-pack`（旧名 `dsh-research-suite`），缺失工具的步骤会自动标注“未运行”。

可结合仓库自带的合成样例 `samples/industry-input.md`、`samples/fund-input.csv`（使用前先用 `fund_search` 确认基金代码与类型）体验流程。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **行业研究技能（`intelligence-industry`）**：覆盖行业地图、政策与新闻跟踪、公司扫描及行业报告撰写，强制要求关键数字携带来源与日期。
- **投研与基金分析技能（`intelligence-investment`）**：覆盖基金/公司研究、快照、横向对比、组合分析与投资 memo，保留 `verified` / `mismatch` / `not_found` 核验状态与显式缺口。
- **多格式成果交付**：安装 `dsh-deliverables` 时通过 `research-deliver` 生成 HTML / Word / PPT；未安装时输出结构化 Markdown 报告与证据清单。
- **严格透明降级**：前置工具缺失时明确报告「未运行」，不将模型参数化记忆冒充外部来源。

## 工作原理

插件向 DSH 注册 `intelligence-industry`、`intelligence-investment` 两个 skill 与 `/intelligence` 命令，并在 `cordis.patch.yml` 中声明 `preset-intelligence`（`id: intelligence`，界面预设名 `Industry & investment research`），通过宿主既有 agent preset 机制组合已安装的研究工具并注入证据溯源约束。实际数据检索与报告生成均由前置插件完成。

## 命令、工具与界面

插件注册 2 个技能、1 个命令与 1 个预设，不新增工具或自定义 Web UI：

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Skill | `intelligence-industry` | 行业地图、政策跟踪、公司扫描与行业报告编排 |
| Skill | `intelligence-investment` | 基金/公司研究、快照、对比、组合分析与投资 memo 编排 |
| Command | `/intelligence` | 启动行业或投研流程（如 `/intelligence industry ...`） |
| Preset | `Industry & investment research`（`id: intelligence`） | 组合宿主既有行业与基金研究插件及只读证据约束 |

推荐前置包清单与样例说明见 [docs/configuration.md](docs/configuration.md)。

## 配置

本插件无 Schemastery `Config` 配置项或独立存储目录。预设组合与前置包清单见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **非投资建议与交易限制**：不预测资产价格或收益、不荐股、不执行交易，不替代专业分析师或投资决策，不承诺收益或准确性。
- **合规来源边界**：不抓取付费墙、登录态或受限来源；数字必须附来源与日期，不得把模型估计值写成事实，不得隐藏 `verified` / `mismatch` / `not_found` 状态。
- **凭据与隐私保护**：不接触密码、OTP、验证码或 API key；本包自身零外联、零遥测，付费材料、内部机密与个人信息不进入模型、日志或截图。
- **验证边界**：单元测试覆盖 skill 加载、frontmatter 边界与命令注册；`samples/` 为合成样例，`demo.html` 为静态演示页，不构成投资建议。

## 兼容性

<!-- automd:compat -->
Node `^24.22.3 || >=26.13.1` · DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · License: Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**734**（2026-12-19 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-intelligence-workbench)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

纯 ESM 实现，零运行时第三方依赖。

## 扩展与进阶

- **跨报告证据聚合**：加装 `dsh-research-report` 以在多份研究底稿间复用结构化证据台账。
- **安装链冒烟测试**：运行 `npm run e2e`（`node scripts/e2e.mjs`）验证本地安装链路。

## FAQ

**缺少 `dsh-fund-research` 等前置包时还能用吗？**
可以加载技能，但在需要调用缺失工具的步骤会显式输出「未运行」，不会用大模型记忆编造基金净值或持仓数字。

**工作台会给出买入/卖出评级或收益预测吗？**
不会。工作台严格定位为只读证据整理与对比分析助手，不荐股、不预测收益，也不提供交易指令。

**能否在 Standard 预设下直接使用 `/intelligence`？**
可以。即使不切换至 `Industry & investment research` 预设，也能在 Standard 预设中通过 `/intelligence` 触发两个研究技能。

## 生态与互操作

`dsh-intelligence-workbench` 是 PerryLink DSH 投研与情报插件矩阵的编排层，与 `dsh-research-pack`、`dsh-industry-research`、`dsh-fund-research`、`dsh-research-report`、`dsh-deliverables` 配套使用。完整插件清单见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
npm test
# 或
node --test test/*.test.mjs
```

基于 [Apache-2.0](LICENSE) 许可证发布。本插件为社区作品，与 DeepSeek 官方无关。

<!-- automd:footer -->
<!-- /automd:footer -->
