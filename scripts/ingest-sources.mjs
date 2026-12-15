#!/usr/bin/env node
/**
 * Ingest all 9 desktop knowledge archives into normalized JSON files under data/.
 * Usage:
 *   node scripts/ingest-sources.mjs --brand-dir "<dir>"
 * Or via env BRAND_SOURCE_DIR. Zero hardcoded machine-local paths are stored.
 */
import fs from 'node:fs';
import path from 'node:path';

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith('--') && i + 1 < argv.length) {
      args[argv[i].slice(2)] = argv[i + 1];
      i++;
    }
  }
  return args;
}

const args = parseArgs(process.argv);
const brandDir = args['brand-dir'] || process.env.BRAND_SOURCE_DIR;
if (!brandDir || !fs.existsSync(brandDir)) {
  console.error('Missing --brand-dir or BRAND_SOURCE_DIR pointing to valid source folder.');
  process.exit(1);
}

const repoRoot = process.cwd();
const dataDir = path.join(repoRoot, 'data');
fs.mkdirSync(dataDir, { recursive: true });

function findSourceFile(dir, matchers) {
  const files = fs.readdirSync(dir);
  for (const m of matchers) {
    const found = files.find((f) => f.includes(m) && f.endsWith('.txt'));
    if (found) return path.join(dir, found);
  }
  return null;
}

const sourceFiles = {
  charts: findSourceFile(brandDir, ['机场品牌图表样式']),
  matrix: findSourceFile(brandDir, ['通用全站内容矩阵生产系统']),
  clients: findSourceFile(brandDir, ['通用机场代理客户端大全']),
  resources: findSourceFile(brandDir, ['通用免费资源分享大全']),
  aiTools: findSourceFile(brandDir, ['通用AI工具大全']),
  brands: findSourceFile(brandDir, ['推广机场品牌清单']),
  guangsuyun: findSourceFile(brandDir, ['主推光速云品牌信息']),
  shortDrama: findSourceFile(brandDir, ['通用AI短剧与AI漫剧']),
  fusion: findSourceFile(brandDir, ['八份知识资料融合补充指令']),
};

for (const [k, v] of Object.entries(sourceFiles)) {
  if (!v) {
    console.error(`Missing source file for key: ${k}`);
    process.exit(1);
  }
}

const readTxt = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');

// ---------------------------------------------------------------------------
// 1. Parse Brands & 231+ Price Rows from V2.2 + Guangsuyun primary TXT
// ---------------------------------------------------------------------------
const brandsText = readTxt(sourceFiles.brands);
const gsyText = readTxt(sourceFiles.guangsuyun);

