#!/usr/bin/env node
/**
 * Unit & business rule verification tests:
 * - Calculators (traffic, subscription cost, short-drama cost)
 * - Local-only config structural inspector (zero external requests)
 * - Exact affiliate URL preservation (15 commercial brands incl. Guangsuyun & Roxi)
 * - Fixed homepage 4-plan order for Guangsuyun
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Import TS calculator logic via Vite/esbuild or simple transpilation?
// Since Node 24 supports native TypeScript stripping! Let's test if Node 24 imports .ts directly or use dynamic import.
const calcMod = await import('../docs/.vitepress/theme/utils/calculators.ts');

// 1. Traffic calculator
const tRes = calcMod.calculateMonthlyTrafficGb({
  hdVideoHoursPerDay: 2,
  uhdVideoHoursPerDay: 0,
  downloadGbPerMonth: 10,
  workDocsGbPerMonth: 5,
  aiUploadGbPerMonth: 5,
  otherGbPerMonth: 0,
  nodeMultiplier: 2,
});
assert.equal(tRes.rawGb, 110); // 2*1.5*30 = 90 + 10 + 5 + 5 = 110
assert.equal(tRes.billedGb, 220);

// 2. Cost calculator (annual amortized vs actual payment, one-time per GB)
const cAnnual = calcMod.calculateSubscriptionCost({
  softwareInitialCost: 0,
  softwareRenewalAnnualCost: 0,
  airportFirstPurchaseAmount: 99,
  airportCycle: '年付',
});
assert.equal(cAnnual.firstPaymentTotal, 99);
assert.equal(cAnnual.estimatedAnnualTotal, 99);
assert.equal(cAnnual.annualAmortizedMonthly, 8.25);
assert.equal(cAnnual.oneTimeCostPerGb, null);

const cOneTime = calcMod.calculateSubscriptionCost({
  softwareInitialCost: 20,
  softwareRenewalAnnualCost: 0,
  airportFirstPurchaseAmount: 147,
  airportCycle: '一次性',
  oneTimeTotalGb: 247,
});
assert.equal(cOneTime.firstPaymentTotal, 167);
assert.equal(cOneTime.oneTimeCostPerGb, 0.595);

// 3. Short-drama cost calculator
const sdRes = calcMod.calculateShortDramaCost({
  episodes: 10,
  secondsPerEpisode: 60,
  reworkFactor: 2.5,
  costPerGeneratedSecond: 1.0,
  softwareSubscriptionAmortized: 200,
  assetCost: 100,
  voiceCost: 100,
  laborCost: 100,
  otherCost: 0,
});
assert.equal(sdRes.estimatedGeneratedSeconds, 1500);
assert.equal(sdRes.generationCost, 1500);
assert.equal(sdRes.totalBudget, 2000);
assert.equal(sdRes.costPerEpisode, 200);

// 4. Config privacy check (pure local, detects Tab indentation & secret warning)
const cfgRes = calcMod.inspectConfigStructureLocally('proxies:\n\t- name: test\n  password: abc');
assert.equal(cfgRes.detectedFormat, 'Clash / Mihomo YAML');
assert.equal(cfgRes.hasSecretWarning, true);
assert.ok(cfgRes.findings.some((f) => f.level === 'error'));

// 5. PROJECT_IDENTITY & fixed commercial order checks
const identity = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'PROJECT_IDENTITY.json'), 'utf8'));
assert.equal(identity.domain, 'https://fanqiangruanjian.my');
assert.equal(identity.brandName, '翻墙软件');
assert.equal(identity.englishBrandName, '');
assert.equal(identity.primaryAirport.affiliateUrl, 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y');
assert.equal(identity.primaryAirport.promoCode, 'AMM');
assert.equal(identity.homepageRepresentativePlans.length, 4);
assert.deepEqual(
  identity.homepageRepresentativePlans.map((p) => p.name),
  ['极速版', '量子版', '轻量版', '致敬斯诺克147永久套餐'],
);

const brands = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/brands.json'), 'utf8'));
assert.equal(brands.length, 34);
const roxi = brands.find((b) => b.name === 'Roxi');
assert.ok(roxi);
assert.equal(roxi.rank, 15);
assert.equal(roxi.affiliateUrl, 'https://www.roxi123.us/leon');

const gsy = brands.find((b) => b.slug === 'guangsuyun');
assert.equal(gsy.plans.length, 7);

// 6. Check all 15 commercial brands rank sequence
assert.deepEqual(
  brands.filter((b) => b.isCommercial).map((b) => b.name),
  identity.fixedCommercialOrder,
);

console.log('PASS: All logic, calculator, privacy, affiliate URL, and fixed commercial order tests passed.');
