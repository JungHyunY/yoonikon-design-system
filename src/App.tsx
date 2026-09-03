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
  Bot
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
  const [activeTab, setActiveTab] = useState<'components' | 'tokens' | 'brand' | 'guide'>('components');
  const [btnLoading, setBtnLoading] = useState(false);
  const [inputValue, setInputValue] = useState('Yoonikon Suite Dev');

  const demoLogs = [
    '[08:30:12] [YDS Core] Initialized Yoonikon Design System v1.0.0',
    `[08:30:13] [Theme Engine] Active Mode: ${theme.toUpperCase()} (Light/Dark Dual Support)`,
    '[08:30:15] [Token Ingest] Primary: #38BDF8 (Sky Cyan), Secondary: #818CF8 (Lavender)',
    '[08:30:16] [Suite Sync] Hub(:5500), Sentinel(:5050), RAG(:5000) token bindings verified.',
    '[08:30:18] [Status] All components ready for production consumption.'
  ];

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-yoonikon-dark-900/80 border-b border-slate-200/80 dark:border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <YoonikonMascot size={40} variant="friendly" className="shadow-md" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                  Yoonikon Design System
                </h1>
                <Badge variant="cyan">v1.0.0</Badge>
                <Badge variant="violet" pulse>Dual Theme</Badge>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Hub, Sentinel, RAG, SyncLink 제품군을 위한 통일된 React + Tailwind UI 라이브러리
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setActiveTab('components')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'components'
                    ? 'bg-white dark:bg-yoonikon-dark-900 text-yoonikon-cyan-600 dark:text-yoonikon-cyan-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                컴포넌트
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
        
        {/* 1. COMPONENTS TAB */}
        {activeTab === 'components' && (
          <div className="space-y-8">
            {/* Intro Hero Card */}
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
                <span>1. 버튼 시스템 (Button Variants)</span>
              </h3>
              <Card variant="solid" className="p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary" leftIcon={<GitCommit className="w-3.5 h-3.5" />}>
                    Primary (Cyan)
                  </Button>
                  <Button variant="glow" leftIcon={<Sparkles className="w-3.5 h-3.5" />}>
                    Glow (AI Brand)
                  </Button>
                  <Button variant="secondary" leftIcon={<GitPullRequest className="w-3.5 h-3.5" />}>
                    Secondary
                  </Button>
                  <Button variant="outline">
                    Outline
                  </Button>
                  <Button variant="ghost">
                    Ghost
                  </Button>
                  <Button variant="danger">
                    Danger
                  </Button>
                  <Button variant="primary" size="sm">
                    Small
                  </Button>
                  <Button variant="primary" size="lg">
                    Large Button
                  </Button>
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
                  <Badge variant="violet">
                    <Bot className="w-3 h-3 inline mr-1" />
                    Multi-LLM
                  </Badge>
                  <Badge variant="neutral">
                    PORT : 5500
                  </Badge>
                </div>
              </Card>
            </div>

            {/* Inputs & Forms Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Search className="w-4 h-4 text-yoonikon-cyan-500" />
                  <span>3. 입력 폼 컴포넌트 (Form Inputs)</span>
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
                  <Input
                    label="API 키 검증 예시"
                    type="password"
                    value="AIzaSy1234567890"
                    readOnly
                    error="API 키의 형식이 유효합니다."
                  />
                </Card>
              </div>

              {/* Terminal Viewer Section */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-yoonikon-cyan-500" />
                  <span>4. 라이브 터미널 뷰어 (Terminal Viewer)</span>
                </h3>
                <TerminalViewer logs={demoLogs} />
              </div>
            </div>
          </div>
        )}

        {/* 2. TOKENS TAB */}
        {activeTab === 'tokens' && (
          <div className="space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Palette className="w-5 h-5 text-yoonikon-cyan-500" />
              <span>Yoonikon 브랜드 디자인 토큰</span>
            </h3>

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

            {/* Brand Violet Palettes */}
            <Card variant="solid" className="p-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Secondary Brand Violet / Lavender (#8B5CF6 / #818CF8)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2">
                {Object.entries(colors.brand.violet).map(([key, val]) => (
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

            {/* Semantic Palettes */}
            <Card variant="solid" className="p-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Semantic Status Colors
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {Object.entries(colors.semantic).map(([key, val]) => (
                  <div key={key} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                    <div style={{ backgroundColor: val }} className="w-8 h-8 rounded-xl shadow-sm" />
                    <div className="text-xs">
                      <strong className="capitalize text-slate-900 dark:text-white block">{key}</strong>
                      <span className="font-mono text-slate-400 text-[10px]">{val}</span>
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
              공식 브랜드 마스코트 & 엠블럼 자산
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                    부드러운 라운딩과 솜사탕 갈기, 스마일 액센트가 어우러져 사용자에게 따뜻하고 친근한 감성을 전달합니다.
                  </p>
                </div>
                <div className="flex gap-2 text-xs font-mono text-slate-400 pt-2">
                  <span>/assets/yoonikon_friendly_logo.svg</span>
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
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                    AIOps 관제, 고성능 파이프라인, 엔터프라이즈 레벨의 정밀함을 상징하는 기하학적 파셋 엠블럼입니다.
                  </p>
                </div>
                <div className="flex gap-2 text-xs font-mono text-slate-400 pt-2">
                  <span>/assets/yoonikon_logo.svg</span>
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
              <div className="p-3.5 rounded-xl bg-slate-950 font-mono text-xs text-yoonikon-cyan-400 select-text">
                npm install @yoonikon/design-system
              </div>

              <h4 className="text-sm font-bold text-slate-900 dark:text-white pt-2">
                2. 리액트 컴포넌트 임포트 및 사용
              </h4>
              <pre className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-slate-200 overflow-x-auto select-text">
{`import { Button, Badge, Card, ThemeToggle } from '@yoonikon/design-system';

export function MyPipelineView() {
  return (
    <Card variant="glass">
      <div className="flex items-center justify-between">
        <Badge variant="clean" pulse>READY</Badge>
        <ThemeToggle />
      </div>
      <Button variant="glow">AI 진단 실행</Button>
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
        Yoonikon Design System &bull; Dedicated to the Yoonikon Suite Ecosystem &bull; Port 5100 Active
      </footer>
    </div>
  );
}
