# dsh-intelligence-workbench — Industry & Investment Research Workbench

`dsh-intelligence-workbench` (Cordis row ID `perrylink-intelligence-workbench`) is a read-only skill-and-preset orchestration workbench for DeepSeek Harness. It registers `intelligence-industry`, `intelligence-investment`, `/intelligence`, and the `Industry & investment research` preset to chain installed industry and fund research tools with explicit source citations, dates, and `verified` / `mismatch` / `not_found` states.

## Entry Points

| Type | Name | Purpose |
| --- | --- | --- |
| Skill | `intelligence-industry` | Industry mapping, policy/news tracking, company scanning, and industry reports |
| Skill | `intelligence-investment` | Fund/company research, snapshots, peer comparisons, portfolio analysis, and memos |
| Command | `/intelligence` | Trigger industry or investment workflows in preset or Standard mode |
| Preset | `Industry & investment research` (`id: intelligence`) | Combines installed research plugins with read-only evidence constraints |

## Security Boundaries & Limitations

- **Not investment advice**: Does not predict asset prices or returns, recommend securities, or execute trades.
- **Skill-only, zero network**: Adds no tools, storage, endpoints, or model calls of its own; marks missing prerequisite steps as not run rather than fabricating data.
- **Compliance & independence**: Never scrapes paywalled/authenticated sources or touches credentials; independent community plugin, not affiliated with DeepSeek.
