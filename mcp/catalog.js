export const YDS_CATALOG = {
  version: "2.1.0",
  packageName: "@yoonikon/design-system",
  brandName: "Yoonikon Design System (YDS)",
  tokens: {
    palette: {
      pineTeal: "#005B4B",
      pineTealDark: "#3DA591",
      warmIvory: "#F6F1EB",
      deepObsidian: "#100F0E",
      warmStoneSurface: "#1F1D1B",
      warmGold: "#FFEDCB",
      warmGoldDeep: "#C58F2C",
      borderLight: "#D9D4CC",
      borderDark: "#373431"
    },
    colors: {
      teal: {
        50: "#EDF7F4",
        100: "#D7ECE6",
        200: "#B2DED4",
        300: "#83CABD",
        400: "#3DA591",
        500: "#005B4B", // Core Brand Primary
        600: "#005042",
        700: "#004136",
        800: "#00332B",
        900: "#002620",
        950: "#001411"
      },
      stone: {
        50: "#F6F1EB", // Warm Ivory Light Canvas
        100: "#EBE6DF",
        200: "#D9D4CC",
        300: "#BEB9B3",
        400: "#A39E98",
        500: "#88837D",
        600: "#6D6863",
        700: "#524D49",
        800: "#373431",
        900: "#1F1D1B", // Dark Surface
        950: "#100F0E" // Deep Obsidian Dark Canvas
      },
      gold: {
        200: "#FFEDCB",
        400: "#F5CB74",
        500: "#FFEDCB", // Warm Gold Cream
        600: "#C58F2C"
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
      description: "YDS Pine Teal 기반 코어 액션 버튼. 상태 인디케이터, 로딩 스피너 및 5종 변형 지원.",
      props: {
        variant: { type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'elevated' | 'danger'", default: "'elevated'" },
        size: { type: "'sm' | 'md' | 'lg'", default: "'md'" },
        showDiode: { type: "boolean", default: "false" },
        telemetryTag: { type: "string", default: "undefined" },
        disabled: { type: "boolean", default: "false" },
        isLoading: { type: "boolean", default: "false" }
      }
    },
    Card: {
      category: "Core UI",
      description: "1px 헤어라인 보더와 선택적 코너 브래킷을 지원하는 YDS 컨테이너 패널.",
      props: {
        variant: { type: "'default' | 'elevated' | 'glass' | 'bordered'", default: "'elevated'" },
        showReticles: { type: "boolean", default: "true" },
        telemetryTag: { type: "string", default: "'SYSTEM_NODE'" },
        title: { type: "string", default: "undefined" },
        subtitle: { type: "string", default: "undefined" }
      }
    },
    Badge: {
      category: "Core UI",
      description: "고대비 타이포그래피와 상태 점을 결합한 YDS 상태 뱃지.",
      props: {
        variant: { type: "'ranger' | 'obsidian' | 'gold' | 'danger' | 'outline'", default: "'ranger'" },
        size: { type: "'sm' | 'md'", default: "'md'" },
        showDiode: { type: "boolean", default: "false" }
      }
    },
    MetricGauge: {
      category: "Data Display",
      description: "서버 부하, CPU/메모리, 진행률 등 수치를 세그먼트 바 형태로 시각화하는 정밀 게이지.",
      props: {
        value: { type: "number", default: "0" },
        max: { type: "number", default: "100" },
        label: { type: "string", default: "'METRIC'" },
        unit: { type: "string", default: "'%'" },
        segments: { type: "number", default: "16" },
        variant: { type: "'elevated' | 'minimal'", default: "'elevated'" }
      }
    },
    SplitPane: {
      category: "Layout Primitives",
      description: "데스크톱 드래그 리사이즈와 모바일 자동 세로 스택 전환을 지원하는 분할 패널.",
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
      description: "정렬·검색·페이지네이션과 모바일 가로 스크롤을 지원하는 고밀도 데이터 테이블.",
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
      description: "모바일 max-w-[92vw] 대응 슬라이드오버 사이드 패널. 상세 정보 및 설정 조작용.",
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
      description: "데이터 로딩 시 절제된 스캐닝 애니메이션을 제공하는 YDS 플레이스홀더.",
      props: {
        variant: { type: "'card' | 'line' | 'gauge' | 'avatar'", default: "'card'" },
        width: { type: "string | number", default: "'100%'" },
        height: { type: "string | number", default: "'auto'" }
      }
    },
    TerminalViewer: {
      category: "Data Display",
      description: "실시간 로그 스트리밍, 타임스탬프, 자동 스크롤을 지원하는 콘솔 뷰어.",
      props: {
        logs: { type: "string[]", default: "[]" },
        title: { type: "string", default: "'TELEMETRY_LOG'" },
        maxLines: { type: "number", default: "100" }
      }
    },
    Modal: {
      category: "Feedback & Overlays",
      description: "모바일 바텀시트(items-end sm:items-center, max-h-[92dvh])와 데스크톱 중앙 다이얼로그를 자동 전환하는 YDS 모달.",
      props: {
        isOpen: { type: "boolean", default: "required" },
        onClose: { type: "() => void", default: "required" },
        title: { type: "string", default: "undefined" },
        size: { type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'" }
      }
    },
    Input: {
      category: "Core UI",
      description: "Pine Teal 포커스 링과 라벨·에러 메시지를 지원하는 YDS 텍스트 입력 필드.",
      props: {
        label: { type: "string", default: "undefined" },
        error: { type: "string", default: "undefined" },
        placeholder: { type: "string", default: "undefined" }
      }
    },
    Select: {
      category: "Core UI",
      description: "키보드 접근성과 Warm Ivory/Obsidian 표면을 지원하는 YDS 드롭다운 선택기.",
      props: {
        options: { type: "Array<{ label: string; value: string }>", default: "required" },
        value: { type: "string", default: "undefined" },
        onChange: { type: "(value: string) => void", default: "undefined" }
      }
    },
    Switch: {
      category: "Core UI",
      description: "설정을 즉시 토글하는 Pine Teal 활성 상태 스위치.",
      props: {
        checked: { type: "boolean", default: "false" },
        onChange: { type: "(checked: boolean) => void", default: "required" },
        label: { type: "string", default: "undefined" }
      }
    },
    Tooltip: {
      category: "Feedback & Overlays",
      description: "호버/포커스 시 보조 설명을 표시하는 경량 YDS 툴팁.",
      props: {
        content: { type: "React.ReactNode", default: "required" },
        position: { type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'" }
      }
    },
    ThemeToggle: {
      category: "Core UI",
      description: "Warm Ivory Light / Deep Obsidian Dark 모드를 전환하는 토글 버튼.",
      props: {
        className: { type: "string", default: "''" }
      }
    }
  }
};