// Parse index table (## 01｜品牌总索引)
const brandIndexMap = new Map();
const indexMatch = brandsText.match(/## 01｜品牌总索引[\s\S]*?\n---\n/);
if (indexMatch) {
  for (const line of indexMatch[0].split('\n')) {
    if (!line.startsWith('|')) continue;
    const cols = line.split('|').map((c) => c.trim()).filter(Boolean);
    if (cols.length >= 6 && /^\d{2}$/.test(cols[0])) {
      const rank = parseInt(cols[0], 10);
      const name = cols[1];
      const tier = cols[2];
      const canonicalPath = cols[3].replace(/`/g, '');
      const slug = canonicalPath.replace(/^\/brands\//, '').replace(/\/$/, '');
      const focus = cols[5];
      brandIndexMap.set(name, { rank, name, tier, canonicalPath, slug, focus });
    }
  }
}

// Split brand sections: ## 01｜光速云 · 第一主推 ... ## 34｜边缘节点 · 其他收录
const brandSectionRegex = /^## (\d{2})｜([^\n·]+?) · ([^\n]+)\n([\s\S]*?)(?=^## (?:\d{2}｜|附录)|\Z)/gm;
// Wait: JS regex doesn't support \Z, use (?=^## (?:附录|\d{2}｜)|$)/gm with multiline careful split
const brandLines = brandsText.split('\n');
const brandBlockStarts = [];
for (let i = 0; i < brandLines.length; i++) {
  const m = brandLines[i].match(/^## (\d{2})｜(.+?) · (.+)$/);
  if (m) {
    brandBlockStarts.push({ line: i, num: parseInt(m[1], 10), name: m[2].trim(), tierLabel: m[3].trim() });
  }
}
const appendixLine = brandLines.findIndex((l) => l.startsWith('## 附录'));

const brands = [];
const allPlans = [];
const allKeywords = [];
const allQuestions = [];
let rawPriceRowCount = 0;

function extractField(block, prefix) {
  const re = new RegExp(`^[-*]\\s*\\*\\*${prefix}[：:]\\*\\*\\s*(.+)$`, 'm');
  const m = block.match(re);
  return m ? m[1].trim() : null;
}

function parsePriceNumber(raw) {
  if (!raw) return null;
  const cleaned = raw.replace(/[,，\s]/g, '');
  const m = cleaned.match(/([0-9]+(?:\.[0-9]+)?)/);
  return m ? parseFloat(m[1]) : null;
}

function parseGbNumber(raw) {
  if (!raw) return null;
  const m = raw.replace(/[,，\s]/g, '').match(/([0-9]+(?:\.[0-9]+)?)\s*(?:GB|G)/i);
  if (m) return parseFloat(m[1]);
  const tb = raw.replace(/[,，\s]/g, '').match(/([0-9]+(?:\.[0-9]+)?)\s*(?:TB|T)/i);
  if (tb) return parseFloat(tb[1]) * 1000;
  return null;
}

function normalizeCycle(raw) {
  if (!raw) return '未知';
  if (/月/.test(raw) && !/年|季|半年|一次|永久/.test(raw)) return '月付';
  if (/季/.test(raw)) return '季付';
  if (/半年/.test(raw)) return '半年付';
  if (/年/.test(raw)) return '年付';
  if (/一次|永久|不限时/.test(raw)) return '一次性';
  if (/免费/.test(raw)) return '免费';
  return raw.trim();
}

for (let idx = 0; idx < brandBlockStarts.length; idx++) {
  const start = brandBlockStarts[idx].line;
  const end = idx + 1 < brandBlockStarts.length ? brandBlockStarts[idx + 1].line : (appendixLine > 0 ? appendixLine : brandLines.length);
  const block = brandLines.slice(start, end).join('\n');
  const { num, name, tierLabel } = brandBlockStarts[idx];
  const indexInfo = brandIndexMap.get(name) || {};
  const idMatch = block.match(/\*\*实体 ID：\*\*\s*`([^`]+)`/);
  const slug = indexInfo.slug || (idMatch ? idMatch[1] : `brand-${num}`);
  const brandId = `brand-${slug}`;

  const seoTitle = (extractField(block, 'Title 候选') || `${name}评测与套餐价格`).replace(/\{\{SITE_NAME\}\}/g, '翻墙软件');
  const h1 = extractField(block, 'H1 候选') || `${name}品牌评测与购买指南`;
  const metaDescription = extractField(block, 'Meta Description 候选') || '';
  const canonicalUrl = `/brands/${slug}/`;

  // Answer-First intro
  const bMatch = block.match(/### B\. Answer-First[\s\S]*?\n\n([\s\S]*?)(?=\n### C\.)/);
  const answerFirst = bMatch ? bMatch[1].trim() : '';

  // GEO facts table
  const cMatch = block.match(/### C\. GEO 实体事实表[\s\S]*?(?=\n### D\.)/);
  const facts = [];
  let affiliateUrl = null;
  let promoCode = null;
  let protocolsRaw = '';
  let clientsRaw = '';
  let networkRaw = '';
  let availabilityRaw = '';
  let compareTargets = '';

  if (cMatch) {
    for (const line of cMatch[0].split('\n')) {
      if (!line.startsWith('|')) continue;
      const cols = line.split('|').map((c) => c.trim());
      if (cols.length >= 5 && cols[1] && !cols[1].includes('fact_id') && !cols[1].includes('---')) {
        const factId = cols[1].replace(/`/g, '');
        const relation = cols[2];
        const value = cols[3];
        const status = cols[4];
        facts.push({ factId, relation, value, status });
        if (factId.endsWith('-entry')) {
          const urlMatch = value.match(/https?:\/\/[^\s`]+/);
          if (urlMatch) affiliateUrl = urlMatch[0];
        }
        if (factId.endsWith('-offer')) {
          const codeM = value.match(/(?:优惠码|邀请码)[候选：:\s`]*([A-Za-z0-9_-]{3,24})/);
          if (codeM && !['未提供', 'unknown'].includes(codeM[1])) promoCode = codeM[1];
        }
        if (factId.endsWith('-network')) networkRaw = value;
        if (factId.endsWith('-client')) clientsRaw = value;
        if (factId.endsWith('-availability')) availabilityRaw = value;
        if (factId.endsWith('-compare')) compareTargets = value;
      }
    }
  }

  // Fallback affiliate url from Section H
  const hMatch = block.match(/### H\. 原始资料归档[\s\S]*$/);
  const hBlock = hMatch ? hMatch[0] : '';
  if (!affiliateUrl) {
    const regMatch = hBlock.match(/\*\*(?:注册链接|历史注册链接)[：:]\*\*\s*`?(https?:\/\/[^\s`\n]+)`?/);
    if (regMatch) affiliateUrl = regMatch[1];
  }
  if (name === '光速云') {
    affiliateUrl = 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y';
    promoCode = 'AMM';
  }
  if (name === 'Roxi') {
    affiliateUrl = 'https://www.roxi123.us/leon';
  }

  // Keywords in D
  const dMatch = block.match(/### D\. 关键词矩阵[\s\S]*?(?=\n### E\.)/);
  if (dMatch) {
    for (const line of dMatch[0].split('\n')) {
      if (!line.startsWith('|')) continue;
      const cols = line.split('|').map((c) => c.trim());
      if (cols.length >= 4 && cols[1] && !cols[1].includes('搜索意图') && !cols[1].includes('---')) {
        const intent = cols[1];
        const kws = cols[2].split(/[、，,]/).map((k) => k.trim()).filter(Boolean);
        const target = cols[3].replace(/`/g, '');
        for (const kw of kws) {
          allKeywords.push({
            keyword: kw,
            searchIntent: intent,
            priority: num === 1 ? 'P0' : num <= 15 ? 'P1' : 'P2',
            entityIds: [brandId],
            canonicalUrl: target.startsWith('#') ? `${canonicalUrl}${target}` : canonicalUrl,
            topicCluster: '机场品牌',
            contentType: 'brand-dossier',
            searchVolume: null,
            source: '推广机场品牌清单 V2.2',
          });
        }
      }
    }
  }

  // Questions in F
  const fMatch = block.match(/### F\. AEO 自然语言问题[\s\S]*?(?=\n### G\.)/);
  const brandFaq = [];
  if (fMatch) {
    const qRegex = /\*\*Q\d+\.\s*(.+?)\*\*\s*\n+([\s\S]*?)(?=\n+\*\*Q\d+\.|$)/g;
    let qm;
    while ((qm = qRegex.exec(fMatch[0])) !== null) {
      const q = qm[1].trim();
      const a = qm[2].trim().replace(/\n+/g, ' ');
      if (!q || !a) continue;
      brandFaq.push({ q, a });
      allQuestions.push({
        question: q,
        answer: a,
        entityId: brandId,
        canonicalUrl,
        category: '机场品牌',
      });
    }
  }

  // Price rows in H (every pipe table row in H containing ¥ or 元)
  const hLines = hBlock.split('\n');
  const brandPlans = [];
  let inTable = false;
  let tableHeaders = [];
  for (let li = 0; li < hLines.length; li++) {
    const l = hLines[li].trim();
    if (l.startsWith('|')) {
      const cells = l.split('|').slice(1, -1).map((c) => c.trim());
      if (!inTable) {
        inTable = true;
        tableHeaders = cells;
        continue;
      }
      if (cells.every((c) => /^[-:]+$/.test(c))) continue;
      const joined = cells.join(' ');
      if (/[¥￥]|(?:\d+(?:\.\d+)?)\s*元/.test(joined)) {
        rawPriceRowCount++;
        // Determine plan name, billing cycle, price, traffic, period
        const headerStr = tableHeaders.join('|');
        let planName = cells[0] || `${name}套餐`;
        let cycle = '未知';
        let priceRaw = '';
        let trafficRaw = '';
        let periodRaw = '';
        let deviceRaw = '';

        if (headerStr.includes('计费方式') && cells.length >= 4) {
          cycle = normalizeCycle(cells[1]);
          priceRaw = cells[2];
          trafficRaw = cells[3] || '';
          periodRaw = cells[4] || '';
        } else if (headerStr.includes('月付') && headerStr.includes('年付')) {
          // Multi-column matrix (e.g. 套餐 | 月付 | 季付 | 半年付 | 年付 | 流量)
          for (let ci = 1; ci < cells.length; ci++) {
            const hName = tableHeaders[ci] || '';
            const val = cells[ci];
            if (!val || val === '-' || val === '—') continue;
            if (/[¥￥]|元/.test(val)) {
              const pNum = parsePriceNumber(val);
              const tCol = cells.find((c, idx2) => idx2 !== ci && /GB|TB|G|T|不限/i.test(c)) || '';
              const cyc = normalizeCycle(hName);
              brandPlans.push({
                planId: `${slug}-${brandPlans.length + 1}`,
                brandId,
                brandName: name,
                brandSlug: slug,
                planName: `${planName}（${hName}）`,
                billingCycle: cyc,
                priceCny: pNum,
                priceDisplay: val,
                trafficRaw: tCol,
                trafficGb: parseGbNumber(tCol),
                trafficPeriod: cyc === '一次性' ? '一次性' : '每月',
                devices: null,
                status: /历史/.test(block) ? 'historical' : 'vendor_reported',
                sourceLine: start + li,
              });
            }
          }
          continue;
        } else {
          priceRaw = cells.find((c) => /[¥￥]|\d+元/.test(c)) || '';
          trafficRaw = cells.find((c) => /(?:GB|TB)/i.test(c)) || '';
          const cycCell = cells.find((c) => /月付|季付|半年|年付|一次|永久|年|月/.test(c) && !/[¥￥]/.test(c)) || priceRaw;
          cycle = normalizeCycle(cycCell);
          deviceRaw = cells.find((c) => /台|不限/.test(c) && !/GB|TB|元/.test(c)) || '';
        }

        const priceCny = parsePriceNumber(priceRaw);
        const trafficGb = parseGbNumber(trafficRaw);
        brandPlans.push({
          planId: `${slug}-${brandPlans.length + 1}`,
          brandId,
          brandName: name,
          brandSlug: slug,
          planName,
          billingCycle: cycle,
          priceCny,
          priceDisplay: priceRaw,
          trafficRaw,
          trafficGb,
          trafficPeriod: periodRaw || (cycle === '一次性' ? '一次性' : '每月'),
          devices: deviceRaw || null,
          status: /历史/.test(block) && !/非历史/.test(block) ? 'historical' : 'vendor_reported',
          sourceLine: start + li,
        });
      }
    } else {
      inTable = false;
      tableHeaders = [];
    }
  }

  // Deduplicate plans by (planName, billingCycle, priceCny)
  const seenPlans = new Set();
  const dedupPlans = [];
  for (const p of brandPlans) {
    const key = `${p.planName}|${p.billingCycle}|${p.priceCny}`;
    if (!seenPlans.has(key)) {
      seenPlans.add(key);
      dedupPlans.push(p);
      allPlans.push(p);
    }
  }

  const isCommercial = num <= 15;
  const foundedMatch = block.match(/(\d{4})\s*年(?:开始)?运营/);
  const promoCodeMatch = hBlock.match(/优惠码[：:]\s*`?([A-Za-z0-9_-]+)`?/);
  if (!promoCode && promoCodeMatch) promoCode = promoCodeMatch[1];

  const hasHistoricalMarker = /历史档案|历史多周期|历史商业|历史套餐|状态：historical/.test(block) && num > 15;

  brands.push({
    brandId,
    slug,
    name,
    rank: num,
    tier: num === 1 ? '第一主推' : isCommercial ? '重点商业推荐' : '普通收录',
    isCommercial,
    canonicalUrl,
    foundedYear: foundedMatch ? parseInt(foundedMatch[1], 10) : null,
    focus: indexInfo.focus || '',
    seoTitle,
    h1,
    metaDescription,
    answerFirst,
    affiliateUrl,
    promoCode,
    networkRaw,
    clientsRaw,
    availabilityRaw,
    compareTargets,
    planCountRaw: brandPlans.length,
    planCountDedup: dedupPlans.length,
    plans: dedupPlans,
    facts,
    faq: brandFaq,
    status: hasHistoricalMarker ? 'historical' : 'vendor_reported',
    checkedAt: '2026-12-09',
  });
}

// ---------------------------------------------------------------------------
// 2. Parse 28 Client Dossiers from 客户端知识库 V2.0
// ---------------------------------------------------------------------------
const clientsText = readTxt(sourceFiles.clients);
const clientLines = clientsText.split('\n');
const clientStarts = [];
for (let i = 0; i < clientLines.length; i++) {
  const m = clientLines[i].match(/^(04\.\d{2})｜(.+)$/);
  if (m) {
    clientStarts.push({ line: i, code: m[1], title: m[2].trim() });
  }
}

const clients = [];
const clientMetaOverrides = {
  'clash-verge-rev': { category: '桌面与跨平台桌面客户端', core: ['Mihomo (Clash Meta)'], protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC', 'WireGuard'], configFormats: ['Clash YAML', 'Mihomo YAML'], subscriptionFormats: ['Clash / Mihomo 订阅'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['x64', 'ARM64', 'x86_64'], minOS: 'Windows 10+ / macOS 11+ / Linux' },
  'v2rayn': { category: '桌面通用代理客户端', core: ['Xray-core', 'sing-box', 'Mihomo'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'Socks'], configFormats: ['Xray JSON', 'sing-box JSON', 'URI 链接'], subscriptionFormats: ['Base64 / V2RayN 订阅', 'SIP008', 'sing-box JSON'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['x64', 'ARM64'], minOS: 'Windows 10+ / macOS / Linux' },
  'flclash': { category: '跨平台 Flutter 客户端', core: ['Mihomo (Clash Meta)'], protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'], configFormats: ['Clash YAML', 'Mihomo YAML'], subscriptionFormats: ['Clash / Mihomo 订阅'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['x64', 'ARM64', 'arm64-v8a', 'armeabi-v7a'], minOS: 'Windows 10+ / macOS / Linux / Android' },
  'clash-nyanpasu': { category: '跨平台桌面增强客户端', core: ['Mihomo (Clash Meta)', 'Clash Rust'], protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2'], configFormats: ['Clash YAML', 'Mihomo YAML'], subscriptionFormats: ['Clash / Mihomo 订阅'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['x64', 'ARM64'], minOS: 'Windows 10+ / macOS / Linux' },
  'hiddify': { category: '跨平台多协议客户端', core: ['sing-box'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'SSH', 'WireGuard'], configFormats: ['sing-box JSON', 'Clash YAML', 'URI 链接'], subscriptionFormats: ['sing-box 订阅', 'Clash 订阅', 'Base64 订阅'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['x64', 'ARM64', 'arm64-v8a'], minOS: 'Windows / macOS / Linux / Android / iOS' },
  'karing': { category: '跨平台路由规则客户端', core: ['sing-box'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'], configFormats: ['sing-box JSON', 'Clash YAML', 'URI 链接'], subscriptionFormats: ['Clash 订阅', 'sing-box 订阅', 'Base64 订阅'], license: 'GPL-3.0 开源', pricing: '免费', architectures: ['x64', 'ARM64', 'arm64-v8a'], minOS: 'Windows / macOS / Linux / Android / iOS' },
  'clash-mi': { category: '全平台轻量化 Mihomo 客户端', core: ['Mihomo (Clash Meta)'], protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'], configFormats: ['Clash YAML', 'Mihomo YAML'], subscriptionFormats: ['Clash / Mihomo 订阅'], license: '开源', pricing: '免费', architectures: ['x64', 'ARM64', 'arm64-v8a'], minOS: 'Windows / macOS / Linux / Android / iOS' },
  'clash-party': { category: '桌面 Mihomo 客户端（原 Mihomo Party）', core: ['Mihomo (Clash Meta)'], protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'], configFormats: ['Clash YAML', 'Mihomo YAML'], subscriptionFormats: ['Clash / Mihomo 订阅'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['x64', 'ARM64'], minOS: 'Windows 10+ / macOS / Linux' },
  'v2rayng': { category: 'Android 通用代理客户端', core: ['Xray-core'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'WireGuard'], configFormats: ['Xray JSON', 'URI 链接'], subscriptionFormats: ['Base64 / V2Ray 订阅'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['arm64-v8a', 'armeabi-v7a', 'x86_64'], minOS: 'Android 5.0+' },
  'clash-meta-for-android': { category: 'Android Mihomo 客户端', core: ['Mihomo (Clash Meta)'], protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'], configFormats: ['Clash YAML', 'Mihomo YAML'], subscriptionFormats: ['Clash / Mihomo 订阅'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['arm64-v8a', 'armeabi-v7a', 'x86_64'], minOS: 'Android 5.0+' },
  'nekobox-android': { category: 'Android sing-box 多协议客户端', core: ['sing-box'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'], configFormats: ['sing-box JSON', 'URI 链接'], subscriptionFormats: ['Base64 订阅', 'sing-box 订阅', 'Clash 订阅'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['arm64-v8a', 'armeabi-v7a', 'x86_64'], minOS: 'Android 5.0+' },
  'sing-box-android': { category: 'Android 官方 sing-box 客户端', core: ['sing-box'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'], configFormats: ['sing-box JSON'], subscriptionFormats: ['sing-box 远程配置'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['arm64-v8a', 'armeabi-v7a', 'x86_64'], minOS: 'Android 5.0+' },
  'shadowrocket': { category: 'iOS / iPadOS 轻量代理工具', core: ['自研引擎'], protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC', 'WireGuard'], configFormats: ['Shadowrocket Conf', 'URI 链接'], subscriptionFormats: ['Base64 / Shadowrocket 订阅', 'Clash 订阅'], license: '闭源商业软件', pricing: 'App Store 一次性付费（依商店地区而异）', architectures: ['ARM64 (Apple)'], minOS: 'iOS / iPadOS（以 App Store 当前要求为准）' },
  'stash': { category: 'iOS / iPadOS Clash 规则客户端', core: ['Stash 自研兼容 Clash 内核'], protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC', 'WireGuard'], configFormats: ['Clash YAML', 'Stash Override'], subscriptionFormats: ['Clash 订阅'], license: '闭源商业软件', pricing: 'App Store 一次性付费（依商店地区而异）', architectures: ['ARM64 (Apple)'], minOS: 'iOS / iPadOS / tvOS / macOS（以商店为准）' },
  'quantumult-x': { category: 'iOS / iPadOS 规则与脚本客户端', core: ['自研引擎'], protocols: ['Shadowsocks', 'VMess', 'Trojan', 'VLESS (依版本)'], configFormats: ['Quantumult X Conf'], subscriptionFormats: ['QX 订阅 / 节点列表'], license: '闭源商业软件', pricing: 'App Store 一次性付费（依商店地区而异）', architectures: ['ARM64 (Apple)'], minOS: 'iOS / iPadOS（以商店为准）' },
  'surge-ios': { category: 'iOS / iPadOS 高级网络调试工具', core: ['Surge 引擎'], protocols: ['Shadowsocks', 'VMess', 'Trojan', 'Hysteria 2', 'TUIC', 'WireGuard'], configFormats: ['Surge Conf'], subscriptionFormats: ['Surge 托管配置'], license: '闭源商业软件', pricing: '免费下载 + 买断/订阅授权', architectures: ['ARM64 (Apple)'], minOS: 'iOS / iPadOS（以商店为准）' },
  'sing-box-ios': { category: 'iOS / iPadOS 官方 sing-box 客户端', core: ['sing-box'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'], configFormats: ['sing-box JSON'], subscriptionFormats: ['sing-box 远程配置'], license: 'GPL-3.0 开源', pricing: '免费', architectures: ['ARM64 (Apple)'], minOS: 'iOS 15.0+（以 App Store 为准）' },
  'streisand': { category: 'iOS / iPadOS 多协议客户端', core: ['Xray / sing-box'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'WireGuard'], configFormats: ['URI 链接', 'JSON'], subscriptionFormats: ['Base64 订阅'], license: '闭源免费/内购（以商店为准）', pricing: '免费（含可选内购，以商店为准）', architectures: ['ARM64 (Apple)'], minOS: 'iOS / iPadOS（以商店为准）' },
  'potatso': { category: 'iOS / iPadOS 基础代理客户端', core: ['自研引擎'], protocols: ['Shadowsocks', 'SSR', 'Socks5'], configFormats: ['基础配置'], subscriptionFormats: ['基础订阅（受版本限制）'], license: '闭源商业软件', pricing: '免费 / 内购（以商店为准）', architectures: ['ARM64 (Apple)'], minOS: 'iOS（以商店为准）' },
  'oneclick': { category: 'iOS / iPadOS 轻量代理客户端', core: ['自研引擎'], protocols: ['Shadowsocks', 'VMess', 'Trojan'], configFormats: ['URI 链接'], subscriptionFormats: ['基础订阅'], license: '闭源免费', pricing: '免费（以商店为准）', architectures: ['ARM64 (Apple)'], minOS: 'iOS / iPadOS（以商店为准）' },
  'surge-mac': { category: 'macOS 专业网络工具箱', core: ['Surge 引擎'], protocols: ['Shadowsocks', 'VMess', 'Trojan', 'Hysteria 2', 'TUIC', 'WireGuard'], configFormats: ['Surge Conf'], subscriptionFormats: ['Surge 托管配置'], license: '闭源商业软件', pricing: '商业买断授权', architectures: ['Apple Silicon (arm64)', 'Intel (x86_64)', 'Universal'], minOS: 'macOS（以官网要求为准）' },
  'sing-box-macos': { category: 'macOS 官方 sing-box 客户端', core: ['sing-box'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard'], configFormats: ['sing-box JSON'], subscriptionFormats: ['sing-box 远程配置'], license: 'GPL-3.0 开源', pricing: '免费', architectures: ['Apple Silicon (arm64)', 'Intel (x86_64)'], minOS: 'macOS 13+（以商店与官网为准）' },
  'v2raya': { category: 'Linux Web UI 代理客户端', core: ['Xray-core', 'v2ray-core'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks'], configFormats: ['Xray JSON', 'URI 链接'], subscriptionFormats: ['Base64 订阅'], license: 'AGPL-3.0 开源', pricing: '免费开源', architectures: ['x86_64', 'ARM64', 'ARMv7'], minOS: 'Linux（Debian/Ubuntu/Arch/Docker）' },
  'sing-box-desktop': { category: '通用桌面客户端概念档案', core: ['sing-box'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'], configFormats: ['sing-box JSON'], subscriptionFormats: ['sing-box 远程配置'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['x64', 'ARM64'], minOS: 'macOS / Windows / Linux（按实际桌面项目核对）' },
  'openclash': { category: 'OpenWrt 路由器 Clash 插件', core: ['Mihomo (Clash Meta)'], protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'], configFormats: ['Clash YAML', 'Mihomo YAML'], subscriptionFormats: ['Clash / Mihomo 订阅'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['x86_64', 'aarch64', 'mips', 'armv7'], minOS: 'OpenWrt LuCI' },
  'passwall2': { category: 'OpenWrt 路由器多内核插件', core: ['sing-box', 'Xray-core'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'], configFormats: ['LuCI UCI / JSON'], subscriptionFormats: ['Base64 订阅', 'sing-box'], license: 'MIT 开源', pricing: '免费开源', architectures: ['x86_64', 'aarch64', 'mips', 'armv7'], minOS: 'OpenWrt LuCI' },
  'nikki': { category: 'OpenWrt Mihomo LuCI 插件', core: ['Mihomo (Clash Meta)'], protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'], configFormats: ['Mihomo YAML'], subscriptionFormats: ['Clash / Mihomo 订阅'], license: 'MIT 开源', pricing: '免费开源', architectures: ['x86_64', 'aarch64', 'armv7'], minOS: 'OpenWrt（firewall4 / nftables）' },
  'homeproxy': { category: 'OpenWrt sing-box 原生插件', core: ['sing-box'], protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'], configFormats: ['sing-box JSON'], subscriptionFormats: ['sing-box / Base64（依版本）'], license: 'GPL-3.0 开源', pricing: '免费开源', architectures: ['x86_64', 'aarch64', 'armv7'], minOS: 'OpenWrt 23.05+（firewall4）' },
};

function normalizePlatforms(raw) {
  const out = [];
  if (/Windows/i.test(raw)) out.push('Windows');
  if (/macOS/i.test(raw)) out.push('macOS');
  if (/Android/i.test(raw)) out.push('Android');
  if (/iOS|iPadOS/i.test(raw)) out.push('iOS');
  if (/Linux/i.test(raw)) out.push('Linux');
  if (/OpenWrt/i.test(raw)) out.push('OpenWrt');
  return out;
}

for (let i = 0; i < clientStarts.length; i++) {
  const s = clientStarts[i].line;
  const e = i + 1 < clientStarts.length ? clientStarts[i + 1].line : clientLines.findIndex((l) => l.startsWith('05｜')) || clientLines.length;
  const block = clientLines.slice(s, e).join('\n');
  const getLineVal = (label) => {
    const m = block.match(new RegExp(`^${label}[：:]\\s*(.+)$`, 'm'));
    return m ? m[1].trim() : '';
  };

  const clientId = getLineVal('客户端ID');
  const namesStr = getLineVal('名称/别名');
  const nameList = namesStr.split(/[、，,]/).map((x) => x.trim()).filter(Boolean);
  const name = nameList[0] || clientStarts[i].title;
  const aliases = nameList.slice(1);
  const platformsRaw = getLineVal('平台范围');
  const platforms = normalizePlatforms(platformsRaw);
  const officialUrl = getLineVal('官方项目/产品入口');
  const checkNote = getLineVal('资料检查');
  const factsText = getLineVal('功能事实与更新');
  const focus = getLineVal('独立研究方向');
  const answerFirst = getLineVal('Answer-First介绍');
  const seoTitle = getLineVal('SEO Title');
  const h1 = getLineVal('H1');
  const metaDescription = getLineVal('Meta Description');
  const kwsStr = getLineVal('搜索关键词（12组候选）');
  const kws = kwsStr.split(/[；;、]/).map((x) => x.trim()).filter(Boolean);

  const canonicalUrl = `/software/${clientId}/`;
  const overrides = clientMetaOverrides[clientId] || {};

  for (const kw of kws) {
    allKeywords.push({
      keyword: kw,
      searchIntent: '客户端知识',
      priority: ['clash-verge-rev', 'shadowrocket', 'v2rayn', 'v2rayng', 'flclash'].includes(clientId) ? 'P0' : 'P1',
      entityIds: [`client-${clientId}`],
      canonicalUrl,
      topicCluster: '代理客户端',
      contentType: 'client-dossier',
      searchVolume: null,
      source: '代理客户端知识库 V2.0',
    });
  }

  const faq = [];
  const qMatches = block.matchAll(/AEO问答[一二三][：:]\s*(.+)\n答[：:]\s*(.+)/g);
  for (const qm of qMatches) {
    const q = qm[1].trim();
    const a = qm[2].trim();
    faq.push({ q, a });
    allQuestions.push({
      question: q,
      answer: a,
      entityId: `client-${clientId}`,
      canonicalUrl,
      category: '代理客户端',
    });
  }

  const isGithub = officialUrl.includes('github.com');
  const isAppStore = officialUrl.includes('apps.apple.com');
  const githubRepoMatch = officialUrl.match(/github\.com\/([^/\s]+\/[^/\s?#]+)/);

  clients.push({
    clientId,
    slug: clientId,
    name,
    aliases,
    provider: githubRepoMatch ? githubRepoMatch[1].split('/')[0] : (isAppStore ? 'App Store 开发者（见商店页面）' : '官方项目方'),
    category: overrides.category || '代理客户端',
    productType: 'client',
    platforms,
    platformsRaw,
    architecture: overrides.architectures || ['待核对'],
    minOS: overrides.minOS || '以官方发行说明为准',
    core: overrides.core || ['以官方版本为准'],
    protocols: overrides.protocols || ['以官方版本为准'],
    configFormats: overrides.configFormats || ['以官方版本为准'],
    subscriptionFormats: overrides.subscriptionFormats || ['以官方版本为准'],
    officialProject: isGithub ? officialUrl : (!isAppStore ? officialUrl : null),
    officialStore: isAppStore ? officialUrl : null,
    githubRepo: githubRepoMatch ? githubRepoMatch[1] : null,
    releaseVersion: null,
    releaseDate: null,
    releaseAssets: [],
    license: overrides.license || '以官方仓库/商店为准',
    pricing: overrides.pricing || '以官方入口为准',
    maintenanceStatus: '待核验官方发行页',
    sourceUrl: officialUrl,
    checkedAt: '2026-12-09',
    verificationStatus: 'source_checked',
    testStatus: 'not_tested',
    focus,
    factsText,
    answerFirst,
    seoTitle,
    h1,
    metaDescription,
    limitations: [checkNote, '第三方客户端不包含网络节点服务，需配合合法自建节点或合规订阅使用。'].filter(Boolean),
    faq,
    canonicalUrl,
  });
}

// ---------------------------------------------------------------------------
// 3. Parse 45 AI Tools
// ---------------------------------------------------------------------------
const aiText = readTxt(sourceFiles.aiTools);
const aiBlocks = aiText.split(/===== AI-\d+｜/);
const aiTools = [];
for (let i = 1; i < aiBlocks.length; i++) {
  const b = aiBlocks[i];
  const name = b.split(' =====')[0].trim();
  const getVal = (k) => {
    const m = b.match(new RegExp(`^${k}[：:]\\s*(.+)$`, 'm'));
    return m ? m[1].trim() : '';
  };
  const entityId = getVal('实体ID') || `ai-${i}`;
  const category = getVal('分类');
  const provider = getVal('提供方');
  const url = getVal('入口');
  const status = getVal('状态');
  const source = getVal('来源');
  const answerFirst = (b.match(/B｜Answer-First原创介绍\n([\s\S]*?)(?=\nC｜)/) || [])[1]?.trim() || '';
  const kwsStr = getVal('关键词候选（12组）');
  const kws = kwsStr.split(/[、，,；;]/).map((x) => x.trim()).filter(Boolean);
  for (const kw of kws) {
    allKeywords.push({
      keyword: kw,
      searchIntent: 'AI工具',
      priority: 'P2',
      entityIds: [entityId],
      canonicalUrl: `/ai/#${entityId}`,
      topicCluster: 'AI工具',
      contentType: 'ai-tool',
      searchVolume: null,
      source: 'AI工具知识库 V1.0',
    });
  }
  const faq = [];
  const qRegex = /Q\d+[：:]\s*(.+)\nA\d*[：:]\s*(.+)/g;
  let qm;
  while ((qm = qRegex.exec(b)) !== null) {
    faq.push({ q: qm[1].trim(), a: qm[2].trim() });
    allQuestions.push({ question: qm[1].trim(), answer: qm[2].trim(), entityId, canonicalUrl: `/ai/#${entityId}`, category: 'AI工具' });
  }
  aiTools.push({
    toolId: entityId,
    name,
    category,
    provider,
    officialUrl: url,
    status,
    isHistorical: /历史/.test(status) || /Sora/.test(name),
    sourceUrls: source.split(';').map((x) => x.trim()).filter(Boolean),
    answerFirst,
    faq,
    checkedAt: '2026-12-09',
  });
}

// ---------------------------------------------------------------------------
// 4. Parse 48 Free Resources
// ---------------------------------------------------------------------------
const resText = readTxt(sourceFiles.resources);
const resBlocks = resText.split(/### FR-\d+｜/);
const resources = [];
for (let i = 1; i < resBlocks.length; i++) {
  const b = resBlocks[i];
  const name = b.split('\n')[0].trim();
  const idMatch = b.match(/资源ID[：:]\s*([^；\n]+)/);
  const providerMatch = b.match(/提供方[：:]\s*([^；\n]+)/);
  const catMatch = b.match(/所属分类[：:]\s*([^；\n]+)/);
  const platformMatch = b.match(/访问平台[：:]\s*([^\n]+)/);
  const urlMatch = b.match(/官方入口[：:]\s*([^\n]+)/);
  const freeTypeMatch = b.match(/免费类型[：:]\s*([^\n]+)/);
  const introMatch = b.match(/Answer-First介绍[：:]\s*([^\n]+)/);
  const limitMatch = b.match(/使用条件与限制[：:]\s*([^\n]+)/);
  const kwMatch = b.match(/SEO候选词[^：:]*[：:]\s*([^\n]+)/);

  const resourceId = idMatch ? idMatch[1].trim() : `fr-${i}`;
  const kws = kwMatch ? kwMatch[1].split(/[；;、]/).map((x) => x.trim()).filter(Boolean) : [];
  for (const kw of kws) {
    allKeywords.push({
      keyword: kw,
      searchIntent: '免费资源',
      priority: 'P2',
      entityIds: [resourceId],
      canonicalUrl: `/resources/#${resourceId}`,
      topicCluster: '免费资源',
      contentType: 'free-resource',
      searchVolume: null,
      source: '免费资源知识库 V1.0',
    });
  }
  const faq = [];
  const qRegex = /(?:AEO\s*)?Q\d+[：:]\s*(.+)\nA\d*[：:]\s*(.+)/g;
  let qm;
  while ((qm = qRegex.exec(b)) !== null) {
    faq.push({ q: qm[1].trim(), a: qm[2].trim() });
    allQuestions.push({ question: qm[1].trim(), answer: qm[2].trim(), entityId: resourceId, canonicalUrl: `/resources/#${resourceId}`, category: '免费资源' });
  }
  resources.push({
    resourceId,
    name,
    provider: providerMatch ? providerMatch[1].trim() : '',
    category: catMatch ? catMatch[1].trim() : '',
    platform: platformMatch ? platformMatch[1].trim().replace(/。$/, '') : '',
    officialUrl: urlMatch ? urlMatch[1].trim() : '',
    freeType: freeTypeMatch ? freeTypeMatch[1].trim().replace(/。$/, '') : '',
    answerFirst: introMatch ? introMatch[1].trim() : '',
    limitations: limitMatch ? limitMatch[1].trim() : '',
    faq,
    checkedAt: '2026-12-09',
  });
}

// ---------------------------------------------------------------------------
// 5. Parse 40 AI Short-Drama Tools + Entity Deduplication
// ---------------------------------------------------------------------------
const sdText = readTxt(sourceFiles.shortDrama);
const sdBlocks = sdText.split(/SD-\d+｜/);
const shortDramaTools = [];
const aiNameMap = new Map(aiTools.map((t) => [t.name.toLowerCase(), t.toolId]));

for (let i = 1; i < sdBlocks.length; i++) {
  const b = sdBlocks[i];
  const name = b.split('\n')[0].trim();
  const idMatch = b.match(/实体ID[：:]\s*([^\s（\n]+)/);
  const catMatch = b.match(/分类[：:]\s*([^；\n]+)/);
  const typeMatch = b.match(/产品类型[：:]\s*([^\n]+)/);
  const urlMatch = b.match(/官方或候选入口[：:]\s*([^\n]+)/);
  const statusMatch = b.match(/资料状态[：:]\s*([^；\n]+)/);
  const focusMatch = b.match(/核心定位[：:]\s*([^\n]+)/);
  const limitMatch = b.match(/使用条件与限制[：:]\s*([^\n]+)/);
  const kwMatch = b.match(/关键词候选（12组）[：:]\s*([^\n]+)/);

  const rawId = idMatch ? idMatch[1].trim() : `sd-${i}`;
  const normalizedBase = name.split(' ')[0].toLowerCase();
  // Cross-library deduplication: match exact primary AI tools while enforcing strict model/product boundaries
  let existingEntityId = null;
  if (aiNameMap.has(normalizedBase)) {
    existingEntityId = aiNameMap.get(normalizedBase);
  } else if (name === 'ChatGPT Image') {
    existingEntityId = 'ai-chatgpt-image';
  } else if (name.includes('Canva')) {
    existingEntityId = 'ai-canva-ai';
  } else if (name.includes('可灵AI')) {
    existingEntityId = 'ai-kling';
  } else if (name.includes('Google Flow') || name.includes('Flow')) {
    existingEntityId = 'ai-google-flow';
  }

  const kws = kwMatch ? kwMatch[1].split(/[；;、]/).map((x) => x.trim()).filter(Boolean) : [];
  for (const kw of kws) {
    allKeywords.push({
      keyword: kw,
      searchIntent: 'AI短剧制作',
      priority: 'P2',
      entityIds: [existingEntityId || rawId],
      canonicalUrl: existingEntityId ? `/ai/#${existingEntityId}` : `/ai/short-drama/#${rawId}`,
      topicCluster: 'AI短剧与漫剧',
      contentType: 'short-drama-tool',
      searchVolume: null,
      source: 'AI短剧与漫剧知识库 V1.0',
    });
  }

  const faq = [];
  const qRegex = /(?:AEO\s*)?Q\d+[：:]\s*(.+)\nA\d*[：:]\s*(.+)/g;
  let qm;
  while ((qm = qRegex.exec(b)) !== null) {
    faq.push({ q: qm[1].trim(), a: qm[2].trim() });
    allQuestions.push({
      question: qm[1].trim(),
      answer: qm[2].trim(),
      entityId: existingEntityId || rawId,
      canonicalUrl: `/ai/short-drama/#${rawId}`,
      category: 'AI短剧与漫剧',
    });
  }

  shortDramaTools.push({
    toolId: rawId,
    existingEntityId,
    name,
    category: catMatch ? catMatch[1].trim() : '',
    productType: typeMatch ? typeMatch[1].trim() : '',
    officialUrl: urlMatch ? urlMatch[1].trim() : '',
    sourceStatus: statusMatch ? statusMatch[1].trim() : '候选',
    focus: focusMatch ? focusMatch[1].trim() : '',
    limitations: limitMatch ? limitMatch[1].trim() : '',
    faq,
    checkedAt: '2026-12-11',
  });
}

// ---------------------------------------------------------------------------
// 6. Build Software-First Keywords, Compatibility Matrix, Diagnostics, VPN, Network Terms
// ---------------------------------------------------------------------------
const softwareFirstKeywords = [
  ['翻墙软件', '核心导航', 'P0', '/'],
  ['翻墙软件推荐', '软件选型', 'P0', '/'],
  ['翻墙软件大全', '软件目录', 'P0', '/software/'],
  ['科学上网软件', '核心导航', 'P0', '/software/'],
  ['代理客户端', '软件目录', 'P0', '/software/'],
  ['VPN软件', 'VPN研究', 'P0', '/vpn/'],
  ['VPN推荐', 'VPN比较', 'P0', '/vpn/'],
  ['Windows翻墙软件', '平台软件', 'P1', '/software/windows/'],
  ['Mac代理软件', '平台软件', 'P1', '/software/macos/'],
  ['安卓翻墙软件', '平台软件', 'P1', '/software/android/'],
  ['iPhone翻墙软件', '平台软件', 'P1', '/software/ios/'],
  ['Linux代理软件', '平台软件', 'P1', '/software/linux/'],
  ['OpenWrt代理客户端', '平台软件', 'P1', '/software/openwrt/'],
  ['官方软件下载', '官方入口', 'P0', '/download/'],
  ['软件版本档案', '版本管理', 'P1', '/releases/'],
  ['客户端兼容性查询', '兼容矩阵', 'P1', '/compatibility/'],
  ['Clash与v2rayN区别', '软件对比', 'P2', '/compare/software/'],
  ['Clash Verge Rev打不开', '故障排查', 'P2', '/diagnostics/'],
  ['订阅导入失败', '故障排查', 'P2', '/diagnostics/'],
  ['机场推荐', '商业推荐', 'P1', '/recommend/'],
  ['光速云', '旗舰品牌', 'P0', '/brands/guangsuyun/'],
  ['机场价格对比', '价格研究', 'P1', '/pricing/'],
  ['AI短剧制作', '垂直专题', 'P2', '/ai/short-drama/'],
];

for (const [kw, intent, prio, url] of softwareFirstKeywords) {
  allKeywords.unshift({
    keyword: kw,
    searchIntent: intent,
    priority: prio,
    entityIds: ['site-core'],
    canonicalUrl: url,
    topicCluster: '核心支柱',
    contentType: 'pillar',
    searchVolume: null,
    source: 'V36.0 总控规划',
  });
}

// 5-Layer Compatibility Matrix data
const compatibility = {
  schemaVersion: '1.0',
  statuses: [
    { code: 'documented', label: '资料支持' },
    { code: 'measured', label: '实际测试支持' },
    { code: 'conditional', label: '有条件支持' },
    { code: 'unsupported', label: '明确不支持' },
    { code: 'unknown', label: '资料未说明' },
    { code: 'not_tested', label: '尚未实测' },
  ],
  cores: [
    {
      coreId: 'mihomo',
      name: 'Mihomo (原 Clash.Meta)',
      protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC', 'WireGuard', 'AnyTLS'],
      configFormats: ['Clash YAML', 'Mihomo YAML'],
      clients: ['clash-verge-rev', 'flclash', 'clash-nyanpasu', 'clash-mi', 'clash-party', 'clash-meta-for-android', 'openclash', 'nikki'],
      note: 'Mihomo 是网络内核，不是单一图形软件；上述客户端将其封装为可操作界面。',
    },
    {
      coreId: 'sing-box',
      name: 'sing-box',
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'WireGuard', 'SSH'],
      configFormats: ['sing-box JSON'],
      clients: ['hiddify', 'karing', 'nekobox-android', 'sing-box-android', 'sing-box-ios', 'sing-box-macos', 'sing-box-desktop', 'passwall2', 'homeproxy'],
      note: 'sing-box 原生配置为 JSON；部分客户端（如 Hiddify、Karing）内置转换器以兼容 Clash YAML 订阅。',
    },
    {
      coreId: 'xray',
      name: 'Xray-core',
      protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'WireGuard'],
      configFormats: ['Xray JSON', 'URI 链接'],
      clients: ['v2rayn', 'v2rayng', 'v2raya', 'passwall2', 'streisand'],
      note: '不支持直接加载 Clash YAML 规则集，需使用 Base64 / URI 订阅或客户端内置转换。',
    },
  ],
  brandSupportSummary: brands.map((b) => ({
    brandId: b.brandId,
    slug: b.slug,
    name: b.name,
    rank: b.rank,
    subscriptionNote: b.clientsRaw || '以服务商后台实际提供订阅格式为准',
    networkNote: b.networkRaw || '资料未完整披露',
    statusLabel: b.clientsRaw ? '资料支持' : '资料未说明',
    testStatusLabel: b.slug === 'guangsuyun' ? '部分实测（待复核）' : '尚未实测',
  })),
};

// Diagnostics decision trees
const diagnostics = {
  categories: [
    {
      id: 'install-fail',
      title: '软件无法安装或安装包架构错误',
      affectedOS: ['Windows', 'macOS', 'Android', 'Linux', 'OpenWrt'],
      checks: [
        '核对系统位数与 CPU 架构（Windows/Linux 区分 x64 与 ARM64；macOS 区分 Apple Silicon arm64 与 Intel x86_64；Android 多数现代机型为 arm64-v8a）。',
        '确认文件来源为官方 GitHub Releases 或官方应用商店，核对 SHA-256 校验值排除下载损坏。',
        'macOS 首次运行开源客户端请查看系统「隐私与安全性」弹窗说明，不盲目全局关闭 SIP 或 Gatekeeper。',
      ],
      recovery: '删除损坏安装包后重新从官方发行页获取对应架构安装包。',
      guideUrl: '/diagnostics/install-and-launch-failures/',
    },
    {
      id: 'launch-fail',
      title: '软件无法启动或闪退',
      affectedOS: ['Windows', 'macOS', 'Linux'],
      checks: [
        '检查是否同时开启了多个代理软件或旧版残留内核进程（端口 7890 / 10808 被占用）。',
        'Windows 确认系统已安装对应 WebView2 运行时（Tauri 客户端如 Clash Verge Rev 依赖系统 WebView2）。',
        '查看客户端日志文件定位端口冲突或配置文件语法错误。',
      ],
      recovery: '备份配置目录后重置本地配置为默认空白模板，逐项排查端口占用。',
      guideUrl: '/diagnostics/install-and-launch-failures/',
    },
    {
      id: 'sub-import-fail',
      title: '订阅导入失败或提示格式不兼容',
      affectedOS: ['Windows', 'macOS', 'Android', 'iOS', 'Linux', 'OpenWrt'],
      checks: [
        '核对订阅格式与客户端是否匹配：Clash / Mihomo 需 YAML 配置，v2rayN/v2rayNG 常规使用 Base64 节点订阅，sing-box 原生需 JSON。',
        '在浏览器或本地检查订阅链接是否拼写完整、未附带多余空格或中文标点（切勿将真实订阅发给第三方在线转换网站）。',
        '排查是否因旧代理未关闭导致更新订阅请求超时。',
      ],
      recovery: '关闭系统代理后重试更新订阅，或在客户端选择与自身内核一致的订阅入口。',
      guideUrl: '/diagnostics/subscription-import-update-errors/',
    },
    {
      id: 'node-timeout',
      title: '订阅成功但节点全部超时或无法联网',
      affectedOS: ['Windows', 'macOS', 'Android', 'iOS', 'Linux', 'OpenWrt'],
      checks: [
        '首要核对本机系统日期与时间（误差超过 60–90 秒会导致 VMess / TLS / VLESS 握手全部失败）。',
        '确认机场套餐是否在有效期内且流量未耗尽。',
        '切换系统代理模式与 TUN 模式交叉验证，检查是否有其他 VPN 软件或加速器占用了系统路由。',
      ],
      recovery: '开启系统自动时间同步，仅保留单一代理客户端运行后再测试节点延迟。',
      guideUrl: '/diagnostics/tun-and-system-proxy-conflicts/',
    },
    {
      id: 'tun-conflict',
      title: 'TUN 模式异常或虚拟网卡权限受阻',
      affectedOS: ['Windows', 'macOS', 'Android', 'iOS'],
      checks: [
        'Windows 桌面端开启 TUN 通常需要以管理员权限安装服务模式（Service Mode），切勿直接关闭系统防火墙。',
        'Android / iOS 同一时间只能激活一个系统 VPN 配置，需关闭其它 VPN 或广告拦截 VPN 后再启动。',
        '检查当前配置文件中是否存在错误的 DNS fake-ip 网段冲突。',
      ],
      recovery: '先关闭 TUN 模式恢复普通系统代理，卸载重装虚拟网卡服务后再按官方步骤启用。',
      guideUrl: '/diagnostics/tun-and-system-proxy-conflicts/',
    },
    {
      id: 'dns-partial',
      title: '连接后部分应用或网页不可用（DNS / 分流异常）',
      affectedOS: ['Windows', 'macOS', 'Android', 'iOS', 'Linux', 'OpenWrt'],
      checks: [
        '区分浏览器生效但命令行/桌面客户端不生效（系统代理仅覆盖部分应用，需配置终端环境变量或启用 TUN）。',
        '排查本地 DNS 污染或 Fake-IP 缓存未清理导致的域名解析错误。',
        '核对规则分流模式（直连 / 规则 / 全局）是否将目标域名误判为直连。',
      ],
      recovery: '刷新本地 DNS 缓存并切回规则默认 DNS 配置，验证目标站点是否恢复。',
      guideUrl: '/diagnostics/dns-and-partial-app-failures/',
    },
    {
      id: 'post-exit-broken',
      title: '退出代理软件后系统无法正常上网',
      affectedOS: ['Windows', 'macOS', 'Linux'],
      checks: [
        '软件异常崩溃或强制结束进程时，系统 HTTP/SOCKS 代理地址（如 127.0.0.1:7890）未能自动还原。',
        '检查系统网络设置中的「手动代理开关」是否仍处于开启状态。',
        '排查退出前 TUN 虚拟网卡或自定义 DNS（127.0.0.1 / 198.18.0.2）是否仍留在网卡配置中。',
      ],
      recovery: '在系统网络设置中关闭手动代理并将 DNS 恢复为自动获取（DHCP）。',
      guideUrl: '/diagnostics/post-exit-network-recovery/',
    },
  ],
};

// VPN entities (factual)
const vpnEntities = [
  {
    id: 'vpn-proton-free',
    name: 'Proton VPN Free',
    provider: 'Proton AG（瑞士）',
    officialUrl: 'https://protonvpn.com/free-vpn',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    serviceIncluded: true,
    pricingType: '免费基础版 + 付费升级',
    freeQuota: '官方页面注明不限流量（Free 档限定部分节点与单设备）',
    deviceLimit: 'Free 档支持 1 台设备同时连接（以官网实时条款为准）',
    protocols: ['WireGuard', 'OpenVPN', 'Stealth'],
    privacyClaim: '官方宣称无日志政策并公布第三方独立审计报告摘要',
    limitations: 'Free 档不可自由指定全部国家/地区节点，不支持 P2P 流量。',
    testStatus: '尚未实测',
    checkedAt: '2026-12-09',
  },
  {
    id: 'vpn-windscribe-free',
    name: 'Windscribe Free',
    provider: 'Windscribe Limited（加拿大）',
    officialUrl: 'https://windscribe.com/',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Browser Extensions'],
    serviceIncluded: true,
    pricingType: '免费额度版 + 付费 Pro / 自选节点',
    freeQuota: '官方注明注册验证邮箱后通常提供月度限额（未验证额度更低，具体以官网为准）',
    deviceLimit: '官方标注不限制同时连接设备数（受限于总流量额度）',
    protocols: ['WireGuard', 'OpenVPN', 'IKEv2'],
    privacyClaim: '官方隐私声明列出不保留持久连接日志或浏览记录',
    limitations: '免费节点地区受限，超出月度流量额度后需等待重置或付费升级。',
    testStatus: '尚未实测',
    checkedAt: '2026-12-09',
  },
  {
    id: 'vpn-mullvad',
    name: 'Mullvad VPN',
    provider: 'Mullvad VPN AB（瑞典）',
    officialUrl: 'https://mullvad.net/',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    serviceIncluded: true,
    pricingType: '固定月付商业 VPN',
    freeQuota: '无免费版',
    deviceLimit: '官方标注标准账户支持最多 5 台设备同时在线',
    protocols: ['WireGuard', 'OpenVPN'],
    privacyClaim: '支持匿名随机数字账户注册，公开多次独立安全审计报告',
    limitations: '侧重隐私通信而非跨境流媒体或特定区域网络加速。',
    testStatus: '尚未实测',
    checkedAt: '2026-12-09',
  },
  {
    id: 'vpn-cloudflare-warp',
    name: 'Cloudflare WARP (1.1.1.1)',
    provider: 'Cloudflare, Inc.',
    officialUrl: 'https://one.one.one.one/',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    serviceIncluded: true,
    pricingType: '免费公共加密通道（含可选 WARP+）',
    freeQuota: '基础 WARP 免费使用',
    deviceLimit: '按客户端设备激活',
    protocols: ['WireGuard (BoringTun) / MASQUE'],
    privacyClaim: '官方隐私政策声明不出售用户浏览数据，保留限期性能诊断日志',
    limitations: '自动分配就近 Cloudflare 边缘节点，不能自主切换国家或作为跨境流媒体解锁工具。',
    testStatus: '尚未实测',
    checkedAt: '2026-12-09',
  },
];

// Network encyclopedia terms
const networkTerms = [
  { id: 'iepl', term: 'IEPL 专线', category: '传输线路', summary: 'International Ethernet Private Line（国际以太网专线），通过运营商点对点二层链路跨区传输，通常不经过公网国际出口拥堵点。需注意：仅品牌声明宣称使用 IEPL 时应标注“品牌资料记载”，实际路由需独立探测验证。' },
  { id: 'iplc', term: 'IPLC 专线', category: '传输线路', summary: 'International Private Leased Circuit（国际私用出租电路），端到端私有专线带宽成本高于普通公网中转。不同套餐是否全节点接入 IPLC 需以服务商具体条款为准。' },
  { id: 'bgp', term: 'BGP 多线中转', category: '传输线路', summary: '通过 Border Gateway Protocol 接入多家运营商网络的国内入口服务器，再经跨境链路转发至落地节点，兼顾不同省份/运营商接入兼容性。' },
  { id: 'vless', term: 'VLESS 协议', category: '代理协议', summary: 'Xray-core 生态主导的轻量级无状态传输协议，本身不自带重度加密，通常配合 TLS 或 Reality 保障传输层安全与握手性能。' },
  { id: 'vmess', term: 'VMess 协议', category: '代理协议', summary: 'V2Ray 早期核心加密传输协议，强依赖客户端与服务端系统时间同步（通常允许误差在 90 秒内）。' },
  { id: 'trojan', term: 'Trojan 协议', category: '代理协议', summary: '将代理流量伪装为标准 HTTPS (TLS) 通信特征的协议，广泛兼容 Clash、Shadowrocket 等各类主流客户端。' },
  { id: 'shadowsocks', term: 'Shadowsocks (SS)', category: '代理协议', summary: '经典的轻量级加密 SOCKS5 代理协议（现代常用 AEAD 2022 加密套件），性能开销极低，在路由器及移动端普及度最高。' },
  { id: 'hysteria2', term: 'Hysteria 2', category: '代理协议', summary: '基于 QUIC/UDP 拥塞控制的新一代传输协议，在高丢包或跨洋弱网环境下有吞吐优势，但部分企业或校园网会对 UDP 进行限速或阻断。' },
  { id: 'mihomo', term: 'Mihomo 内核', category: '网络内核', summary: '原 Clash.Meta 开源分支演化而来的现代多协议代理内核，支持 VLESS、Hysteria 2、TUIC 与丰富 Clash YAML 分流规则。' },
  { id: 'sing-box', term: 'sing-box 内核', category: '网络内核', summary: '使用 Go 语言编写的通用代理平台内核，采用统一 JSON 配置结构，跨桌面、移动端与 OpenWrt 统一调度能力突出。' },
  { id: 'xray', term: 'Xray-core 内核', category: '网络内核', summary: '由 v2fly 演化出的高性能代理内核，引入了 VLESS、XTLS Vision 与 Reality 等机制。' },
  { id: 'tun', term: 'TUN 虚拟网卡模式', category: '系统接管', summary: '在操作系统内核网络层创建虚拟网卡拦截三层 IP 流量，可接管命令行、游戏及不遵守系统代理设置的桌面应用；需管理员/VPN权限。' },
  { id: 'system-proxy', term: '系统代理模式', category: '系统接管', summary: '修改操作系统的 HTTP/HTTPS/SOCKS 代理地址，浏览器与常规应用生效，无需管理员权限，但部分终端或游戏客户端会绕过。' },
  { id: 'dns-leak', term: 'DNS 分流与 Fake-IP', category: '解析机制', summary: '代理客户端通过 Fake-IP 或 Redir-Host 决定域名在本地还是远端解析，防止 DNS 污染与本地路由误判。' },
  { id: 'ip-types', term: '原生IP / 独享IP / 住宅IP / 机房IP', category: '落地属性', summary: '机房 IP（Datacenter）常见于云厂商；原生 IP 指注册地与广播地一致；住宅 IP（ISP/Residential）属宽带运营商 ASN，部分 AI 或流媒体风控对此更宽容，但成本显著更高。' },
  { id: 'multiplier', term: '流量倍率', category: '计费计量', summary: '节点消耗计费流量的乘数（如 1x 代表实际消耗 1GB 扣除 1GB 套餐额度；0.5x 为半价流量，2x 则双倍扣费）。' },
];

// Cross-library entity deduplication registry
const entityDedup = {
  rules: [
    'ChatGPT、Claude、Gemini、DeepSeek、Kimi、豆包、Midjourney、Runway、ElevenLabs、Suno、Udio 等跨库重复工具复用统一主实体 ID。',
    '严格区分产品平台、底层模型与地区版本：即梦AI ≠ Seedance 模型；Google Flow ≠ Veo 模型；剪映 ≠ CapCut 国际版；Runway 平台 ≠ 其接入的全部第三方模型。',
  ],
  boundaries: [
    { left: '即梦AI', right: 'Seedance', reason: '即梦是创作应用与工作台，Seedance 是字节跳动视频生成模型，独立建档不混同。' },
    { left: 'Google Flow', right: 'Veo', reason: 'Flow 是 AI 视频工作流应用，Veo 是底层视频模型，账户与调用条件各自核对。' },
    { left: '剪映', right: 'CapCut', reason: '面向不同市场运营，会员计费、素材版权与商用许可条款相互独立。' },
    { left: 'Clash / Mihomo', right: 'Clash Verge Rev', reason: 'Mihomo 是底层网络内核，Clash Verge Rev 是加载该内核的图形桌面软件。' },
  ],
  mappings: shortDramaTools.filter((t) => t.existingEntityId).map((t) => ({
    shortDramaId: t.toolId,
    primaryEntityId: t.existingEntityId,
    name: t.name,
  })),
};

// Write all normalized JSON files
const writeJson = (file, obj) => {
  fs.writeFileSync(path.join(dataDir, file), JSON.stringify(obj, null, 2) + '\n', 'utf8');
};

writeJson('brands.json', brands);
writeJson('plans.json', allPlans);
writeJson('price-history.json', {
  rawPriceRowsParsed: rawPriceRowCount,
  deduplicatedPlanCount: allPlans.length,
  historicalBrandPlans: allPlans.filter((p) => p.status === 'historical').length,
  activeVendorReportedPlans: allPlans.filter((p) => p.status !== 'historical').length,
  note: '保留全部原始表格价格记录与去重套餐数；历史品牌套餐明确标记 historical，未核验现行在售状态。',
});
writeJson('clients.json', clients);
writeJson('ai-tools.json', aiTools);
writeJson('resources.json', resources);
writeJson('short-drama.json', {
  tools: shortDramaTools,
  workflowSteps: [
    { step: 1, title: '故事策划与大纲', tools: ['ChatGPT', 'Claude', 'Gemini', 'DeepSeek'], output: '世界观、核心冲突与分集大纲' },
    { step: 2, title: '剧本与对白编写', tools: ['DeepSeek', 'Claude', 'Kimi', '豆包'], output: '结构化分场剧本与人物台词' },
    { step: 3, title: '角色设定与一致性资产', tools: ['Midjourney', 'FLUX', 'ComfyUI', 'ChatGPT Image'], output: '三视图、定妆参考图与角色 Seed/LoRA' },
    { step: 4, title: '分镜画面生成', tools: ['Midjourney', 'Adobe Firefly', 'Canva'], output: '镜头景别草图与关键帧原画' },
    { step: 5, title: '视频片段生成（文/图/参考生视频）', tools: ['可灵AI Kling', 'Seedance', 'Vidu', '海螺AI Hailuo', 'Runway', 'Google Flow / Veo'], output: '5–10 秒原始生成镜头（需统计返工系数）' },
    { step: 6, title: '一站式工作流编排（可选）', tools: ['即梦AI 短剧工作室', 'LTX Studio', 'Higgsfield'], output: '连贯镜头序列预览' },
    { step: 7, title: 'AI 配音、音效与配乐', tools: ['ElevenLabs', 'MiniMax Audio', 'Suno', 'Udio', 'Audacity'], output: '多角色配音干声、BGM 与环境音' },
    { step: 8, title: '剪辑、字幕与画质修复', tools: ['剪映', 'CapCut', 'Adobe Premiere', 'DaVinci Resolve', 'Whisper', 'Topaz Video'], output: '成片时间线、精准字幕与 1080p/4K 导出' },
    { step: 9, title: '权利审核、AI 标识与数据复盘', tools: ['人工版权检查清单'], output: '小说/剧本改编授权、声音肖像授权、平台 AI 声明与真实投放复盘' },
  ],
});
writeJson('entity-dedup.json', entityDedup);
writeJson('keywords.json', allKeywords);
writeJson('questions.json', allQuestions);
writeJson('compatibility.json', compatibility);
writeJson('diagnostics.json', diagnostics);
writeJson('vpn.json', vpnEntities);
writeJson('network-terms.json', networkTerms);
writeJson('sources-registry.json', {
  generatedAt: '2026-12-14',
  archives: Object.entries(sourceFiles).map(([key, filePath]) => ({
    key,
    filename: path.basename(filePath),
    sizeBytes: fs.statSync(filePath).size,
    preservedReadOnly: true,
  })),
  stats: {
    brands: brands.length,
    commercialBrands: brands.filter((b) => b.isCommercial).length,
    normalBrands: brands.filter((b) => !b.isCommercial).length,
    rawPriceRowsParsed: rawPriceRowCount,
    deduplicatedPlans: allPlans.length,
    clients: clients.length,
    aiTools: aiTools.length,
    freeResources: resources.length,
    shortDramaTools: shortDramaTools.length,
    keywordsTotal: allKeywords.length,
    questionsTotal: allQuestions.length,
  },
});

console.log('Ingestion complete:', JSON.stringify({
  brands: brands.length,
  rawPriceRowCount,
  deduplicatedPlans: allPlans.length,
  clients: clients.length,
  aiTools: aiTools.length,
  resources: resources.length,
  shortDramaTools: shortDramaTools.length,
  keywords: allKeywords.length,
  questions: allQuestions.length,
}, null, 2));
