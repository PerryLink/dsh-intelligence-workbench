---
name: intelligence-industry
description: 行业研究工作台：用现有行业研究工具完成产业链、政策/新闻跟踪、公司扫描和行业报告，并显式记录每个数字的来源、日期与缺口。
whenToUse: 用户要做行业研究、产业链梳理、政策/新闻跟踪、公司扫描或行业报告时。
---

# 行业研究工作台

## 前置

- `dsh-industry-research`：提供 `industry_map`、`industry_track`、`company_scan`、`industry_report`。
- `dsh-research-report`：需要跨报告证据或密封时使用。
- `dsh-deliverables`：需要 HTML/Word/PPT 时调用 `research-deliver`。
- 工具缺失时明确“未运行”；不要用模型知识替代需要来源的数字。

## 硬规则

- 不做通用 deep research/搜索替代；不抓取付费/登录/受限来源。
- 每个数字、日期、政策、公司指标都要有来源；没有来源的数值只能作为“待补”，不能写入结论。
- 不预测行业/公司未来，不构成投资建议；不做估值结论或买卖建议。
- 不隐藏 `verified` / `mismatch` / `not_found` / `unverified` 或缺口。
- 不把原始付费材料、内部机密或个人信息发送给模型。

## 步骤

1. **锁范围**：行业、地区、时间窗、产业链层级、目标公司/细分市场、输出格式；缺失项先问。
2. **产业链**：`industry_map` 建图；校验节点/边/来源/日期；列出显式缺口槽位和瓶颈节点。
3. **跟踪**：`industry_track` 收集政策、新闻、公告、RSS；保留检索/抓取失败与截断记录；同 URL 变化留版本。
4. **公司**：`company_scan` 读取本地数据或公开来源；指标必须有 `source` + `asOf`；每家公司列缺口。
5. **报告**：`industry_report` 组装证据（`E-chain`/`E-timeline`/`E-company-*`）；每条 claim 绑定证据；保留正反视角和审阅笔记。
6. **交付**：调用 `research-deliver` 生成 HTML/Word（PPT 仅在用户要求时）；附证据/缺口。
7. **人工复核**：分析师检查来源、日期、口径和缺口；AI 不替分析师签字。

## 输出

- 行业/地区/时间窗/范围；产业链图与缺口。
- 政策/新闻时间线；公司卡与指标来源。
- 报告 + 证据索引/哈希 + 未检查/缺口清单。
- 不构成投资建议的声明。
