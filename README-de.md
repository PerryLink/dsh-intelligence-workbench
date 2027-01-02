<div align="center">

# dsh-intelligence-workbench

**Branchen- und Investment-Research-Workbench für DeepSeek Harness (nur Skills + Preset): registriert `intelligence-industry`, `intelligence-investment`, `/intelligence` und das Preset `Industry & investment research`.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | **Deutsch** | [Русский](README-ru.md)

`v0.1.7` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Marktdetails](docs/MARKET-en.md)

</div>

`dsh-intelligence-workbench` (Cordis-Zeilen-ID `perrylink-intelligence-workbench`) orchestriert installierte Branchen- und Fonds-Research-Tools in einem schreibgeschützten Nachweis-Workflow mit Quellen, Daten und `verified` / `mismatch` / `not_found`-Status ohne eigene Tools oder Netzwerkzugriffe.

## Schnellstart

1. Plugin im DSH-Arbeitsbereich installieren (empfohlen zusammen mit `dsh-research-pack`, `dsh-industry-research`, `dsh-fund-research` und `dsh-deliverables`):

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
```

2. `dsh web` oder `dsh tui` starten und das Preset **Industry & investment research** wählen (oder `/intelligence` unter **Standard** nutzen).

3. Erster Beispiel-Prompt:

> Starte `/intelligence industry Energiespeicher-Branchenanalyse` im Preset Industry & investment research oder Standard.

## Kernfunktionen

- **Branchen-Skill (`intelligence-industry`)**: Branchenkarte, Politik-/News-Tracking, Unternehmensscan und quellenbelegte Berichte.
- **Investment-Skill (`intelligence-investment`)**: Fonds-/Unternehmensanalyse, Snapshots, Vergleiche, Portfolioanalyse und Investment-Memos.
- **Mehrfachformate**: Erstellt HTML / Word / PPT mit `dsh-deliverables` oder strukturiertes Markdown mit Belegliste.
- **Transparenter Fallback**: Fehlende Vorbedingungen werden klar als nicht ausgeführt markiert.

## Befehle, Tools & Oberfläche

Registriert 2 Skills, 1 Befehl und 1 Preset ohne eigene Laufzeittools oder Web-Oberfläche:

| Typ | Name | Zweck |
| --- | --- | --- |
| Skill | `intelligence-industry` | Branchenkarte, Politik-Tracking, Unternehmensscan und Berichte |
| Skill | `intelligence-investment` | Fonds, Unternehmen, Vergleiche, Portfolioanalyse und Memos |
| Command | `/intelligence` | Startet Branchen- oder Investment-Workflows |
| Preset | `Industry & investment research` (`id: intelligence`) | Verbindet Research-Plugins mit schreibgeschützten Belegregeln |

## Konfiguration

Keine verpflichtenden Konfigurationsschlüssel oder eigenen Speicherverzeichnisse; `cordis.patch.yml` registriert Preset und Skills automatisch. Siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen & Kompatibilität

- **Keine Anlageberatung**: Keine Preis- oder Renditeprognosen, keine Kaufempfehlungen, kein Handel.
- **Konforme Quellen & kein Netzwerk**: Kein Scraping hinter Paywalls, kein Zugriff auf Zugangsdaten; null eigene Netzwerkanfragen oder Telemetrie.
- **Kompatibilität & Hinweis**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, keine Abhängigkeiten. Unabhängiges Community-Plugin, nicht mit DeepSeek verbunden ([docs/family.md](docs/family.md)).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm run check
```

Veröffentlicht unter [Apache-2.0](LICENSE). Marktdetails siehe [docs/MARKET-en.md](docs/MARKET-en.md) und [docs/MARKET-zh.md](docs/MARKET-zh.md).
