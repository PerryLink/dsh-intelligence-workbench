<div align="center">

# dsh-intelligence-workbench

**Atelier de recherche sectorielle et d'investissement pour DeepSeek Harness (compétences + préréglage) : enregistre `intelligence-industry`, `intelligence-investment`, `/intelligence` et le préréglage `Industry & investment research`.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | **Français** | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.6` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Détails marché](docs/MARKET-en.md)

</div>

`dsh-intelligence-workbench` (ID de ligne Cordis `perrylink-intelligence-workbench`) orchestre les outils de recherche sectorielle et de fonds installés dans un flux en lecture seule imposant sources, dates et statuts `verified` / `mismatch` / `not_found`, sans ajouter d'outils ni de réseau propres.

## Démarrage rapide

1. Installez le plugin dans votre espace DSH (recommandé avec `dsh-research-pack`, `dsh-industry-research`, `dsh-fund-research` et `dsh-deliverables`) :

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
```

2. Lancez `dsh web` ou `dsh tui` et sélectionnez le préréglage **Industry & investment research** (ou appelez `/intelligence` depuis **Standard**).

3. Premier essai recommandé :

> Exécute `/intelligence industry Étude du secteur du stockage d'énergie` sous Industry & investment research ou Standard pour démarrer le flux en lecture seule.

## Capacités principales

- **Compétence sectorielle (`intelligence-industry`)** : Cartographie sectorielle, veille réglementaire, analyse d'entreprises et rapports sourcés.
- **Compétence investissement (`intelligence-investment`)** : Analyse de fonds/sociétés, instantanés, comparatifs, portefeuille et mémos.
- **Livraison multiformat** : Produit HTML / Word / PPT via `dsh-deliverables`, ou Markdown structuré avec journal de preuves.
- **Dégradation transparente** : Signale explicitement les étapes non exécutées lorsqu'un prérequis manque.

## Commandes, outils et interface

Enregistre 2 compétences, 1 commande et 1 préréglage sans outil d'exécution ni interface Web dédiée :

| Type | Nom | Usage |
| --- | --- | --- |
| Skill | `intelligence-industry` | Cartographie sectorielle, veille, entreprises et rapports |
| Skill | `intelligence-investment` | Fonds, sociétés, comparatifs, portefeuille et mémos |
| Command | `/intelligence` | Démarre un flux sectoriel ou d'investissement |
| Preset | `Industry & investment research` (`id: intelligence`) | Combine les plugins de recherche avec des règles de preuve en lecture seule |

## Configuration

Aucune clé de configuration obligatoire ni stockage propre ; `cordis.patch.yml` enregistre automatiquement le préréglage et les compétences. Voir [docs/configuration.md](docs/configuration.md).

## Limites de sécurité et compatibilité

- **Pas de conseil en investissement** : Ne prédit ni prix ni rendements, ne recommande aucun titre et n'exécute aucun ordre.
- **Sources conformes et zéro réseau** : Ne contourne aucun paywall et n'accède à aucun identifiant ; zéro appel réseau ou télémétrie propre.
- **Compatibilité et mention** : DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, zéro dépendance. Plugin communautaire indépendant, non affilié à DeepSeek ([docs/family.md](docs/family.md)).

## Développement et licence

```bash
pnpm install
pnpm run check
```

Publié sous licence [Apache-2.0](LICENSE). Voir [docs/MARKET-en.md](docs/MARKET-en.md) et [docs/MARKET-zh.md](docs/MARKET-zh.md).
