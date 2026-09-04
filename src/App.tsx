import React, { useState } from 'react';
import {
  Shield,
  Crosshair,
  Sparkles,
  Search,
  GitCommit,
  GitPullRequest,
  CheckCircle2,
  AlertCircle,
  Clock,
  Code2,
  Palette,
  Layout,
  ExternalLink,
  Bot,
  Layers,
  Terminal,
  Type,
  Sun,
  Moon,
  Activity,
  Cpu,
  Gauge,
  Sliders
} from 'lucide-react';
import { Button } from './components/Button/Button';
import { Badge } from './components/Badge/Badge';
import { Card } from './components/Card/Card';
import { Input } from './components/Input/Input';
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle';
import { YoonikonMascot } from './components/Mascot/YoonikonMascot';
import { TerminalViewer } from './components/Terminal/TerminalViewer';
import { MetricGauge } from './components/MetricGauge/MetricGauge';
import { useTheme } from './hooks/useTheme';
import { colors } from './tokens/colors';

export function App() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<'components' | 'tokens' | 'brand' | 'guide'>('components');
  const [btnLoading, setBtnLoading] = useState(false);
  const [inputValue, setInputValue] = useState('Yoonikon Suite Ops');
  const [gaugeValue, setGaugeValue] = useState(68);

  const demoLogs = [
    '[09:00:01] [YDS Core] Initialized Yoonikon Design System v1.2.2 (Signature Tactical Suite)',
    `[09:00:02] [Theme Engine] Active Mode: ${theme.toUpperCase()} (Text Color Synchronization Active)`,
    '[09:00:03] [Typography] Light mode text: Deep Obsidian (#0F1113) / Dark mode text: High-Contrast White (#F4F4F5).',
    '[09:00:04] [HUD Engine] Corner reticles, segmented telemetry gauges, and tactical diodes enabled.',
    '[09:00:05] [Suite Sync] Hub(:5500), Sentinel(:5050), RAG(:5000), SyncLink tokens locked.',
    '[09:00:06] [Status] All components ready for mission-critical operations.'
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7f2] dark:bg-[#0f1113] text-slate-900 dark:text-[#f4f4f5] transition-colors duration-200">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/90 dark:bg-[#0f1113]/90 border-b border-slate-300/80 dark:border-yoonikon-titanium-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Theme-Adaptive Tactical Mascot */}
            <YoonikonMascot size={42} variant="tactical" className="shadow-md select-none border border-yoonikon-olive-500/40" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-black text-lg tracking-tight text-slate-900 dark:text-white">
                  Yoonikon Design System
                </h1>
                <Badge variant="olive">v1.2.2</Badge>
                <Badge variant="titanium" pulse>
                  {theme === 'dark' ? '다크 글자색 (White)' : '라이트 글자색 (Charcoal)'}
                </Badge>
              </div>
              <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400">
                무광 매트 티타늄 & 택티컬 국방색 기반 독창적 엔지니어링 디자인 시스템
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <nav className="hidden md:flex items-center gap-1 bg-slate-200/80 dark:bg-yoonikon-titanium-900 p-1 rounded-xl text-xs font-bold border border-slate-300 dark:border-yoonikon-titanium-800">
              <button
                onClick={() => setActiveTab('components')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'components'
                    ? 'bg-white dark:bg-yoonikon-titanium-800 text-yoonikon-olive-800 dark:text-yoonikon-olive-300 shadow-sm'
                    : 'text-slate-600 dark:text-yoonikon-titanium-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                독창적 컴포넌트
              </button>
              <button
                onClick={() => setActiveTab('tokens')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'tokens'
                    ? 'bg-white dark:bg-yoonikon-titanium-800 text-yoonikon-olive-800 dark:text-yoonikon-olive-300 shadow-sm'
                    : 'text-slate-600 dark:text-yoonikon-titanium-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                글자색 & 토큰
              </button>
              <button
                onClick={() => setActiveTab('brand')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'brand'
                    ? 'bg-white dark:bg-yoonikon-titanium-800 text-yoonikon-olive-800 dark:text-yoonikon-olive-300 shadow-sm'
                    : 'text-slate-600 dark:text-yoonikon-titanium-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                브랜드 엠블럼
              </button>
              <button
                onClick={() => setActiveTab('guide')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'guide'
                    ? 'bg-white dark:bg-yoonikon-titanium-800 text-yoonikon-olive-800 dark:text-yoonikon-olive-300 shadow-sm'
                    : 'text-slate-600 dark:text-yoonikon-titanium-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                연동 가이드
              </button>
            </nav>

            <ThemeToggle />
            <a
              href="http://localhost:5500"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-yoonikon-olive-600 hover:bg-yoonikon-olive-500 text-white shadow-md shadow-yoonikon-olive-950/20 flex items-center gap-1.5 transition"
            >
              <span>Hub 포털 (:5500)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto w-full p-6 flex-1 flex flex-col gap-8">
        
        {/* 1. COMPONENTS TAB */}
        {activeTab === 'components' && (
          <div className="space-y-8">
            {/* Intro Hero Card with Corner Reticles */}
            <Card
              variant="tactical-hud"
              showReticles
              telemetryTag="SYS // SPEC-Y01"
              accentColor="from-yoonikon-olive-600 via-yoonikon-olive-500 to-amber-600"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <Badge variant="olive" pulse>Signature Tactical Architecture</Badge>
                  <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                    독창적인 텔레메트리 HUD & 매트 티타늄 컴포넌트
                  </h2>
                  <p className="text-xs text-slate-700 dark:text-yoonikon-titanium-300 max-w-2xl leading-relaxed">
                    단순한 사각 박스와 둥근 버튼을 탈피하여, 
                    <strong>코너 레티클(Corner Reticles), 텔레메트리 상태 헤더, 이산형 LED 미터 게이지, 
                    그리고 다이오드 인디케이터</strong>를 결합하여 Yoonikon만의 독보적인 하이테크 아이덴티티를 완성했습니다.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="tactical"
                    showDiode
                    telemetryTag="SEC:RDY"
                    leftIcon={<Shield className="w-4 h-4 text-[#8a9a5b]" />}
                    onClick={() => {
                      setBtnLoading(true);
                      setTimeout(() => setBtnLoading(false), 1200);
                    }}
                    isLoading={btnLoading}
                  >
                    택티컬 트리거 가동
                  </Button>
                </div>
              </div>
            </Card>

            {/* Unique Component 1: Metric Gauges */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                  <span>1. 독창적 텔레메트리 게이지 (Metric Gauge Component)</span>
                </div>
                <button
                  onClick={() => setGaugeValue(Math.floor(Math.random() * 85) + 15)}
                  className="text-[11px] text-yoonikon-olive-700 dark:text-yoonikon-olive-300 hover:underline flex items-center gap-1 font-mono"
                >
                  <Sliders className="w-3 h-3" />
                  <span>수치 무작위 시뮬레이션</span>
                </button>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <MetricGauge
                  label="AIOps 추론 엔진 가용률"
                  value={gaugeValue}
                  unit="%"
                  status={gaugeValue > 80 ? 'alert' : (gaugeValue > 60 ? 'warning' : 'nominal')}
                />
                <MetricGauge
                  label="백그라운드 데몬 쿼터"
                  value={42}
                  unit="req/m"
                  status="nominal"
                />
                <MetricGauge
                  label="미션 파이프라인 레이턴시"
                  value={18}
                  unit="ms"
                  status="nominal"
                />
              </div>
            </div>

            {/* Unique Component 2: Tactical Action Buttons */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Code2 className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                <span>2. 택티컬 버튼 시스템 (Button Variants & HUD Tags)</span>
              </h3>
              <Card variant="solid" className="p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="tactical" showDiode telemetryTag="ACT // 01" leftIcon={<GitCommit className="w-3.5 h-3.5 text-[#8a9a5b]" />}>
                    Tactical Monolith
                  </Button>
                  <Button variant="primary" showDiode leftIcon={<Shield className="w-3.5 h-3.5" />}>
                    Primary Trigger
                  </Button>
                  <Button variant="glow" showDiode leftIcon={<Crosshair className="w-3.5 h-3.5" />}>
                    Overdrive Amber
                  </Button>
                  <Button variant="secondary" telemetryTag="SYS" leftIcon={<GitPullRequest className="w-3.5 h-3.5" />}>
                    Secondary Titanium
                  </Button>
                  <Button variant="outline">
                    Outline
                  </Button>
                  <Button variant="ghost">
                    Ghost Bracket
                  </Button>
                  <Button variant="danger" telemetryTag="ABORT">
                    Emergency Abort
                  </Button>
                </div>
              </Card>
            </div>

            {/* Unique Component 3: Status Badges */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layout className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                <span>3. 독창적 도그택 상태 뱃지 (Dog-tag Status Badges)</span>
              </h3>
              <Card variant="solid" className="p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="clean" pulse>
                    <CheckCircle2 className="w-3 h-3 inline mr-1" />
                    CLEAN [NOMINAL]
                  </Badge>
                  <Badge variant="dirty" pulse>
                    <AlertCircle className="w-3 h-3 inline mr-1" />
                    DIRTY (3 REVISIONS)
                  </Badge>
                  <Badge variant="olive">
                    <Clock className="w-3 h-3 inline mr-1" />
                    DAEMON 60s
                  </Badge>
                  <Badge variant="titanium">
                    <Shield className="w-3 h-3 inline mr-1" />
                    SPEC-SEC9
                  </Badge>
                  <Badge variant="gold">
                    PORT : 5500
                  </Badge>
                  <Badge variant="neutral">
                    v1.2.2 SUITE
                  </Badge>
                </div>
              </Card>
            </div>

            {/* Inputs & Terminal Viewer Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Search className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                  <span>4. 텔레메트리 입력 폼 (HUD Inputs)</span>
                </h3>
                <Card variant="solid" className="p-6 space-y-4">
                  <Input
                    label="프로젝트 매니페스트 명칭"
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                    placeholder="프로젝트 이름을 입력하세요"
                  />
                  <Input
                    label="Git 커밋 필터링"
                    placeholder="SHA 또는 브랜치명 검색..."
                    leftIcon={<Search className="w-4 h-4" />}
                  />
                </Card>
              </div>

              {/* Terminal Viewer Section */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                  <span>5. 라이브 터미널 뷰어 (Terminal Viewer)</span>
                </h3>
                <TerminalViewer logs={demoLogs} />
              </div>
            </div>
          </div>
        )}

        {/* 2. TOKENS TAB: DARK/LIGHT TEXT COLORS */}
        {activeTab === 'tokens' && (
          <div className="space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Type className="w-5 h-5 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
              <span>다크 / 라이트 모드 글자색 및 타이포그래피 계층 (Text Tokens)</span>
            </h3>

            {/* Direct Side-by-Side Typography Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Light Mode Typography Spec */}
              <div className="p-6 rounded-3xl bg-white border border-slate-300 shadow-md space-y-4 text-slate-900">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-amber-600" />
                    <h4 className="font-extrabold text-sm text-[#0f1113]">라이트 모드 글자색 (Light Typography)</h4>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-300">
                    눈부심 없는 딥 차콜
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between text-[11px] font-mono text-slate-500 mb-1">
                      <span>Primary Text</span>
                      <b>#0F1113 (Deep Matte Charcoal)</b>
                    </div>
                    <div className="text-base font-black text-[#0f1113]">
                      Yoonikon 하이테크 엔지니어링 파이프라인
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between text-[11px] font-mono text-slate-500 mb-1">
                      <span>Secondary Text</span>
                      <b>#52525B (Slate Graphite)</b>
                    </div>
                    <div className="text-xs font-semibold text-[#52525b]">
                      서브타이틀, 본문 설명 및 보조 메타데이터 텍스트
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between text-[11px] font-mono text-slate-500 mb-1">
                      <span>Tactical Accent Text</span>
                      <b>#4D5D28 (Crisp Deep Olive)</b>
                    </div>
                    <div className="text-xs font-bold text-[#4d5d28]">
                      CLEAN 정상 상태, 활성 브랜치 및 하이라이트 강조 텍스트
                    </div>
                  </div>
                </div>
              </div>

              {/* Dark Mode Typography Spec */}
              <div className="p-6 rounded-3xl bg-[#0f1113] border border-[#27272a] shadow-xl space-y-4 text-white">
                <div className="flex items-center justify-between pb-3 border-b border-[#27272a]">
                  <div className="flex items-center gap-2">
                    <Moon className="w-4 h-4 text-indigo-400" />
                    <h4 className="font-extrabold text-sm text-[#f4f4f5]">다크 모드 글자색 (Dark Typography)</h4>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#18181b] text-slate-300 border border-[#27272a]">
                    고대비 소프트 화이트
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#18181b] border border-[#27272a]">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                      <span>Primary Text</span>
                      <b>#F4F4F5 (Crisp High-Contrast White)</b>
                    </div>
                    <div className="text-base font-black text-[#f4f4f5]">
                      Yoonikon 하이테크 엔지니어링 파이프라인
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#18181b] border border-[#27272a]">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                      <span>Secondary Text</span>
                      <b>#A1A1AA (Medium Titanium Gray)</b>
                    </div>
                    <div className="text-xs font-semibold text-[#a1a1aa]">
                      서브타이틀, 본문 설명 및 보조 메타데이터 텍스트
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#18181b] border border-[#27272a]">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                      <span>Tactical Accent Text</span>
                      <b>#9BB068 (High-Visibility Light Olive)</b>
                    </div>
                    <div className="text-xs font-bold text-[#9bb068]">
                      CLEAN 정상 상태, 활성 브랜치 및 하이라이트 강조 텍스트
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Brand Tactical Olive Palettes */}
            <Card variant="solid" className="p-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-yoonikon-titanium-400">
                Primary Tactical Olive Green (국방색 #6B7F42 / Sage #8A9A5B)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-11 gap-2">
                {Object.entries(colors.brand.olive).map(([key, val]) => (
                  <div key={key} className="space-y-1">
                    <div style={{ backgroundColor: val }} className="h-14 rounded-xl shadow-inner border border-black/20" />
                    <div className="text-[10px] font-mono text-slate-600 dark:text-yoonikon-titanium-400">
                      <b className="text-slate-900 dark:text-yoonikon-titanium-200">{key}</b>
                      <div>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Brand Titanium Palettes */}
            <Card variant="solid" className="p-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-yoonikon-titanium-400">
                Foundation Matte Titanium & Obsidian (#0F1113 / #18181B / #71717A)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-11 gap-2">
                {Object.entries(colors.brand.titanium).map(([key, val]) => (
                  <div key={key} className="space-y-1">
                    <div style={{ backgroundColor: val }} className="h-14 rounded-xl shadow-inner border border-black/20" />
                    <div className="text-[10px] font-mono text-slate-600 dark:text-yoonikon-titanium-400">
                      <b className="text-slate-900 dark:text-yoonikon-titanium-200">{key}</b>
                      <div>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* 3. BRAND TAB */}
        {activeTab === 'brand' && (
          <div className="space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              공식 브랜드 마스코트 & 엠블럼 자산 (무광 매트 & 다크/라이트 글자색 대응)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Dark Mode Emblem */}
              <Card variant="glass" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="olive" pulse>다크 모드 벡터 엠블럼 (화이트 텍스트)</Badge>
                <img
                  src="/assets/yoonikon_tactical_logo_dark.svg"
                  alt="Dark Mode Tactical Logo"
                  className="w-48 h-48 select-none object-contain rounded-3xl shadow-xl border border-yoonikon-olive-500/30 bg-[#0f1113] p-2"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    다크 모드 택티컬 엠블럼
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 mt-1 max-w-sm leading-relaxed">
                    Y자 말 몸체 형상에 메탈릭 광택을 배제한 무광 올리브와 무광 본(Bone) 티타늄을 적용. 
                    하단 로고 글자색은 고대비 <strong>클린 화이트(#F4F4F5)</strong>로 렌더링됩니다.
                  </p>
                </div>
                <div className="flex gap-2 text-xs font-mono text-slate-400 pt-2">
                  <span>/assets/yoonikon_tactical_logo_dark.svg</span>
                </div>
              </Card>

              {/* Light Mode Emblem */}
              <Card variant="glass" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="titanium">라이트 모드 벡터 엠블럼 (딥 차콜 텍스트)</Badge>
                <img
                  src="/assets/yoonikon_tactical_logo_light.svg"
                  alt="Light Mode Tactical Logo"
                  className="w-48 h-48 select-none object-contain rounded-3xl shadow-xl border border-slate-300 bg-[#f5f6f2] p-2"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    라이트 모드 택티컬 엠블럼
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 mt-1 max-w-sm leading-relaxed">
                    밝은 배경에서도 엠블럼과 텍스트가 선명하게 돋보이도록, 
                    하단 로고 글자색을 <strong>딥 옵시디언 차콜(#0F1113)</strong> 및 딥 올리브(#4D5D28)로 렌더링합니다.
                  </p>
                </div>
                <div className="flex gap-2 text-xs font-mono text-slate-400 pt-2">
                  <span>/assets/yoonikon_tactical_logo_light.svg</span>
                </div>
              </Card>

              {/* 3D Matte Tactical Model */}
              <Card variant="solid" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="olive">3D 무광 매트 에디션 (Non-Metallic)</Badge>
                <img
                  src="/assets/yoonikon_tactical_logo.jpg"
                  alt="Matte 3D Logo"
                  className="w-48 h-48 select-none object-cover rounded-3xl shadow-xl border border-slate-300 dark:border-yoonikon-titanium-700"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    3D 벨벳 무광 텍스처 에디션
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 mt-1 max-w-sm leading-relaxed">
                    반사광과 메탈릭 광택을 완전히 뺀 소프트 벨벳 매트 텍스처로, Y자 말 몸체 일체형 조형감을 강조한 고해상도 그래픽 자산입니다.
                  </p>
                </div>
                <div className="flex gap-2 text-xs font-mono text-slate-400 pt-2">
                  <span>/assets/yoonikon_tactical_logo.jpg</span>
                </div>
              </Card>

              {/* Crystalline Tech Emblem */}
              <Card variant="solid" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="neutral">사이버네틱 블루프린트</Badge>
                <img
                  src="/assets/yoonikon_logo.svg"
                  alt="Crystalline Logo"
                  className="w-48 h-48 select-none object-contain rounded-3xl shadow-md border border-slate-200 dark:border-yoonikon-titanium-800"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    크리스탈 사이버네틱 엠블럼
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 mt-1 max-w-sm leading-relaxed">
                    AIOps 관제 및 고성능 파이프라인의 기하학적 파셋 구조를 상징하는 클래식 엠블럼입니다.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* 4. GUIDE TAB */}
        {activeTab === 'guide' && (
          <div className="space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Yoonikon Suite 연동 및 사용 방법
            </h3>

            <Card variant="solid" className="p-6 space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                1. 패키지 설치 또는 로컬 워크스페이스 링크
              </h4>
              <div className="p-3.5 rounded-xl bg-slate-950 font-mono text-xs text-yoonikon-olive-400 select-text border border-yoonikon-titanium-800">
                npm install @yoonikon/design-system
              </div>

              <h4 className="text-sm font-bold text-slate-900 dark:text-white pt-2">
                2. 리액트 컴포넌트 임포트 및 테마 반응형 마스코트 사용
              </h4>
              <pre className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-yoonikon-titanium-300 overflow-x-auto select-text border border-yoonikon-titanium-800">
{`import { Button, Badge, Card, MetricGauge, ThemeToggle, YoonikonMascot } from '@yoonikon/design-system';

export function MyMissionPipeline() {
  return (
    <Card variant="tactical-hud" showReticles telemetryTag="SYS // PIPELINE">
      <div className="flex items-center justify-between">
        <YoonikonMascot variant="tactical" size={40} />
        <Badge variant="clean" pulse>TACTICAL READY</Badge>
        <ThemeToggle />
      </div>
      <MetricGauge label="GPU / NPU INFERENCE" value={78} unit="%" />
      <Button variant="tactical" showDiode telemetryTag="EXEC">미션 파이프라인 실행</Button>
    </Card>
  );
}`}
              </pre>
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-300/80 dark:border-yoonikon-titanium-800 px-6 py-4 text-xs text-slate-600 dark:text-yoonikon-titanium-400 text-center">
        Yoonikon Design System v1.2.2 &bull; Dedicated to the Yoonikon Suite Ecosystem &bull; Port 5100 Active
      </footer>
    </div>
  );
}
