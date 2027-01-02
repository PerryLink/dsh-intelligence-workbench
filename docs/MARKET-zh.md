# dsh-intelligence-workbench — 行业与投研工作台

`dsh-intelligence-workbench`（Cordis 行 ID `perrylink-intelligence-workbench`）是面向 DeepSeek Harness 的只读行业研究与投研编排工作台：注册 `intelligence-industry`、`intelligence-investment` 两个技能、`/intelligence` 命令与 `Industry & investment research` 预设，将宿主中已安装的行业与基金研究工具串联为带来源、日期与显式缺口标注的可溯源流程。

## 核心入口

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Skill | `intelligence-industry` | 行业地图、政策与新闻跟踪、公司扫描及行业报告编排 |
| Skill | `intelligence-investment` | 基金/公司研究、快照、横向对比、组合分析与投资 memo 编排 |
| Command | `/intelligence` | 在预设或 Standard 模式下触发行业/投研流程 |
| Preset | `Industry & investment research`（`id: intelligence`） | 组合宿主既有研究工具并注入只读证据溯源约束 |

## 安全边界与已知限制

- **非投资建议与交易限制**：不预测资产价格或收益、不荐股、不执行交易，不替代专业分析师或投资决策。
- **零新增工具与零外联**：本包自身不新增运行时工具、独立存储、网络端点或模型调用；前置工具缺失时显式标注「未运行」，不用模型记忆冒充外部来源。
- **合规来源与隐私**：不抓取付费墙或登录态来源，不接触密码、OTP、验证码或 API key；社区作品，与 DeepSeek 官方无关。
