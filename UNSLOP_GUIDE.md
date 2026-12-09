# YDS Unslop & Core UI Craft Guidelines

이 문서는 **Yoonikon Design System (YDS) v2.1**의 컴포넌트 개발 및 윤이콘 앱 적용 시, AI 생성 특유의 저품질 클리셰(Slop)를 배제하고 **높은 가독성과 정돈된 코어 완성도(Craft)**를 유지하기 위한 공식 가이드라인입니다. 상세 토큰과 모바일 규격은 [DESIGN.md](./DESIGN.md)를 단일 진실 원천(SSOT)으로 따릅니다.

---

## 1. YDS 핵심 정체성 (Core Identity)

YDS는 **Warm Ivory Light + Deep Obsidian Dark** 이중 모드를 기반으로 한 개인 코어 디자인 시스템입니다.
- **Pine Teal & Warm Stone**:
  - Light 캔버스는 Warm Ivory(`#F6F1EB`) + White 서피스(`#FFFFFF`), Dark 캔버스는 Deep Obsidian(`#100F0E`) + Warm Stone(`#1F1D1B`).
  - 브랜드 액센트는 절제된 Pine Teal(`#005B4B` / Dark `#3DA591`)과 Warm Gold(`#FFEDCB` / `#C58F2C`)로 표현합니다.
- **절제된 구조 표식 (`.yds-brackets`)**:
  - 코너 마커는 핵심 데이터 패널 경계에만 제한적으로 사용하며, 장식적 남발을 금지합니다.

---

## 2. Slop Signs to Ban (YDS 배제 원칙)

| 범주 | 금지되는 Slop / Gimmick 패턴 | YDS 표준 대안 (Craft Standard) |
| :--- | :--- | :--- |
| **Glow / Bloom** | 보라/네온 그라디언트, 과도한 발광(`blur-md`, 강한 `box-shadow`) | 1px 헤어라인 보더(`#D9D4CC` / `#373431`) 및 절제된 포커스 링 |
| **Jargon / Gimmick** | 요청 없는 `Tactical`, `HUD`, `TELEMETRY`, `Enterprise` 마케팅 문구 | 명확한 한국어 또는 간결한 영문 기능 레이블 |
| **Decorative Emojis** | UI 크롬/뱃지에 남발되는 이모지(`✨`, `🚀`, `🔥`, `New!`) | 14~16px Lucide 선형 아이콘 |
| **Over-Styling Text** | 본문 전체 고정폭 폰트(Monospace) 및 과도한 대문자 자간 | 수치·통화·날짜·ID만 `font-mono tabular-nums`, 본문은 Pretendard/Sans |
| **Random Animations** | 의미 없이 깜빡이는 `animate-pulse` / 장식 회전 | 로딩 스켈레톤 또는 실제 활성 상태 점 1개에 한정 |
| **Nested Card Stacking** | 카드 안의 카드 중첩, 불규칙한 임의 패딩(`p-[13px]`) | 단일 레벨 표면 + 1px 디바이더, 4/8/12/16/24px 그리드 엄수 |
