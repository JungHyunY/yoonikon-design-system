#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const command = args[0] || 'help';

console.log(`\n🛡️  Yoonikon Design System (YDS) CLI v2.1.0 [Astryx-Ready]\n`);

switch (command) {
  case 'init':
    handleInit();
    break;
  case 'swizzle':
    handleSwizzle(args[1]);
    break;
  case 'agent-init':
    handleAgentInit();
    break;
  case 'list':
    handleList();
    break;
  case 'mcp':
    handleMcp();
    break;
  case 'help':
  default:
    printHelp();
    break;
}

function printHelp() {
  console.log(`사용법:
  npx yds <command> [options]

명령어 목록:
  yds init            현재 프로젝트에 YDS Tailwind 설정 및 테마 CSS 초기화
  yds swizzle <name>  YDS 컴포넌트 원본 소스 코드를 로컬 프로젝트로 안전 추출(Eject)
  yds agent-init      Cursor, Claude, Gemini용 AI 에이전트 전용 행동 지침 규칙 자동 주입
  yds list            사용 및 Swizzle 가능한 YDS 전체 컴포넌트 목록 출력
  yds mcp             AI 어시스턴트용 YDS MCP 서버 기동
  yds help            도움말 출력
`);
}

function handleList() {
  const compDir = path.join(ROOT_DIR, 'src', 'components');
  if (!fs.existsSync(compDir)) {
    console.error('컴포넌트 디렉터리를 찾을 수 없습니다.');
    return;
  }
  const comps = fs.readdirSync(compDir, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  console.log(`📦 사용 및 Swizzle 가능한 YDS 컴포넌트 (${comps.length}개):`);
  comps.forEach(c => {
    console.log(`  - ${c.padEnd(16)} (npx yds swizzle ${c})`);
  });
  console.log(`\n팁: 컴포넌트를 직접 커스텀하려면 'npx yds swizzle <컴포넌트명>'을 실행하세요.`);
}

function handleSwizzle(compName) {
  if (!compName) {
    console.error('오류: 추출할 컴포넌트 이름을 지정하세요. 예: npx yds swizzle Card');
    return;
  }

  const srcCompDir = path.join(ROOT_DIR, 'src', 'components', compName);
  if (!fs.existsSync(srcCompDir)) {
    console.error(`오류: 컴포넌트 '${compName}'이 YDS에 존재하지 않습니다. 'npx yds list'로 확인하세요.`);
    return;
  }

  const targetDir = path.join(process.cwd(), 'src', 'components', 'yds', compName);
  fs.mkdirSync(targetDir, { recursive: true });

  const files = fs.readdirSync(srcCompDir);
  files.forEach(file => {
    const srcFile = path.join(srcCompDir, file);
    const destFile = path.join(targetDir, file);
    fs.copyFileSync(srcFile, destFile);
  });

  console.log(`✅ [SWIZZLE 성공] '${compName}' 소스 코드가 안전하게 추출되었습니다:`);
  console.log(`   📂 대상 경로: ${path.relative(process.cwd(), targetDir)}`);
  console.log(`   💡 이제 패키지 대신 로컬 컴포넌트에서 자유롭게 수정하고 소유할 수 있습니다.`);
}

function handleAgentInit() {
  const cwd = process.cwd();
  console.log(`🤖 AI 에이전트 규칙 주입 중... (Target: ${cwd})`);

  // 1. .cursor/rules/yds.mdc
  const cursorDir = path.join(cwd, '.cursor', 'rules');
  fs.mkdirSync(cursorDir, { recursive: true });
  const cursorRule = `---
description: Yoonikon Design System (YDS) UI Component & Tactical HUD Rules
globs: **/*.{tsx,jsx,ts,js,html}
---
# YDS Tactical HUD Engineering Rules
1. ALWAYS import UI components from '@yoonikon/design-system' (Card, Button, MetricGauge, SplitPane, DataTable, Timeline, Drawer, Badge).
2. NEVER use raw <div> wrappers for structured content. Use <Card variant="tactical-hud" telemetryTag="...">.
3. Primary brand color is Ranger Green (#6B7F42) and base background is Matte Obsidian (#0F1113).
4. Strictly follow the 9-Pass Unslop standard: No cyber-purple gradients, no neon glow emojis.
5. All numeric telemetry metrics and logs MUST use font-mono tabular-nums.
`;
  fs.writeFileSync(path.join(cursorDir, 'yds.mdc'), cursorRule, 'utf-8');
  console.log(`   ✔ .cursor/rules/yds.mdc 생성 완료`);

  // 2. .gemini/GEMINI.md
  const geminiDir = path.join(cwd, '.gemini');
  fs.mkdirSync(geminiDir, { recursive: true });
  const geminiRule = `# Yoonikon Design System (YDS) Rules for Gemini Agent
- Always prioritize YDS components (<Card>, <Button>, <SplitPane>, <DataTable>, <Timeline>, <MetricGauge>).
- Apply telemetryTag to critical components for AIOps monitoring identity.
- Use Ranger Green (#6B7F42) and Matte Obsidian (#0F1113).
`;
  fs.writeFileSync(path.join(geminiDir, 'GEMINI.md'), geminiRule, 'utf-8');
  console.log(`   ✔ .gemini/GEMINI.md 생성 완료`);

  // 3. .claude/CLAUDE.md
  const claudeDir = path.join(cwd, '.claude');
  fs.mkdirSync(claudeDir, { recursive: true });
  fs.writeFileSync(path.join(claudeDir, 'CLAUDE.md'), geminiRule, 'utf-8');
  console.log(`   ✔ .claude/CLAUDE.md 생성 완료`);

  console.log(`\n🎉 모든 AI 코딩 에이전트(Cursor, Gemini, Claude)에 YDS 규칙 주입이 완료되었습니다!`);
}

function handleInit() {
  const cwd = process.cwd();
  console.log(`⚙️  YDS 프로젝트 설정 초기화 중...`);

  // Copy yds-agent.config.json if not present
  const srcConfig = path.join(ROOT_DIR, 'yds-agent.config.json');
  const destConfig = path.join(cwd, 'yds-agent.config.json');
  if (fs.existsSync(srcConfig)) {
    fs.copyFileSync(srcConfig, destConfig);
    console.log(`   ✔ yds-agent.config.json 배포 완료`);
  }

  // Run agent-init as part of init
  handleAgentInit();

  console.log(`\n🚀 YDS 초기화 완료! 이제 '@yoonikon/design-system'을 프로젝트에서 바로 사용할 수 있습니다.`);
}

function handleMcp() {
  const mcpScript = path.join(ROOT_DIR, 'mcp', 'index.js');
  console.log(`🛰️ YDS Model Context Protocol (MCP) 서버를 기동합니다...`);
  console.log(`   경로: ${mcpScript}`);
  import(mcpScript);
}
