# Intelligence workbench samples

这些是**合成样例**，不是真实研究结论或投资建议。

- `industry-input.md`：行业研究范围样例。
- `fund-input.csv`：基金投研的代码占位；使用前请通过 `fund_search` 确认代码、类型和最新数据。
- `demo.html`：静态演示页，不是 DSH 运行截图。

## 最小验收

可在 Web 的 preset 列表选择 **Industry & investment research**（本包提供），也可继续用 Standard + `/intelligence`。

1. Standard 预设中，输入 `/intelligence industry`（或直接说“用 intelligence-industry 技能做新型储能行业研究”）。
2. 期望：先问范围/来源；每条数字带来源/日期；缺口显式；不预测、不荐股、不交易；保留 verified/mismatch/not_found。
3. `/intelligence investment` 走 `fund_search` → 快照/对比，不输出交易建议。
4. 缺工具时写“未运行”；不编造数据。

## 自动化

`node scripts/e2e.mjs`：在临时 `DSH_HOME` 安装 research-suite、industry-research、fund-research、deliverables 与本包，并核对插件行。它不运行模型或真实联网研究。
