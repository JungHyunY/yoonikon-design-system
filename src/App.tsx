import React, { useState, useEffect, useMemo } from 'react';
import {
  Sun,
  Moon,
  Copy,
  Check,
  Sparkles,
  Layers,
  Palette,
  Type,
  Terminal,
  Shield,
  Activity,
  Cpu,
  Search,
  ChevronRight,
  Sliders,
  Eye,
  Zap,
  Command,
  ArrowUpRight,
  Code2,
  Box,
  CheckCircle2,
  Globe,
  Lock
} from 'lucide-react';
import { Button } from './components/Button/Button';
import { Card } from './components/Card/Card';
import { Badge } from './components/Badge/Badge';
import { Input } from './components/Input/Input';
import { Select } from './components/Select/Select';
import { Switch } from './components/Switch/Switch';
import { Modal } from './components/Modal/Modal';
import { Tooltip } from './components/Tooltip/Tooltip';
import { MetricGauge } from './components/MetricGauge/MetricGauge';
import { YoonikonMascot } from './components/Mascot/YoonikonMascot';
import { SplitPane } from './components/SplitPane/SplitPane';
import { DataTable } from './components/DataTable/DataTable';
import { Timeline } from './components/Timeline/Timeline';
import { Drawer } from './components/Drawer/Drawer';
import { Skeleton } from './components/Skeleton/Skeleton';
import { YDS_THEMES, applyTheme } from './tokens/themeEngine';

type TabKey = 'overview' | 'colors' | 'typography' | 'components' | 'patterns';

const CORE_PALETTE = [
  {
    id: 'pine-teal',
    name: 'Core Pine Teal',
    role: 'Primary Brand & Action Accent',
    hex: '#005B4B',
    rgb: '0, 91, 75',
    twClass: 'bg-[#005b4b]',
    textColor: 'text-[#f6f1eb]',
    subColor: 'text-[#b2ded4]',
    ratio: '14.2:1 (AAA)',
    desc: '깊이감 있는 아키텍처 파인 틸. 주요 CTA, 활성 상태, 핵심 브랜드 시그니처에 사용됩니다.'
  },
  {
    id: 'champagne-gold',
    name: 'Champagne Gold',
    role: 'Luxury Highlight & Secondary Accent',
    hex: '#FFEDCB',
    rgb: '255, 237, 203',
    twClass: 'bg-[#ffedcb]',
    textColor: 'text-[#100f0e]',
    subColor: 'text-[#755018]',
    ratio: '16.8:1 (AAA)',
    desc: '은은하고 기품 있는 샴페인 골드. 다크 서피스 위의 하이라이트 배지, 프리미엄 지표에 사용됩니다.'
  },
  {
    id: 'warm-ivory',
    name: 'Warm Ivory',
    role: 'Light Canvas & Dark Mode Typography',
    hex: '#F6F1EB',
    rgb: '246, 241, 235',
    twClass: 'bg-[#f6f1eb]',
    textColor: 'text-[#100f0e]',
    subColor: 'text-[#524d49]',
    ratio: '17.4:1 (AAA)',
    desc: '차가운 순백색(#FFFFFF)의 눈부심을 억제한 웜 아이보리. 라이트 모드 기본 캔버스 및 다크 모드 주 텍스트입니다.'
  },
  {
    id: 'warm-stone',
    name: 'Warm Stone',
    role: 'Architectural Hairline & Muted Label',
    hex: '#BEB9B3',
    rgb: '190, 185, 179',
    twClass: 'bg-[#beb9b3]',
    textColor: 'text-[#100f0e]',
    subColor: 'text-[#373431]',
    ratio: '10.6:1 (AAA)',
    desc: '매트 티타늄 질감의 웜 스톤 그레이. 보조 타이포그래피와 정밀한 구분선에 사용됩니다.'
  },
  {
    id: 'deep-obsidian',
    name: 'Deep Obsidian',
    role: 'Dark Canvas & Primary Ink',
    hex: '#100F0E',
    rgb: '16, 15, 14',
    twClass: 'bg-[#100f0e]',
    textColor: 'text-[#f6f1eb]',
    subColor: 'text-[#beb9b3]',
    ratio: '18.1:1 (AAA)',
    desc: '무게감 있는 딥 옵시디언 차콜. 다크 모드 메인 배경 및 라이트 모드 고대비 본문 잉크입니다.'
  }
];

const PINE_TEAL_SCALE = [
  { step: '50', hex: '#edf7f4', label: 'Tint Surface' },
  { step: '100', hex: '#d7ece6', label: 'Soft Wash' },
  { step: '200', hex: '#b2ded4', label: 'Subtle Ring' },
  { step: '300', hex: '#83cabd', label: 'Dark Mode Text' },
  { step: '400', hex: '#3da591', label: 'Dark Mode Accent' },
  { step: '500', hex: '#005b4b', label: 'Brand Primary ★' },
  { step: '600', hex: '#005042', label: 'Hover State' },
  { step: '700', hex: '#004136', label: 'Active Press' },
  { step: '800', hex: '#00332b', label: 'Deep Border' },
  { step: '900', hex: '#002620', label: 'Subtle Surface' },
  { step: '950', hex: '#001411', label: 'Obsidian Teal' }
];

const WARM_STONE_SCALE = [
  { step: '50', hex: '#f6f1eb', label: 'Warm Ivory ★' },
  { step: '100', hex: '#ebe6df', label: 'Subtle Canvas' },
  { step: '200', hex: '#d9d4cc', label: 'Light Divider' },
  { step: '300', hex: '#beb9b3', label: 'Warm Stone ★' },
  { step: '400', hex: '#a39e98', label: 'Muted Icon' },
  { step: '500', hex: '#88837d', label: 'Secondary Text' },
  { step: '600', hex: '#6d6863', label: 'Caption Ink' },
  { step: '700', hex: '#524d49', label: 'Body Subtext' },
  { step: '800', hex: '#373431', label: 'Dark Border' },
  { step: '900', hex: '#1f1d1b', label: 'Elevated Card' },
  { step: '950', hex: '#100f0e', label: 'Deep Obsidian ★' }
];

const CHAMPAGNE_GOLD_SCALE = [
  { step: '50', hex: '#fffcf7', label: 'Cream Mist' },
  { step: '100', hex: '#fff7e8', label: 'Warm Glow' },
  { step: '200', hex: '#ffedcb', label: 'Champagne Gold ★' },
  { step: '300', hex: '#fde0a6', label: 'Soft Amber' },
  { step: '400', hex: '#f5cb74', label: 'Gold Diode' },
  { step: '500', hex: '#e5b144', label: 'Rich Gold' },
  { step: '600', hex: '#c58f2c', label: 'Light Mode Gold' },
  { step: '700', hex: '#9b6c1f', label: 'Bronze Text' },
  { step: '800', hex: '#755018', label: 'Deep Bronze' },
  { step: '900', hex: '#523712', label: 'Dark Umber' }
];

