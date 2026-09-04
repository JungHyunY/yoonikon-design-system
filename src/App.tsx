import React, { useState } from 'react';
import {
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
  Ticket,
  Star,
  Trees,
  Flower2,
  PartyPopper
} from 'lucide-react';
import { Button } from './components/Button/Button';
import { Badge } from './components/Badge/Badge';
import { Card } from './components/Card/Card';
import { Input } from './components/Input/Input';
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle';
import { YoonikonMascot } from './components/Mascot/YoonikonMascot';
import { TerminalViewer } from './components/Terminal/TerminalViewer';
import { useTheme } from './hooks/useTheme';
import { colors } from './tokens/colors';

export function App() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<'components' | 'everland' | 'tokens' | 'brand' | 'guide'>('everland');
  const [btnLoading, setBtnLoading] = useState(false);
  const [inputValue, setInputValue] = useState('Yoonikon Suite Dev');

  const demoLogs = [
    '[08:30:12] [YDS Core] Initialized Yoonikon Design System v1.0.0',
    `[08:30:13] [Theme Engine] Active Mode: ${theme.toUpperCase()} (Light/Dark Dual Support)`,
    '[08:30:14] [Everland Preset] Ingested Four Seasons Garden, Magic Pass & Moonlight Parade tokens',
    '[08:30:16] [Suite Sync] Hub(:5500), Sentinel(:5050), RAG(:5000) token bindings verified.',
    '[08:30:18] [Wonderland] "환상의 나라 Yoonikon" festival mode activated!'
  ];

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-yoonikon-dark-900/80 border-b border-slate-200/80 dark:border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <YoonikonMascot size={42} variant="everland" className="shadow-md shadow-amber-500/20 border border-amber-400/40" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                  Yoonikon Design System
                </h1>
                <Badge variant="magic-pass">⭐ EVERLAND EDITION</Badge>
                <Badge variant="cyan">v1.1.0</Badge>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                환상의 나라 에버랜드의 감성을 담은 Yoonikon Suite 테크 디자인 시스템
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setActiveTab('everland')}
                className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                  activeTab === 'everland'
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black shadow-md'
                    : 'text-amber-600 dark:text-amber-400 hover:bg-amber-400/10'
                }`}
              >
                <span>🎡 에버랜드 원더랜드</span>
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
              </button>
              <button
                onClick={() => setActiveTab('components')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'components'
                    ? 'bg-white dark:bg-yoonikon-dark-900 text-yoonikon-cyan-600 dark:text-yoonikon-cyan-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                기본 컴포넌트
              </button>
              <button
                onClick={() => setActiveTab('tokens')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'tokens'
                    ? 'bg-white dark:bg-yoonikon-dark-900 text-yoonikon-cyan-600 dark:text-yoonikon-cyan-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                디자인 토큰
              </button>
              <button
                onClick={() => setActiveTab('brand')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'brand'
                    ? 'bg-white dark:bg-yoonikon-dark-900 text-yoonikon-cyan-600 dark:text-yoonikon-cyan-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                브랜드 자산
              </button>
              <button
                onClick={() => setActiveTab('guide')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'guide'
                    ? 'bg-white dark:bg-yoonikon-dark-900 text-yoonikon-cyan-600 dark:text-yoonikon-cyan-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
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
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 flex items-center gap-1.5 transition"
            >
              <span>Hub 포털 열기</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto w-full p-6 flex-1 flex flex-col gap-8">

        {/* 1. EVERLAND WONDERLAND TAB */}
        {activeTab === 'everland' && (
          <div className="space-y-8">
            {/* Grand Everland Festival Hero Banner */}
            <Card variant="wonderland" className="p-8 relative overflow-hidden border-2 border-amber-400/30">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="space-y-4 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <Badge variant="magic-pass">
                      <Star className="w-3 h-3 text-amber-500 inline mr-1 fill-amber-500" />
                      환상의 나라 Yoonikon 원더랜드
                    </Badge>
                    <Badge variant="festival">
                      <PartyPopper className="w-3 h-3 inline mr-1" />
                      FESTIVAL EDITION
                    </Badge>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                    "매일 축제처럼 즐거운 개발 경험"<br />
                    <span className="bg-gradient-to-r from-amber-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
                      에버랜드 테마 파크 감성 디자인 시스템
                    </span>
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    차가운 공학적 대시보드를 넘어, <strong>에버랜드 포시즌스 가든의 싱그러운 에메랄드 그린</strong>, 
                    <strong>매직 패스(Magic Pass)의 빛나는 골드 티켓</strong>, <strong>문라이트 퍼레이드의 환상적인 바이올렛</strong>이 어우러져 
                    개발자와 사용자 모두에게 설렘과 즐거움을 선사합니다.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button variant="magic" size="lg" leftIcon={<Star className="w-4 h-4 fill-current" />}>
                      골든 매직 패스 발급
                    </Button>
                    <Button variant="carnival" size="lg" leftIcon={<Sparkles className="w-4 h-4" />}>
                      페스티벌 카니발 액션
                    </Button>
                  </div>
                </div>

                {/* Theme Park Mascot Visual */}
                <div className="relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 rounded-3xl blur-lg opacity-40 group-hover:opacity-75 transition duration-500"></div>
                  <img
                    src="/assets/yoonikon_everland_mascot.jpg"
                    alt="Everland Yoonikon Mascot"
                    className="relative w-72 h-72 object-cover rounded-3xl shadow-2xl border-2 border-white/40 select-none"
                  />
                  <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-2xl bg-slate-950/80 backdrop-blur-md text-center text-xs text-amber-300 font-bold border border-amber-400/30">
                    🎡 에버랜드 포시즌스 가든의 윤이콘
                  </div>
                </div>
              </div>
            </Card>

            {/* 3 Core Everland Zones Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Zone 1: Magic Pass (Golden Ticket) */}
              <Card variant="ticket" className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="magic-pass">
                    <Ticket className="w-3.5 h-3.5 inline mr-1" />
                    MAGIC PASS #01
                  </Badge>
                  <span className="text-[10px] font-mono text-amber-500 font-bold">FAST-TRACK</span>
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    골든 매직 패스 티켓 (Magic Pass)
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    긴 대기시간 없이 1초 만에 AI 진단과 Git 파이프라인을 패스하는 프리미엄 티켓 스타일 컴포넌트입니다.
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-dashed border-amber-500/30 flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-300 font-mono">CODE: YOONIKON-PASS-2026</span>
                  <Button variant="magic" size="sm">사용하기</Button>
                </div>
              </Card>

              {/* Zone 2: Four Seasons Rose Garden */}
              <Card variant="glass" accentColor="from-emerald-400 via-teal-500 to-rose-400" className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="garden">
                    <Flower2 className="w-3.5 h-3.5 inline mr-1 text-emerald-500" />
                    ROSE GARDEN
                  </Badge>
                  <span className="text-[10px] font-mono text-emerald-500 font-bold">ALL CLEAN</span>
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    포시즌스 가든 테마 (Garden Emerald)
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    에버랜드 사계절 화원의 장미와 잔디를 모티브로 한 친환경적이고 싱그러운 클린 상태 UI입니다.
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">🌿 모든 시스템 정상 가동 중</span>
                  <Badge variant="clean" pulse>ONLINE</Badge>
                </div>
              </Card>

              {/* Zone 3: Moonlight Starlight Parade */}
              <Card variant="solid" accentColor="from-purple-500 via-pink-500 to-indigo-500" className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="festival">
                    <Sparkles className="w-3.5 h-3.5 inline mr-1 text-purple-400" />
                    MOONLIGHT PARADE
                  </Badge>
                  <span className="text-[10px] font-mono text-purple-400 font-bold">NIGHT VIEW</span>
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    문라이트 퍼레이드 (Moonlight Starlight)
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    밤하늘을 수놓는 화려한 조명과 불꽃놀이처럼 반짝이는 네온 글로우 인터랙션입니다.
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-700 dark:text-purple-300">✨ 나이트 퍼레이드 액션</span>
                  <Button variant="carnival" size="sm">불꽃 점화</Button>
                </div>
              </Card>
            </div>

            {/* Interactive Everland Live Terminal */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Code2 className="w-4 h-4 text-amber-500" />
                <span>원더랜드 파이프라인 관제 로그 (Festival Console)</span>
              </h3>
              <TerminalViewer title="🎡 Everland Wonderland Terminal" logs={demoLogs} />
            </div>
          </div>
        )}

        {/* 2. COMPONENTS TAB */}
        {activeTab === 'components' && (
          <div className="space-y-8">
            <Card variant="glass" accentColor="from-yoonikon-cyan-500 via-indigo-500 to-yoonikon-violet-500">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <Badge variant="cyan" pulse>Interactive Showcase</Badge>
                  <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                    친근함과 엔지니어링의 완벽한 조화
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                    Yoonikon Design System은 AIOps 관제 및 개발 파이프라인의 고밀도 데이터 표현력과 함께,
                    따뜻하고 친근한 비주얼 톤을 동시에 만족하도록 설계된 듀얼 모드 UI 시스템입니다.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="glow"
                    leftIcon={<Sparkles className="w-4 h-4" />}
                    onClick={() => {
                      setBtnLoading(true);
                      setTimeout(() => setBtnLoading(false), 1200);
                    }}
                    isLoading={btnLoading}
                  >
                    AI 액션 테스트
                  </Button>
                </div>
              </div>
            </Card>

            {/* Buttons Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Code2 className="w-4 h-4 text-yoonikon-cyan-500" />
                <span>1. 버튼 시스템 (Button Variants - Everland Magic & Carnival 포함)</span>
              </h3>
              <Card variant="solid" className="p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="magic" leftIcon={<Star className="w-3.5 h-3.5 fill-current" />}>
                    Magic Pass (Gold)
                  </Button>
                  <Button variant="carnival" leftIcon={<Sparkles className="w-3.5 h-3.5" />}>
                    Carnival (Rose)
                  </Button>
                  <Button variant="primary" leftIcon={<GitCommit className="w-3.5 h-3.5" />}>
                    Primary (Cyan)
                  </Button>
                  <Button variant="glow" leftIcon={<Sparkles className="w-3.5 h-3.5" />}>
                    Glow (AI Brand)
                  </Button>
                  <Button variant="secondary" leftIcon={<GitPullRequest className="w-3.5 h-3.5" />}>
                    Secondary
                  </Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                </div>
              </Card>
            </div>

            {/* Badges Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layout className="w-4 h-4 text-yoonikon-cyan-500" />
                <span>2. 상태 뱃지 (Status Badges)</span>
              </h3>
              <Card variant="solid" className="p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="magic-pass">
                    <Star className="w-3 h-3 text-amber-500 inline mr-1 fill-amber-500" />
                    MAGIC PASS
                  </Badge>
                  <Badge variant="garden">
                    <Flower2 className="w-3 h-3 inline mr-1" />
                    ROSE GARDEN
                  </Badge>
                  <Badge variant="festival">
                    <PartyPopper className="w-3 h-3 inline mr-1" />
                    CARNIVAL
                  </Badge>
                  <Badge variant="clean" pulse>
                    <CheckCircle2 className="w-3 h-3 inline mr-1" />
                    CLEAN
                  </Badge>
                  <Badge variant="dirty" pulse>
                    <AlertCircle className="w-3 h-3 inline mr-1" />
                    DIRTY (3)
                  </Badge>
                  <Badge variant="cyan">
                    <Clock className="w-3 h-3 inline mr-1" />
                    1분 완충 큐
                  </Badge>
                </div>
              </Card>
            </div>

            {/* Inputs & Forms Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Search className="w-4 h-4 text-yoonikon-cyan-500" />
                  <span>3. 입력 폼 컴포넌트</span>
                </h3>
                <Card variant="solid" className="p-6 space-y-4">
                  <Input
                    label="프로젝트 명칭"
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                    placeholder="프로젝트 이름을 입력하세요"
                  />
                  <Input
                    label="저장소 검색"
                    placeholder="Git 저장소 필터링..."
                    leftIcon={<Search className="w-4 h-4" />}
                  />
                </Card>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-amber-500" />
                  <span>4. 에버랜드 티켓 카드 (Ticket Card)</span>
                </h3>
                <Card variant="ticket" className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="magic-pass">TICKET #777</Badge>
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-300">에버랜드 스페셜 에디션</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    모든 개발 도구가 한눈에 보이는 마법 같은 파이프라인 경험을 제공합니다.
                  </p>
                  <Button variant="magic" size="sm" className="w-full">패스 등록</Button>
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* 3. TOKENS TAB */}
        {activeTab === 'tokens' && (
          <div className="space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Palette className="w-5 h-5 text-yoonikon-cyan-500" />
              <span>Yoonikon 브랜드 & 에버랜드 디자인 토큰</span>
            </h3>

            {/* Everland Tokens Section */}
            <Card variant="solid" className="p-6 space-y-3 border border-amber-500/30">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500">
                🎡 Everland Wonderland Color Palette
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                  <div className="h-10 rounded-xl bg-amber-400 shadow-sm" />
                  <strong className="text-xs text-amber-700 dark:text-amber-300 block">골든 매직 패스 (Magic Pass)</strong>
                  <span className="text-[10px] font-mono text-slate-500 block">#F59E0B / #FBBF24</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                  <div className="h-10 rounded-xl bg-emerald-500 shadow-sm" />
                  <strong className="text-xs text-emerald-700 dark:text-emerald-300 block">포시즌스 가든 (Garden Emerald)</strong>
                  <span className="text-[10px] font-mono text-slate-500 block">#10B981 / #34D399</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-2">
                  <div className="h-10 rounded-xl bg-rose-500 shadow-sm" />
                  <strong className="text-xs text-rose-700 dark:text-rose-300 block">장미 축제 카니발 (Rose Festival)</strong>
                  <span className="text-[10px] font-mono text-slate-500 block">#F43F5E / #FB7185</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-purple-500/10 border border-purple-500/30 space-y-2">
                  <div className="h-10 rounded-xl bg-purple-500 shadow-sm" />
                  <strong className="text-xs text-purple-700 dark:text-purple-300 block">문라이트 나이트 (Moonlight)</strong>
                  <span className="text-[10px] font-mono text-slate-500 block">#8B5CF6 / #0B1120</span>
                </div>
              </div>
            </Card>

            {/* Brand Cyan Palettes */}
            <Card variant="solid" className="p-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Primary Brand Cyan (#38BDF8 / #06B6D4)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2">
                {Object.entries(colors.brand.cyan).map(([key, val]) => (
                  <div key={key} className="space-y-1">
                    <div style={{ backgroundColor: val }} className="h-14 rounded-xl shadow-inner border border-black/10" />
                    <div className="text-[10px] font-mono text-slate-500">
                      <b className="text-slate-800 dark:text-slate-200">{key}</b>
                      <div>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* 4. BRAND TAB */}
        {activeTab === 'brand' && (
          <div className="space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              공식 브랜드 마스코트 & 에버랜드 테마 자산
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Everland Mascot */}
              <Card variant="wonderland" className="p-6 flex flex-col items-center text-center space-y-4 border-2 border-amber-400/40">
                <Badge variant="magic-pass" pulse>⭐ Everland Special</Badge>
                <img
                  src="/assets/yoonikon_everland_mascot.jpg"
                  alt="Everland Mascot"
                  className="w-48 h-48 select-none object-cover rounded-3xl shadow-xl shadow-amber-500/20"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    에버랜드 페스티벌 윤이콘
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    포시즌스 장미원과 불꽃놀이 밤하늘 아래 즐겁게 인사하는 테마파크 마스코트입니다.
                  </p>
                </div>
              </Card>

              {/* Friendly Mascot */}
              <Card variant="glass" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="cyan" pulse>Primary Brand Mascot</Badge>
                <img
                  src="/assets/yoonikon_friendly_logo.svg"
                  alt="Friendly Mascot"
                  className="w-48 h-48 select-none object-contain rounded-3xl shadow-xl shadow-yoonikon-cyan-500/10"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    친근한 3D 유니콘 마스코트
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    부드러운 라운딩과 솜사탕 갈기, 스마일 액센트가 어우러진 기본 브랜드 마스코트입니다.
                  </p>
                </div>
              </Card>

              {/* Crystalline Tech Emblem */}
              <Card variant="glass" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="violet">Pro Tech Emblem</Badge>
                <img
                  src="/assets/yoonikon_logo.svg"
                  alt="Crystalline Logo"
                  className="w-48 h-48 select-none object-contain rounded-3xl shadow-xl shadow-yoonikon-violet-500/10"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    크리스탈 사이버네틱 엠블럼
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    AIOps 관제, 고성능 파이프라인, 엔터프라이즈의 정밀함을 상징하는 엠블럼입니다.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* 5. GUIDE TAB */}
        {activeTab === 'guide' && (
          <div className="space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Yoonikon Suite 연동 및 에버랜드 테마 사용 방법
            </h3>

            <Card variant="solid" className="p-6 space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                1. 에버랜드 감성 컴포넌트 임포트
              </h4>
              <pre className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-slate-200 overflow-x-auto select-text">
{`import { Button, Badge, Card } from '@yoonikon/design-system';

export function FestivalDashboard() {
  return (
    <Card variant="ticket">
      <Badge variant="magic-pass">⭐ MAGIC PASS</Badge>
      <Badge variant="garden">ROSE GARDEN</Badge>
      <Button variant="magic">골든 매직 패스 발급</Button>
      <Button variant="carnival">카니발 액션 실행</Button>
    </Card>
  );
}`}
              </pre>
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800 px-6 py-4 text-xs text-slate-500 text-center">
        Yoonikon Design System &bull; Everland Wonderland Edition &bull; Port 5100 Active
      </footer>
    </div>
  );
}
