<div align="center">

# dsh-intelligence-workbench

**Mesa de trabajo de investigación sectorial y de inversión para DeepSeek Harness (solo habilidades + preajuste): registra `intelligence-industry`, `intelligence-investment`, `/intelligence` y el preajuste `Industry & investment research`.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | **Español** | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.7` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Detalles del mercado](docs/MARKET-en.md)

</div>

`dsh-intelligence-workbench` (ID de fila Cordis `perrylink-intelligence-workbench`) orquesta las herramientas de investigación sectorial y de fondos ya instaladas en un flujo de solo lectura con fuentes, fechas y estados `verified` / `mismatch` / `not_found`, sin añadir herramientas, almacenamiento ni llamadas de red propias.

## Inicio rápido

1. Instala el complemento en tu espacio de trabajo DSH (recomendado junto con `dsh-research-pack`, `dsh-industry-research`, `dsh-fund-research` y `dsh-deliverables`):

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
```

2. Inicia `dsh web` o `dsh tui` y selecciona el preajuste **Industry & investment research** (o usa `/intelligence` desde **Standard**).

3. Prueba esta primera instrucción:

> Ejecuta `/intelligence industry Investigación del sector de almacenamiento energético` bajo Industry & investment research o Standard para iniciar el flujo de solo lectura.

## Capacidades principales

- **Habilidad sectorial (`intelligence-industry`)**: Mapa sectorial, seguimiento de políticas y noticias, escaneo de empresas e informes con fuentes y fechas.
- **Habilidad de inversión (`intelligence-investment`)**: Análisis de fondos y empresas, instantáneas, comparativas, análisis de cartera y memorandos.
- **Entrega multiformato**: Genera HTML / Word / PPT con `dsh-deliverables`, o Markdown estructurado con registro de evidencias.
- **Degradación transparente**: Marca los pasos sin herramienta previa como no ejecutados sin inventar cifras.

## Comandos, herramientas e interfaz

Registra 2 habilidades, 1 comando y 1 preajuste sin herramientas de ejecución ni interfaz web propia:

| Tipo | Nombre | Propósito |
| --- | --- | --- |
| Skill | `intelligence-industry` | Mapa sectorial, políticas, empresas e informes |
| Skill | `intelligence-investment` | Fondos, empresas, comparativas, cartera y memorandos |
| Command | `/intelligence` | Inicia flujos de investigación sectorial o de inversión |
| Preset | `Industry & investment research` (`id: intelligence`) | Combina complementos de investigación con reglas de evidencia de solo lectura |

## Configuración

No requiere claves de configuración ni directorios propios; `cordis.patch.yml` registra automáticamente el preajuste y las habilidades. Consulta [docs/configuration.md](docs/configuration.md).

## Límites de seguridad y compatibilidad

- **No es asesoramiento financiero**: No predice precios ni rentabilidades, no recomienda valores ni ejecuta operaciones.
- **Fuentes lícitas y cero red**: Nunca raspa muros de pago ni accede a credenciales; cero tráfico de red o telemetría propia.
- **Compatibilidad y aviso**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, cero dependencias. Complemento comunitario independiente, no afiliado a DeepSeek ([docs/family.md](docs/family.md)).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

Publicado bajo la licencia [Apache-2.0](LICENSE). Consulta [docs/MARKET-en.md](docs/MARKET-en.md) y [docs/MARKET-zh.md](docs/MARKET-zh.md).
