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
  Terminal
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
  const [inputValue, setInputValue] = useState('Yoonikon Suite Ops');

  const demoLogs = [
    '[09:00:01] [YDS Core] Initialized Yoonikon Design System v1.2.0 (Titanium & Tactical Olive)',
    `[09:00:02] [Theme Engine] Active Mode: ${theme.toUpperCase()} (Dual Titanium Palette)`,
    '[09:00:03] [Security] Matte Field Obsidian surface & tactical olive accent verified.',
    '[09:00:04] [Suite Sync] Hub(:5500), Sentinel(:5050), RAG(:5000), SyncLink tokens locked.',
    '[09:00:05] [Daemon Queue] Throttled background daemon (INTERVAL_SEC = 60) standby.',
    '[09:00:06] [Status] All components ready for mission-critical operations.'
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7f2] dark:bg-[#0f1113] text-slate-900 dark:text-[#f4f4f5] transition-colors duration-200">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/85 dark:bg-[#0f1113]/85 border-b border-slate-200 dark:border-yoonikon-titanium-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <YoonikonMascot size={42} variant="tactical" className="shadow-md select-none border border-yoonikon-olive-500/30" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                  Yoonikon Design System
                </h1>
                <Badge variant="olive">v1.2.0</Badge>
                <Badge variant="titanium" pulse>Tactical Titanium</Badge>
              </div>
              <p className="text-xs text-slate-500 dark:text-yoonikon-titanium-400">
                Hub, Sentinel, RAG, SyncLink 제품군을 위한 매트 티타늄 & 택티컬 국방색 디자인 시스템
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <nav className="hidden md:flex items-center gap-1 bg-slate-200/70 dark:bg-yoonikon-titanium-900 p-1 rounded-xl text-xs font-bold border border-slate-300 dark:border-yoonikon-titanium-800">
              <button
                onClick={() => setActiveTab('components')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'components'
                    ? 'bg-white dark:bg-yoonikon-titanium-800 text-yoonikon-olive-600 dark:text-yoonikon-olive-400 shadow-sm'
                    : 'text-slate-600 dark:text-yoonikon-titanium-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                컴포넌트
              </button>
              <button
                onClick={() => setActiveTab('tokens')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'tokens'
                    ? 'bg-white dark:bg-yoonikon-titanium-800 text-yoonikon-olive-600 dark:text-yoonikon-olive-400 shadow-sm'
                    : 'text-slate-600 dark:text-yoonikon-titanium-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                디자인 토큰
              </button>
              <button
                onClick={() => setActiveTab('brand')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'brand'
                    ? 'bg-white dark:bg-yoonikon-titanium-800 text-yoonikon-olive-600 dark:text-yoonikon-olive-400 shadow-sm'
                    : 'text-slate-600 dark:text-yoonikon-titanium-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                브랜드 자산
              </button>
              <button
                onClick={() => setActiveTab('guide')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'guide'
                    ? 'bg-white dark:bg-yoonikon-titanium-800 text-yoonikon-olive-600 dark:text-yoonikon-olive-400 shadow-sm'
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
            <Card variant="glass" accentColor="from-yoonikon-olive-600 via-yoonikon-olive-500 to-amber-600">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <Badge variant="olive" pulse>Mission-Ready Tactical Architecture</Badge>
                  <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                    견고한 티타늄 내구성과 택티컬 국방색의 정밀함
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-yoonikon-titanium-400 max-w-2xl leading-relaxed">
                    Yoonikon Design System v1.2.0은 흔한 블루 계열에서 탈피하여, 
                    <strong>무광 브러시드 티타늄(Matte Titanium)과 택티컬 올리브(국방색 #6B7F42)</strong>를 중심으로 설계되었습니다. 
                    미션 크리티컬 AIOps 관제 및 개발 파이프라인에서 눈의 피로도를 낮추고 데이터 상태를 극도로 명확하게 구분합니다.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="glow"
                    leftIcon={<Shield className="w-4 h-4" />}
                    onClick={() => {
                      setBtnLoading(true);
                      setTimeout(() => setBtnLoading(false), 1200);
                    }}
                    isLoading={btnLoading}
                  >
                    택티컬 진단 실행
                  </Button>
                </div>
              </div>
            </Card>

            {/* Buttons Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Code2 className="w-4 h-4 text-yoonikon-olive-500" />
                <span>1. 버튼 시스템 (Button Variants)</span>
              </h3>
              <Card variant="solid" className="p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary" leftIcon={<GitCommit className="w-3.5 h-3.5" />}>
                    Primary (Tactical Olive)
                  </Button>
                  <Button variant="glow" leftIcon={<Crosshair className="w-3.5 h-3.5" />}>
                    Glow (Tactical Amber)
                  </Button>
                  <Button variant="secondary" leftIcon={<GitPullRequest className="w-3.5 h-3.5" />}>
                    Secondary (Titanium)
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
                <Layout className="w-4 h-4 text-yoonikon-olive-500" />
                <span>2. 상태 뱃지 (Status Badges)</span>
              </h3>
              <Card variant="solid" className="p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="clean" pulse>
                    <CheckCircle2 className="w-3 h-3 inline mr-1" />
                    CLEAN (정상)
                  </Badge>
                  <Badge variant="dirty" pulse>
                    <AlertCircle className="w-3 h-3 inline mr-1" />
                    DIRTY (3 변경사항)
                  </Badge>
                  <Badge variant="olive">
                    <Clock className="w-3 h-3 inline mr-1" />
                    60초 완충 큐
                  </Badge>
                  <Badge variant="titanium">
                    <Shield className="w-3 h-3 inline mr-1" />
                    TITANIUM RUGGED
                  </Badge>
                  <Badge variant="gold">
                    PORT : 5500
                  </Badge>
                  <Badge variant="neutral">
                    v1.2.0 TACTICAL
                  </Badge>
                </div>
              </Card>
            </div>

            {/* Inputs & Forms Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Search className="w-4 h-4 text-yoonikon-olive-500" />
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
                </Card>
              </div>

              {/* Terminal Viewer Section */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-yoonikon-olive-500" />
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
              <Palette className="w-5 h-5 text-yoonikon-olive-500" />
              <span>Yoonikon 티타늄 & 택티컬 국방색 디자인 토큰</span>
            </h3>

            {/* Brand Tactical Olive Palettes */}
            <Card variant="solid" className="p-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-yoonikon-titanium-400">
                Primary Tactical Olive Green (국방색 #6B7F42 / Sage #8A9A5B)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-11 gap-2">
                {Object.entries(colors.brand.olive).map(([key, val]) => (
                  <div key={key} className="space-y-1">
                    <div style={{ backgroundColor: val }} className="h-14 rounded-xl shadow-inner border border-black/20" />
                    <div className="text-[10px] font-mono text-slate-500 dark:text-yoonikon-titanium-400">
                      <b className="text-slate-800 dark:text-yoonikon-titanium-200">{key}</b>
                      <div>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Brand Titanium Palettes */}
            <Card variant="solid" className="p-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-yoonikon-titanium-400">
                Foundation Matte Titanium & Obsidian (#0F1113 / #18181B / #71717A)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-11 gap-2">
                {Object.entries(colors.brand.titanium).map(([key, val]) => (
                  <div key={key} className="space-y-1">
                    <div style={{ backgroundColor: val }} className="h-14 rounded-xl shadow-inner border border-black/20" />
                    <div className="text-[10px] font-mono text-slate-500 dark:text-yoonikon-titanium-400">
                      <b className="text-slate-800 dark:text-yoonikon-titanium-200">{key}</b>
                      <div>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Semantic Palettes */}
            <Card variant="solid" className="p-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-yoonikon-titanium-400">
                Semantic Status & Accent Colors
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {Object.entries(colors.semantic).map(([key, val]) => (
                  <div key={key} className="p-3 rounded-2xl bg-slate-100 dark:bg-yoonikon-titanium-950 border border-slate-300 dark:border-yoonikon-titanium-800 flex items-center gap-3">
                    <div style={{ backgroundColor: val }} className="w-8 h-8 rounded-xl shadow-sm border border-black/20" />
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
              {/* Tactical Vector Emblem */}
              <Card variant="glass" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="olive" pulse>Official Suite Emblem (SVG)</Badge>
                <img
                  src="/assets/yoonikon_tactical_logo.svg"
                  alt="Tactical Vector Logo"
                  className="w-48 h-48 select-none object-contain rounded-3xl shadow-xl shadow-yoonikon-olive-900/30 border border-yoonikon-olive-500/30 bg-black/40 p-2"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    택티컬 올리브 & 티타늄 벡터 엠블럼
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-yoonikon-titanium-400 mt-1 max-w-sm">
                    국방색 올리브 드랩 스템과 날카롭게 단조된 브러시드 티타늄 유니콘 블레이드가 결합된 공식 벡터 엠블럼입니다.
                  </p>
                </div>
                <div className="flex gap-2 text-xs font-mono text-slate-400 pt-2">
                  <span>/assets/yoonikon_tactical_logo.svg</span>
                </div>
              </Card>

              {/* 3D Brushed Titanium Emblem */}
              <Card variant="glass" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="titanium">3D Matte Titanium Edition</Badge>
                <img
                  src="/assets/yoonikon_tactical_logo.jpg"
                  alt="Tactical 3D Logo"
                  className="w-48 h-48 select-none object-cover rounded-3xl shadow-xl shadow-black/50 border border-yoonikon-titanium-700"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    3D 무광 티타늄 & 밀리터리 텍스처
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-yoonikon-titanium-400 mt-1 max-w-sm">
                    물리적 중량감과 내구성을 시각화한 3D 하이퍼 리얼리스틱 브러시드 티타늄 모델링 자산입니다.
                  </p>
                </div>
                <div className="flex gap-2 text-xs font-mono text-slate-400 pt-2">
                  <span>/assets/yoonikon_tactical_logo.jpg</span>
                </div>
              </Card>

              {/* Crystalline Tech Emblem */}
              <Card variant="solid" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="neutral">Cybernetic Blueprint</Badge>
                <img
                  src="/assets/yoonikon_logo.svg"
                  alt="Crystalline Logo"
                  className="w-48 h-48 select-none object-contain rounded-3xl shadow-md border border-slate-200 dark:border-yoonikon-titanium-800"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    크리스탈 사이버네틱 엠블럼
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-yoonikon-titanium-400 mt-1 max-w-sm">
                    AIOps 관제, 고성능 파이프라인의 기하학적 파셋 구조를 상징합니다.
                  </p>
                </div>
              </Card>

              {/* Friendly Mascot */}
              <Card variant="solid" className="p-6 flex flex-col items-center text-center space-y-4">
                <Badge variant="neutral">Friendly Edition</Badge>
                <img
                  src="/assets/yoonikon_friendly_logo.svg"
                  alt="Friendly Mascot"
                  className="w-48 h-48 select-none object-contain rounded-3xl shadow-md border border-slate-200 dark:border-yoonikon-titanium-800"
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    친근한 유니콘 마스코트
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-yoonikon-titanium-400 mt-1 max-w-sm">
                    소프트 터치와 스마일 액센트가 어우러진 친화적 마스코트 자산입니다.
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
                2. 리액트 컴포넌트 임포트 및 사용
              </h4>
              <pre className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-yoonikon-titanium-300 overflow-x-auto select-text border border-yoonikon-titanium-800">
{`import { Button, Badge, Card, ThemeToggle } from '@yoonikon/design-system';

export function MyMissionPipeline() {
  return (
    <Card variant="glass">
      <div className="flex items-center justify-between">
        <Badge variant="clean" pulse>TACTICAL READY</Badge>
        <ThemeToggle />
      </div>
      <Button variant="glow">미션 파이프라인 실행</Button>
    </Card>
  );
}`}
              </pre>
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-yoonikon-titanium-800 px-6 py-4 text-xs text-slate-500 dark:text-yoonikon-titanium-400 text-center">
        Yoonikon Design System &bull; Dedicated to the Yoonikon Suite Ecosystem &bull; Port 5100 Active
      </footer>
    </div>
  );
}
