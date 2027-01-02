<div align="center">

# dsh-intelligence-workbench

**Рабочая станция отраслевых и инвестиционных исследований для DeepSeek Harness (только навыки + пресет): регистрирует `intelligence-industry`, `intelligence-investment`, `/intelligence` и пресет `Industry & investment research`.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | **Русский**

`v0.1.6` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Описание маркета](docs/MARKET-en.md)

</div>

`dsh-intelligence-workbench` (ID строки Cordis `perrylink-intelligence-workbench`) объединяет установленные инструменты отраслевого и фондового анализа в прозрачный read-only процесс с указанием источников, дат и статусов `verified` / `mismatch` / `not_found`, не добавляя собственных инструментов или сетевых запросов.

## Быстрый старт

1. Установите плагин в рабочую область DSH (рекомендуется совместно с `dsh-research-pack`, `dsh-industry-research`, `dsh-fund-research` и `dsh-deliverables`):

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
```

2. Запустите `dsh web` или `dsh tui` и выберите пресет **Industry & investment research** (или вызовите `/intelligence` в **Standard**).

3. Первый запрос для проверки:

> Выполни `/intelligence industry Исследование отрасли систем накопления энергии` в пресете Industry & investment research или Standard.

## Основные возможности

- **Отраслевой навык (`intelligence-industry`)**: Карта отрасли, мониторинг политики и новостей, сканирование компаний и отчёты с источниками и датами.
- **Инвестиционный навык (`intelligence-investment`)**: Анализ фондов и компаний, срезы, сравнения, анализ портфеля и инвест-мемо.
- **Многоформатная выдача**: HTML / Word / PPT при установленном `dsh-deliverables`, либо структурированный Markdown с реестром доказательств.
- **Прозрачная деградация**: При отсутствии зависимостей шаги явно помечаются как не выполненные без выдумывания цифр.

## Команды, инструменты и интерфейс

Регистрирует 2 навыка, 1 команду и 1 пресет без собственных runtime-инструментов и Web UI:

| Тип | Имя | Назначение |
| --- | --- | --- |
| Skill | `intelligence-industry` | Карта отрасли, политика, компании и отраслевые отчёты |
| Skill | `intelligence-investment` | Фонды, компании, сравнения, портфель и мемо |
| Command | `/intelligence` | Запуск отраслевого или инвестиционного сценария |
| Preset | `Industry & investment research` (`id: intelligence`) | Объединяет исследовательские плагины с read-only правилами доказательств |

## Конфигурация

Обязательных параметров конфигурации и собственного хранилища нет; `cordis.patch.yml` автоматически подключает пресет и навыки. См. [docs/configuration.md](docs/configuration.md).

## Границы безопасности и совместимость

- **Не инвестиционная рекомендация**: Не прогнозирует цены или доходность, не рекомендует ценные бумаги и не совершает сделки.
- **Законные источники и отсутствие сети**: Не обходит платный доступ, не работает с учётными данными; нулевая собственная сетевая активность.
- **Совместимость и отказ от аффилиации**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, без зависимостей. Независимый плагин сообщества, не аффилирован с DeepSeek ([docs/family.md](docs/family.md)).

## Разработка и лицензия

```bash
pnpm install
pnpm run check
```

Распространяется по лицензии [Apache-2.0](LICENSE). Подробности см. в [docs/MARKET-en.md](docs/MARKET-en.md) и [docs/MARKET-zh.md](docs/MARKET-zh.md).
