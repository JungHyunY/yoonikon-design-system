#!/usr/bin/env node
/**
 * YDS Mechanical UI Linter (Zero-Dependency)
 * Scans .tsx/.jsx/.html/.css files for Unslop violations, banned jargon, and arbitrary spacing.
 * Usage: node scripts/lint-ui.mjs [targetPath]
 */
import fs from 'fs';
import path from 'path';

const targetArg = process.argv[2] || '.';
const targetPath = path.resolve(process.cwd(), targetArg);

const IGNORE_DIRS = new Set(['node_modules', '.git', 'dist', 'dist-portal', 'build', '.next']);
const TARGET_EXTS = new Set(['.tsx', '.jsx', '.html', '.css']);

const RULES = [
  {
    id: 'yds/no-slop-colors',
    severity: 'error',
    pattern: /\b(?:bg|from|via|to|text|border)-(?:purple|fuchsia|pink)-(?:[1-9]00)\b/,
    message: 'Avoid purple/pink AI-slop gradients; use Pine Teal (#005B4B), Warm Ivory (#F6F1EB), or Warm Stone.'
  },
  {
    id: 'yds/no-banned-jargon',
    severity: 'error',
    pattern: /\b(?:tactical|hud-brackets)\b/i,
    message: 'Banned jargon detected (Tactical / hud-brackets). Use clean functional labels and .yds-brackets.'
  },
  {
    id: 'yds/no-decorative-emoji',
    severity: 'warn',
    pattern: /[✨🚀🔥💥🛸👾]/u,
    message: 'Avoid decorative emojis in UI chrome; use 14-16px Lucide icons.'
  },
  {
    id: 'yds/no-arbitrary-spacing',
    severity: 'warn',
    pattern: /\b(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|gap)-\[(?!0px|1px|2px|4px|8px|12px|16px|20px|24px|32px)\d+px\]/,
    message: 'Arbitrary pixel spacing breaks the 4/8/12/16/24px YDS grid scale.'
  }
];

function collectFiles(entry) {
  const st = fs.statSync(entry);
  if (st.isFile()) return TARGET_EXTS.has(path.extname(entry)) ? [entry] : [];
  const results = [];
  for (const name of fs.readdirSync(entry)) {
    if (IGNORE_DIRS.has(name)) continue;
    const full = path.join(entry, name);
    const childStat = fs.statSync(full);
    if (childStat.isDirectory()) results.push(...collectFiles(full));
    else if (TARGET_EXTS.has(path.extname(full))) results.push(full);
  }
  return results;
}

if (!fs.existsSync(targetPath)) {
  console.error(`❌ Target path not found: ${targetPath}`);
  process.exit(1);
}

const files = collectFiles(targetPath);
let errorCount = 0;
let warnCount = 0;

for (const file of files) {
  const lines = fs.readFileSync(file, 'utf-8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (line.includes('yds-lint-disable')) return;
    for (const rule of RULES) {
      if (rule.pattern.test(line)) {
        const rel = path.relative(process.cwd(), file);
        const tag = rule.severity === 'error' ? 'ERROR' : 'WARN ';
        console.log(`${tag} ${rel}:${idx + 1} [${rule.id}] ${rule.message}`);
        if (rule.severity === 'error') errorCount++;
        else warnCount++;
      }
    }
  });
}

if (errorCount > 0) {
  console.error(`\n❌ YDS UI Lint FAILED: ${errorCount} error(s), ${warnCount} warning(s) across ${files.length} file(s).`);
  process.exit(1);
}

console.log(`✅ YDS UI Lint PASSED: 0 errors, ${warnCount} warning(s) across ${files.length} file(s).`);
