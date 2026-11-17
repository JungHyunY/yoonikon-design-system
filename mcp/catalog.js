export const YDS_CATALOG = {
  version: "2.1.0",
  packageName: "@yoonikon/design-system",
  brandName: "Yoonikon Design System (YDS)",
  tokens: {
    palette: {
      rangerGreen: "#6B7F42",
      matteObsidian: "#0F1113",
      fieldSandGold: "#DDA15E",
      titaniumBorder: "#27272A",
      diodeGreen: "#10B981",
      diodeAmber: "#F59E0B",
      diodeRed: "#EF4444"
    },
    colors: {
      ranger: {
        50: "#F4F6F0",
        100: "#E6EBDE",
        200: "#CFDBC0",
        300: "#B2C59D",
        400: "#8A9A5B",
        500: "#6B7F42", // Core Brand Primary
        600: "#556832",
        700: "#435227",
        800: "#323E1E",
        900: "#222B14",
        950: "#13190B"
      },
      titanium: {
        50: "#FAFAFA",
        100: "#F4F4F5",
        200: "#E4E4E7",
        300: "#D4D4D8",
        400: "#A1A1AA",
        500: "#71717A",
        600: "#52525B",
        700: "#3F3F46",
        800: "#27272A",
        850: "#1E2024",
        900: "#18181B",
        950: "#0F1113" // Field Obsidian Dark Base
      },
      gold: {
        200: "#FDE68A",
        400: "#FBBF24",
        500: "#DDA15E", // Field Sand Gold
        600: "#D97706"
      }
    },
    typography: {
      sans: '"Pretendard", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      mono: '"JetBrains Mono", "Fira Code", Consolas, monospace'
    },
    radius: "12px"
  },
  components: {
    Button: {
      category: "Core UI",
      description: "YDS 레인저 그린 기반 전술 액션 버튼. 다이오드 점멸 인디케이터, 텔레메트리 도그택, 로딩 스피너 및 5종 변형 지원.",
      props: {
        variant: { type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'tactical' | 'danger'", default: "'tactical'" },
        size: { type: "'sm' | 'md' | 'lg'", default: "'md'" },
        showDiode: { type: "boolean", default: "false" },
        telemetryTag: { type: "string", default: "undefined" },
        disabled: { type: "boolean", default: "false" },
        isLoading: { type: "boolean", default: "false" }
      }
    },
    Card: {
      category: "Tactical HUD",
      description: "4각 모서리 조준선(Corner Reticles)과 상단 텔레메트리 도그택을 지원하는 미션 크리티컬 컨테이너 패널.",
      props: {
        variant: { type: "'default' | 'tactical-hud' | 'glass' | 'bordered'", default: "'tactical-hud'" },
        showReticles: { type: "boolean", default: "true" },
        telemetryTag: { type: "string", default: "'SYSTEM_NODE'" },
        title: { type: "string", default: "undefined" },
        subtitle: { type: "string", default: "undefined" }
      }
    },
    Badge: {
      category: "Core UI",
      description: "고대비 모노스페이스 타이포그래피와 상태 다이오드를 결합한 시스템 도그택 뱃지.",
      props: {
        variant: { type: "'ranger' | 'obsidian' | 'gold' | 'danger' | 'outline'", default: "'ranger'" },
        size: { type: "'sm' | 'md'", default: "'md'" },
        showDiode: { type: "boolean", default: "false" }
      }
    },
    MetricGauge: {
      category: "Tactical HUD",
      description: "서버 부하, CPU/메모리, 큐 대기열 등 실시간 수치를 16개 디스크리트 LED 세그먼트로 시각화하는 고정밀 미터 바.",
      props: {
        value: { type: "number", default: "0" },
        max: { type: "number", default: "100" },
        label: { type: "string", default: "'METRIC'" },
        unit: { type: "string", default: "'%'" },
        segments: { type: "number", default: "16" },
        variant: { type: "'tactical' | 'minimal'", default: "'tactical'" }
      }
    },
    SplitPane: {
      category: "Layout Primitives",
      description: "Astryx 아키텍처 기반 다중 관제 터미널 및 대시보드 화면 분할을 위한 전술적 리사이저블 분할 패널.",
      props: {
        direction: { type: "'horizontal' | 'vertical'", default: "'horizontal'" },
        initialRatio: { type: "number", default: "0.5" },
        minRatio: { type: "number", default: "0.2" },
        maxRatio: { type: "number", default: "0.8" },
        leftPane: { type: "React.ReactNode", default: "required" },
        rightPane: { type: "React.ReactNode", default: "required" },
        className: { type: "string", default: "undefined" }
      }
    },
    DataTable: {
      category: "Data Display",
      description: "AIOps 장애 인시던트, 노드 텔레메트리, 실시간 로그 스트림을 정렬/필터링/페이지네이션으로 표시하는 고밀도 전술 테이블.",
      props: {
        columns: { type: "Array<{ key: string; label: string; sortable?: boolean; render?: (val, row) => React.ReactNode }>", default: "required" },
        data: { type: "Array<Record<string, any>>", default: "required" },
        pageSize: { type: "number", default: "10" },
        searchable: { type: "boolean", default: "true" },
        telemetryTag: { type: "string", default: "'DATA_TABLE'" }
      }
    },
    Timeline: {
      category: "Data Display",
      description: "인시던트 진단 이력, CI/CD 배포 파이프라인, 상태 변화를 시계열로 추적하는 다이오드 연동 타임라인.",
      props: {
        events: { type: "Array<{ id: string; time: string; title: string; desc?: string; status: 'success' | 'warning' | 'danger' | 'info'; telemetryTag?: string }>", default: "required" }
      }
    },
    Drawer: {
      category: "Feedback & Overlays",
      description: "코너 레티클과 텔레메트리 헤더를 내장한 슬라이드오버 사이드 패널. 상세 진단 및 설정 파라미터 조작용.",
      props: {
        isOpen: { type: "boolean", default: "required" },
        onClose: { type: "() => void", default: "required" },
        position: { type: "'left' | 'right'", default: "'right'" },
        title: { type: "string", default: "'DIAGNOSTIC_DRAWER'" },
        telemetryTag: { type: "string", default: "'DRAWER_V1'" },
        children: { type: "React.ReactNode", default: "required" }
      }
    },
    Skeleton: {
      category: "Feedback & Overlays",
      description: "데이터 로딩 시 레인저 그린 레이더 스캐닝 애니메이션 효과를 부여하는 전술적 플레이스홀더.",
      props: {
        variant: { type: "'card' | 'line' | 'gauge' | 'avatar'", default: "'card'" },
        width: { type: "string | number", default: "'100%'" },
        height: { type: "string | number", default: "'auto'" }
      }
    },
    TerminalViewer: {
      category: "Tactical HUD",
      description: "실시간 로그 스트리밍, 타임스탬프, 자동 스크롤 및 텔레메트리 태그를 지원하는 콘솔 뷰어.",
      props: {
        logs: { type: "string[]", default: "[]" },
        title: { type: "string", default: "'TELEMETRY_LOG'" },
        maxLines: { type: "number", default: "100" }
      }
    },
    Modal: {
      category: "Feedback & Overlays",
      description: "모서리 레티클과 고대비 옵시디언 서피스를 갖춘 시스템 승인 및 경보 팝업 모달.",
      props: {
        isOpen: { type: "boolean", default: "required" },
        onClose: { type: "() => void", default: "required" },
        title: { type: "string", default: "undefined" },
        telemetryTag: { type: "string", default: "'SYS_CONFIRM'" }
      }
    }
  }
};
