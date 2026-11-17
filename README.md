# Yoonikon Design System (YDS) 🛡️

> **Mission-Critical Tactical HUD UI & Multi-Theme Design System for the Yoonikon Suite**

[![Version: 2.0.0](https://img.shields.io/badge/Version-v2.0.0_Tactical_HUD-6b7f42.svg)](https://github.com/JungHyunY/yoonikon-design-system)
[![React: 19](https://img.shields.io/badge/React-v19.0-61DAFB.svg)](https://react.dev/)
[![TypeScript: 5](https://img.shields.io/badge/TypeScript-v5.7-3178C6.svg)](https://www.typescriptlang.org/)
[![Tailwind: v3](https://img.shields.io/badge/TailwindCSS-v3.4-38B2AC.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-dda15e.svg)](LICENSE)

---

## 🧭 개요 (Overview)

**Yoonikon Design System(YDS) v2.0**은 윤이콘 스위트([Yoonikon Hub](https://github.com/JungHyunY/yoonikon-hub), [Yoonikon Sentinel](https://github.com/JungHyunY/blueward-sentinel), [Yoonikon RAG](https://github.com/JungHyunY/NoCodeRagSolution), [Yoonikon SyncLink](https://github.com/JungHyunY/synclink.proto))의 모든 엔지니어링 도구와 AIOps 플랫폼에 통일된 비주얼 아이덴티티를 부여하는 공식 디자인 시스템입니다.

과도한 메탈릭 광택이나 투박한 군용 느낌을 배제하고, **글로벌 테크/에어로스페이스 수준의 정제된 레인저 그린(Ranger Green, `#6B7F42`)과 매트 티타늄 옵시디언(Matte Titanium Obsidian)**을 베이스로 극한의 신뢰성과 직관성을 제공합니다.
AI 생성 UI 특유의 과도한 글로우, 불필요한 이모지 및 사이버펑크 클리셰를 배제한 9-Pass 정제 규격([UNSLOP_GUIDE.md](./UNSLOP_GUIDE.md))을 준수합니다.

---

## 🎨 디자인 철학 & 핵심 비주얼 토큰 (Design Philosophy)

```
       [ CORNER RETICLE ]
  ┌──                                              ──┐
  │   [DIODE] ACTIVE TELEMETRY                       │
  │   Primary: Ranger Green (#6B7F42)                │
  │   Base: Matte Obsidian (#0F1113 / #18181B)       │
  │   Accent: Field Sand Gold (#DDA15E)              │
  └──                                              ──┘
```

### 1. 브랜드 컬러 팔레트 (Color Palette)

| 토큰 키 | HEX 코드 | 역할 및 용도 |
| :--- | :---: | :--- |
| `yds.rangerGreen.500` | `#6B7F42` | **Core Brand Primary** — 레인저 그린 메인 액션, 활성 상태 |
| `yds.rangerGreen.600` | `#556832` | **Hover & Focus** — 버튼 호버, 뎁스 강조 |
| `yds.rangerGreen.400` | `#8A9A5B` | **Light Accent & Glow** — 다크 모드 텍스트 강조, 네온 발광 |
| `yds.titanium.950` | `#0F1113` | **Matte Field Obsidian** — 다크 모드 메인 배경 |
| `yds.titanium.900` | `#18181B` | **Surface Dark** — 카드 및 패널 배경 |
| `yds.titanium.850` | `#1E2024` | **Elevated Card** — 부유형 모달 및 드로어 |
| `yds.titanium.800` | `#27272A` | **Divider & Border** — 다크 모드 경계선 |
| `yds.gold.500` | `#DDA15E` | **Field Sand Gold** — 주의 상태, 특수 강조, 라이선스 배지 |

### 2. 다크 / 라이트 모드 고대비 타이포그래피 (Typography Hierarchy)

- **다크 모드 (Dark HUD)**:
  - Primary Text: `#F4F4F5` (눈부심 없는 선명한 소프트 화이트)
  - Secondary Text: `#A1A1AA` (미디엄 티타늄 실버)
  - Muted Text: `#71717A` (서브 메타데이터)
  - Accent Text: `#9BB068` (다크 표면 위 최적 가독성 레인저 그린)
- **라이트 모드 (Light HUD)**:
  - Primary Text: `#0F1113` (선명하고 깊이감 있는 딥 옵시디언 차콜)
  - Secondary Text: `#52525B` (슬레이트 그라파이트)
  - Muted Text: `#71717A` (연한 그레이)
  - Accent Text: `#4D5D28` (화이트 표면 위 최적 가독성 딥 레인저 그린)

### 3. 택티컬 HUD 특징 (Tactical Signatures)
- **Corner Reticles (`[ ]`)**: 패널 모서리에 2px 두께의 조준선(레티클)을 배치하여 전문 관제 콘솔의 분위기 연출
- **Telemetry Tag Notches**: `[SYS_OK]`, `[RUN]`, `[DIAG]` 등 8~9px 모노스페이스 도그택 뱃지
- **Diode Status Indicator**: 컴포넌트 좌측에 배치된 1.5px 크기의 은은한 펄스 점멸 LED
- **Discrete LED Metric Gauge**: 16구간 분할 아날로그-디지털 게이지 미터 바

---

## 🧩 핵심 컴포넌트 명세 (Core Components)

### 1. `MetricGauge` (16-Segment LED 미터 바)
서버 부하, CPU/메모리 점유율, 큐 대기 건수 등 실시간 수치를 16개 디스크리트 LED 세그먼트로 정밀 시각화합니다.

```tsx
import { MetricGauge } from '@yoonikon/design-system';

<MetricGauge 
  value={78} 
  max={100} 
  label="CORE ENGINE LOAD" 
  unit="%" 
  segments={16} 
  variant="tactical" 
/>
```

### 2. `Card` (코너 레티클 HUD 카드)
4각 모서리 조준선과 상단 텔레메트리 태그를 지원하는 다목적 컨테이너 카드입니다.

```tsx
import { Card } from '@yoonikon/design-system';

<Card 
  variant="tactical-hud" 
  showReticles={true} 
  telemetryTag="AIOPS_NODE_01"
  title="Sentinel 실시간 진단 노드"
  subtitle="무중단 인시던트 모니터링 활성화됨"
>
  <p className="text-sm">실시간 원격 진단 데이터 스트림 출력...</p>
</Card>
```

### 3. `Button` (택티컬 액션 버튼)
레인저 그린 글로우, 다이오드 인디케이터, 텔레메트리 숏태그를 지원하는 고기능성 버튼입니다.

```tsx
import { Button } from '@yoonikon/design-system';

<Button 
  variant="tactical" 
  telemetryTag="RUN" 
  showDiode={true}
  onClick={() => handleExecute()}
>
  파이프라인 실행
</Button>
```

### 4. `Badge` (도그택 모노 뱃지)
고대비 모노스페이스 타이포그래피와 상태 다이오드를 결합한 시스템 뱃지입니다.

```tsx
import { Badge } from '@yoonikon/design-system';

<Badge variant="ranger" size="md" showDiode={true}>
  STANDBY_01
</Badge>
```

---

## 🚀 설치 및 적용 (Getting Started)

### 1. 패키지 설치
```bash
npm install @yoonikon/design-system
# 또는 yarn / pnpm
pnpm add @yoonikon/design-system
```

### 2. Tailwind CSS 설정 (`tailwind.config.js`)
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@yoonikon/design-system/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        yds: {
          ranger: {
            DEFAULT: '#6B7F42',
            light: '#8A9A5B',
            dark: '#556832',
            glow: 'rgba(107, 127, 66, 0.25)',
          },
          titanium: {
            DEFAULT: '#0F1113',
            surface: '#18181B',
            border: '#27272A',
          },
          gold: '#DDA15E'
        }
      }
    }
  },
  plugins: []
}
```

---

## 🏛️ Yoonikon Suite 적용 현황

| 제품명 | 역할 | YDS 적용 컴포넌트 |
| :--- | :--- | :--- |
| **[Yoonikon Hub](https://github.com/JungHyunY/yoonikon-hub)** | 통합 Git 파이프라인 관제 센터 | 코너 레티클 레포 카드, 핫 리로드 터미널, 다크/라이트 테마 토글 |
| **[Yoonikon Sentinel](https://github.com/JungHyunY/blueward-sentinel)** | AIOps 장애 예측 및 AI 진단 시스템 | 레인저 그린 네비게이션 탭, 인시던트 인디케이터, 진단 드로어 |
| **[Yoonikon RAG](https://github.com/JungHyunY/NoCodeRagSolution)** | 노코드 고차원 벡터 지식 베이스 | 튜닝 슬라이더 트랙, 말풍선 버블, 텔레메트리 뱃지, 모달 6종 |
| **[Yoonikon SyncLink](https://github.com/JungHyunY/synclink.proto)** | 초저지연 P2P 원격 제어 솔루션 | 전술 옵시디언 다크 테마, 레인저 그린 버튼 링, P2P 상태 다이오드 |

---

## 📄 라이선스 (License)

본 프로젝트는 [MIT License](LICENSE)에 따라 자유롭게 사용 및 배포할 수 있습니다.  
Copyright (c) 2026 Yoonikon Suite.
