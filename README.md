# dsh-intelligence-workbench

DeepSeek Harness 的**行业研究与投研工作台**（skill-only 插件）。它只注册 `intelligence-industry` 和 `intelligence-investment` 两个 skill，把已安装的行业/基金研究工具串成“问题 → 证据 → 报告/数据包”的只读流程；不新增工具、存储、网络或模型调用。

> 社区插件，与 DeepSeek 官方无关。

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-18）。

## 安装（GitHub Release，当前可用）

从 [最新 Release](https://github.com/PerryLink/dsh-intelligence-workbench/releases/latest) 下载 `dsh-intelligence-workbench-0.1.1.tgz`，然后：

```sh
dsh plugin --profile <name> add ./dsh-intelligence-workbench-0.1.1.tgz
```

当前 npm 首版尚未发布；GitHub Release 提供可安装 tarball。前置包若也未在 npm，请按各自 README 的 GitHub Release/固定 commit 方式安装。

## 安装与前置

```sh
dsh plugin add @perrylink/dsh-research-suite
dsh plugin add dsh-industry-research
dsh plugin add dsh-fund-research
dsh plugin add dsh-deliverables
dsh plugin add dsh-intelligence-workbench
```

行业/基金包当前若尚未发布到 npm，按各自 README 的固定 GitHub commit 安装。

## 它做什么

- `intelligence-industry`：行业地图、政策/新闻跟踪、公司扫描、行业报告；每条数字要求来源与日期。
- `intelligence-investment`：基金/公司研究、快照、对比、组合分析与投资 memo；保留核验状态与缺口。
- 通过 `dsh-deliverables` 的 `research-deliver` 生成 HTML/Word/PPT；未安装时保留报告文件与 Markdown。
- 所有输入、来源、快照和缺口显式记录。

## 边界

- 不做通用 deep research、搜索/抓取替代、投资建议、荐股、交易或收益预测。
- 不使用付费/登录/受限来源；数字必须有来源与日期，缺口必须显式。
- 不把模型估计值写成事实；不隐藏 `verified` / `mismatch` / `not_found` 状态。
- 不替代分析师/投资决策；不承诺回报或准确性。

## 验证

```sh
npm test
```

2026-12-18：本机 Node `v24.22.3` 下 `npm test` **3/3 通过**；`engines.dsh` 已追加 `>=0.3.0-0 <0.4.0-0`，semver 实测接受 `0.3.0-rc.4`、拒绝 `0.4.0-0`。本包为 skill-only（无宿主运行时/无工具/无存储），未在真实 DSH profile 中验证安装/激活。

## License

Apache-2.0
