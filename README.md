<div align="center">

# dsh-intelligence-workbench

**面向 DeepSeek Harness 的行业研究与投研工作台（skill-only + 预设）：注册 `intelligence-industry`、`intelligence-investment` 技能、`/intelligence` 命令与 `Industry & investment research` 预设。**

**简体中文** | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.6` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [市场详情](docs/MARKET-zh.md)

</div>

`dsh-intelligence-workbench`（Cordis 行 ID `perrylink-intelligence-workbench`）把宿主中已安装的行业与基金研究工具编排为「锁定范围 → 证据采集与核验 → 报告交付」的标准化只读流程，要求每条数字附带来源与日期并保留 `verified` / `mismatch` / `not_found` 状态。本包自身不新增工具、存储、网络端点或模型调用。

## 快速上手

1. 在 DSH 工作区安装本工作台（推荐搭配 `dsh-research-pack`、`dsh-industry-research`、`dsh-fund-research`、`dsh-deliverables` 使用）：

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
```

2. 启动 `dsh web` 或 `dsh tui`，在预设列表中选择 **Industry & investment research**（或在 **Standard** 预设下直接使用 `/intelligence`）。

3. 装完后第一句试试：

> 在 Industry & investment research 或 Standard 预设下发送 `/intelligence industry 新型储能行业研究` 启动只读研究流程。

可结合仓库自带合成样例 `samples/industry-input.md` 与 `samples/fund-input.csv` 体验流程。

## 核心能力

- **行业研究技能（`intelligence-industry`）**：覆盖行业地图、政策与新闻跟踪、公司扫描与行业报告撰写，要求关键数字携带来源与日期。
- **投研与基金分析技能（`intelligence-investment`）**：覆盖基金/公司研究、快照、横向对比、组合分析与投资 memo，保留 `verified` / `mismatch` / `not_found` 核验状态。
- **多格式成果交付**：安装 `dsh-deliverables` 时通过 `research-deliver` 输出 HTML / Word / PPT；未安装时输出结构化 Markdown 报告与证据清单。
- **严格透明降级**：前置工具缺失时显式标注「未运行」，不用模型记忆冒充外部来源。

## 命令、工具与界面

插件注册 2 个技能、1 个命令与 1 个预设，不新增运行时工具或自定义 Web UI：

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Skill | `intelligence-industry` | 行业地图、政策跟踪、公司扫描与行业报告编排 |
| Skill | `intelligence-investment` | 基金/公司研究、快照、对比、组合分析与投资 memo 编排 |
| Command | `/intelligence` | 启动行业或投研流程（如 `/intelligence industry ...`） |
| Preset | `Industry & investment research`（`id: intelligence`） | 组合宿主既有研究插件并注入只读证据溯源约束 |

## 配置

本插件无必填 Schemastery 配置项或独立存储目录，默认通过 `cordis.patch.yml` 注册预设与技能；前置研究包组合与样例说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界与兼容性

- **非投资建议与交易限制**：不预测资产价格或收益、不荐股、不执行交易，不替代专业分析师或投资决策。
- **合规来源与零外联**：不抓取付费墙或登录态来源，不接触密码、OTP 或 API key；本包自身零外联、零遥测。
- **兼容版本与声明**：支持 DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）、Node.js `^24.22.3 || >=26.13.1`、零运行时依赖。本插件为独立社区作品，与 DeepSeek 官方无关（插件家族见 [docs/family.md](docs/family.md)）。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 [Apache-2.0](LICENSE) 许可证发布。市场详情见 [docs/MARKET-zh.md](docs/MARKET-zh.md) 与 [docs/MARKET-en.md](docs/MARKET-en.md)。