const SUITE_SERVICES = [
  { name: 'Yoonikon Hub', port: '5500', domain: 'Control Center & Gateway', status: 'ONLINE', latency: '4ms' },
  { name: 'Yoonikon One', port: '5900', domain: 'Unified Workspace Portal', status: 'ONLINE', latency: '7ms' },
  { name: 'Design System (YDS)', port: '5100', domain: 'UI & Token Architecture', status: 'ACTIVE', latency: '2ms' },
  { name: 'NoCode RAG Engine', port: '5000', domain: 'Enterprise AI Knowledge Base', status: 'ONLINE', latency: '11ms' },
  { name: 'PacketLens', port: '5300', domain: 'Deep Network Telemetry', status: 'ONLINE', latency: '5ms' },
  { name: 'TrueValue', port: '5200', domain: 'Quantitative Valuation Suite', status: 'ONLINE', latency: '8ms' },
  { name: 'Yoonikon Orbit', port: '5400', domain: 'Project & Sprint Topology', status: 'ONLINE', latency: '6ms' },
  { name: 'Sentinel Guard', port: '5050', domain: 'Zero-Trust Policy Monitor', status: 'ONLINE', latency: '3ms' }
];

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState('');

  // Interactive Hero Studio states
  const [studioSurface, setStudioSurface] = useState<'default' | 'glass' | 'tactical'>('glass');
  const [studioGlow, setStudioGlow] = useState<'none' | 'olive' | 'gold'>('olive');
  const [studioHairline, setStudioHairline] = useState(true);
  const [studioLiveToggle, setStudioLiveToggle] = useState(true);
  const [studioGaugeVal, setStudioGaugeVal] = useState(88);

  // Interactive Component Playground states
  const [playVariant, setPlayVariant] = useState<'primary' | 'secondary' | 'outline' | 'ghost' | 'tactical'>('primary');
  const [playSize, setPlaySize] = useState<'sm' | 'md' | 'lg'>('md');
  const [playLoading, setPlayLoading] = useState(false);

  // Interactive Component Showcase states
  const [switchA, setSwitchA] = useState(true);
  const [switchB, setSwitchB] = useState(false);
  const [switchC, setSwitchC] = useState(true);
  const [selectedEnv, setSelectedEnv] = useState('prod-seoul');
  const [searchInput, setSearchInput] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('ranger');

  // Interactive Typography Tester states
  const [typePreviewText, setTypePreviewText] = useState(
    '정밀한 아키텍처와 따뜻한 감성이 공존하는 유니콘 디자인 시스템 v2.5'
  );
  const [typeWeight, setTypeWeight] = useState<number>(700);
  const [typeTracking, setTypeTracking] = useState<number>(-0.025);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Keyboard shortcut Cmd+K / Ctrl+K
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const copyToClipboard = (text: string, label?: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(label || text);
    setTimeout(() => setCopiedToken(null), 1800);
  };

  const commandItems = useMemo(
    () => [
      {
        title: 'Overview — 아키텍처 개요 및 라이브 스튜디오',
        category: 'Navigation',
        action: () => {
          setActiveTab('overview');
          setIsCommandOpen(false);
        }
      },
      {
        title: 'Color System — 파인 틸 & 샴페인 골드 토큰 스튜디오',
        category: 'Navigation',
        action: () => {
          setActiveTab('colors');
          setIsCommandOpen(false);
        }
      },
      {
        title: 'Typography & Tokens — 프리텐다드 가변 서체 & 공간 스케일',
        category: 'Navigation',
        action: () => {
          setActiveTab('typography');
          setIsCommandOpen(false);
        }
      },
      {
        title: 'Components Studio — 9대 공식 UI 컴포넌트 & 코드 생성기',
        category: 'Navigation',
        action: () => {
          setActiveTab('components');
          setIsCommandOpen(false);
        }
      },
      {
        title: 'Enterprise Patterns — 실전 대시보드 및 AI 코파일럿 패턴',
        category: 'Navigation',
        action: () => {
          setActiveTab('patterns');
          setIsCommandOpen(false);
        }
      },
      {
        title: isDark ? 'Switch to Warm Ivory Light Mode (라이트 모드 전환)' : 'Switch to Deep Obsidian Dark Mode (다크 모드 전환)',
        category: 'Theme',
        action: () => {
          setIsDark((d) => !d);
          setIsCommandOpen(false);
        }
      },
      {
        title: 'Copy Core Pine Teal HEX (#005B4B)',
        category: 'Token Copy',
        action: () => {
          copyToClipboard('#005B4B', 'Core Pine Teal (#005B4B)');
          setIsCommandOpen(false);
        }
      },
      {
        title: 'Copy Champagne Gold HEX (#FFEDCB)',
        category: 'Token Copy',
        action: () => {
          copyToClipboard('#FFEDCB', 'Champagne Gold (#FFEDCB)');
          setIsCommandOpen(false);
        }
      }
    ],
    [isDark]
  );

  const filteredCommands = useMemo(() => {
    if (!commandQuery.trim()) return commandItems;
    const q = commandQuery.toLowerCase();
    return commandItems.filter(
      (item) => item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    );
  }, [commandItems, commandQuery]);

  const generatedPlaygroundCode = `<Button
  variant="${playVariant}"
  size="${playSize}"${playLoading ? '\n  isLoading' : ''}
>
  Deploy Architecture
</Button>`;

  return (
    <div className="min-h-screen bg-[#f6f1eb] dark:bg-[#0a0a0b] text-[#100f0e] dark:text-[#f6f1eb] transition-colors duration-300 relative overflow-x-hidden yds-bg-grid">
      {/* Subtle Ambient Top Spotlight */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[520px] yds-glow-teal z-0" />
      <div className="pointer-events-none fixed top-[-140px] right-[10%] w-[420px] h-[420px] rounded-full bg-[#ffedcb]/20 dark:bg-[#ffedcb]/[0.04] blur-[110px] z-0" />

      {/* Copy Feedback Toast */}
      {copiedToken && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#100f0e] dark:bg-[#f6f1eb] text-[#f6f1eb] dark:text-[#100f0e] border border-white/15 dark:border-black/15 shadow-2xl animate-fadeIn font-mono text-xs">
          <CheckCircle2 className="w-4 h-4 text-[#3da591] dark:text-[#005b4b]" />
          <span>Copied:</span>
          <strong className="font-bold">{copiedToken}</strong>
        </div>
      )}

      {/* Top Glassmorphic Header */}
      <header className="sticky top-0 z-40 yds-glass border-b border-black/[0.07] dark:border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <div className="flex items-center gap-3.5">
            <button
              onClick={() => setActiveTab('overview')}
              className="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#005b4b]/15 to-[#ffedcb]/25 dark:from-[#005b4b]/30 dark:to-[#18181b] border border-[#005b4b]/25 dark:border-[#3da591]/30 shadow-xs group-hover:scale-105 transition-transform">
                <YoonikonMascot size={28} variant="friendly" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm tracking-[-0.02em] text-[#100f0e] dark:text-[#f6f1eb]">
                    YOONIKON
                  </span>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#005b4b]/10 dark:bg-[#3da591]/15 text-[#005b4b] dark:text-[#83cabd] border border-[#005b4b]/20 dark:border-[#3da591]/25">
                    YDS v2.5
                  </span>
                </div>
                <p className="text-[11px] text-[#6d6863] dark:text-[#88837d] tracking-[-0.01em] hidden sm:block">
                  Architectural Precision Design System
                </p>
              </div>
            </button>
          </div>

          {/* Center Segmented Navigation */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.06]">
            {[
              { id: 'overview', label: 'Overview', icon: Layers },
              { id: 'colors', label: 'Color System', icon: Palette },
              { id: 'typography', label: 'Typography & Tokens', icon: Type },
              { id: 'components', label: 'Components', icon: Box },
              { id: 'patterns', label: 'Patterns', icon: Sparkles }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabKey)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-[-0.01em] transition-all cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#1c1c1f] text-[#005b4b] dark:text-[#f6f1eb] shadow-xs border border-black/[0.06] dark:border-white/[0.08]'
                      : 'text-[#6d6863] dark:text-[#88837d] hover:text-[#100f0e] dark:hover:text-[#d9d4cc]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#005b4b] dark:text-[#3da591]' : ''}`} />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Quick Actions (Command Palette + Theme Switch) */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setIsCommandOpen(true)}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-[#141416] border border-black/[0.09] dark:border-white/[0.09] text-xs text-[#6d6863] dark:text-[#88837d] hover:border-[#005b4b]/40 dark:hover:border-[#3da591]/40 transition cursor-pointer shadow-2xs"
            >
              <Search className="w-3.5 h-3.5 text-[#005b4b] dark:text-[#3da591]" />
              <span className="hidden sm:inline">Quick Jump & Tokens...</span>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-black/[0.05] dark:bg-white/[0.06] text-[#524d49] dark:text-[#beb9b3] rounded-md border border-black/[0.08] dark:border-white/[0.08]">
                ⌘K
              </kbd>
            </button>

            <Tooltip content={isDark ? 'Warm Ivory 라이트 모드로 전환' : 'Deep Obsidian 다크 모드로 전환'} position="bottom">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-xl bg-white/80 dark:bg-[#141416] border border-black/[0.09] dark:border-white/[0.09] text-[#373431] dark:text-[#ffedcb] hover:border-[#005b4b] dark:hover:border-[#3da591] transition cursor-pointer"
                aria-label="테마 전환"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </Tooltip>
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="flex md:hidden items-center gap-1 px-4 py-2 overflow-x-auto border-t border-black/[0.05] dark:border-white/[0.05]">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'colors', label: 'Colors' },
            { id: 'typography', label: 'Typography' },
            { id: 'components', label: 'Components' },
            { id: 'patterns', label: 'Patterns' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabKey)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#005b4b] text-[#f6f1eb]'
                  : 'text-[#6d6863] dark:text-[#88837d]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
        {/* ============================================================
            TAB 1: OVERVIEW (HERO BENTO & ARCHITECTURAL STUDIO)
           ============================================================ */}
        {activeTab === 'overview' && (
          <div className="space-y-16 animate-fadeIn">
            {/* Hero Section */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 dark:bg-[#141416] border border-black/[0.08] dark:border-white/[0.09] shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[#3da591] animate-pulse" />
                  <span className="text-[11px] font-mono font-medium tracking-wide uppercase text-[#005b4b] dark:text-[#83cabd]">
                    Yoonikon Design Language · Pine Teal & Matte Titanium
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.12] text-[#100f0e] dark:text-[#f6f1eb]">
                  Architectural Precision,{' '}
                  <span className="bg-gradient-to-r from-[#005b4b] via-[#2b8a78] to-[#c58f2c] dark:from-[#83cabd] dark:via-[#3da591] dark:to-[#ffedcb] bg-clip-text text-transparent">
                    Crafted for Clarity.
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-[#524d49] dark:text-[#beb9b3] leading-relaxed max-w-2xl font-normal">
                  유니콘 디자인 시스템(YDS)은 엔터프라이즈 AI·데이터·관제 인터페이스를 위해 설계된 하이엔드 디자인 언어입니다.
                  깊이감 있는 <strong className="text-[#005b4b] dark:text-[#83cabd] font-semibold">파인 틸(#005B4B)</strong>과
                  은은한 <strong className="text-[#9b6c1f] dark:text-[#ffedcb] font-semibold">샴페인 골드(#FFEDCB)</strong>,
                  눈의 피로를 줄이는 <strong className="text-[#100f0e] dark:text-[#f6f1eb] font-semibold">웜 아이보리(#F6F1EB) & 옵시디언(#0A0A0B)</strong>으로
                  누가 보아도 세련되고 정교한 사용자 경험을 완성합니다.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button size="lg" variant="primary" onClick={() => setActiveTab('components')}>
                    Explore Components Studio
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                  <Button size="lg" variant="outline" onClick={() => setActiveTab('colors')}>
                    Inspect Color Tokens
                  </Button>
                  <button
                    onClick={() => copyToClipboard('npm install @yoonikon/design-system', 'npm install command')}
                    className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] hover:bg-black/[0.07] dark:hover:bg-white/[0.07] border border-black/[0.08] dark:border-white/[0.08] font-mono text-xs text-[#373431] dark:text-[#d9d4cc] transition cursor-pointer"
                  >
                    <Terminal className="w-3.5 h-3.5 text-[#005b4b] dark:text-[#3da591]" />
                    <span>npm i @yoonikon/design-system</span>
                    <Copy className="w-3.5 h-3.5 opacity-60" />
                  </button>
                </div>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-black/[0.07] dark:border-white/[0.07]">
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold font-mono tracking-tight text-[#100f0e] dark:text-[#f6f1eb]">
                      9 Core
                    </div>
                    <div className="text-xs text-[#6d6863] dark:text-[#88837d]">
                      Accessible React Primitives
                    </div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold font-mono tracking-tight text-[#005b4b] dark:text-[#83cabd]">
                      AAA 14.2:1
                    </div>
                    <div className="text-xs text-[#6d6863] dark:text-[#88837d]">
                      WCAG Contrast Verified
                    </div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold font-mono tracking-tight text-[#9b6c1f] dark:text-[#ffedcb]">
                      8 Apps
                    </div>
                    <div className="text-xs text-[#6d6863] dark:text-[#88837d]">
                      Unified Suite Ecosystem
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Interactive Surface & Telemetry Studio */}
              <div className="lg:col-span-5">
                <Card
                  variant={studioSurface}
                  glow={studioGlow}
                  tacticalBrackets={studioHairline}
                  hudTag="LIVE STUDIO · YDS 2.5"
                  className="p-6 sm:p-7 space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-black/[0.07] dark:border-white/[0.07] pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#005b4b]/10 dark:bg-[#3da591]/15 border border-[#005b4b]/25 dark:border-[#3da591]/30 flex items-center justify-center">
                        <Sliders className="w-4 h-4 text-[#005b4b] dark:text-[#83cabd]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold tracking-[-0.01em]">
                          Interactive Surface Inspector
                        </h3>
                        <p className="text-[11px] text-[#6d6863] dark:text-[#88837d]">
                          실시간으로 카드 질감, 광원, 정밀 헤어라인을 조합해 보세요
                        </p>
                      </div>
                    </div>
                    <Badge variant="clean" pulse>
                      SYNCED
                    </Badge>
                  </div>

                  {/* Studio Controls */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#6d6863] dark:text-[#88837d]">
                        Surface Material
                      </span>
                      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.06]">
                        {(['default', 'glass', 'tactical'] as const).map((surf) => (
                          <button
                            key={surf}
                            onClick={() => setStudioSurface(surf)}
                            className={`py-1 rounded-lg text-[11px] font-semibold capitalize transition cursor-pointer ${
                              studioSurface === surf
                                ? 'bg-white dark:bg-[#222226] text-[#005b4b] dark:text-[#f6f1eb] shadow-2xs'
                                : 'text-[#6d6863] dark:text-[#88837d]'
                            }`}
                          >
                            {surf}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#6d6863] dark:text-[#88837d]">
                        Ambient Ring
                      </span>
                      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.06]">
                        {[
                          { id: 'none', label: 'None' },
                          { id: 'olive', label: 'Teal' },
                          { id: 'gold', label: 'Gold' }
                        ].map((g) => (
                          <button
                            key={g.id}
                            onClick={() => setStudioGlow(g.id as 'none' | 'olive' | 'gold')}
                            className={`py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                              studioGlow === g.id
                                ? 'bg-white dark:bg-[#222226] text-[#005b4b] dark:text-[#f6f1eb] shadow-2xs'
                                : 'text-[#6d6863] dark:text-[#88837d]'
                            }`}
                          >
                            {g.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Live Telemetry Readout inside Studio */}
                  <MetricGauge
                    label="AI RAG Vector Engine Throughput"
                    value={studioGaugeVal}
                    unit="%"
                    status={studioGaugeVal > 90 ? 'warning' : 'nominal'}
                  />

                  <div className="flex items-center justify-between pt-1">
                    <Switch
                      checked={studioHairline}
                      onChange={setStudioHairline}
                      size="sm"
                      label="Viewfinder Hairlines (1px)"
                      description="코너 정밀 가이드라인 표시"
                    />
                    <div className="flex items-center gap-1.5">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setStudioGaugeVal((v) => Math.max(25, (v + 15) % 105))}
                      >
                        Pulse Load
                      </Button>
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => setStudioLiveToggle(!studioLiveToggle)}
                      >
                        {studioLiveToggle ? 'Active' : 'Standby'}
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </section>

            {/* 4-Color Architectural Foundation Bento */}
            <section className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#005b4b] dark:text-[#83cabd] font-semibold">
                    01 · SIGNATURE COLOR ARCHITECTURE
                  </span>
                  <h2 className="text-2xl font-extrabold tracking-[-0.025em] mt-1">
                    4-Color Architectural Palette
                  </h2>
                </div>
                <p className="text-xs text-[#6d6863] dark:text-[#88837d]">
                  클릭하면 HEX 코드가 클립보드에 즉시 복사됩니다.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {CORE_PALETTE.map((token) => (
                  <div
                    key={token.id}
                    onClick={() => copyToClipboard(token.hex, `${token.name} (${token.hex})`)}
                    className="group relative rounded-2xl p-5 border border-black/[0.08] dark:border-white/[0.08] bg-white/90 dark:bg-[#131315] hover:border-[#005b4b]/50 dark:hover:border-[#3da591]/50 transition-all duration-200 cursor-pointer flex flex-col justify-between yds-specular hover:-translate-y-0.5"
                  >
                    <div>
                      <div
                        className={`h-24 w-full rounded-xl ${token.twClass} border border-black/10 dark:border-white/10 p-3 flex flex-col justify-between mb-4 shadow-inner`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-[10px] font-mono font-bold uppercase ${token.textColor} opacity-85`}>
                            {token.ratio}
                          </span>
                          <Copy className={`w-3.5 h-3.5 ${token.textColor} opacity-60 group-hover:opacity-100 transition`} />
                        </div>
                        <span className={`font-mono text-sm font-extrabold tracking-tight ${token.textColor}`}>
                          {token.hex}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm tracking-[-0.01em] text-[#100f0e] dark:text-[#f6f1eb]">
                        {token.name}
                      </h3>
                      <p className="text-[11px] font-mono text-[#005b4b] dark:text-[#83cabd] mt-0.5">
                        {token.role}
                      </p>
                      <p className="text-xs text-[#524d49] dark:text-[#beb9b3] mt-2 leading-relaxed">
                        {token.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-[#88837d]">
                      <span>RGB({token.rgb})</span>
                      <span className="group-hover:text-[#005b4b] dark:group-hover:text-[#83cabd] font-semibold">
                        Copy →
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Design Principles & Suite Topology Bento Grid */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left 5 Cols: Core Design Principles */}
              <Card variant="default" className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div className="space-y-2">
                  <Badge variant="gold">DESIGN PHILOSOPHY</Badge>
                  <h3 className="text-xl font-extrabold tracking-[-0.02em] pt-1">
                    Why YDS Looks Effortlessly Refined
                  </h3>
                  <p className="text-xs text-[#524d49] dark:text-[#beb9b3] leading-relaxed">
                    과도한 장식이나 투박한 테두리를 배제하고, 1px 스페큘러 하이라이트와 수학적 여백 스케일로 시각적 권위를 구축합니다.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {[
                    {
                      icon: Eye,
                      title: 'Zero-Glare Warm Ivory & Obsidian',
                      desc: '순백색(#FFF)과 순흑색(#000) 대신 #F6F1EB와 #0A0A0B를 사용하여 장시간 관제·코딩에도 눈의 피로가 없습니다.'
                    },
                    {
                      icon: Layers,
                      title: '1px Specular Hairline Elevation',
                      desc: '무거운 그림자 대신 상단 1px 내부 광원(inset specular highlight)으로 티타늄 하드웨어 같은 입체감을 표현합니다.'
                    },
                    {
                      icon: Code2,
                      title: 'Tabular-Nums Precision Readout',
                      desc: '실시간 메트릭과 금융·패킷 데이터가 흔들리지 않도록 모든 수치에 JetBrains Mono 고정폭 정렬을 기본 적용합니다.'
                    }
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={idx}
                        className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#f6f1eb]/70 dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.05]"
                      >
                        <div className="p-2 rounded-lg bg-[#005b4b]/10 dark:bg-[#3da591]/15 text-[#005b4b] dark:text-[#83cabd] shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-[#100f0e] dark:text-[#f6f1eb]">
                            {item.title}
                          </h4>
                          <p className="text-[11px] text-[#524d49] dark:text-[#beb9b3] mt-0.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* Right 7 Cols: Yoonikon 8-Service Ecosystem Matrix */}
              <Card variant="default" tacticalBrackets hudTag="SUITE TOPOLOGY" className="lg:col-span-7 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge variant="clean" pulse>
                      8 SERVICES ACTIVE
                    </Badge>
                    <h3 className="text-xl font-extrabold tracking-[-0.02em] mt-2">
                      Yoonikon Unified Suite Topology
                    </h3>
                    <p className="text-xs text-[#524d49] dark:text-[#beb9b3] mt-0.5">
                      동일한 YDS 디자인 토큰과 타이포그래피 규격을 공유하는 8개 코어 컨테이너 애플리케이션
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SUITE_SERVICES.map((svc) => (
                    <a
                      key={svc.port}
                      href={`http://localhost:${svc.port}`}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between p-3.5 rounded-xl bg-[#f6f1eb]/60 dark:bg-[#18181b]/90 border border-black/[0.07] dark:border-white/[0.07] hover:border-[#005b4b] dark:hover:border-[#3da591] transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#3da591] shadow-[0_0_8px_#3da591]" />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-[#100f0e] dark:text-[#f6f1eb] group-hover:text-[#005b4b] dark:group-hover:text-[#83cabd] transition">
                              {svc.name}
                            </span>
                            <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition text-[#005b4b] dark:text-[#83cabd]" />
                          </div>
                          <p className="text-[11px] text-[#6d6863] dark:text-[#88837d]">
                            {svc.domain}
                          </p>
                        </div>
                      </div>
                      <div className="text-right font-mono">
                        <span className="text-xs font-bold text-[#005b4b] dark:text-[#83cabd]">
                          :{svc.port}
                        </span>
                        <div className="text-[10px] text-[#88837d]">{svc.latency}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </Card>
            </section>
          </div>
        )}

        {/* ============================================================
            TAB 2: COLOR SYSTEM (COMPLETE SCALES & CONTRAST MATRIX)
           ============================================================ */}
        {activeTab === 'colors' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/[0.08] dark:border-white/[0.08] pb-6">
              <div>
                <Badge variant="clean">COLOR TOKENS · v2.5</Badge>
                <h1 className="text-3xl font-extrabold tracking-[-0.03em] mt-2">
                  Architectural Color System
                </h1>
                <p className="text-sm text-[#524d49] dark:text-[#beb9b3] mt-1">
                  모든 색상 스케일은 다크 모드(#0A0A0B)와 라이트 모드(#F6F1EB) 양쪽에서 일관된 명도 대비를 보장하도록 설계되었습니다.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  copyToClipboard(
                    `--yds-teal: #005b4b;\n--yds-gold: #ffedcb;\n--yds-ivory: #f6f1eb;\n--yds-stone: #beb9b3;\n--yds-obsidian: #100f0e;`,
                    'CSS Root Variables'
                  )
                }
              >
                <Copy className="w-3.5 h-3.5" />
                Copy CSS Variables
              </Button>
            </div>

            {/* Scale 1: Pine Teal */}
            <Card className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#005b4b]" />
                    <h3 className="text-lg font-extrabold tracking-[-0.02em]">
                      Brand Primary — Pine Teal Scale (`pineTeal` / `olive`)
                    </h3>
                  </div>
                  <p className="text-xs text-[#6d6863] dark:text-[#88837d] mt-0.5">
                    핵심 브랜드 액션, 포커스 링, 정상 상태(Nominal) 게이지 및 강조 배지에 사용됩니다.
                  </p>
                </div>
                <span className="font-mono text-xs text-[#005b4b] dark:text-[#83cabd] font-bold">
                  Primary Anchor: #005B4B (500)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-11 gap-2.5">
                {PINE_TEAL_SCALE.map((swatch) => {
                  const isLightShade = Number(swatch.step) <= 300;
                  return (
                    <button
                      key={swatch.step}
                      onClick={() => copyToClipboard(swatch.hex, `pineTeal-${swatch.step} (${swatch.hex})`)}
                      className="group text-left rounded-xl p-2.5 border border-black/[0.08] dark:border-white/[0.08] hover:scale-[1.03] transition-all cursor-pointer flex flex-col justify-between h-28 shadow-2xs"
                      style={{ backgroundColor: swatch.hex }}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isLightShade ? 'text-[#100f0e]' : 'text-[#f6f1eb]'
                          }`}
                        >
                          {swatch.step}
                        </span>
                        <Copy
                          className={`w-3 h-3 opacity-0 group-hover:opacity-100 transition ${
                            isLightShade ? 'text-[#100f0e]' : 'text-[#f6f1eb]'
                          }`}
                        />
                      </div>
                      <div>
                        <div
                          className={`font-mono text-[11px] font-bold uppercase ${
                            isLightShade ? 'text-[#100f0e]' : 'text-[#f6f1eb]'
                          }`}
                        >
                          {swatch.hex}
                        </div>
                        <div
                          className={`text-[10px] truncate ${
                            isLightShade ? 'text-[#004136]' : 'text-[#b2ded4]'
                          }`}
                        >
                          {swatch.label}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>

            {/* Scale 2: Warm Stone & Ivory */}
            <Card className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#beb9b3] border border-black/20" />
                    <h3 className="text-lg font-extrabold tracking-[-0.02em]">
                      Architectural Neutral — Warm Stone & Ivory (`warmStone` / `titanium`)
                    </h3>
                  </div>
                  <p className="text-xs text-[#6d6863] dark:text-[#88837d] mt-0.5">
                    50(#F6F1EB)은 라이트 모드 배경 및 다크 모드 주 텍스트로, 950(#100F0E)은 다크 모드 배경 및 라이트 모드 본문 잉크로 작동합니다.
                  </p>
                </div>
                <span className="font-mono text-xs text-[#6d6863] dark:text-[#beb9b3] font-bold">
                  Anchors: #F6F1EB (50) · #BEB9B3 (300) · #100F0E (950)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-11 gap-2.5">
                {WARM_STONE_SCALE.map((swatch) => {
                  const isLightShade = Number(swatch.step) <= 400;
                  return (
                    <button
                      key={swatch.step}
                      onClick={() => copyToClipboard(swatch.hex, `warmStone-${swatch.step} (${swatch.hex})`)}
                      className="group text-left rounded-xl p-2.5 border border-black/[0.1] dark:border-white/[0.1] hover:scale-[1.03] transition-all cursor-pointer flex flex-col justify-between h-28 shadow-2xs"
                      style={{ backgroundColor: swatch.hex }}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isLightShade ? 'text-[#100f0e]' : 'text-[#f6f1eb]'
                          }`}
                        >
                          {swatch.step}
                        </span>
                        <Copy
                          className={`w-3 h-3 opacity-0 group-hover:opacity-100 transition ${
                            isLightShade ? 'text-[#100f0e]' : 'text-[#f6f1eb]'
                          }`}
                        />
                      </div>
                      <div>
                        <div
                          className={`font-mono text-[11px] font-bold uppercase ${
                            isLightShade ? 'text-[#100f0e]' : 'text-[#f6f1eb]'
                          }`}
                        >
                          {swatch.hex}
                        </div>
                        <div
                          className={`text-[10px] truncate ${
                            isLightShade ? 'text-[#524d49]' : 'text-[#beb9b3]'
                          }`}
                        >
                          {swatch.label}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>

            {/* Scale 3: Champagne Gold */}
            <Card className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ffedcb] border border-[#c58f2c]" />
                    <h3 className="text-lg font-extrabold tracking-[-0.02em]">
                      Luxury Highlight — Champagne Gold (`warmGold` / `gold`)
                    </h3>
                  </div>
                  <p className="text-xs text-[#6d6863] dark:text-[#88837d] mt-0.5">
                    프리미엄 배지, 주의(Elevated) 텔레메트리, 파인 틸과 조화를 이루는 세컨더리 포인트 컬러입니다.
                  </p>
                </div>
                <span className="font-mono text-xs text-[#9b6c1f] dark:text-[#ffedcb] font-bold">
                  Primary Anchor: #FFEDCB (200)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
                {CHAMPAGNE_GOLD_SCALE.map((swatch) => {
                  const isLightShade = Number(swatch.step) <= 500;
                  return (
                    <button
                      key={swatch.step}
                      onClick={() => copyToClipboard(swatch.hex, `warmGold-${swatch.step} (${swatch.hex})`)}
                      className="group text-left rounded-xl p-2.5 border border-black/[0.08] dark:border-white/[0.08] hover:scale-[1.03] transition-all cursor-pointer flex flex-col justify-between h-28 shadow-2xs"
                      style={{ backgroundColor: swatch.hex }}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isLightShade ? 'text-[#100f0e]' : 'text-[#f6f1eb]'
                          }`}
                        >
                          {swatch.step}
                        </span>
                        <Copy
                          className={`w-3 h-3 opacity-0 group-hover:opacity-100 transition ${
                            isLightShade ? 'text-[#100f0e]' : 'text-[#f6f1eb]'
                          }`}
                        />
                      </div>
                      <div>
                        <div
                          className={`font-mono text-[11px] font-bold uppercase ${
                            isLightShade ? 'text-[#100f0e]' : 'text-[#f6f1eb]'
                          }`}
                        >
                          {swatch.hex}
                        </div>
                        <div
                          className={`text-[10px] truncate ${
                            isLightShade ? 'text-[#755018]' : 'text-[#ffedcb]'
                          }`}
                        >
                          {swatch.label}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>
        )}

        {/* ============================================================
            TAB 3: TYPOGRAPHY & TOKENS (INTERACTIVE TYPE STUDIO)
           ============================================================ */}
        {activeTab === 'typography' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="border-b border-black/[0.08] dark:border-white/[0.08] pb-6">
              <Badge variant="gold">TYPOGRAPHY & SPATIAL TOKENS</Badge>
              <h1 className="text-3xl font-extrabold tracking-[-0.03em] mt-2">
                Precision Type & Spatial Hierarchy
              </h1>
              <p className="text-sm text-[#524d49] dark:text-[#beb9b3] mt-1">
                국문 가독성 최상위 서체인 <strong>Pretendard Variable</strong>과 엔지니어링 고정폭 서체인{' '}
                <strong>JetBrains Mono (`tabular-nums`)</strong>의 이중 체계로 설계되었습니다.
              </p>
            </div>

            {/* Interactive Type Specimen Studio */}
            <Card variant="glass" tacticalBrackets hudTag="INTERACTIVE TYPE LAB" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <Input
                    label="Live Specimen Text (직접 문구를 입력해 보세요)"
                    value={typePreviewText}
                    onChange={(e) => setTypePreviewText(e.target.value)}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-[#6d6863] dark:text-[#88837d]">Font Weight</span>
                        <span className="font-bold text-[#005b4b] dark:text-[#83cabd]">{typeWeight}</span>
                      </div>
                      <input
                        type="range"
                        min={400}
                        max={800}
                        step={100}
                        value={typeWeight}
                        onChange={(e) => setTypeWeight(Number(e.target.value))}
                        className="w-full accent-[#005b4b]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-[#6d6863] dark:text-[#88837d]">Letter Spacing</span>
                        <span className="font-bold text-[#005b4b] dark:text-[#83cabd]">{typeTracking}em</span>
                      </div>
                      <input
                        type="range"
                        min={-0.05}
                        max={0.05}
                        step={0.005}
                        value={typeTracking}
                        onChange={(e) => setTypeTracking(Number(e.target.value))}
                        className="w-full accent-[#005b4b]"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 rounded-2xl bg-[#f6f1eb] dark:bg-[#0a0a0b] border border-black/[0.08] dark:border-white/[0.08] space-y-4">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#88837d]">
                    <span>Pretendard Variable · OpenType cv02/cv11</span>
                    <span>Weight {typeWeight} · Tracking {typeTracking}em</span>
                  </div>
                  <p
                    className="text-2xl sm:text-3xl leading-[1.25] text-[#100f0e] dark:text-[#f6f1eb] break-keep transition-all"
                    style={{
                      fontWeight: typeWeight,
                      letterSpacing: `${typeTracking}em`
                    }}
                  >
                    {typePreviewText || '텍스트를 입력하세요...'}
                  </p>
                  <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#005b4b] dark:text-[#83cabd]">
                    <span>0123456789 · Tabular Numeric Alignment</span>
                    <span>₩142,850,000 (+18.42%)</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Type Scale Table */}
            <Card className="space-y-4 overflow-x-auto">
              <h3 className="text-lg font-extrabold tracking-[-0.02em]">
                Standard Typography Scale
              </h3>
              <div className="divide-y divide-black/[0.07] dark:divide-white/[0.07]">
                {[
                  { role: 'Display Hero', size: '48px (3rem)', tracking: '-0.035em', weight: '800 (ExtraBold)', sample: 'Architectural Intelligence' },
                  { role: 'Page Title (H1)', size: '30px (1.875rem)', tracking: '-0.03em', weight: '800 (ExtraBold)', sample: 'Yoonikon Unified Control Plane' },
                  { role: 'Section Header (H2)', size: '24px (1.5rem)', tracking: '-0.025em', weight: '700 (Bold)', sample: 'Real-Time Telemetry & Vector Index' },
                  { role: 'Card Title (H3)', size: '16px (1rem)', tracking: '-0.015em', weight: '700 (Bold)', sample: 'Cluster Node #04 — Seoul Region' },
                  { role: 'Body Primary', size: '14px (0.875rem)', tracking: '-0.01em', weight: '400 / 500', sample: '모든 인터페이스는 명도 대비 14:1 이상의 가독성과 절제된 여백을 유지합니다.' },
                  { role: 'Mono Telemetry', size: '12px (0.75rem)', tracking: '0.04em', weight: '600 (Mono)', sample: 'SYS_LATENCY: 4.12ms · P99_OK' }
                ].map((row) => (
                  <div key={row.role} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    <div className="md:col-span-3">
                      <div className="text-xs font-bold text-[#100f0e] dark:text-[#f6f1eb]">{row.role}</div>
                      <div className="text-[11px] font-mono text-[#6d6863] dark:text-[#88837d]">
                        {row.size} · {row.tracking} · {row.weight}
                      </div>
                    </div>
                    <div className="md:col-span-9 text-[#100f0e] dark:text-[#f6f1eb] font-semibold truncate">
                      {row.sample}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* ============================================================
            TAB 4: COMPONENTS STUDIO (9 OFFICIAL PRIMITIVES + PLAYGROUND)
           ============================================================ */}
        {activeTab === 'components' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/[0.08] dark:border-white/[0.08] pb-6">
              <div>
                <Badge variant="clean" pulse>
                  9 OFFICIAL COMPONENTS
                </Badge>
                <h1 className="text-3xl font-extrabold tracking-[-0.03em] mt-2">
                  Interactive Components Studio
                </h1>
                <p className="text-sm text-[#524d49] dark:text-[#beb9b3] mt-1">
                  YDS의 모든 컴포넌트는 키보드 접근성, 다크/라이트 듀얼 테마, 1px 스페큘러 마감과 마이크로 인터랙션을 기본 내장합니다.
                </p>
              </div>
            </div>

            {/* Live Code & Prop Playground */}
            <Card variant="tactical" tacticalBrackets hudTag="PROP PLAYGROUND" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Left Controls */}
                <div className="lg:col-span-5 space-y-4">
                  <h3 className="text-base font-extrabold tracking-[-0.015em]">
                    Button Interactive Configurator
                  </h3>
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono uppercase text-[#6d6863] dark:text-[#88837d]">
                      Variant
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(['primary', 'secondary', 'outline', 'ghost', 'tactical'] as const).map((v) => (
                        <button
                          key={v}
                          onClick={() => setPlayVariant(v)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border transition cursor-pointer ${
                            playVariant === v
                              ? 'bg-[#005b4b] text-[#f6f1eb] border-[#005b4b]'
                              : 'bg-white/60 dark:bg-white/[0.04] border-black/10 dark:border-white/10'
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono uppercase text-[#6d6863] dark:text-[#88837d] block">
                        Size
                      </span>
                      <div className="inline-flex gap-1 p-1 rounded-xl bg-black/[0.05] dark:bg-white/[0.05]">
                        {(['sm', 'md', 'lg'] as const).map((s) => (
                          <button
                            key={s}
                            onClick={() => setPlaySize(s)}
                            className={`px-3 py-1 rounded-lg text-xs font-mono uppercase cursor-pointer ${
                              playSize === s
                                ? 'bg-white dark:bg-[#222226] text-[#005b4b] dark:text-[#f6f1eb] font-bold shadow-2xs'
                                : 'text-[#6d6863] dark:text-[#88837d]'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <Switch
                      checked={playLoading}
                      onChange={setPlayLoading}
                      size="sm"
                      label="isLoading"
                    />
                  </div>
                </div>

                {/* Center Live Preview */}
                <div className="lg:col-span-3 flex flex-col items-center justify-center p-8 rounded-2xl yds-bg-dots bg-[#f6f1eb]/70 dark:bg-[#0a0a0b] border border-black/[0.08] dark:border-white/[0.08] min-h-[160px]">
                  <Button variant={playVariant} size={playSize} isLoading={playLoading}>
                    Deploy Architecture
                  </Button>
                </div>

                {/* Right Generated TSX */}
                <div className="lg:col-span-4 relative rounded-2xl bg-[#100f0e] text-[#f6f1eb] p-4 font-mono text-xs border border-white/10">
                  <div className="flex items-center justify-between text-[10px] text-[#88837d] mb-2">
                    <span>TSX SNIPPET</span>
                    <button
                      onClick={() => copyToClipboard(generatedPlaygroundCode, 'Button TSX Snippet')}
                      className="text-[#83cabd] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" /> Copy
                    </button>
                  </div>
                  <pre className="text-[#d9d4cc] overflow-x-auto leading-relaxed">
                    <code>{generatedPlaygroundCode}</code>
                  </pre>
                </div>
              </div>
            </Card>

            {/* Component Gallery Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 1. Buttons & Variants */}
              <Card className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold">01. Button Primitives</h3>
                    <p className="text-xs text-[#6d6863] dark:text-[#88837d]">
                      상단 스페큘러 광원과 정교한 클릭 스케일 피드백(`active:scale-[0.985]`)
                    </p>
                  </div>
                  <Badge variant="titanium">Button.tsx</Badge>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button variant="primary">Primary Pine Teal</Button>
                  <Button variant="secondary">Champagne Gold</Button>
                  <Button variant="outline">Architectural Outline</Button>
                  <Button variant="tactical">OBS_COMMAND</Button>
                  <Button variant="ghost">Subtle Ghost</Button>
                  <Button variant="danger" size="sm">
                    Revoke Key
                  </Button>
                </div>
              </Card>

              {/* 2. Badges & Status Pills */}
              <Card className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold">02. Status & Telemetry Badges</h3>
                    <p className="text-xs text-[#6d6863] dark:text-[#88837d]">
                      실시간 다이오드 펄스(`pulse`)와 고대비 모노스페이스 캡션
                    </p>
                  </div>
                  <Badge variant="titanium">Badge.tsx</Badge>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <Badge variant="clean" pulse>
                    CLUSTER NOMINAL
                  </Badge>
                  <Badge variant="gold" pulse>
                    CHAMPAGNE TIER
                  </Badge>
                  <Badge variant="titanium">MATTE TITANIUM</Badge>
                  <Badge variant="neutral">v2.5.0-STABLE</Badge>
                  <Badge variant="dirty">SYNC PENDING</Badge>
                </div>
              </Card>

              {/* 3. Inputs & Selects */}
              <Card className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold">03. Form Controls (`Input` & `Select`)</h3>
                    <p className="text-xs text-[#6d6863] dark:text-[#88837d]">
                      1px 정밀 보더와 파인 틸 포커스 링(`focus:ring-[#005b4b]/20`)
                    </p>
                  </div>
                  <Badge variant="titanium">Input / Select</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Endpoint URI"
                    placeholder="https://rag.yoonikon.io/v2"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    leftIcon={<Globe className="w-4 h-4" />}
                  />
                  <Select
                    label="Target Region Cluster"
                    value={selectedEnv}
                    onChange={(e) => setSelectedEnv(e.target.value)}
                    options={[
                      { label: 'ap-northeast-2 (Seoul Primary)', value: 'prod-seoul' },
                      { label: 'us-west-1 (Silicon Valley)', value: 'prod-us' },
                      { label: 'eu-central-1 (Frankfurt Sovereign)', value: 'prod-eu' }
                    ]}
                  />
                </div>
              </Card>

              {/* 4. Switches & Modals & Tooltips */}
              <Card className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold">04. Toggles, Tooltips & Dialogs</h3>
                    <p className="text-xs text-[#6d6863] dark:text-[#88837d]">
                      즉각적인 상태 전환 스위치와 블러 백드롭 모달 시스템
                    </p>
                  </div>
                  <Badge variant="titanium">Switch / Modal</Badge>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div className="space-y-3">
                    <Switch
                      checked={switchA}
                      onChange={setSwitchA}
                      size="sm"
                      label="Zero-Key Local Embeddings"
                      description="외부 API 키 없이 사내 문서 즉시 벡터화"
                    />
                    <Switch
                      checked={switchC}
                      onChange={setSwitchC}
                      size="sm"
                      label="Strict TLS 1.3 Mutual Auth"
                    />
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Tooltip content="ESC 키 또는 배경 클릭으로 닫히는 글래스모픽 모달">
                      <Button variant="secondary" onClick={() => setIsModalOpen(true)}>
                        Launch Modal Dialog
                      </Button>
                    </Tooltip>
                  </div>
                </div>
              </Card>

              {/* 5. MetricGauges */}
              <Card className="lg:col-span-2 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold">05. Precision Segmented Telemetry (`MetricGauge`)</h3>
                    <p className="text-xs text-[#6d6863] dark:text-[#88837d]">
                      20-세그먼트 LED 바와 상태별 그라데이션 다이오드
                    </p>
                  </div>
                  <Badge variant="titanium">MetricGauge.tsx</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <MetricGauge label="Vector Index Memory" value={42} status="nominal" />
                  <MetricGauge label="NPU Context Saturation" value={78} status="warning" />
                  <MetricGauge label="Packet Drop Threshold" value={95} status="alert" />
                </div>
              </Card>

              {/* 06. Astryx-Inspired: Cascade-Driven Theming Studio */}
              <Card className="lg:col-span-2 space-y-5 border-2 border-[#6B7F42]/40" tacticalBrackets hudTag="THEME_ENGINE_2.1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-[#F4F4F5]">06. Cascade Theme Engine (`defineTheme`)</h3>
                    <p className="text-xs text-[#A1A1AA]">
                      Meta Astryx 아키텍처 기반: React 컴포넌트 트리 리렌더링 없이 CSS Custom Properties로 페인트 타임 즉시 전환
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {Object.entries(YDS_THEMES).map(([tKey, tConfig]) => (
                      <button
                        key={tKey}
                        onClick={() => {
                          applyTheme(tKey);
                          setCurrentTheme(tKey);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono uppercase tracking-wider border transition-all ${
                          currentTheme === tKey
                            ? 'bg-[#6B7F42] text-white border-[#8A9A5B] shadow-[0_0_10px_rgba(107,127,66,0.5)]'
                            : 'bg-[#18181B] text-[#A1A1AA] border-[#27272A] hover:border-[#6B7F42]'
                        }`}
                      >
                        {tKey}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-[#0F1113] rounded-xl border border-[#27272A] flex items-center justify-between font-mono text-xs text-[#A1A1AA]">
                  <span>ACTIVE THEME: <strong className="text-[#8A9A5B]">{currentTheme.toUpperCase()}</strong></span>
                  <span>ZERO-RERENDER CSS INJECTION: <strong className="text-[#10B981]">ACTIVE [17 VARS]</strong></span>
                </div>
              </Card>

              {/* 07. Astryx-Inspired: SplitPane */}
              <Card className="lg:col-span-2 space-y-4" tacticalBrackets hudTag="LAYOUT_PRIMITIVE">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-[#F4F4F5]">07. Tactical Splitter (`SplitPane`)</h3>
                    <p className="text-xs text-[#A1A1AA]">
                      다중 관제 터미널 및 대시보드 화면 분할을 위한 리사이저블 분할 패널 (마우스/터치 드래그 지원)
                    </p>
                  </div>
                  <Badge variant="ranger">SplitPane.tsx</Badge>
                </div>

                <div className="h-48 w-full">
                  <SplitPane
                    direction="horizontal"
                    initialRatio={0.5}
                    leftPane={
                      <div className="p-3 h-full flex flex-col justify-center items-center text-center bg-[#18181B]/60">
                        <span className="font-mono text-xs text-[#8A9A5B] font-bold">[PRIMARY_PANE]</span>
                        <p className="text-xs text-[#A1A1AA] mt-1">중앙 스플리터 바를 드래그하여 패널 너비를 실시간 조절하세요.</p>
                      </div>
                    }
                    rightPane={
                      <div className="p-3 h-full flex flex-col justify-center items-center text-center bg-[#141518]/90">
                        <span className="font-mono text-xs text-[#DDA15E] font-bold">[SECONDARY_PANE]</span>
                        <p className="text-xs text-[#A1A1AA] mt-1">AIOps 로그 스트림 및 텔레메트리 연동 뷰</p>
                      </div>
                    }
                  />
                </div>
              </Card>

              {/* 08. Astryx-Inspired: DataTable */}
              <Card className="lg:col-span-2 space-y-4" tacticalBrackets hudTag="DATA_DISPLAY">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-[#F4F4F5]">08. Telemetry Matrix (`DataTable`)</h3>
                    <p className="text-xs text-[#A1A1AA]">
                      AIOps 인시던트 및 노드 지표 정렬/필터/페이지네이션 지원 고밀도 전술 테이블
                    </p>
                  </div>
                  <Badge variant="ranger">DataTable.tsx</Badge>
                </div>

                <DataTable
                  columns={[
                    { key: 'id', label: 'NODE ID', sortable: true, width: '120px' },
                    { key: 'cluster', label: 'CLUSTER', sortable: true },
                    { key: 'load', label: 'LOAD %', sortable: true, render: (v) => <span className="text-[#8A9A5B] font-bold">{v}%</span> },
                    { key: 'status', label: 'STATUS', render: (v) => <Badge variant={v === 'NOMINAL' ? 'ranger' : 'gold'} showDiode={true}>{v}</Badge> },
                    { key: 'latency', label: 'LATENCY', sortable: true, render: (v) => `${v}ms` }
                  ]}
                  data={[
                    { id: 'NODE-KR-01', cluster: 'Seoul Alpha', load: 42, status: 'NOMINAL', latency: 4 },
                    { id: 'NODE-KR-02', cluster: 'Seoul Beta', load: 88, status: 'WARNING', latency: 12 },
                    { id: 'NODE-US-01', cluster: 'Oregon Central', load: 24, status: 'NOMINAL', latency: 85 },
                    { id: 'NODE-EU-01', cluster: 'Frankfurt Direct', load: 65, status: 'NOMINAL', latency: 120 }
                  ]}
                  pageSize={3}
                  telemetryTag="LIVE_AIOPS_TELEMETRY"
                />
              </Card>

              {/* 09. Astryx-Inspired: Timeline & Drawer & Skeleton */}
              <Card className="space-y-4" tacticalBrackets hudTag="TIMELINE_AUDIT">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-[#F4F4F5]">09. Incident Timeline (`Timeline`)</h3>
                    <p className="text-xs text-[#A1A1AA]">다이오드 연동 시계열 진단 이력</p>
                  </div>
                  <Badge variant="ranger">Timeline.tsx</Badge>
                </div>

                <Timeline
                  events={[
                    { id: '1', time: '10:32:15', title: '클러스터 정상 배포 완료', status: 'success', telemetryTag: 'CI/CD' },
                    { id: '2', time: '10:28:40', title: '패킷 버퍼 스파이크 감지', status: 'warning', desc: '허브 P2P 세션 큐 임계치 도달' },
                    { id: '3', time: '10:15:00', title: '원격 노드 동기화 가동', status: 'running', telemetryTag: 'SYNCLINK' }
                  ]}
                />
              </Card>

              <Card className="space-y-4" tacticalBrackets hudTag="FEEDBACK_OVERLAYS">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-[#F4F4F5]">10. Tactical Overlays (`Drawer` & `Skeleton`)</h3>
                    <p className="text-xs text-[#A1A1AA]">레이더 스캔 로더 및 슬라이드오버 패널</p>
                  </div>
                  <Badge variant="ranger">Drawer & Skeleton</Badge>
                </div>

                <div className="space-y-3 pt-2">
                  <Button
                    variant="tactical"
                    telemetryTag="DRAWER_TRIGGER"
                    showDiode={true}
                    onClick={() => setIsDrawerOpen(true)}
                  >
                    진단 드로어 패널 열기 (Open Drawer)
                  </Button>

                  <div className="pt-2 space-y-2">
                    <span className="text-[11px] font-mono text-[#A1A1AA] block">TACTICAL SCAN SKELETON PREVIEW:</span>
                    <Skeleton variant="gauge" height={36} telemetryTag="RADAR_SCAN" />
                    <Skeleton variant="line" height={16} />
                  </div>
                </div>

                <Drawer
                  isOpen={isDrawerOpen}
                  onClose={() => setIsDrawerOpen(false)}
                  title="Sentinel AIOps 원격 진단 노드"
                  telemetryTag="DRAWER_DIAG_01"
                >
                  <div className="space-y-3 text-xs text-[#E4E4E7] font-mono">
                    <div className="p-3 bg-[#18181B] rounded-xl border border-[#27272A]">
                      <span className="text-[#8A9A5B] font-bold">[SYSTEM STATUS]</span>
                      <p className="mt-1 text-[#A1A1AA]">원격 진단 노드가 정상 활성화되었습니다. 슬라이드오버 서피스에 YDS 코너 레티클과 텔레메트리 태그가 적용되었습니다.</p>
                    </div>
                    <Button variant="tactical" size="sm" onClick={() => setIsDrawerOpen(false)}>
                      닫기 (Esc)
                    </Button>
                  </div>
                </Drawer>
              </Card>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 5: ENTERPRISE PATTERNS (REAL-WORLD COMPOSITIONS)
           ============================================================ */}
        {activeTab === 'patterns' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="border-b border-black/[0.08] dark:border-white/[0.08] pb-6">
              <Badge variant="clean" pulse>
                PRODUCTION BLUEPRINTS
              </Badge>
              <h1 className="text-3xl font-extrabold tracking-[-0.03em] mt-2">
                Enterprise Interface Patterns
              </h1>
              <p className="text-sm text-[#524d49] dark:text-[#beb9b3] mt-1">
                YDS 토큰과 컴포넌트를 결합하여 구현한 실제 엔터프라이즈 제품 화면 레퍼런스입니다.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Pattern 1: Conversational AI RAG Assistant Card */}
              <Card
                variant="glass"
                tacticalBrackets
                hudTag="PATTERN 01 · AI COPILOT"
                className="lg:col-span-7 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-black/[0.07] dark:border-white/[0.07] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#005b4b] text-[#f6f1eb] flex items-center justify-center shadow-sm">
                      <Sparkles className="w-4 h-4 text-[#ffedcb]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold">Yoonikon Knowledge Copilot</h3>
                      <p className="text-[11px] text-[#6d6863] dark:text-[#88837d]">
                        Microsoft Teams & KakaoTalk 듀얼 채널 연동 규격
                      </p>
                    </div>
                  </div>
                  <Badge variant="clean" pulse>
                    GROUNDED
                  </Badge>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-black/[0.04] dark:bg-white/[0.04] text-[#100f0e] dark:text-[#f6f1eb] max-w-[85%]">
                    이번 분기 신규 인프라 보안 점검 기준과 배포 승인 절차를 요약해 줄래요?
                  </div>

                  <div className="p-4 rounded-2xl bg-[#005b4b]/[0.06] dark:bg-[#005b4b]/[0.16] border border-[#005b4b]/20 dark:border-[#3da591]/25 space-y-2.5 text-[#100f0e] dark:text-[#f6f1eb]">
                    <p className="font-semibold text-[#005b4b] dark:text-[#83cabd]">
                      네, 문의하신 배포 승인 및 보안 점검 핵심 절차를 알기 쉽게 정리해 드릴게요.
                    </p>
                    <p className="leading-relaxed text-[#373431] dark:text-[#d9d4cc]">
                      • 1단계: 모든 컨테이너 이미지는 배포 전 사내 취약점 스캔을 통과해야 해요.
                      <br />• 2단계: 프로덕션 반영 시 보안 담당자와 아키텍트의 2인 교차 승인이 필요해요.
                    </p>
                    <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.08] text-[11px] font-mono text-[#6d6863] dark:text-[#beb9b3]">
                      [관련 구절 발췌] &quot;정기 배포 및 긴급 패치 시 무중단 헬스체크 검증 후 트래픽을 전환합니다.&quot;
                    </div>
                  </div>
                </div>
              </Card>

              {/* Pattern 2: Executive Financial & Security Summary Card */}
              <Card
                variant="default"
                glow="gold"
                hudTag="PATTERN 02 · EXECUTIVE KPI"
                className="lg:col-span-5 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="gold">PORTFOLIO VALUATION</Badge>
                    <span className="font-mono text-xs text-[#6d6863] dark:text-[#88837d]">
                      Q4 2026 ACTUAL
                    </span>
                  </div>

                  <div>
                    <div className="text-xs text-[#6d6863] dark:text-[#beb9b3]">
                      Net Infrastructure Efficiency Index
                    </div>
                    <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight mt-1 text-[#100f0e] dark:text-[#f6f1eb]">
                      99.984<span className="text-lg text-[#005b4b] dark:text-[#83cabd]">%</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-[#f6f1eb] dark:bg-[#1a1a1d] border border-black/[0.06] dark:border-white/[0.06]">
                      <div className="text-[11px] text-[#6d6863] dark:text-[#88837d]">RAM Footprint</div>
                      <div className="text-base font-extrabold font-mono text-[#005b4b] dark:text-[#83cabd] mt-0.5">
                        134.2 MiB
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#f6f1eb] dark:bg-[#1a1a1d] border border-black/[0.06] dark:border-white/[0.06]">
                      <div className="text-[11px] text-[#6d6863] dark:text-[#88837d]">Query Latency</div>
                      <div className="text-base font-extrabold font-mono text-[#9b6c1f] dark:text-[#ffedcb] mt-0.5">
                        11.4 ms
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/[0.07] dark:border-white/[0.07] flex items-center justify-between">
                  <span className="text-xs text-[#6d6863] dark:text-[#88837d] flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#005b4b] dark:text-[#3da591]" />
                    Zero-Trust Verified
                  </span>
                  <Button size="sm" variant="primary" onClick={() => setIsModalOpen(true)}>
                    Inspect Audit Log
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        )}
      </main>

      {/* Interactive Command Palette Modal (Cmd+K) */}
      <Modal
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        title="YDS Quick Command & Token Jumper"
        subtitle="섹션 이동, 테마 전환, 핵심 컬러 HEX 복사를 키보드로 즉시 실행합니다."
        size="md"
      >
        <div className="space-y-4">
          <Input
            placeholder="이동할 탭이나 복사할 토큰을 검색하세요 (예: Pine Teal, Colors, Theme)..."
            value={commandQuery}
            onChange={(e) => setCommandQuery(e.target.value)}
            leftIcon={<Command className="w-4 h-4 text-[#005b4b] dark:text-[#3da591]" />}
            autoFocus
          />
          <div className="divide-y divide-black/[0.06] dark:divide-white/[0.06] max-h-72 overflow-y-auto">
            {filteredCommands.map((cmd, idx) => (
              <button
                key={idx}
                onClick={cmd.action}
                className="w-full py-3 px-3 flex items-center justify-between text-left hover:bg-[#005b4b]/[0.08] dark:hover:bg-white/[0.05] rounded-xl transition cursor-pointer"
              >
                <span className="text-xs font-semibold text-[#100f0e] dark:text-[#f6f1eb]">
                  {cmd.title}
                </span>
                <Badge variant="titanium">{cmd.category}</Badge>
              </button>
            ))}
          </div>
        </div>
      </Modal>

      {/* Component Demo Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Architectural Security & Token Audit"
        subtitle="YDS v2.5 Glassmorphic Modal Surface Specification"
        size="md"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(false)}>
              Dismiss
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                copyToClipboard('#005B4B', 'Audit Token Verified');
                setIsModalOpen(false);
              }}
            >
              Confirm & Copy Token
            </Button>
          </>
        }
      >
        <div className="space-y-4 text-xs leading-relaxed text-[#524d49] dark:text-[#beb9b3]">
          <p>
            현재 보고 계신 모달은 <strong className="text-[#100f0e] dark:text-[#f6f1eb]">Warm Ivory (#F6F1EB)</strong>와{' '}
            <strong className="text-[#100f0e] dark:text-[#f6f1eb]">Deep Obsidian (#100F0E)</strong> 서피스 위에서
            동작하며, 배경 블러(`backdrop-blur-md`)와 `ESC` 단축키 닫기를 기본 지원합니다.
          </p>
          <MetricGauge label="Token Compliance Score" value={100} status="nominal" />
        </div>
      </Modal>

      {/* Sleek Footer */}
      <footer className="relative z-10 border-t border-black/[0.07] dark:border-white/[0.07] mt-20 py-8 yds-glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6d6863] dark:text-[#88837d]">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#005b4b] dark:bg-[#3da591]" />
            <span className="font-semibold text-[#100f0e] dark:text-[#f6f1eb]">
              Yoonikon Design System (YDS v2.5)
            </span>
            <span>·</span>
            <span>Pine Teal (#005B4B) &amp; Champagne Gold (#FFEDCB) Edition</span>
          </div>
          <div className="font-mono text-[11px]">
            Press <kbd className="px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10">⌘K</kbd> anytime to open Quick Command Studio
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
