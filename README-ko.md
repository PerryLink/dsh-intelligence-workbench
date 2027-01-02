<div align="center">

# dsh-intelligence-workbench

**DeepSeek Harness용 산업·투자 리서치 워크벤치(스킬 전용 + 프리셋): `intelligence-industry`, `intelligence-investment` 스킬, `/intelligence` 명령 및 `Industry & investment research` 프리셋을 등록합니다.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | **한국어** | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.7` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [마켓 상세](docs/MARKET-en.md)

</div>

`dsh-intelligence-workbench`(Cordis 행 ID `perrylink-intelligence-workbench`)는 설치된 산업·펀드 리서치 도구를 '범위 확정 → 근거 수집 및 검증 → 보고서 산출'의 읽기 전용 흐름으로 오케스트레이션하며, 모든 수치에 출처·날짜와 `verified` / `mismatch` / `not_found` 상태를 유지합니다.

## 빠른 시작

1. DSH 워크스페이스에 설치합니다(`dsh-research-pack`, `dsh-industry-research`, `dsh-fund-research`, `dsh-deliverables` 병행 권장):

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
```

2. `dsh web` 또는 `dsh tui`를 실행해 **Industry & investment research** 프리셋을 선택합니다(**Standard**에서 `/intelligence` 직접 실행 가능).

3. 첫 실행 예시:

> Industry & investment research 또는 Standard 프리셋에서 `/intelligence industry 에너지저장 산업 리서치`를 실행해 읽기 전용 분석을 시작해 주세요.

## 핵심 기능

- **산업 리서치 스킬(`intelligence-industry`)**: 산업 지도, 정책·뉴스 추적, 기업 스캔 및 출처·날짜 기반 보고서 작성.
- **투자·펀드 분석 스킬(`intelligence-investment`)**: 펀드/기업 리서치, 스냅샷, 비교, 포트폴리오 분석 및 투자 메모 작성.
- **다중 형식 산출**: `dsh-deliverables` 설치 시 HTML / Word / PPT 생성, 미설치 시 구조화 Markdown 및 근거 목록 출력.
- **투명한 폴백**: 선행 도구가 없으면 '미실행'으로 명시하며 모델 기억으로 대체하지 않습니다.

## 명령, 도구 및 UI

2개 스킬, 1개 명령, 1개 프리셋을 등록하며 별도 런타임 도구나 Web UI는 추가하지 않습니다:

| 유형 | 이름 | 용도 |
| --- | --- | --- |
| Skill | `intelligence-industry` | 산업 지도, 정책 추적, 기업 스캔 및 보고서 오케스트레이션 |
| Skill | `intelligence-investment` | 펀드/기업 리서치, 스냅샷, 비교, 포트폴리오 분석 및 메모 |
| Command | `/intelligence` | 산업 또는 투자 리서치 시작(예: `/intelligence industry ...`) |
| Preset | `Industry & investment research`(`id: intelligence`) | 기존 리서치 플러그인과 읽기 전용 근거 제약 결합 |

## 설정

필수 설정 키나 독립 저장소 없이 `cordis.patch.yml`로 자동 등록됩니다. 선행 패키지 및 샘플은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계 및 호환성

- **투자 자문 아님**: 가격·수익 예측, 종목 추천, 매매 실행을 하지 않습니다.
- **규정 준수 및 무통신**: 유료벽·로그인 소스를 수집하지 않으며 자격 증명에 접근하지 않습니다. 자체 네트워크 호출·텔레메트리가 없습니다.
- **호환성 및 고지**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`(`0.4.1-alpha.1` PTC 기본 모드 호환), Node.js `^24.22.3 || >=26.13.1`, 런타임 의존성 0개. 독립 커뮤니티 플러그인이며 DeepSeek 공식과 무관합니다([docs/family.md](docs/family.md)).

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다. 자세한 내용은 [docs/MARKET-en.md](docs/MARKET-en.md) 및 [docs/MARKET-zh.md](docs/MARKET-zh.md)를 참고하세요.
