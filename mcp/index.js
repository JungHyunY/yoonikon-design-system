import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { YDS_CATALOG } from "./catalog.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Yoonikon Design System (YDS) Model Context Protocol (MCP) Server 2.0
 * Astryx-inspired Agent-Ready Architecture
 * Provides real-time component schemas, design tokens, template generation, and unslop validation for AI Agents.
 */

const TOOLS = [
  {
    name: "yds_get_components",
    description: "YDS에 등록된 모든 UI 컴포넌트 목록과 카테고리(Core UI, Enterprise UI, Layout, Data Display, Feedback)를 조회합니다.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "필터링할 카테고리 ('All', 'Core UI', 'Enterprise UI', 'Layout Primitives', 'Data Display', 'Feedback & Overlays')",
          default: "All"
        }
      }
    }
  },
  {
    name: "yds_get_component_schema",
    description: "특정 YDS 컴포넌트의 Props, 지원 Variant, TypeScript 타입, 텔레메트리 규격 및 모범 코드 예시를 상세 조회합니다.",
    inputSchema: {
      type: "object",
      properties: {
        componentName: {
          type: "string",
          description: "조회할 컴포넌트명 (예: Button, Card, MetricGauge, SplitPane, DataTable, Timeline, Drawer, Skeleton)"
        }
      },
      required: ["componentName"]
    }
  },
  {
    name: "yds_get_tokens",
    description: "YDS 공식 디자인 토큰(Pine Teal #005B4B, Warm Ivory #F6F1EB, Deep Obsidian #100F0E, Warm Gold #FFEDCB, 타이포그래피)을 반환합니다.",
    inputSchema: {
      type: "object",
      properties: {
        theme: {
          type: "string",
          description: "조회할 테마 ('light' | 'dark')",
          default: "light"
        }
      }
    }
  },
  {
    name: "yds_generate_template",
    description: "윤이콘 스위트(Hub, Sentinel, SyncLink, RAG)에 즉시 적용 가능한 표준 엔터프라이즈 화면 레이아웃 템플릿 JSX 코드를 생성합니다.",
    inputSchema: {
      type: "object",
      properties: {
        templateType: {
          type: "string",
          enum: ["ops_dashboard", "telemetry_split_monitor", "incident_timeline", "drawer_config"],
          description: "생성할 템플릿 종류"
        },
        title: {
          type: "string",
          description: "화면 타이틀"
        }
      },
      required: ["templateType"]
    }
  },
  {
    name: "yds_validate_markup",
    description: "작성된 JSX/HTML 코드가 YDS 코어 규격(Unslop, Pine Teal 팔레트, 금지 용어 배제, 컴포넌트 우선)에 부합하는지 검증합니다.",
    inputSchema: {
      type: "object",
      properties: {
        codeSnippet: {
          type: "string",
          description: "검증할 React JSX 코드 스니펫"
        }
      },
      required: ["codeSnippet"]
    }
  },
  {
    name: "yds_get_design_md",
    description: "YDS 공식 DESIGN.md(토큰, 타이포, 모바일 규격, Unslop 규칙 단일 진실 원천) 전문을 반환합니다.",
    inputSchema: {
      type: "object",
      properties: {}
    }
  }
];

