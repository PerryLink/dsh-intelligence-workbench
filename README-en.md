<div align="center">

# dsh-intelligence-workbench

**Industry and investment research workbench for DeepSeek Harness (skill-only + preset): registers `intelligence-industry`, `intelligence-investment`, `/intelligence`, and the `Industry & investment research` preset.**

[简体中文](README.md) | **English** | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.6` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-intelligence-workbench` (Cordis row ID `perrylink-intelligence-workbench`) orchestrates installed industry and fund research tools into a traceable read-only workflow (scope -> evidence collection & verification -> report delivery), requiring sources and dates on every figure and preserving `verified` / `mismatch` / `not_found` states. The package adds no tools, storage, network endpoints, or model calls of its own.

## Quick Start

1. Install into your DSH workspace (recommended alongside `dsh-research-pack`, `dsh-industry-research`, `dsh-fund-research`, and `dsh-deliverables`):

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
```

2. Launch `dsh web` or `dsh tui` and select the **Industry & investment research** preset (or invoke `/intelligence` from **Standard**).

3. Try this first prompt:

> Run `/intelligence industry Energy storage industry research` under the Industry & investment research or Standard preset to start the read-only workflow.

Synthetic fixtures `samples/industry-input.md` and `samples/fund-input.csv` are included for quick walkthroughs.

## Core Capabilities

- **Industry research skill (`intelligence-industry`)**: Industry mapping, policy/news tracking, company scanning, and industry reports with source and date citations.
- **Investment & fund research skill (`intelligence-investment`)**: Fund/company research, snapshots, peer comparisons, portfolio analysis, and investment memos preserving `verified` / `mismatch` / `not_found` states.
- **Multi-format delivery**: Uses `dsh-deliverables` (`research-deliver`) for HTML / Word / PPT when installed, or outputs structured Markdown and an evidence ledger.
- **Transparent degradation**: Explicitly marks missing prerequisite tool steps as not run instead of substituting model memory.

## Commands, Tools & UI

Registers 2 skills, 1 command, and 1 preset with no standalone runtime tools or custom Web UI:

| Type | Name | Purpose |
| --- | --- | --- |
| Skill | `intelligence-industry` | Industry mapping, policy tracking, company scanning, and report orchestration |
| Skill | `intelligence-investment` | Fund/company research, snapshots, comparisons, portfolio analysis, and memos |
| Command | `/intelligence` | Start industry or investment workflows (e.g., `/intelligence industry ...`) |
| Preset | `Industry & investment research` (`id: intelligence`) | Combines installed research plugins with read-only evidence rules |

## Configuration

No mandatory Schemastery config keys or standalone storage directories are required; `cordis.patch.yml` mounts the preset and skills automatically. See [docs/configuration.md](docs/configuration.md) for prerequisite packs and sample inputs.

## Security Boundaries & Compatibility

- **Not investment advice**: Does not predict asset prices or returns, recommend securities, or execute trades.
- **Compliant sources & zero egress**: Never scrapes paywalled/authenticated sources or touches credentials/API keys; zero network calls or telemetry from this package.
- **Compatibility & disclaimer**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (compatible with `0.4.1-alpha.1` PTC default mode), Node.js `^24.22.3 || >=26.13.1`, zero runtime dependencies. Independent community plugin, not affiliated with DeepSeek (see [docs/family.md](docs/family.md)).

## Development & License

```bash
pnpm install
pnpm run check
```

Licensed under [Apache-2.0](LICENSE). See [docs/MARKET-en.md](docs/MARKET-en.md) and [docs/MARKET-zh.md](docs/MARKET-zh.md) for market details.
