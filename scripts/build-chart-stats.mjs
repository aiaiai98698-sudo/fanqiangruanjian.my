#!/usr/bin/env node
/**
 * Precompute real aggregate statistics from data/*.json into data/chart-stats.json (~3KB)
 * so SvgChart.vue stays ultra-light on homepage without bundling 500KB+ of full JSON datasets.
 */
import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.join(process.cwd(), 'data');
const clients = JSON.parse(fs.readFileSync(path.join(dataDir, 'clients.json'), 'utf8'));
const brands = JSON.parse(fs.readFileSync(path.join(dataDir, 'brands.json'), 'utf8'));
const plans = JSON.parse(fs.readFileSync(path.join(dataDir, 'plans.json'), 'utf8'));
const evidence = JSON.parse(fs.readFileSync(path.join(dataDir, 'evidence.json'), 'utf8'));

const osList = ['Windows', 'macOS', 'Android', 'iOS', 'Linux', 'OpenWrt'];
const platformCounts = osList.map((os) => ({
  label: os,
  count: clients.filter((c) => c.platforms.includes(os)).length,
}));

const coreCounts = [
  { label: 'Mihomo (Meta)', count: clients.filter((c) => c.core.join(' ').includes('Mihomo')).length },
  { label: 'sing-box', count: clients.filter((c) => c.core.join(' ').includes('sing-box')).length },
  { label: 'Xray / v2ray', count: clients.filter((c) => c.core.join(' ').includes('Xray')).length },
  {
    label: '自研 / Surge / Stash',
    count: clients.filter((c) => c.core.join(' ').includes('自研') || c.core.join(' ').includes('Surge') || c.core.join(' ').includes('Stash')).length,
  },
];

// Plan cycle distribution across all 231 plans
const cycleOrder = ['月付', '年付', '一次性', '季付', '半年付', '免费'];
const priceDistribution = cycleOrder
  .map((cycle) => ({
    label: cycle,
    count: plans.filter((p) => p.billingCycle === cycle).length,
  }))
  .filter((x) => x.count > 0);

// Top non-historical lowest unit CNY/GB cost plans
const unitCostPlans = plans
  .filter((p) => p.status !== 'historical' && p.priceCny > 0 && p.trafficGb > 0 && ['月付', '一次性'].includes(p.billingCycle))
  .map((p) => ({
    label: `${p.brandName} · ${p.planName.slice(0, 8)}`,
    cycle: p.billingCycle,
    unitCost: Number((p.priceCny / p.trafficGb).toFixed(3)),
    price: p.priceCny,
    gb: p.trafficGb,
  }))
  .sort((a, b) => a.unitCost - b.unitCost)
  .slice(0, 7);

// Brand client entitlement overview
const proprietaryOnly = brands.filter((b) => /专属客户端登录|不提供订阅|仅.*自研/.test(b.clientsRaw || '')).length;
const thirdPartyListed = brands.filter((b) => /clash|shadowrocket|第三方/i.test(b.clientsRaw || '') && !/不提供订阅/.test(b.clientsRaw || '')).length;
const unspecifiedClients = brands.length - proprietaryOnly - thirdPartyListed;
const entitlementOverview = [
  { label: '明确支持第三方订阅', count: thirdPartyListed },
  { label: '资料提示专属端/有限制', count: proprietaryOnly },
  { label: '原清单未完整写明名单', count: unspecifiedClients },
];

// Non-historical vs historical plan rows
const nonHistBrands = new Set(brands.filter((b) => b.status !== 'historical').map((b) => b.slug));
const nonHistPlansCount = plans.filter((p) => nonHistBrands.has(p.brandSlug)).length;
const histPlansCount = plans.length - nonHistPlansCount;

const evidenceStats = [
  { label: '34家品牌资料覆盖', value: brands.length, total: 34 },
  { label: '具备实测截图品牌', value: new Set(evidence.map((e) => e.brandSlug)).size, total: 34 },
  { label: '28款客户端档案', value: clients.length, total: 28 },
  { label: '已核验GitHub发行版', value: clients.filter((c) => c.releaseVersion).length, total: 28 },
];

const stats = {
  platformCounts,
  coreCounts,
  priceDistribution,
  unitCostPlans,
  entitlementOverview,
  priceHistorySummary: [
    { label: '非历史品牌套餐记录 (29家)', count: nonHistPlansCount },
    { label: '历史档案品牌记录 (5家)', count: histPlansCount },
    { label: '原始表格合计记录', count: plans.length },
  ],
  evidenceStats,
};

fs.writeFileSync(path.join(dataDir, 'chart-stats.json'), JSON.stringify(stats, null, 2) + '\n', 'utf8');
console.log('Generated data/chart-stats.json:', JSON.stringify({
  priceDistribution,
  entitlementOverview,
  nonHistPlansCount,
  histPlansCount,
}));
