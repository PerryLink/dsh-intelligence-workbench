# dsh-intelligence-workbench

An **industry and investment research workbench** (skill-only plugin) for DeepSeek Harness. It registers the `intelligence-industry` and `intelligence-investment` skills, the `/intelligence` command, and an `Industry & investment research` preset built from existing host plugins. The skills chain installed industry/fund research tools into a read-only flow: question → evidence → report/data pack. It adds no tools, storage, network access or model calls.

> **Unofficial plugin**: community-maintained, not affiliated with or endorsed by DeepSeek; not reviewed, certified or security-audited by DeepSeek.
> 中文: [README.md](README.md)

Last verified: 2026-12-19 · DeepSeek Harness `0.3.0-rc.4` (`dsh --version`) · Node `v24.22.3`.

## Install (npm)

Version 0.1.2 is available on npm:

```sh
dsh plugin --profile <name> add dsh-intelligence-workbench@0.1.2
```

Alternatively, download `dsh-intelligence-workbench-0.1.2.tgz` from the [latest Release](https://github.com/PerryLink/dsh-intelligence-workbench/releases/latest) and install it offline:

```sh
dsh plugin --profile <name> add ./dsh-intelligence-workbench-0.1.2.tgz
```

Prerequisites:

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-suite
dsh plugin --profile <name> add dsh-industry-research
dsh plugin --profile <name> add dsh-fund-research
dsh plugin --profile <name> add dsh-deliverables
```

If an industry/fund package is not yet on npm, install it from its README via a pinned GitHub commit. Add `dsh-research-report` when you need cross-report evidence.

## 3–5 minute quick start

1. Install this package and the prerequisites above.
2. Start the profile (for example `dsh web`), choose **Industry & investment research** in the preset list if the host lists it, or stay on **Standard** and use `/intelligence`.
3. Type `/intelligence industry new energy storage industry research` or `/intelligence investment fund comparison`, then provide `samples/industry-input.md` and/or `samples/fund-input.csv` (confirm fund codes and types with `fund_search` before use).
4. Expected behavior: lock industry, region, time window, comparison set and output format first; every number carries a source and date; keep `verified`/`mismatch`/`not_found` states and explicit gaps; missing tools are reported as “not run”.
5. Boundaries: no price/return predictions, no stock recommendations, no trading; no scraping paid/login/restricted sources; model knowledge is not a source.
6. The `Industry & investment research` preset only composes existing host plugins and adds a persona constraint (`cordis.patch.yml` entry `preset-intelligence`, `id: intelligence`); it implements no UI and adds no tools. See [samples/README.md](samples/README.md) for synthetic samples and acceptance steps.

## What it does

- `intelligence-industry`: industry maps, policy/news tracking, company scans and industry reports; every number needs a source and date.
- `intelligence-investment`: fund/company research, snapshots, comparison, portfolio look-through and investment memos; verify status and gaps are preserved.
- Produces HTML/Word/PPT through `research-deliver` from `dsh-deliverables`; without it, keeps report files and Markdown.
- Records all inputs, sources, snapshots and gaps explicitly.

## Security, permissions and data

- **Skill-only plus an existing-plugin preset**: runtime code only loads the skills and registers commands; the preset composes existing host plugins and defines no new tools, storage or external endpoint.
- **Permissions**: calls only installed industry/fund research tools; no scraping of paid/login/restricted sources; actual permissions come from the prerequisite packages and the DSH permission model.
- **Credentials**: never reads, stores or transmits passwords, OTPs, verification codes or API keys.
- **Data**: the package itself sends no data out; raw paid material, internal confidential data and personal information do not go to the model, logs or screenshots. Host web/fs tools reused by the preset remain governed by DSH and profile permissions.
- **Telemetry**: none. No analytics, crash reporting or external endpoints.

## Boundaries

- No general deep research, search/scraping replacement, investment advice, stock picks, trading or return forecasts.
- No paid/login/restricted sources; numbers require a source and date, and gaps must be explicit.
- No model estimates presented as facts; do not hide `verified` / `mismatch` / `not_found` states.
- Does not replace the analyst or investment decision; no return or accuracy promise.

## Compatibility and verification

- `engines.node`: `^22.19.0 || >=24.0.0`; `engines.dsh`: covers `0.2.x` through `<0.4.0-0`. Verified with DeepSeek Harness `0.3.0-rc.4` and Node `v24.22.3`; as of 2026-12-19 `0.3.0` final had not been released, so no claim is made for `0.3.0` final.
- 2026-12-19: `npm test` **11/11 passed** (skill loading, frontmatter edges, command registration/fallback, package metadata).
- 2026-12-19: installed this package's tarball into a temporary `DSH_HOME` profile and confirmed its plugin row in `--dump-config`; all five workbench packages install this way.
- No real online or model-driven research was run; `samples/` is synthetic, and `demo.html` is a static demo page, not a DSH screenshot, and not investment advice. The bundled `scripts/e2e.mjs` can smoke-test the install chain.

## License

Apache-2.0
