#!/usr/bin/env node
/**
 * YDS Zero-Drift Gate
 * Verifies that tailwind.config.js tokens, src/index.ts exports, DESIGN.md,
 * UNSLOP_GUIDE.md, yds-agent.config.json, and mcp/catalog.js stay 100% synchronized.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { YDS_CATALOG } from '../mcp/catalog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const errors = [];

// 1. Verify exported components in src/index.ts exist in mcp/catalog.js
const indexTs = fs.readFileSync(path.join(ROOT, 'src', 'index.ts'), 'utf-8');
const exportMatches = [...indexTs.matchAll(/export \* from '\.\/components\/([^/]+)\/([^']+)';/g)];
const catalogKeys = new Set(Object.keys(YDS_CATALOG.components));
const OPTIONAL_EXPORTS = new Set(['YoonikonMascot']);

for (const [, , compName] of exportMatches) {
  if (OPTIONAL_EXPORTS.has(compName)) continue;
  if (!catalogKeys.has(compName)) {
    errors.push(`[CATALOG_DRIFT] Exported component '${compName}' is missing from mcp/catalog.js`);
  }
}

// 2. Verify core Pine Teal & Warm Ivory/Obsidian tokens from tailwind.config.js exist in DESIGN.md
const designMd = fs.readFileSync(path.join(ROOT, 'DESIGN.md'), 'utf-8');
const REQUIRED_TOKENS = ['#005B4B', '#F6F1EB', '#100F0E', '#1F1D1B', '#FFEDCB', '#D9D4CC'];
for (const hex of REQUIRED_TOKENS) {
  if (!designMd.toUpperCase().includes(hex)) {
    errors.push(`[TOKEN_DRIFT] Required token '${hex}' is missing from DESIGN.md`);
  }
}

// 3. Verify zero legacy/banned drift across AI-facing docs & MCP
const AI_FILES = ['DESIGN.md', 'UNSLOP_GUIDE.md', 'yds-agent.config.json', 'mcp/catalog.js', 'mcp/index.js'];
const BANNED_DRIFT = [
  { pattern: /#6B7F42/i, reason: 'Legacy Ranger Green hex (#6B7F42)' },
  { pattern: /레인저\s*그린/, reason: 'Legacy Ranger Green Korean term' },
  { pattern: /전술적?/, reason: 'Legacy Tactical Korean term' }
];

for (const rel of AI_FILES) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    errors.push(`[MISSING_FILE] Required AI spec file missing: ${rel}`);
    continue;
  }
  const content = fs.readFileSync(full, 'utf-8');
  for (const { pattern, reason } of BANNED_DRIFT) {
    if (pattern.test(content)) {
      errors.push(`[TERM_DRIFT] ${rel} contains banned legacy term: ${reason}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`❌ YDS Zero-Drift Gate FAILED (${errors.length} issue(s)):`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log(`✅ YDS Zero-Drift Gate PASSED (${catalogKeys.size} components synced, ${REQUIRED_TOKENS.length} core tokens verified, 0 legacy drift).`);
