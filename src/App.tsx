import React, { useState, useEffect } from 'react';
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
  Sliders,
  Copy,
  Check,
  Zap,
  Play,
  Server,
  FolderGit2,
  Database,
  Radio,
  Maximize2,
  Info,
  ChevronRight,
  Sparkle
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
  const [activeSection, setActiveSection] = useState<'overview' | 'components' | 'tokens' | 'brand' | 'sandbox' | 'guide'>('overview');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  
  // Interactive Simulation State
  const [gaugeValue, setGaugeValue] = useState(68);
  const [actionLog, setActionLog] = useState<string[]>([
    '[INIT] Yoonikon Tactical HUD System v2.0 initialized.',
    '[READY] All component bindings nominal on Port 5100.'
  ]);
  const [btnLoading, setBtnLoading] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');

  const triggerAction = (actionName: string) => {
    const time = new Date().toLocaleTimeString();
    setActionLog(prev => [
      `[${time}] [TRIGGER] ${actionName} executed successfully.`,
      ...prev.slice(0, 15)
    ]);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  const isDark = theme === 'dark';

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7f2] dark:bg-[#0f1113] text-slate-900 dark:text-[#f4f4f5] transition-colors duration-200">
      
      {/* ─────────────────────────────────────────────────────────────────────────
          1. TOP COMMAND BAR (글로벌 택티컬 헤더)
      ───────────────────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/90 dark:bg-[#0f1113]/90 border-b border-slate-300 dark:border-yoonikon-titanium-800 px-6 py-3.5 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-3.5">
            <YoonikonMascot size={42} variant="tactical" className="shadow-md select-none border border-yoonikon-olive-500/40" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-black text-lg tracking-tight text-slate-900 dark:text-white">
                  Yoonikon <span className="text-yoonikon-olive-600 dark:text-yoonikon-olive-400">Design System</span>
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-yoonikon-olive-500/15 text-yoonikon-olive-800 dark:text-yoonikon-olive-300 border border-yoonikon-olive-500/40">
                  v2.0 HUD TACTICAL
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-yoonikon-titanium-400 font-mono">
                무광 매트 티타늄 & 택티컬 국방색 기반 엔지니어링 UI 생태계
              </p>
            </div>
          </div>

          {/* Quick Suite Jump Buttons */}
          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-200/80 dark:bg-black/50 border border-slate-300 dark:border-yoonikon-titanium-800 text-[11px] font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-slate-600 dark:text-yoonikon-titanium-300 font-bold">SUITE ONLINE:</span>
              <a href="http://localhost:5500" target="_blank" rel="noreferrer" className="text-yoonikon-olive-700 dark:text-yoonikon-olive-400 hover:underline">Hub(:5500)</a>
              <span className="opacity-40">|</span>
              <a href="http://localhost:5050" target="_blank" rel="noreferrer" className="text-yoonikon-olive-700 dark:text-yoonikon-olive-400 hover:underline">Sentinel(:5050)</a>
              <span className="opacity-40">|</span>
              <a href="http://localhost:5000" target="_blank" rel="noreferrer" className="text-yoonikon-olive-700 dark:text-yoonikon-olive-400 hover:underline">RAG(:5000)</a>
            </div>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Open Hub Button */}
            <a
              href="http://localhost:5500"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-yoonikon-olive-600 hover:bg-yoonikon-olive-500 text-white shadow-md shadow-yoonikon-olive-950/20 flex items-center gap-1.5 transition"
            >
              <span>Hub 포털 열기</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────────────────
          2. STUDIO SUB-NAVBAR (카테고리 탭 네비게이션)
      ───────────────────────────────────────────────────────────────────────── */}
      <div className="border-b border-slate-300/80 dark:border-yoonikon-titanium-800 bg-slate-100/70 dark:bg-[#121316]/70 px-6 py-2.5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-2">
          <div className="flex items-center gap-1 text-xs font-bold font-mono">
            {[
              { id: 'overview', label: '대시보드 개요', icon: Radio },
              { id: 'components', label: '독창적 컴포넌트', icon: Code2 },
              { id: 'tokens', label: '글자색 & 토큰', icon: Type },
              { id: 'brand', label: '엠블럼 스튜디오', icon: Shield },
              { id: 'sandbox', label: '스위트 실전 프리뷰', icon: Layers },
              { id: 'guide', label: '설치 & 연동 가이드', icon: Terminal }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition whitespace-nowrap ${
                    isActive
                      ? 'bg-yoonikon-olive-600 text-white shadow-md shadow-yoonikon-olive-900/20'
                      : 'text-slate-600 dark:text-yoonikon-titanium-300 hover:bg-slate-200 dark:hover:bg-yoonikon-titanium-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-yoonikon-titanium-400">
            <span>[MODE: {theme.toUpperCase()}]</span>
            <span>&bull;</span>
            <span className="text-emerald-500 font-bold">ALL NOMINAL</span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────────────
          3. MAIN CONTENT VIEWPORT
      ───────────────────────────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto w-full p-6 flex-1 flex flex-col gap-8">
        
        {/* =====================================================================
            SECTION 1: OVERVIEW & TACTICAL ARCHITECTURE
        ===================================================================== */}
        {activeSection === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Hero Banner Card with HUD Corner Reticles */}
            <Card
              variant="tactical-hud"
              showReticles
              telemetryTag="SYS // SPEC-Y01"
              accentColor="from-yoonikon-olive-600 via-yoonikon-olive-500 to-amber-600"
              className="p-8"
            >
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <Badge variant="olive" pulse>Mission-Critical Architecture</Badge>
                    <Badge variant="titanium">Dual Theme Ready</Badge>
                  </div>
                  <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                    무광 매트 티타늄 & 택티컬 국방색 디자인 시스템
                  </h2>
                  <p className="text-xs text-slate-700 dark:text-yoonikon-titanium-300 leading-relaxed">
                    흔하고 단조로운 SaaS 블루와 과도한 테마파크식 요소를 완전히 걷어냈습니다.
                    <strong>'Y'자가 말의 몸체와 다리로 일체화된 무광 엠블럼</strong>, 
                    <strong>코너 레티클 조준선 브래킷</strong>, 
                    <strong>16구간 세그먼트 LED 게이지</strong>, 그리고 
                    <strong>다크(클린 화이트) / 라이트(딥 차콜) 고대비 글자색 체계</strong>를 구축하여 
                    Yoonikon Suite 생태계 전반의 독창성과 미션 신뢰성을 완벽하게 증명합니다.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Button
                      variant="tactical"
                      showDiode
                      telemetryTag="SYS:ACT"
                      leftIcon={<Shield className="w-4 h-4 text-yoonikon-olive-400" />}
                      onClick={() => setActiveSection('components')}
                    >
                      독창적 컴포넌트 탐색
                    </Button>
                    <Button
                      variant="secondary"
                      leftIcon={<Type className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />}
                      onClick={() => setActiveSection('tokens')}
                    >
                      다크/라이트 글자색 스펙
                    </Button>
                    <Button
                      variant="outline"
                      leftIcon={<Layers className="w-4 h-4" />}
                      onClick={() => setActiveSection('sandbox')}
                    >
                      스위트 실전 프리뷰
                    </Button>
                  </div>
                </div>

                {/* Live Emblem & Telemetry Widget */}
                <div className="p-6 rounded-3xl bg-slate-100 dark:bg-black/60 border border-slate-300 dark:border-yoonikon-titanium-800 flex flex-col items-center text-center space-y-3 shadow-inner">
                  <YoonikonMascot size={96} variant="tactical" className="shadow-lg border border-yoonikon-olive-500/40" />
                  <div className="font-mono text-xs">
                    <strong className="text-slate-900 dark:text-white block">YOONIKON TACTICAL</strong>
                    <span className="text-[10px] text-yoonikon-olive-700 dark:text-yoonikon-olive-400">
                      {isDark ? '다크 모드 엠블럼 (화이트 텍스트)' : '라이트 모드 엠블럼 (차콜 텍스트)'}
                    </span>
                  </div>
                  <Badge variant="clean" pulse>SYSTEM READY</Badge>
                </div>
              </div>
            </Card>

            {/* Quick Feature Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card variant="solid" className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-yoonikon-olive-700 dark:text-yoonikon-olive-400 font-bold text-xs font-mono">
                  <Shield className="w-4 h-4" />
                  <span>01 // NON-METALLIC MATTE</span>
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">벨벳 무광 매트 텍스처</h3>
                <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 leading-relaxed">
                  눈부신 반사광을 배제하고 장시간 관제 작업 시 피로도를 최소화하는 무광 티타늄과 차분한 국방색을 채택했습니다.
                </p>
              </Card>

              <Card variant="solid" className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-yoonikon-olive-700 dark:text-yoonikon-olive-400 font-bold text-xs font-mono">
                  <Type className="w-4 h-4" />
                  <span>02 // HIGH-CONTRAST TYPOGRAPHY</span>
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">다크 / 라이트 맞춤 글자색</h3>
                <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 leading-relaxed">
                  라이트 모드는 깊이 있는 딥 옵시디언(#0F1113), 다크 모드는 클린 화이트(#F4F4F5)를 매핑하여 WCAG AAA 수준의 가독성을 보장합니다.
                </p>
              </Card>

              <Card variant="solid" className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-yoonikon-olive-700 dark:text-yoonikon-olive-400 font-bold text-xs font-mono">
                  <Gauge className="w-4 h-4" />
                  <span>03 // TACTICAL HUD SIGNATURE</span>
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">독창적 하이테크 컴포넌트</h3>
                <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 leading-relaxed">
                  사각 모서리 조준선 레티클(`┌ ┐ └ ┘`), 16구간 분할 LED 미터, 활성 다이오드 등 군용 장비 수준의 디테일을 자랑합니다.
                </p>
              </Card>
            </div>
          </div>
        )}

        {/* =====================================================================
            SECTION 2: SIGNATURE COMPONENTS SHOWCASE & INTERACTIVE PLAYGROUND
        ===================================================================== */}
        {activeSection === 'components' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* 1. Metric Gauge Interactive Controller */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                    1. 독창적 텔레메트리 게이지 (Metric Gauge & Interactive Controller)
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setGaugeValue(35); triggerAction('Preset: Normal (35%)'); }}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-200 dark:bg-yoonikon-titanium-800 text-slate-700 dark:text-yoonikon-titanium-200 hover:opacity-80"
                  >
                    정상 (35%)
                  </button>
                  <button
                    onClick={() => { setGaugeValue(72); triggerAction('Preset: Warning (72%)'); }}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/30 hover:opacity-80"
                  >
                    주의 (72%)
                  </button>
                  <button
                    onClick={() => { setGaugeValue(94); triggerAction('Preset: Alert (94%)'); }}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30 hover:opacity-80"
                  >
                    경고 (94%)
                  </button>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-slate-100/90 dark:bg-[#121316] border border-slate-300 dark:border-yoonikon-titanium-800 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <MetricGauge
                    label="AIOps 추론 엔진 가용률"
                    value={gaugeValue}
                    unit="%"
                    status={gaugeValue > 85 ? 'alert' : (gaugeValue > 65 ? 'warning' : 'nominal')}
                  />
                  <MetricGauge
                    label="백그라운드 데몬 큐 쿨다운"
                    value={45}
                    unit="sec"
                    status="nominal"
                  />
                  <MetricGauge
                    label="미션 파이프라인 레이턴시"
                    value={14}
                    unit="ms"
                    status="nominal"
                  />
                </div>

                {/* Interactive Slider */}
                <div className="p-4 rounded-2xl bg-white dark:bg-black/40 border border-slate-200 dark:border-yoonikon-titanium-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
                  <div className="flex items-center gap-2 text-slate-700 dark:text-yoonikon-titanium-300">
                    <Sliders className="w-4 h-4 text-yoonikon-olive-500" />
                    <span>실시간 수치 변경 슬라이더:</span>
                    <strong className="text-yoonikon-olive-700 dark:text-yoonikon-olive-400">{gaugeValue}%</strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={gaugeValue}
                    onChange={e => {
                      const v = Number(e.target.value);
                      setGaugeValue(v);
                      triggerAction(`Gauge Value Changed -> ${v}%`);
                    }}
                    className="w-full sm:w-64 accent-[#6b7f42] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* 2. Tactical Buttons Section */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                  2. 택티컬 버튼 시스템 (Button Variants & Telemetry Tags)
                </h3>
              </div>
              <Card variant="solid" className="p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    variant="tactical"
                    showDiode
                    telemetryTag="ACT // 01"
                    leftIcon={<GitCommit className="w-3.5 h-3.5 text-[#8a9a5b]" />}
                    onClick={() => triggerAction('Tactical Monolith Button')}
                  >
                    Tactical Monolith
                  </Button>
                  <Button
                    variant="primary"
                    showDiode
                    leftIcon={<Shield className="w-3.5 h-3.5" />}
                    onClick={() => triggerAction('Primary Trigger Button')}
                  >
                    Primary Trigger
                  </Button>
                  <Button
                    variant="glow"
                    showDiode
                    leftIcon={<Crosshair className="w-3.5 h-3.5" />}
                    onClick={() => triggerAction('Overdrive Amber Button')}
                  >
                    Overdrive Amber
                  </Button>
                  <Button
                    variant="secondary"
                    telemetryTag="SYS"
                    leftIcon={<GitPullRequest className="w-3.5 h-3.5" />}
                    onClick={() => triggerAction('Secondary Titanium Button')}
                  >
                    Secondary Titanium
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => triggerAction('Outline Button')}
                  >
                    Outline
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => triggerAction('Ghost Bracket Button')}
                  >
                    Ghost Bracket
                  </Button>
                  <Button
                    variant="danger"
                    telemetryTag="ABORT"
                    onClick={() => triggerAction('Emergency Abort Button')}
                  >
                    Emergency Abort
                  </Button>
                </div>
              </Card>
            </div>

            {/* 3. Status Badges Section */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Layout className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                  3. 독창적 도그택 상태 뱃지 (Dog-tag Status Badges)
                </h3>
              </div>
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
                    v2.0 TACTICAL
                  </Badge>
                </div>
              </Card>
            </div>

            {/* 4. Form Inputs & Interactive Console Stream */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                    4. 텔레메트리 입력 폼 (HUD Inputs)
                  </h3>
                </div>
                <Card variant="solid" className="p-6 space-y-4">
                  <Input
                    label="프로젝트 매니페스트 명칭"
                    value={searchFilter}
                    onChange={e => setSearchFilter(e.target.value)}
                    placeholder="프로젝트 또는 SHA를 입력하세요..."
                  />
                  <Input
                    label="저장소 검색"
                    placeholder="Git 저장소 필터링..."
                    leftIcon={<Search className="w-4 h-4" />}
                  />
                </Card>
              </div>

              {/* Real-time Interaction Console */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                      5. 실시간 액션 텔레메트리 로그 (Live Action Stream)
                    </h3>
                  </div>
                  <button
                    onClick={() => setActionLog(['[CLEAR] Log stream flushed.'])}
                    className="text-[11px] font-mono text-slate-500 hover:text-slate-800 dark:hover:text-white"
                  >
                    비우기
                  </button>
                </div>
                <TerminalViewer logs={actionLog} />
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            SECTION 3: DESIGN TOKENS & TYPOGRAPHY
        ===================================================================== */}
        {activeSection === 'tokens' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Direct Side-by-Side Typography Specification */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                  다크 / 라이트 모드 글자색 및 타이포그래피 계층 (Typography Hierarchy)
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Light Mode Typography Spec */}
                <div className="p-6 rounded-3xl bg-white border border-slate-300 shadow-md space-y-4 text-slate-900">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                      <Sun className="w-4 h-4 text-amber-600" />
                      <h4 className="font-extrabold text-sm text-[#0f1113]">라이트 모드 글자색 (Light Typography)</h4>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-300">
                      눈부심 없는 딥 차콜
                    </span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-slate-500 block">Primary Text (#0F1113)</span>
                        <strong className="text-base text-[#0f1113]">Yoonikon 하이테크 엔지니어링 파이프라인</strong>
                      </div>
                      <button onClick={() => copyToClipboard('#0F1113', 't1')} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                        {copiedCode === 't1' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-slate-500 block">Secondary Text (#52525B)</span>
                        <span className="text-xs font-semibold text-[#52525b]">서브타이틀, 본문 설명 및 보조 메타데이터 텍스트</span>
                      </div>
                      <button onClick={() => copyToClipboard('#52525B', 't2')} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                        {copiedCode === 't2' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-slate-500 block">Tactical Accent Text (#4D5D28)</span>
                        <span className="text-xs font-bold text-[#4d5d28]">CLEAN 정상 상태, 활성 브랜치 및 강조 텍스트</span>
                      </div>
                      <button onClick={() => copyToClipboard('#4D5D28', 't3')} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                        {copiedCode === 't3' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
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
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#18181b] text-slate-300 border border-[#27272a]">
                      고대비 소프트 화이트
                    </span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-[#18181b] border border-[#27272a] flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block">Primary Text (#F4F4F5)</span>
                        <strong className="text-base text-[#f4f4f5]">Yoonikon 하이테크 엔지니어링 파이프라인</strong>
                      </div>
                      <button onClick={() => copyToClipboard('#F4F4F5', 't4')} className="p-1.5 rounded-lg hover:bg-[#27272a] text-slate-400">
                        {copiedCode === 't4' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#18181b] border border-[#27272a] flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block">Secondary Text (#A1A1AA)</span>
                        <span className="text-xs font-semibold text-[#a1a1aa]">서브타이틀, 본문 설명 및 보조 메타데이터 텍스트</span>
                      </div>
                      <button onClick={() => copyToClipboard('#A1A1AA', 't5')} className="p-1.5 rounded-lg hover:bg-[#27272a] text-slate-400">
                        {copiedCode === 't5' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#18181b] border border-[#27272a] flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block">Tactical Accent Text (#9BB068)</span>
                        <span className="text-xs font-bold text-[#9bb068]">CLEAN 정상 상태, 활성 브랜치 및 강조 텍스트</span>
                      </div>
                      <button onClick={() => copyToClipboard('#9BB068', 't6')} className="p-1.5 rounded-lg hover:bg-[#27272a] text-slate-400">
                        {copiedCode === 't6' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Brand Tactical Olive Palettes */}
            <Card variant="solid" className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-yoonikon-titanium-400 font-mono">
                  Primary Tactical Olive Green (국방색 #6B7F42 / Sage #8A9A5B)
                </h4>
                <span className="text-[10px] font-mono text-slate-400">클릭하여 HEX 복사</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-11 gap-2">
                {Object.entries(colors.brand.olive).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => copyToClipboard(val, `col-${key}`)}
                    className="space-y-1 text-left p-1.5 rounded-xl hover:bg-slate-200/60 dark:hover:bg-yoonikon-titanium-800 transition"
                  >
                    <div style={{ backgroundColor: val }} className="h-14 rounded-xl shadow-inner border border-black/20 relative">
                      {copiedCode === `col-${key}` && (
                        <div className="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center text-white text-[10px] font-bold">
                          복사됨!
                        </div>
                      )}
                    </div>
                    <div className="text-[10px] font-mono text-slate-600 dark:text-yoonikon-titanium-400">
                      <b className="text-slate-900 dark:text-yoonikon-titanium-200">{key}</b>
                      <div>{val}</div>
                    </div>
                  </button>
                ))}
              </div>
            </Card>

            {/* Brand Titanium Palettes */}
            <Card variant="solid" className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-yoonikon-titanium-400 font-mono">
                  Foundation Matte Titanium & Obsidian (#0F1113 / #18181B / #71717A)
                </h4>
                <span className="text-[10px] font-mono text-slate-400">클릭하여 HEX 복사</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-11 gap-2">
                {Object.entries(colors.brand.titanium).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => copyToClipboard(val, `col-ti-${key}`)}
                    className="space-y-1 text-left p-1.5 rounded-xl hover:bg-slate-200/60 dark:hover:bg-yoonikon-titanium-800 transition"
                  >
                    <div style={{ backgroundColor: val }} className="h-14 rounded-xl shadow-inner border border-black/20 relative">
                      {copiedCode === `col-ti-${key}` && (
                        <div className="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center text-white text-[10px] font-bold">
                          복사됨!
                        </div>
                      )}
                    </div>
                    <div className="text-[10px] font-mono text-slate-600 dark:text-yoonikon-titanium-400">
                      <b className="text-slate-900 dark:text-yoonikon-titanium-200">{key}</b>
                      <div>{val}</div>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* =====================================================================
            SECTION 4: BRAND EMBLEM STUDIO & DOWNLOADS
        ===================================================================== */}
        {activeSection === 'brand' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                공식 브랜드 엠블럼 스튜디오 (Y-Torso Matte Tactical Asset Library)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Dark Mode Emblem Card */}
              <Card variant="glass" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="olive" pulse>다크 모드 벡터 엠블럼 (화이트 텍스트)</Badge>
                <img
                  src="/assets/yoonikon_tactical_logo_dark.svg"
                  alt="Dark Mode Tactical Logo"
                  className="w-52 h-52 select-none object-contain rounded-3xl shadow-xl border border-yoonikon-olive-500/30 bg-[#0f1113] p-2"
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
                <div className="flex gap-2">
                  <a
                    href="/assets/yoonikon_tactical_logo_dark.svg"
                    download
                    className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-slate-900 text-white hover:bg-slate-800"
                  >
                    SVG 다운로드
                  </a>
                </div>
              </Card>

              {/* Light Mode Emblem Card */}
              <Card variant="glass" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="titanium">라이트 모드 벡터 엠블럼 (딥 차콜 텍스트)</Badge>
                <img
                  src="/assets/yoonikon_tactical_logo_light.svg"
                  alt="Light Mode Tactical Logo"
                  className="w-52 h-52 select-none object-contain rounded-3xl shadow-xl border border-slate-300 bg-[#f5f6f2] p-2"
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
                <div className="flex gap-2">
                  <a
                    href="/assets/yoonikon_tactical_logo_light.svg"
                    download
                    className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-slate-900 text-white hover:bg-slate-800"
                  >
                    SVG 다운로드
                  </a>
                </div>
              </Card>

              {/* 3D Matte Tactical Model */}
              <Card variant="solid" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="olive">3D 무광 매트 에디션 (Non-Metallic)</Badge>
                <img
                  src="/assets/yoonikon_tactical_logo.jpg"
                  alt="Matte 3D Logo"
                  className="w-52 h-52 select-none object-cover rounded-3xl shadow-xl border border-slate-300 dark:border-yoonikon-titanium-700"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    3D 벨벳 무광 텍스처 에디션
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 mt-1 max-w-sm leading-relaxed">
                    반사광과 메탈릭 광택을 완전히 뺀 소프트 벨벳 매트 텍스처로, Y자 말 몸체 일체형 조형감을 강조한 고해상도 그래픽 자산입니다.
                  </p>
                </div>
              </Card>

              {/* Cybernetic Classical Emblem */}
              <Card variant="solid" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="neutral">사이버네틱 블루프린트</Badge>
                <img
                  src="/assets/yoonikon_logo.svg"
                  alt="Crystalline Logo"
                  className="w-52 h-52 select-none object-contain rounded-3xl shadow-md border border-slate-200 dark:border-yoonikon-titanium-800"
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

        {/* =====================================================================
            SECTION 5: SUITE LIVE SANDBOX (실전 제품군 시뮬레이터)
        ===================================================================== */}
        {activeSection === 'sandbox' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                  Yoonikon Suite 실전 결합 샌드박스 (Live Architecture Preview)
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-500">실제 제품 포털 연결 상태</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Product 1: Hub Card Mockup */}
              <Card variant="tactical-hud" showReticles telemetryTag="PORT : 5500 // HUB" className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold font-mono text-yoonikon-olive-700 dark:text-yoonikon-olive-300 uppercase tracking-wider">
                    GIT PIPELINE HUB
                  </span>
                  <Badge variant="clean" pulse>NOMINAL</Badge>
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">yoonikon-hub</h4>
                  <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 mt-1 leading-relaxed">
                    Multi-LLM 기반 커밋 메시지 자동 생성 및 60초 백그라운드 프로파일링 허브.
                  </p>
                </div>
                <MetricGauge label="데몬 대기열 처리율" value={100} unit="%" status="nominal" />
                <div className="pt-2 flex items-center justify-between border-t border-slate-200 dark:border-yoonikon-titanium-800">
                  <span className="text-xs font-mono text-slate-500">Branch: main</span>
                  <a href="http://localhost:5500" target="_blank" rel="noreferrer">
                    <Button variant="primary" size="sm" rightIcon={<ExternalLink className="w-3 h-3" />}>허브 열기</Button>
                  </a>
                </div>
              </Card>

              {/* Product 2: Sentinel Card Mockup */}
              <Card variant="tactical-hud" showReticles telemetryTag="PORT : 5050 // SENTINEL" className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold font-mono text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                    AIOPS OBSERVABILITY
                  </span>
                  <Badge variant="dirty" pulse>INCIDENT (1)</Badge>
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">blueward-sentinel</h4>
                  <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 mt-1 leading-relaxed">
                    실시간 텔레메트리 군집화 및 AI 자율 인시던트 진단 플랫폼.
                  </p>
                </div>
                <MetricGauge label="GPU / NPU 진단 엔진" value={78} unit="%" status="warning" />
                <div className="pt-2 flex items-center justify-between border-t border-slate-200 dark:border-yoonikon-titanium-800">
                  <span className="text-xs font-mono text-slate-500">Telemetry: Stream</span>
                  <a href="http://localhost:5050" target="_blank" rel="noreferrer">
                    <Button variant="tactical" size="sm" showDiode telemetryTag="DIAG">진단 관제</Button>
                  </a>
                </div>
              </Card>

              {/* Product 3: RAG Card Mockup */}
              <Card variant="tactical-hud" showReticles telemetryTag="PORT : 5000 // RAG" className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold font-mono text-yoonikon-olive-700 dark:text-yoonikon-olive-300 uppercase tracking-wider">
                    COGNITIVE VECTOR AI
                  </span>
                  <Badge variant="clean">INDEXED</Badge>
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">NoCodeRagSolution</h4>
                  <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 mt-1 leading-relaxed">
                    노코드 문서 색인 & Gemini 2.5 고차원 벡터 임베딩 플랫폼.
                  </p>
                </div>
                <MetricGauge label="지식 베이스 색인율" value={92} unit="%" status="nominal" />
                <div className="pt-2 flex items-center justify-between border-t border-slate-200 dark:border-yoonikon-titanium-800">
                  <span className="text-xs font-mono text-slate-500">Vector: 1536d</span>
                  <a href="http://localhost:5000" target="_blank" rel="noreferrer">
                    <Button variant="glow" size="sm" rightIcon={<Sparkle className="w-3 h-3" />}>RAG 열기</Button>
                  </a>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* =====================================================================
            SECTION 6: INSTALLATION & COMPONENT API
        ===================================================================== */}
        {activeSection === 'guide' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-yoonikon-olive-600 dark:text-yoonikon-olive-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                설치 및 컴포넌트 임포트 가이드 (Quick Start & API)
              </h3>
            </div>

            <Card variant="solid" className="p-6 space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                1. 패키지 설치 또는 로컬 워크스페이스 링크
              </h4>
              <div className="p-3.5 rounded-xl bg-slate-950 font-mono text-xs text-yoonikon-olive-400 select-text border border-yoonikon-titanium-800 flex items-center justify-between">
                <span>npm install @yoonikon/design-system</span>
                <button
                  onClick={() => copyToClipboard('npm install @yoonikon/design-system', 'g1')}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  {copiedCode === 'g1' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <h4 className="text-sm font-bold text-slate-900 dark:text-white pt-3">
                2. 리액트 컴포넌트 임포트 및 사용 예제
              </h4>
              <pre className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-yoonikon-titanium-300 overflow-x-auto select-text border border-yoonikon-titanium-800 leading-relaxed">
{`import {
  Button,
  Badge,
  Card,
  MetricGauge,
  ThemeToggle,
  YoonikonMascot
} from '@yoonikon/design-system';

export function MissionControlView() {
  return (
    <Card variant="tactical-hud" showReticles telemetryTag="SYS // OPS">
      <div className="flex items-center justify-between">
        {/* 테마에 따라 다크(화이트 텍스트) / 라이트(차콜 텍스트) 자동 전환 */}
        <YoonikonMascot variant="tactical" size={40} />
        <Badge variant="clean" pulse>MISSION NOMINAL</Badge>
        <ThemeToggle />
      </div>

      {/* 16구간 세그먼트 LED 텔레메트리 게이지 */}
      <MetricGauge
        label="AIOps 추론 엔진 가용률"
        value={68}
        unit="%"
        status="nominal"
      />

      {/* 상태 다이오드와 텔레메트리 태그를 품은 택티컬 버튼 */}
      <Button variant="tactical" showDiode telemetryTag="ACT // 01">
        미션 파이프라인 가동
      </Button>
    </Card>
  );
}`}
              </pre>
            </Card>
          </div>
        )}
      </main>

      {/* ─────────────────────────────────────────────────────────────────────────
          4. GLOBAL FOOTER
      ───────────────────────────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-300/80 dark:border-yoonikon-titanium-800 px-6 py-4 text-xs text-slate-600 dark:text-yoonikon-titanium-400 text-center font-mono">
        Yoonikon Design System v2.0 HUD TACTICAL &bull; Dedicated to the Yoonikon Suite Ecosystem &bull; Port 5100 Active
      </footer>
    </div>
  );
}
