#!/usr/bin/env node
/**
 * Audit all 29 P0 single-entity & comparison pages (5 software comparisons +
 * 10 flagship clients + 14 remaining commercial brands) for >= 4,000 pure CJK chars.
 */
import fs from 'node:fs';
import path from 'node:path';

const targets = [
  // 5 Software Comparisons
  'docs/compare/clash-verge-rev-vs-flclash/index.md',
  'docs/compare/clash-vs-v2rayn/index.md',
  'docs/compare/shadowrocket-vs-stash-vs-surge/index.md',
  'docs/compare/mihomo-vs-sing-box/index.md',
  'docs/compare/self-developed-vs-third-party-clients/index.md',
  // 10 Flagship Clients
  'docs/software/clash-verge-rev/index.md',
  'docs/software/v2rayn/index.md',
  'docs/software/flclash/index.md',
  'docs/software/v2rayng/index.md',
  'docs/software/hiddify/index.md',
  'docs/software/shadowrocket/index.md',
  'docs/software/stash/index.md',
  'docs/software/quantumult-x/index.md',
  'docs/software/surge-ios/index.md',
  'docs/software/openclash/index.md',
  // 14 Commercial Brands (02-15)
  'docs/brands/twilight/index.md',
  'docs/brands/flycat/index.md',
  'docs/brands/breezenet/index.md',
  'docs/brands/dalaoyun/index.md',
  'docs/brands/xingdaomeng/index.md',
  'docs/brands/jilianyun/index.md',
  'docs/brands/speedworld/index.md',
  'docs/brands/invisible/index.md',
  'docs/brands/u1s1/index.md',
  'docs/brands/weitu/index.md',
  'docs/brands/guangnianti/index.md',
  'docs/brands/kuaili/index.md',
  'docs/brands/ermaoyun/index.md',
  'docs/brands/roxi/index.md',
];

const failures = [];
for (const rel of targets) {
  const full = path.join(process.cwd(), rel);
  if (!fs.existsSync(full)) {
    failures.push(`[MISSING] ${rel}`);
    continue;
  }
  const body = fs.readFileSync(full, 'utf8').replace(/^---[\s\S]*?---\n/, '');
  const cjk = (body.match(/[\u4e00-\u9fff]/g) || []).length;
  const total = body.replace(/\s+/g, '').length;
  const h2Count = (body.match(/^##\s+/gm) || []).length;
  const faqMatch = body.match(/^##\s+常见问题解答[\s\S]*$/m);
  const faqCount = faqMatch ? (faqMatch[0].match(/^###\s+/gm) || []).length : 0;

  const paras = body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p.length >= 45 && !p.startsWith('|') && !p.startsWith('#') && !p.startsWith('```') && !p.startsWith('<'));
  const seen = new Set();
  let dupP = 0;
  for (const p of paras) {
    if (seen.has(p)) dupP++;
    seen.add(p);
  }

  const ok = cjk >= 4000 && h2Count >= 6 && faqCount >= 6 && dupP === 0;
  console.log(`${(ok ? 'PASS' : 'FAIL').padEnd(5)} ${rel.padEnd(56)} CJK=${String(cjk).padStart(5)} Total=${String(total).padStart(5)} H2=${h2Count} FAQ=${faqCount} DupP=${dupP}`);
  if (!ok) failures.push(`${rel}: CJK=${cjk} (>=4000), H2=${h2Count} (>=6), FAQ=${faqCount} (>=6), DupP=${dupP}`);
}

if (failures.length > 0) {
  console.error('\nP0 entity audit failures:', failures);
  process.exit(1);
}
console.log(`\nPASS: All ${targets.length} P0 single-entity & comparison pages passed.`);
