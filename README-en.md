# dsh-intelligence-workbench

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md)

Industry and investment research workbench (skill-only + preset) for DeepSeek Harness (DSH). Registers the `intelligence-industry` and `intelligence-investment` skills, `/intelligence` command, and `Industry & investment research` preset to orchestrate installed research plugins into an evidence-backed read-only workflow.

## Overview

`dsh-intelligence-workbench` structures industry analysis and fund/company research into a repeatable read-only pipeline: **scope lock → evidence gathering & verification → report/data deliverable**. Every figure must carry a source and date, verification states (`verified`, `mismatch`, `not_found`) and gaps remain explicit, and missing companion tools are reported as "not run". The package adds no new tools, storage, network endpoints, or model calls.

## Quick Start

1. Install the workbench and prerequisite research plugins:

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
dsh plugin --profile <name> add dsh-research-pack
dsh plugin --profile <name> add dsh-industry-research
dsh plugin --profile <name> add dsh-fund-research
dsh plugin --profile <name> add dsh-deliverables
```

2. Launch `dsh web` or `dsh tui` and select the **Industry & investment research** preset (or stay on **Standard** and invoke `/intelligence`).

3. Start a workflow in chat:

```text
/intelligence industry energy storage market overview
/intelligence investment fund comparison
```

> **Before you start**: Both this workbench and `dsh-deliverables` are **skill-only plugins (CLI-installed; showing `not-bundle` in Desktop GUI is expected)**. Install the canonical research suite `dsh-research-pack` (formerly `dsh-research-suite`); steps missing companion tools are reported as "not run".

Try the bundled synthetic fixtures `samples/industry-input.md` and `samples/fund-input.csv` (verify fund codes and types with `fund_search` first).

## Core Capabilities

- **Industry Research Skill (`intelligence-industry`)**: Guides industry mapping, policy/news tracking, company scans, and sector reports with mandatory source and date attribution.
- **Investment Research Skill (`intelligence-investment`)**: Guides fund/company profiles, snapshots, peer comparisons, portfolio analysis, and investment memos with explicit `verified` / `mismatch` / `not_found` flags and gaps.
- **Multi-Format Deliverables**: Delegates to `research-deliver` (when `dsh-deliverables` is installed) for HTML, Word, or PPT outputs; otherwise emits structured Markdown reports and evidence logs.
- **Transparent Degradation**: Explicitly reports "not run" when companion tools are missing rather than substituting LLM recall for primary sources.

## How It Works

The plugin registers the `intelligence-industry` and `intelligence-investment` skills, the `/intelligence` command, and `preset-intelligence` (`id: intelligence`, displayed as **Industry & investment research**) in `cordis.patch.yml`, composing already-installed host research tools under strict evidence-sourcing rules.

## Commands, Tools & UI

This plugin registers 2 skills, 1 command, and 1 agent preset, with no new tools or Web UI:

| Type | Name | Description |
| --- | --- | --- |
| Skill | `intelligence-industry` | Orchestrates industry maps, policy tracking, company scans, and sector reports |
| Skill | `intelligence-investment` | Orchestrates fund/company research, snapshots, comparisons, and investment memos |
| Command | `/intelligence` | Launches industry or investment workflows (e.g. `/intelligence industry ...`) |
| Preset | `Industry & investment research` (`id: intelligence`) | Composes existing research plugins with read-only evidence rules |

See [docs/configuration.md](docs/configuration.md) for prerequisite packages and sample fixtures.

## Configuration

No Schemastery config keys or standalone storage directories are defined. See [docs/configuration.md](docs/configuration.md) for preset composition and companion plugins.

## Security Boundaries, Permissions & Known Limitations

- **No Investment Advice or Trading**: Never predicts prices/returns, recommends securities, or executes trades; does not replace licensed analysts or investment decisions.
- **Public & Authorized Sources Only**: Does not scrape paywalled, authenticated, or restricted sources; never presents model estimates as verified facts or hides `verified` / `mismatch` / `not_found` states.
- **Zero Credentials & Zero Telemetry**: Never reads or forwards passwords, OTPs, CAPTCHAs, or API keys; zero network calls and zero telemetry; paid materials, confidential memos, and PII stay out of model context, logs, and screenshots.
- **Verification Scope**: Unit tests verify skill loading, frontmatter boundaries, and command registration; `samples/` contains synthetic fixtures and `demo.html` is a static demo page only.

## Compatibility

<!-- automd:compat -->
Node >=24.9.0 <25 | DSH >=0.4.0-alpha.1 <0.5.0-0 | License: Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **734** (2026-12-19 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-intelligence-workbench); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

Pure ESM with zero runtime dependencies.

## Extensions & Advanced Usage

- **Cross-Report Evidence**: Add `dsh-research-report` to share structured evidence ledgers across multiple reports.
- **Install-Chain Smoke Test**: Run `npm run e2e` (`node scripts/e2e.mjs`) to verify the local install chain.

## FAQ

**Can I run the workbench without `dsh-fund-research` installed?**
Yes. The skills load normally and explicitly mark steps needing missing tools as "not run" instead of fabricating fund figures from memory.

**Will the workbench give buy/sell ratings or return forecasts?**
No. It is strictly a read-only evidence synthesis and comparison workbench without stock picks, price predictions, or trading actions.

**Does `/intelligence` work under the Standard preset?**
Yes. You can invoke `/intelligence` directly in the Standard preset without switching presets.

## Ecosystem & Interoperability

`dsh-intelligence-workbench` is the orchestration layer for PerryLink's DSH research suite, pairing with `dsh-research-pack`, `dsh-industry-research`, `dsh-fund-research`, `dsh-research-report`, and `dsh-deliverables`. See [docs/family.md](docs/family.md) for the full catalog.

## Development & License

```bash
npm test
# or
node --test test/*.test.mjs
```

Released under the [Apache-2.0](LICENSE) license. Community plugin, not affiliated with DeepSeek.

<!-- automd:footer -->
