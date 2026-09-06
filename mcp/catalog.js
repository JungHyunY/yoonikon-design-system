export const YDS_CATALOG = {
  version: "1.0.0",
  packageName: "yoonikon-design-system",
  brandName: "Yoonikon Design System (YDS)",
  tokens: {
    colors: {
      rangerGreen: {
        50: "#f6f7f2",
        100: "#e9ebe2",
        200: "#d4d9c7",
        300: "#b8c2a3",
        400: "#8a9a5b",
        500: "#6b7f42", // Core Tactical Ranger Green (레인저 그린 메인)
        600: "#556832",
        700: "#425126",
        800: "#323d1e",
        900: "#232b16",
        950: "#141a0d"
      },
      titanium: {
        surface: "#0f1113", // Matte Field Obsidian Canvas
        surfaceSubtle: "#18181b",
        card: "#1e2024",
        border: "#27272a",
        textPrimary: "#f4f4f5",
        textSecondary: "#a1a1aa"
      },
      sandGold: {
        400: "#fbbf24",
        500: "#dda15e", // Field Sand Gold
        600: "#d97706"
      }
    },
    typography: {
      sans: '"Pretendard", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      mono: '"JetBrains Mono", "Fira Code", Consolas, monospace'
    },
    radius: "16px"
  },
  components: {
    Button: {
      category: "Core UI",
      description: "YDS 레인저 그린 기반 버튼 컴포넌트. primary, secondary, outline, ghost, danger 변형 및 다양한 크기(sm, md, lg) 지원.",
      props: {
        variant: { type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'", default: "'primary'" },
        size: { type: "'sm' | 'md' | 'lg'", default: "'md'" },
        disabled: { type: "boolean", default: "false" },
        isLoading: { type: "boolean", default: "false" },
        children: { type: "React.ReactNode", required: true }
      },
      example: `<Button variant="primary" size="md" onClick={() => console.log('clicked')}>
  실행하기
</Button>`
    },
    Badge: {
      category: "Core UI",
      description: "상태 및 카테고리 태그 뱃지. primary(Ranger Green), tactical, gold, danger, neutral 등 지원.",
      props: {
        variant: { type: "'primary' | 'tactical' | 'gold' | 'danger' | 'neutral'", default: "'primary'" },
        size: { type: "'sm' | 'md'", default: "'md'" },
        children: { type: "React.ReactNode", required: true }
      },
      example: `<Badge variant="primary">#DATABASE</Badge>`
    },
    Card: {
      category: "Surface & Layout",
      description: "고대비 다크/라이트 서피스 카드 컨테이너. 레인저 그린 악센트 및 매트 옵시디언 서피스 지원.",
      props: {
        variant: { type: "'default' | 'tactical' | 'interactive'", default: "'default'" },
        className: { type: "string" },
        children: { type: "React.ReactNode", required: true }
      },
      example: `<Card variant="tactical" className="p-5">
  <h3 className="font-bold text-sm text-slate-100">모듈 상태</h3>
  <p className="text-xs text-slate-400">정상 가동 중</p>
</Card>`
    },
    MetricGauge: {
      category: "Dashboard Suite",
      description: "AIOps 및 실시간 시스템 모니터링 원형/바 메트릭 게이지. CPU, 메모리, 처리 속도 시각화.",
      props: {
        value: { type: "number", required: true, desc: "0 ~ 100 사이의 퍼센트 값" },
        label: { type: "string", required: true, desc: "게이지 명칭 (예: CPU 사용량)" },
        unit: { type: "string", default: "'%'" },
        color: { type: "'green' | 'gold' | 'rose' | 'cyan'", default: "'green'" }
      },
      example: `<MetricGauge value={64} label="CPU 부하율" unit="%" color="green" />`
    },
    TerminalViewer: {
      category: "Developer Suite",
      description: "개발자 및 DevOps용 실시간 로그/텔레메트리 터미널 뷰어. 다크 캔버스, ANSI 신택스 하이라이팅, 자동 스크롤 내장.",
      props: {
        lines: { type: "string[]", required: true, desc: "표시할 로그 텍스트 배열" },
        title: { type: "string", default: "'LIVE TERMINAL STREAM'" },
        maxHeight: { type: "string", default: "'400px'" }
      },
      example: `<TerminalViewer lines={['[INFO] System initialized', '[SUCCESS] Ready']} />`
    },
    Input: {
      category: "Form & Input",
      description: "고대비 레인저 그린 포커스 링을 지원하는 텍스트 입력창.",
      props: {
        placeholder: { type: "string" },
        value: { type: "string" },
        onChange: { type: "(e: React.ChangeEvent<HTMLInputElement>) => void" },
        disabled: { type: "boolean" }
      },
      example: `<Input placeholder="프로젝트 이름 입력..." value={name} onChange={e => setName(e.target.value)} />`
    },
    ThemeToggle: {
      category: "Core UI",
      description: "레인저 그린 / 매트 다크 테마 전환 토글 버튼.",
      props: {
        theme: { type: "'light' | 'dark'", required: true },
        onToggle: { type: "() => void", required: true }
      },
      example: `<ThemeToggle theme={theme} onToggle={toggleTheme} />`
    }
  }
};
