#!/usr/bin/env node
import { YDS_CATALOG } from './catalog.js';

/**
 * Official Yoonikon Design System (YDS) Model Context Protocol (MCP) Server
 * Standard JSON-RPC 2.0 over Stdio
 */

const TOOLS = [
  {
    name: "yds_list_components",
    description: "윤이콘 디자인 시스템(YDS)에 등록된 모든 UI 컴포넌트 목록과 카테고리(Core UI, Dashboard Suite, Surface, Form)를 조회합니다.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "선택적 카테고리 필터 ('Core UI' | 'Dashboard Suite' | 'Surface & Layout' | 'Developer Suite' | 'Form & Input')"
        }
      }
    }
  },
  {
    name: "yds_get_component_spec",
    description: "특정 YDS 컴포넌트의 상세 Props 인터페이스, TypeScript 타입, 속성 설명 및 레인저 그린(Ranger Green) 테마 JSX 예제 코드를 가져옵니다.",
    inputSchema: {
      type: "object",
      properties: {
        componentName: {
          type: "string",
          description: "조회할 컴포넌트 이름 (예: Button, Badge, Card, MetricGauge, TerminalViewer, Input, ThemeToggle)"
        }
      },
      required: ["componentName"]
    }
  },
  {
    name: "yds_search_components",
    description: "자연어 의도(예: '서버 에러 실시간 로그', 'CPU 부하율 게이지', '태그 뱃지', '테마 토글')에 따라 가장 적합한 YDS 컴포넌트와 사용법을 추천합니다.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "구현하고자 하는 UI 기능 또는 화면에 대한 자연어 설명"
        }
      },
      required: ["query"]
    }
  },
  {
    name: "yds_get_tokens",
    description: "윤이콘 디자인 시스템의 공식 레인저 그린(#6b7f42, #556832, #8a9a5b), 매트 티타늄 옵시디언(#0f1113), 샌드 골드(#dda15e), Pretendard/JetBrains Mono 폰트 토큰을 조회합니다.",
    inputSchema: {
      type: "object",
      properties: {}
    }
  }
];

function handleToolCall(name, args) {
  switch (name) {
    case "yds_list_components": {
      const category = args?.category;
      let list = Object.entries(YDS_CATALOG.components).map(([compName, data]) => ({
        name: compName,
        category: data.category,
        description: data.description
      }));
      if (category) {
        list = list.filter(c => c.category.toLowerCase().includes(category.toLowerCase()));
      }
      return {
        total: list.length,
        components: list
      };
    }

    case "yds_get_component_spec": {
      const comp = YDS_CATALOG.components[args.componentName];
      if (!comp) {
        return {
          error: `컴포넌트 '${args.componentName}'을(를) 찾을 수 없습니다. yds_list_components를 통해 사용 가능한 컴포넌트 목록을 확인하세요.`
        };
      }
      return {
        name: args.componentName,
        ...comp
      };
    }

    case "yds_search_components": {
      const query = (args?.query || '').toLowerCase();
      const matched = [];

      for (const [compName, data] of Object.entries(YDS_CATALOG.components)) {
        let score = 0;
        if (compName.toLowerCase().includes(query)) score += 10;
        if (data.description.toLowerCase().includes(query)) score += 5;
        if (data.category.toLowerCase().includes(query)) score += 3;

        if (score > 0) {
          matched.push({
            name: compName,
            category: data.category,
            description: data.description,
            score
          });
        }
      }

      matched.sort((a, b) => b.score - a.score);

      return {
        query: args?.query,
        count: matched.length,
        results: matched.length > 0 ? matched : Object.keys(YDS_CATALOG.components).slice(0, 4)
      };
    }

    case "yds_get_tokens": {
      return YDS_CATALOG.tokens;
    }

    default:
      throw new Error(`알 수 없는 도구: ${name}`);
  }
}

// JSON-RPC stdio protocol loop
let buffer = '';

process.stdin.on('data', (chunk) => {
  buffer += chunk.toString('utf8');

  while (true) {
    const newlineIndex = buffer.indexOf('\n');
    if (newlineIndex === -1) break;

    const line = buffer.slice(0, newlineIndex).trim();
    buffer = buffer.slice(newlineIndex + 1);

    if (!line) continue;

    try {
      const request = JSON.parse(line);
      const response = handleJsonRpc(request);
      if (response) {
        process.stdout.write(JSON.stringify(response) + '\n');
      }
    } catch (e) {
      // JSON parse error
    }
  }
});

function handleJsonRpc(req) {
  const { id, method, params } = req;

  if (method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: {
          tools: {}
        },
        serverInfo: {
          name: 'yoonikon-design-system-mcp',
          version: '1.0.0'
        }
      }
    };
  }

  if (method === 'notifications/initialized') {
    return null;
  }

  if (method === 'tools/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        tools: TOOLS
      }
    };
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    const toolArgs = params?.arguments || {};

    try {
      const result = handleToolCall(toolName, toolArgs);
      return {
        jsonrpc: '2.0',
        id,
        result: {
          content: [
            {
              type: 'text',
              text: JSON.stringify(result, null, 2)
            }
          ]
        }
      };
    } catch (err) {
      return {
        jsonrpc: '2.0',
        id,
        error: {
          code: -32603,
          message: err.message
        }
      };
    }
  }

  return {
    jsonrpc: '2.0',
    id,
    error: {
      code: -32601,
      message: `Method not found: ${method}`
    }
  };
}
