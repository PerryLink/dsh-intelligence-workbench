# dsh-intelligence-workbench 配置与参考

## 插件配置项

本插件为 skill-only + 预设组合包，不定义 Schemastery `Config` 配置项，不新增工具或本地存储目录。`cordis.patch.yml` 注册 `dsh-intelligence-workbench` 与 `preset-intelligence`（`id: intelligence`，界面显示为 `Industry & investment research` 预设），组合宿主既有行业与基金研究插件并注入只读证据规则。

## 注册组件

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Skill | `intelligence-industry` | 编排行业地图、政策/新闻跟踪、公司扫描与行业报告（每条数字须带来源与日期） |
| Skill | `intelligence-investment` | 编排基金/公司研究、快照、对比、组合分析与投资 memo（保留 `verified`/`mismatch`/`not_found` 与缺口） |
| Command | `/intelligence` | 启动行业或投研流程（如 `/intelligence industry ...` 或 `/intelligence investment ...`） |
| Preset | `Industry & investment research`（`id: intelligence`） | 组合宿主既有研究插件并追加只读与证据溯源约束 |

## 推荐前置插件

| 插件 | 作用 |
| --- | --- |
| `dsh-research-pack` | 综合研究基础套件 |
| `dsh-industry-research` | 行业研究工具 |
| `dsh-fund-research` | 基金检索与对比工具（如 `fund_search`） |
| `dsh-deliverables` | 可选交付层，通过 `research-deliver` 输出 HTML / Word / PPT |
| `dsh-research-report` | 可选跨报告证据汇总 |

## 样例与冒烟脚本

- `samples/industry-input.md`、`samples/fund-input.csv`：合成研究输入样例。
- `scripts/e2e.mjs`：安装链冒烟脚本。