export async function handleToolCall(name, args) {
  switch (name) {
    case "yds_get_components": {
      const cat = args.category || "All";
      const entries = Object.entries(YDS_CATALOG.components);
      const filtered = cat === "All" ? entries : entries.filter(([_, c]) => c.category === cat);
      return {
        total: filtered.length,
        components: filtered.map(([k, v]) => ({
          name: k,
          category: v.category,
          description: v.description,
          swizzleSupported: true
        }))
      };
    }

    case "yds_get_component_schema": {
      const comp = YDS_CATALOG.components[args.componentName];
      if (!comp) {
        return {
          error: `컴포넌트 '${args.componentName}'를 찾을 수 없습니다. yds_get_components 도구로 전체 목록을 확인하세요.`
        };
      }
      return {
        name: args.componentName,
        ...comp,
        importStatement: `import { ${args.componentName} } from '@yoonikon/design-system';`
      };
    }

    case "yds_get_tokens": {
      return {
        theme: args.theme || "light",
        brandName: YDS_CATALOG.brandName,
        palette: YDS_CATALOG.tokens.palette,
        colors: YDS_CATALOG.tokens.colors,
        typography: YDS_CATALOG.tokens.typography
      };
    }

    case "yds_generate_template": {
      const { templateType, title = "AIOPS_MONITOR_NODE_01" } = args;
      if (templateType === "telemetry_split_monitor") {
        return {
          templateType,
          jsx: `import React, { useState } from 'react';
import { Card, MetricGauge, SplitPane, Badge, Button, TerminalViewer } from '@yoonikon/design-system';

export default function TelemetrySplitMonitor() {
  const [load, setLoad] = useState(68);

  return (
    <div className="h-screen w-full bg-[#0F1113] text-[#F4F4F5] p-4 flex flex-col gap-3 font-sans">
      <header className="flex items-center justify-between border-b border-[#27272A] pb-3">
        <div className="flex items-center gap-2">
          <Badge variant="ranger" showDiode={true}>SYS_ACTIVE</Badge>
          <h1 className="text-lg font-black tracking-wide font-mono">${title}</h1>
        </div>
        <Button variant="dark" telemetryTag="SYNC" size="sm">TELEMETRY_REFRESH</Button>
      </header>

      <div className="flex-1 min-h-0">
        <SplitPane
          direction="horizontal"
          initialRatio={0.5}
          leftPane={
            <Card variant="elevated" showReticles={true} telemetryTag="METRICS" title="하드웨어 원격 지표">
              <div className="space-y-4 pt-2">
                <MetricGauge value={load} max={100} label="CORE CLUSTER LOAD" unit="%" segments={16} variant="dark" />
                <MetricGauge value={42} max={100} label="MEMORY CONSUMPTION" unit="%" segments={16} variant="dark" />
              </div>
            </Card>
          }
          rightPane={
            <Card variant="elevated" showReticles={true} telemetryTag="TERMINAL" title="실시간 로그 스트림">
              <TerminalViewer title="AIOPS_DAEMON_STREAM" maxLines={50} className="h-64" />
            </Card>
          }
        />
      </div>
    </div>
  );
}`
        };
      }

      return {
        templateType,
        jsx: `// YDS 표준 템플릿: ${templateType}
import React from 'react';
import { Card, Button, Badge } from '@yoonikon/design-system';

export default function OpsDashboard() {
  return (
    <Card variant="elevated" showReticles={true} telemetryTag="NODE_01" title="${title}">
      <p className="text-sm text-zinc-400">YDS 에이전트 템플릿이 정상 로드되었습니다.</p>
    </Card>
  );
}`
      };
    }

    case "yds_validate_markup": {
      const code = args.codeSnippet || "";
      const warnings = [];
      const suggestions = [];

      if (code.includes("bg-purple") || code.includes("bg-pink") || code.includes("from-purple")) {
        warnings.push("Unslop 규격 위반: 보라/핑크 그라디언트 대신 Pine Teal(#005B4B), Warm Ivory(#F6F1EB), Deep Obsidian(#100F0E)을 사용하세요.");
      }
      if (/\b(tactical|hud-brackets|telemetry)\b/i.test(code)) {
        warnings.push("금지 용어 감지: Tactical / HUD / TELEMETRY 문구 대신 명확한 기능 레이블과 .yds-brackets를 사용하세요.");
      }
      if (/<(input|select|button)\b/i.test(code) && !code.includes("@yoonikon/design-system")) {
        suggestions.push("React 환경이라면 @yoonikon/design-system의 Button/Input/Select 컴포넌트를 우선 사용하세요.");
      }

      return {
        isValid: warnings.length === 0,
        score: Math.max(0, 100 - warnings.length * 25 - suggestions.length * 10),
        warnings,
        suggestions
      };
    }

    case "yds_get_design_md": {
      const designPath = path.resolve(__dirname, "..", "DESIGN.md");
      if (!fs.existsSync(designPath)) {
        return { error: "DESIGN.md 파일을 찾을 수 없습니다." };
      }
      return {
        file: "DESIGN.md",
        content: fs.readFileSync(designPath, "utf-8")
      };
    }

    default:
      return { error: `알 수 없는 도구 호출: ${name}` };
  }
}

// Standard JSON-RPC 2.0 over Stdio MCP Server
function sendResponse(id, error, result) {
  const res = { jsonrpc: "2.0", id };
  if (error) res.error = error;
  else res.result = result;
  process.stdout.write(JSON.stringify(res) + "\n");
}

async function handleRpc(req) {
  const { id, method, params } = req;
  if (method === "initialize") {
    sendResponse(id, null, {
      protocolVersion: "2024-11-05",
      capabilities: { tools: {} },
      serverInfo: { name: "yds-mcp-server", version: "2.1.0" }
    });
  } else if (method === "notifications/initialized") {
    return;
  } else if (method === "tools/list") {
    sendResponse(id, null, { tools: TOOLS });
  } else if (method === "tools/call") {
    const { name, arguments: args = {} } = params || {};
    try {
      const result = await handleToolCall(name, args);
      sendResponse(id, null, {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }]
      });
    } catch (err) {
      sendResponse(id, { code: -32603, message: err.message }, null);
    }
  } else if (id !== undefined) {
    sendResponse(id, { code: -32601, message: "Method not found" }, null);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let buffer = "";
  process.stdin.setEncoding("utf-8");
  process.stdin.on("data", (chunk) => {
    buffer += chunk;
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";
    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        handleRpc(JSON.parse(line));
      } catch {
        sendResponse(null, { code: -32700, message: "Parse error" }, null);
      }
    }
  });
}
