# YDS Unslop & Tactical HUD Craft Guidelines

이 문서는 **Yoonikon Design System (YDS)**의 Tactical HUD UI 컴포넌트 개발 및 윤이콘 스위트 앱 적용 시, AI 생성 특유의 저품질 클리셰(Slop)나 과도한 SF 게임풍 장식을 배제하고 **글로벌 에어로스페이스/하이테크 수준의 정밀한 미션 크리티컬 완성도(Craft)**를 유지하기 위한 공식 가이드라인입니다.

---

## 1. YDS의 핵심 정체성 (Core Identity)

YDS는 **Aerospace/Defense-grade Mission-Critical Tactical HUD**를 지향합니다.
- **Ranger Green & Matte Titanium**: 
  - 기본 배경은 눈부심 없는 매트 티타늄 옵시디언(`yds.titanium.950` / `#0F1113`, `yds.titanium.900` / `#18181B`).
  - 브랜드 아이덴티티는 절제된 레인저 그린(`yds.rangerGreen.500` / `#6B7F42`)과 필드 샌드 골드(`yds.gold.500` / `#DDA15E`) 악센트로 표현합니다.
- **기능적 HUD 표식 (Functional Reticle & Telemetry)**:
  - 코너 레티클(`┌── ──┐`), 텔레메트리 다이오드 표식은 실제 데이터 섹션의 경계 및 상태 표시에만 사용하며, 의미 없는 남발을 엄격히 제한합니다.

---

## 2. Slop Signs to Ban (YDS 배제 원칙)

| 범주 | 금지되는 Slop / Gimmick 패턴 | YDS 표준 대안 (Craft Standard) |
| :--- | :--- | :--- |
| **Glow / Bloom** | 컴포넌트 전체를 뒤덮는 사이버펑크풍 네온 초록 발광(`blur-md`, 과도한 `box-shadow`) | 절제된 1px 매트 경계선(`border-yds-titanium-800`) 및 활성 노드에 한정한 미세 다이오드 인디케이터 |
| **Toyish Military** | 얼룩무늬 카모플라주, 녹슨 메탈 텍스처 등 조잡한 군용 그래픽 | 항공우주 계측 장비 느낌의 초정밀 단색 알루미늄/티타늄 매트 서피스 |
| **Uncalibrated Emojis** | 상태창 및 터미널에 남발되는 이모지 (`👾`, `⚡`, `🛸`, `💥`) | 군용/항공 표준 기호(ISO/MIL-SPEC 약어) 및 Lucide Tactical 아이콘(14~16px) |
| **Over-Styling Text** | 본문 전체에 고정폭 폰트(Monospace)와 극단적 대문자 자간 적용 | 레이블/계측 수치에만 JetBrains Mono 사용, 본문 설명은 높은 가독성의 Pretendard/Inter 적용 |
| **Random Animations** | 의미 없이 깜빡거리거나 레이더처럼 회전하는 장식 애니메이션 | 실제 텔레메트리 패킷 수신 시 단 1회 반응하는 정밀한 펄스 또는 솔리드 상태 표시 |
| **Excessive Chrome** | 두꺼운 베젤, 입체 버튼, 3D 돌출 효과 | 얇고 가벼운 플랫 HUD 구조와 0.5px 미세 그리드 가이드라인 |

---

## 3. 9-Pass Unslopping Review Process

YDS 컴포넌트 및 HUD 뷰를 제작/리팩토링할 때는 아래 9단계를 순서대로 검증합니다.

1. **Spacing (그리드 정렬)**
   - 계측기 및 레이아웃 패널 간 8px/16px 기준 고정 그리드 정합성 유지. 시선 흐름을 방해하는 불규칙 여백 정리.
2. **Color (매트 텍스처와 컬러 절제)**
   - 형광빛 그린 금지. `#6B7F42`(Ranger Green)와 `#DDA15E`(Field Sand Gold)를 단 2개의 포인트 컬러로만 절제하여 사용.
3. **Icons (기능적 레티클 & 기호)**
   - 장식 목적 아이콘 제거. 조준 레티클, 통신 안테나, 센서 다이오드 등 계측 의미가 명확한 기호만 정밀 배치.
4. **Copy (작전/기술 브리핑 톤앤매너)**
   - 감정적 수식어 및 마케팅 문구 전면 배제. 직관적이고 군더더기 없는 상태 텍스트(`ONLINE`, `LOCKED`, `DEGRADED`, `SYNCED`).
5. **Type (HUD 타이포그래피 이원화)**
   - 데이터 수치/타임스탬프: `JetBrains Mono` (tabular numbers 고정).
   - 라벨/시스템 메시지: `Pretendard / Inter` (Sentence case 권장).
6. **Layout (HUD 패널 뷰포트 안정성)**
   - 다중 모니터 및 다양한 해상도에서도 왜곡 없는 고정 비율 계측 레이아웃 유지.
7. **Details (정밀 모서리 및 레티클)**
   - 각진 모서리(`rounded-none` 또는 미세한 `rounded-sm`)와 코너 레티클 라인의 일관된 두께(1px) 유지.
8. **Visuals (실제 텔레메트리 중심)**
   - 가짜 파형 애니메이션 대신 실제 수신되는 실시간 패킷 데이터, 시스템 리소스 게이지, 로그 스트림 렌더링.
9. **Motion (신속한 계측 반응)**
   - 계측기 바늘 또는 수치 변화 트랜지션은 지연 없이 즉각적(100ms 이내)으로 반응하도록 설정.
