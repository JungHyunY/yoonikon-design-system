# Yoonikon Design System (YDS) - Gemini Agent Directives

본 문서는 Gemini 및 AI 에이전트가 윤이콘 스위트([Yoonikon Hub](https://github.com/JungHyunY/yoonikon-hub), [Yoonikon Sentinel](https://github.com/JungHyunY/blueward-sentinel), [NoCodeRagSolution](https://github.com/JungHyunY/NoCodeRagSolution), [SyncLink](https://github.com/JungHyunY/synclink.proto))의 UI/UX 코드를 작성할 때 엄격히 준수해야 하는 행동 강령입니다.

## 1. 컴포넌트 사용 원칙 (Mandatory Component Discipline)
- **날 `<div>` 컨테이너 남발 금지:** 모든 정보 패널, 지표 박스, 관제 뷰는 `@yoonikon/design-system`의 `<Card variant="tactical-hud">`, `<SplitPane>`, `<Drawer>`로 감싸야 합니다.
- **텔레메트리 도그택 필수 할당:** 모든 주요 컴포넌트에 `telemetryTag="[ID]"`(예: `AIOPS_NODE`, `SYS_METRIC`, `LOG_STREAM`)를 부여하여 관제 식별성을 극대화합니다.
- **실시간 지표 표현:** 단순 수치나 HTML `<progress>` 대신 16구간 분할 LED 미터 바인 `<MetricGauge>`를 사용합니다.
- **상태 다이오드:** 시스템 가동 여부, P2P 연결, 인시던트 상태는 `<Badge showDiode={true}>` 또는 버튼의 `showDiode={true}`로 시각화합니다.

## 2. 컬러 및 타이포그래피 제약 (Anti-Slop Color Rules)
- **Primary:** 레인저 그린 (`#6B7F42` / `yds.ranger.500`)
- **Dark Base:** 매트 옵시디언 (`#0F1113` / `yds.titanium.950`)
- **Surface Dark:** 카드/패널 티타늄 (`#18181B` / `yds.titanium.900`)
- **Accent:** 필드 샌드 골드 (`#DDA15E` / `yds.gold.500`)
- **금지 색상:** 퍼플 그라디언트, 네온 핑크, 과도한 사이버펑크 글로우, 무분별한 이모지 사용 금지.
- **숫자 및 로그:** 무조건 `font-mono tabular-nums` (JetBrains Mono 계열)을 사용합니다.
