#!/usr/bin/env node
/**
 * Audit all 37 primary & secondary navigation pillar pages for 10,000-character depth,
 * structural quality, FAQ count, and zero duplicate boilerplate paragraphs.
 */
import fs from 'node:fs';
import path from 'node:path';

const pillars = [
  { wave: 1, route: '/software/', file: 'docs/software/index.md' },
  { wave: 1, route: '/software/windows/', file: 'docs/software/windows/index.md' },
  { wave: 1, route: '/software/macos/', file: 'docs/software/macos/index.md' },
  { wave: 1, route: '/software/linux/', file: 'docs/software/linux/index.md' },
  { wave: 1, route: '/software/android/', file: 'docs/software/android/index.md' },
  { wave: 1, route: '/software/ios/', file: 'docs/software/ios/index.md' },
  { wave: 1, route: '/software/openwrt/', file: 'docs/software/openwrt/index.md' },
  { wave: 1, route: '/download/', file: 'docs/download/index.md' },
  { wave: 1, route: '/releases/', file: 'docs/releases/index.md' },
  { wave: 1, route: '/compatibility/', file: 'docs/compatibility/index.md' },
  { wave: 1, route: '/vpn/', file: 'docs/vpn/index.md' },
  { wave: 1, route: '/vpn/platform-guide/', file: 'docs/vpn/platform-guide/index.md' },
  { wave: 1, route: '/compare/software/', file: 'docs/compare/software/index.md' },
  { wave: 1, route: '/compare/', file: 'docs/compare/index.md' },
  { wave: 1, route: '/guides/', file: 'docs/guides/index.md' },
  { wave: 1, route: '/guides/clash-verge-rev-setup/', file: 'docs/guides/clash-verge-rev-setup/index.md' },
  { wave: 1, route: '/guides/clash-verge-rev-system-proxy-tun/', file: 'docs/guides/clash-verge-rev-system-proxy-tun/index.md' },
  { wave: 1, route: '/guides/shadowrocket-setup/', file: 'docs/guides/shadowrocket-setup/index.md' },
  { wave: 1, route: '/guides/backup-upgrade-uninstall-recovery/', file: 'docs/guides/backup-upgrade-uninstall-recovery/index.md' },

  { wave: 2, route: '/diagnostics/', file: 'docs/diagnostics/index.md' },
  { wave: 2, route: '/diagnostics/install-and-launch-failures/', file: 'docs/diagnostics/install-and-launch-failures/index.md' },
  { wave: 2, route: '/diagnostics/subscription-import-update-errors/', file: 'docs/diagnostics/subscription-import-update-errors/index.md' },
  { wave: 2, route: '/diagnostics/tun-and-system-proxy-conflicts/', file: 'docs/diagnostics/tun-and-system-proxy-conflicts/index.md' },
  { wave: 2, route: '/diagnostics/post-exit-network-recovery/', file: 'docs/diagnostics/post-exit-network-recovery/index.md' },
  { wave: 2, route: '/recommend/', file: 'docs/recommend/index.md' },
  { wave: 2, route: '/brands/guangsuyun/', file: 'docs/brands/guangsuyun/index.md' },
  { wave: 2, route: '/brands/', file: 'docs/brands/index.md' },
  { wave: 2, route: '/pricing/', file: 'docs/pricing/index.md' },
  { wave: 2, route: '/ranking/', file: 'docs/ranking/index.md' },
  { wave: 2, route: '/offers/', file: 'docs/offers/index.md' },
  { wave: 2, route: '/network/', file: 'docs/network/index.md' },
  { wave: 2, route: '/benchmark/', file: 'docs/benchmark/index.md' },
  { wave: 2, route: '/evidence/', file: 'docs/evidence/index.md' },
  { wave: 2, route: '/tools/', file: 'docs/tools/index.md' },
  { wave: 2, route: '/ai/', file: 'docs/ai/index.md' },
  { wave: 2, route: '/ai/short-drama/', file: 'docs/ai/short-drama/index.md' },
  { wave: 2, route: '/resources/', file: 'docs/resources/index.md' },
];

const waveArgIdx = process.argv.indexOf('--wave');
const targetWave = waveArgIdx !== -1 ? parseInt(process.argv[waveArgIdx + 1], 10) : null;
const targets = targetWave ? pillars.filter((p) => p.wave === targetWave) : pillars;

const failures = [];

for (const item of targets) {
  const full = path.join(process.cwd(), item.file);
  if (!fs.existsSync(full)) {
    failures.push(`[MISSING] ${item.file}`);
    continue;
  }
  const raw = fs.readFileSync(full, 'utf8');
  const body = raw.replace(/^---[\s\S]*?---\n/, '');
  const cjkChars = (body.match(/[\u4e00-\u9fff]/g) || []).length;
  const totalReadable = body.replace(/\s+/g, '').length;
  const h2Matches = Array.from(body.matchAll(/^##\s+(.+)$/gm)).map((m) => m[1].trim());
  const faqSection = body.match(/^##\s+常见问题解答[\s\S]*$/m);
  const faqH3Count = faqSection ? (faqSection[0].match(/^###\s+/gm) || []).length : 0;

  // Check duplicate long paragraphs
  const paras = body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p.length >= 45 && !p.startsWith('|') && !p.startsWith('#') && !p.startsWith('```') && !p.startsWith('<'));
  const seenPara = new Set();
  let dupParas = 0;
  for (const p of paras) {
    if (seenPara.has(p)) dupParas++;
    seenPara.add(p);
  }

  const meetsLength = cjkChars >= 8000 || totalReadable >= 10000;
  const status = meetsLength && h2Matches.length >= 6 && faqH3Count >= 6 && dupParas === 0 ? 'PASS' : 'FAIL';
  console.log(
    `${status.padEnd(5)} ${item.route.padEnd(46)} CJK=${String(cjkChars).padStart(5)} Total=${String(totalReadable).padStart(6)} H2=${String(h2Matches.length).padStart(2)} FAQ=${String(faqH3Count).padStart(2)} DupP=${dupParas}`,
  );
  if (status === 'FAIL') {
    failures.push(
      `${item.route}: CJK=${cjkChars} (need >=8000 or Total>=10000), H2=${h2Matches.length} (>=6), FAQ=${faqH3Count} (>=6), DupP=${dupParas}`,
    );
  }
}

if (failures.length > 0) {
  console.error('\nPillar depth audit failures:');
  failures.forEach((f) => console.error(' -', f));
  process.exit(1);
}
console.log(`\nPASS: All ${targets.length} pillar pages passed 10,000-character depth & structure audit.`);
