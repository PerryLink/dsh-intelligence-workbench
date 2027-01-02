<div align="center">

# dsh-intelligence-workbench

**DeepSeek Harness 向け業界・投資リサーチワークベンチ（スキル＋プリセット）：`intelligence-industry`・`intelligence-investment` スキル、`/intelligence` コマンド、`Industry & investment research` プリセットを登録。**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | **日本語** | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.7` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [マーケット詳細](docs/MARKET-en.md)

</div>

`dsh-intelligence-workbench`（Cordis 行 ID `perrylink-intelligence-workbench`）は、導入済みの業界・ファンド調査ツールを「範囲固定 → 証拠収集・検証 → レポート出力」の読取専用ワークフローとして統合し、全数値に情報源と日付および `verified` / `mismatch` / `not_found` 状態を保持します。独自ツールや外部通信は追加しません。

## クイックスタート

1. DSH ワークスペースにインストールします（`dsh-research-pack`、`dsh-industry-research`、`dsh-fund-research`、`dsh-deliverables` との併用を推奨）：

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
```

2. `dsh web` または `dsh tui` を起動し、**Industry & investment research** プリセットを選択します（**Standard** から `/intelligence` 実行も可）。

3. 最初のプロンプト例：

> Industry & investment research または Standard プリセットで `/intelligence industry 蓄電池業界リサーチ` を実行し、読取専用リサーチを開始してください。

## 主な機能

- **業界リサーチスキル（`intelligence-industry`）**：業界マップ、政策・ニュース追跡、企業スキャン、出典・日付付き業界レポート作成。
- **投資・ファンド分析スキル（`intelligence-investment`）**：ファンド／企業調査、スナップショット、比較、ポートフォリオ分析、投資メモ作成。
- **多形式成果物**：`dsh-deliverables` 導入時は HTML / Word / PPT を出力、未導入時は構造化 Markdown と証拠台帳を出力。
- **透明なフォールバック**：前提ツール未導入の工程は「未実行」と明示し、モデル記憶で補完しません。

## コマンド・ツール・UI

2 スキル・1 コマンド・1 プリセットを登録し、独自ランタイムツールや専用 Web UI は追加しません：

| 種別 | 名称 | 用途 |
| --- | --- | --- |
| Skill | `intelligence-industry` | 業界マップ・政策追跡・企業スキャン・レポート編排 |
| Skill | `intelligence-investment` | ファンド／企業調査・比較・ポートフォリオ分析・メモ編排 |
| Command | `/intelligence` | 業界または投資リサーチを開始（例：`/intelligence industry ...`） |
| Preset | `Industry & investment research`（`id: intelligence`） | 既存調査プラグインと読取専用証拠制約を統合 |

## 設定

必須の設定キーや独自ストレージはありません。`cordis.patch.yml` によりプリセットとスキルが自動登録されます。詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界と互換性

- **投資助言ではありません**：価格・収益予測、銘柄推奨、売買執行は一切行いません。
- **コンプライアンスと無通信**：有料壁や認証領域を巡回せず、認証情報にも触れません。本パッケージ自身は通信・テレメトリゼロです。
- **互換性と免責**：DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルト対応）、Node.js `^24.22.3 || >=26.13.1`、ランタイム依存ゼロ。独立コミュニティ作品であり DeepSeek 公式とは無関係です（[docs/family.md](docs/family.md)）。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) ライセンスで公開されています。詳細は [docs/MARKET-en.md](docs/MARKET-en.md) および [docs/MARKET-zh.md](docs/MARKET-zh.md) を参照してください。
