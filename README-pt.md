<div align="center">

# dsh-intelligence-workbench

**Bancada de pesquisa setorial e de investimentos para DeepSeek Harness (somente skills + predefinição): registra `intelligence-industry`, `intelligence-investment`, `/intelligence` e a predefinição `Industry & investment research`.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | **Português** | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.6` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Detalhes de mercado](docs/MARKET-en.md)

</div>

`dsh-intelligence-workbench` (ID de linha Cordis `perrylink-intelligence-workbench`) orquestra ferramentas de pesquisa setorial e de fundos já instaladas em um fluxo somente leitura com fontes, datas e estados `verified` / `mismatch` / `not_found`, sem adicionar ferramentas, armazenamento ou chamadas de rede próprias.

## Início rápido

1. Instale no seu workspace DSH (recomendado com `dsh-research-pack`, `dsh-industry-research`, `dsh-fund-research` e `dsh-deliverables`):

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
```

2. Abra `dsh web` ou `dsh tui` e escolha a predefinição **Industry & investment research** (ou use `/intelligence` em **Standard**).

3. Experimente este primeiro comando:

> Execute `/intelligence industry Pesquisa do setor de armazenamento de energia` em Industry & investment research ou Standard para iniciar o fluxo somente leitura.

## Recursos principais

- **Skill setorial (`intelligence-industry`)**: Mapa setorial, acompanhamento de políticas e notícias, varredura de empresas e relatórios com fontes e datas.
- **Skill de investimentos (`intelligence-investment`)**: Pesquisa de fundos/empresas, snapshots, comparações, análise de carteira e memorandos.
- **Entrega multiformato**: Gera HTML / Word / PPT com `dsh-deliverables`, ou Markdown estruturado com registro de evidências.
- **Degradação transparente**: Sinaliza etapas sem ferramenta pré-requisito como não executadas sem inventar números.

## Comandos, ferramentas e interface

Registra 2 skills, 1 comando e 1 predefinição sem ferramentas próprias de execução nem interface Web:

| Tipo | Nome | Finalidade |
| --- | --- | --- |
| Skill | `intelligence-industry` | Mapa setorial, políticas, empresas e relatórios |
| Skill | `intelligence-investment` | Fundos, empresas, comparações, carteira e memorandos |
| Command | `/intelligence` | Inicia fluxos de pesquisa setorial ou de investimentos |
| Preset | `Industry & investment research` (`id: intelligence`) | Combina plugins de pesquisa com regras de evidência somente leitura |

## Configuração

Nenhuma chave obrigatória ou armazenamento próprio; `cordis.patch.yml` registra automaticamente a predefinição e as skills. Veja [docs/configuration.md](docs/configuration.md).

## Limites de segurança e compatibilidade

- **Não é recomendação de investimento**: Não prevê preços ou retornos, não recomenda ativos nem executa ordens.
- **Fontes regulares e zero rede**: Não coleta conteúdo atrás de paywall/login nem acessa credenciais; zero chamadas de rede ou telemetria própria.
- **Compatibilidade e aviso**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, zero dependências. Plugin comunitário independente, sem afiliação à DeepSeek ([docs/family.md](docs/family.md)).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

Licenciado sob [Apache-2.0](LICENSE). Veja [docs/MARKET-en.md](docs/MARKET-en.md) e [docs/MARKET-zh.md](docs/MARKET-zh.md).
