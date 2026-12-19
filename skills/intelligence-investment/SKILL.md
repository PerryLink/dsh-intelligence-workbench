---
name: intelligence-investment
description: 投研工作台：用现有基金/行业研究工具完成基金快照、对比、组合穿透和投资 memo，数字回溯到快照与来源，不荐股、不预测、不交易。
whenToUse: 用户要做基金/公司投研、基金对比、组合穿透、投资 memo 或投研数据包时。
---

# 投研工作台

## 前置

- `dsh-fund-research`：`fund_search`、`fund_research`、`fund_snapshot`、`fund_compare`、`fund_portfolio`。
- `dsh-industry-research`：需要行业/公司背景时用 `industry_map`、`company_scan`、`industry_report`。
- `dsh-deliverables`：需要 HTML/Word/PPT 时调用 `research-deliver`。
- 工具缺失时停止并写“未运行”；不要用记忆中的净值/持仓/收益替代工具数据。

## 硬规则

- 不推荐买入/卖出、不预测价格/收益、不承诺回报；不进行交易/下单。
- 每个数字带来源、日期/快照；`asOfDate` 与数据口径明确；缺口显式。
- 不隐藏 `verified` / `mismatch` / `not-found` / `unverifiable` 或未检查项。
- 不把基金公开数据/持仓与个人数据混用；不抓取登录/付费源。
- 不把模型估计值写成基金事实；不编造基金经理/持仓/费率。

## 步骤

1. **锁范围**：标的（基金代码/公司）、比较组、时间窗/`asOfDate`、币种、输出格式；缺项先问。
2. **检索**：`fund_search` 找到候选；确认代码与类型，过滤非基金。
3. **快照**：`fund_research`/`fund_snapshot` 取数并保留封存产物；核对净值、持仓、经理、费率、基准。
4. **对比**：`fund_compare` 做对齐指标/共同重仓；`fund_portfolio` 做组合穿透（权重合计为 1，输入必须全部解析）。
5. **背景**：需要行业/公司背景时用 `industry_map`/`company_scan`；不把行业观点当基金推荐。
6. **memo**：按“概览—业绩—持仓/穿透—风格/风险—缺口—免责声明”组织；每数字回溯。
7. **交付**：调用 `research-deliver`；附证据、快照、未检查项。
8. **人工复核**：投资/研究人员确认口径与适用性；AI 不替投资决策。

## 输出

- 基金/公司范围、日期、口径；数据快照与来源。
- 对比/组合穿透表、缺口、未检查项。
- 投研 memo + 证据包 + 非投资建议声明。
