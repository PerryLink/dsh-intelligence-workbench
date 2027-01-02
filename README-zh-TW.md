<div align="center">

# dsh-intelligence-workbench

**面向 DeepSeek Harness 的產業研究與投研工作台（skill-only + 預設）：註冊 `intelligence-industry`、`intelligence-investment` 技能、`/intelligence` 命令與 `Industry & investment research` 預設。**

[简体中文](README.md) | [English](README-en.md) | **繁體中文** | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.6` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [市場詳情](docs/MARKET-zh.md)

</div>

`dsh-intelligence-workbench`（Cordis 行 ID `perrylink-intelligence-workbench`）將已安裝的產業與基金研究工具編排為「鎖定範圍 → 證據採集與核驗 → 報告交付」的唯讀流程，要求每筆數字附帶來源與日期並保留 `verified` / `mismatch` / `not_found` 狀態。本套件自身不新增工具、儲存或網路端點。

## 快速上手

1. 在 DSH 工作區安裝本工作台（推薦搭配 `dsh-research-pack`、`dsh-industry-research`、`dsh-fund-research`、`dsh-deliverables`）：

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
```

2. 啟動 `dsh web` 或 `dsh tui`，選擇 **Industry & investment research** 預設（或在 **Standard** 預設中使用 `/intelligence`）。

3. 安裝後第一句試試：

> 在 Industry & investment research 或 Standard 預設下輸入 `/intelligence industry 新型儲能產業研究` 啟動唯讀研究流程。

## 核心能力

- **產業研究技能（`intelligence-industry`）**：涵蓋產業地圖、政策與新聞追蹤、公司掃描與產業報告撰寫，強制附來源與日期。
- **投研與基金分析技能（`intelligence-investment`）**：涵蓋基金/公司研究、快照、橫向對比、組合分析與投資 memo，保留 `verified` / `mismatch` / `not_found` 狀態。
- **多格式成果交付**：安裝 `dsh-deliverables` 時可產出 HTML / Word / PPT；未安裝時輸出結構化 Markdown 與證據清單。
- **透明降級**：前置工具缺失時明確標註「未執行」，不以模型記憶冒充外部來源。

## 命令、工具與介面

註冊 2 個技能、1 個命令與 1 個預設，無新增執行期工具或自訂 Web UI：

| 類型 | 名稱 | 說明 |
| --- | --- | --- |
| Skill | `intelligence-industry` | 產業地圖、政策追蹤、公司掃描與產業報告編排 |
| Skill | `intelligence-investment` | 基金/公司研究、快照、對比、組合分析與投資 memo 編排 |
| Command | `/intelligence` | 啟動產業或投研流程（如 `/intelligence industry ...`） |
| Preset | `Industry & investment research`（`id: intelligence`） | 組合宿主既有研究外掛與唯讀證據約束 |

## 配置

本外掛無必填設定鍵或獨立儲存目錄，預設由 `cordis.patch.yml` 自動掛載；前置套件與範例說明見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界與相容性

- **非投資建議與交易限制**：不預測價格或報酬、不薦股、不執行交易。
- **合規來源與零外聯**：不抓取付費牆或登入態來源，不接觸憑證或 API key；本套件自身零外聯、零遙測。
- **相容版本與聲明**：支援 DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）、Node.js `^24.22.3 || >=26.13.1`、零執行期依賴。本外掛為獨立社群作品，與 DeepSeek 官方無關（見 [docs/family.md](docs/family.md)）。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

依 [Apache-2.0](LICENSE) 授權條款發布。市場詳情見 [docs/MARKET-zh.md](docs/MARKET-zh.md) 與 [docs/MARKET-en.md](docs/MARKET-en.md)。
