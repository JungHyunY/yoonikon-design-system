# Yoonikon Design System (YDS) 🦄
Yoonikon Suite(Hub, Sentinel, RAG, SyncLink) 제품군을 위한 차세대 통합 리액트(React) UI 컴포넌트 라이브러리 및 디자인 시스템입니다.

## ✨ 주요 특징
- **라이트 / 다크 완벽 듀얼 모드 (Dual Theme):** 화사한 소프트 펄 라이트 모드 & 깊이감 있는 딥 스페이스 다크 모드
- **친근하고 모던한 비주얼 토큰:** 스카이 시안(`yoonikon-cyan`), 라벤더 바이올렛(`yoonikon-violet`), 글래스모피즘
- **고성능 AIOps 최적화:** 실시간 상태 뱃지, 터미널 뷰어, 통계 카드, AI Glow 액션 버튼
- **Vite Interactive Showcase:** `http://localhost:5100` 포트에서 인터랙티브 컴포넌트 쇼케이스 제공

## 🚀 빠른 시작
```bash
# 개발 서버 (Showcase & Docs Portal)
npm run dev # http://localhost:5100

# 프로덕션 빌드
npm run build
```

## 📦 사용 방법
```tsx
import { Button, Badge, Card, ThemeToggle, YoonikonMascot } from '@yoonikon/design-system';

export function Header() {
  return (
    <Card variant="glass">
      <div className="flex items-center justify-between">
        <YoonikonMascot size={36} variant="friendly" />
        <Badge variant="clean" pulse>SYSTEM ONLINE</Badge>
        <ThemeToggle />
      </div>
      <Button variant="glow">AI 진단 실행</Button>
    </Card>
  );
}
```
