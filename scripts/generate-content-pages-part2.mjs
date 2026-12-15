#!/usr/bin/env node
/**
 * Generate Part 2 of site content pages:
 * - /brands/ + 33 remaining brand dossiers (preserving /brands/guangsuyun/)
 * - /recommend/, /ranking/, /pricing/, /pricing/history/, /offers/, /intel/, /tools/
 * - /ai/ + 4 pillars
 * - /ai/short-drama/ + 4 pillars
 * - /resources/ + 2 pillars
 * - /about/, /methodology/, /editorial-policy/, /disclosure/, /privacy/, /terms/, /disclaimer/, /corrections/, /changelog/, /contact/, /sitemap/, /search/, 404.md
 */
import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.join(process.cwd(), 'data');
const docsDir = path.join(process.cwd(), 'docs');

const brands = JSON.parse(fs.readFileSync(path.join(dataDir, 'brands.json'), 'utf8'));
const plans = JSON.parse(fs.readFileSync(path.join(dataDir, 'plans.json'), 'utf8'));
const priceHistory = JSON.parse(fs.readFileSync(path.join(dataDir, 'price-history.json'), 'utf8'));
const evidence = JSON.parse(fs.readFileSync(path.join(dataDir, 'evidence.json'), 'utf8'));
const clients = JSON.parse(fs.readFileSync(path.join(dataDir, 'clients.json'), 'utf8'));
const aiTools = JSON.parse(fs.readFileSync(path.join(dataDir, 'ai-tools.json'), 'utf8'));
const shortDrama = JSON.parse(fs.readFileSync(path.join(dataDir, 'short-drama.json'), 'utf8'));
const entityDedup = JSON.parse(fs.readFileSync(path.join(dataDir, 'entity-dedup.json'), 'utf8'));
const resources = JSON.parse(fs.readFileSync(path.join(dataDir, 'resources.json'), 'utf8'));

function writePage(relPath, content) {
  const full = path.join(docsDir, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.trim() + '\n', 'utf8');
}

function escapeYaml(str) {
  return String(str || '').replace(/"/g, '\\"').replace(/\n+/g, ' ').trim();
}

function sanitizeCjkUrls(text) {
  // Ensure no bare URL touches Chinese punctuation directly
  return String(text || '').replace(/(https?:\/\/[^\s)）\]`>]+)/g, ' `$1` ');
}

// 1. /brands/index.md + 33 Brand Dossiers (skipping guangsuyun)
writePage(
  'brands/index.md',
  `---
title: "全部 34 家机场品牌数据库与软件兼容性档案"
shortTitle: "机场品牌"
description: "完整收录 15 家固定商业推荐与 19 家普通收录机场品牌（含历史档案标示），按客户端兼容、协议支持、套餐价格与实测证据归档。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 全部 34 家机场品牌数据库与软件兼容性档案

<div class="ss-answer-box">
<strong>建库与排序声明（Answer-First）：</strong>本数据库完整导入 <strong>34 家</strong>品牌档案，包含 <strong>01—15 号固定商业推荐顺序</strong>（光速云第一主推）与 <strong>16—34 号普通收录</strong>。商业顺序不等于客观性能或稳定性排名；历史档案明确标注「历史档案」，不与现行在售套餐混排。
</div>

<BrandDirectory />

## 34 家品牌档案与客户端条件静态总览

| 序号 | 品牌名称 | 收录类型 | 套餐记录数 | 客户端与订阅资料 | 实测截图 | 品牌档案 |
|---:|---|---|---:|---|---|---|
${brands
  .map((b) => {
    const hasEv = evidence.some((e) => e.brandSlug === b.slug);
    return `| ${String(b.rank).padStart(2, '0')} | ${b.name} | ${b.status === 'historical' ? `${b.tier}（历史）` : b.tier} | ${b.planCountDedup} | ${b.clientsRaw ? b.clientsRaw.slice(0, 45) : '待核对'} | ${hasEv ? '已归档' : '暂无'} | [查看评测](/brands/${b.slug}/) |`;
  })
  .join('\n')}

## 常见问题解答

### 固定商业推荐顺序是如何排列的？
01 光速云至 15 Roxi 的展示顺序源自本项目商业推荐规则配置，并非依据单次测速或网速快慢排出。如需纯粹按照价格或流量单价比较，请查看 [客观价格对比榜](/ranking/) 与 [全站套餐价格表](/pricing/)。
`,
);

for (const b of brands) {
  if (b.slug === 'guangsuyun') continue;
  const brandEvidence = evidence.filter((e) => e.brandSlug === b.slug);
  const brandPlans = b.plans || [];
  const isHist = b.status === 'historical';

  const planTable = brandPlans.length
    ? `| 套餐名称 | 计费周期 | 价格 | 标称流量 | 流量周期 | 资料状态 |
|---|---|---:|---|---|---|
${brandPlans
  .map(
    (p) =>
      `| ${p.planName} | ${p.billingCycle} | ${p.priceDisplay || (p.priceCny !== null ? `¥${p.priceCny}` : '未知')} | ${p.trafficRaw || '见档案'} | ${p.trafficPeriod} | ${p.status === 'historical' ? '历史记录' : '品牌资料'} |`,
  )
  .join('\n')}`
    : `当前原始档案未列出完整表格套餐记录，购买前请先向服务商控制台核实实时套餐价格。`;

  const statusLabelMap = (s) => {
    let out = String(s || '');
    out = out.replace(/vendor_reported/g, '服务商资料');
    out = out.replace(/user_supplied/g, '用户提供资料');
    out = out.replace(/historical/g, '历史记录');
    out = out.replace(/not_tested/g, '尚未实测');
    out = out.replace(/unknown/g, '待核对');
    return out;
  };

  const factsRows = (b.facts || [])
    .filter((f) => !f.factId.endsWith('-entry'))
    .map((f) => `| ${f.relation} | ${sanitizeCjkUrls(f.value.replace(/\*\*/g, ''))} | ${statusLabelMap(f.status)} |`)
    .join('\n');

  const faqBlock = (b.faq && b.faq.length > 0
    ? b.faq
    : [
        { q: `${b.name} 支持哪些代理客户端？`, a: `${b.clientsRaw || '原始资料未完整写明全部第三方客户端支持列表，购买前需向客服确认是否支持 Clash 或 Shadowrocket 等常用格式。'}` },
        { q: `${b.name} 是否有本站实测截图证据？`, a: `${brandEvidence.length > 0 ? `本站已保留 ${brandEvidence.length} 份该品牌的实测截图快照，但仅代表当次测试时间点结果，不代表长期稳定性。` : '当前档案批次中暂无该品牌的实测截图，性能指标标注为尚未实测。'}` },
      ]
  )
    .map((f) => `### ${f.q}\n${sanitizeCjkUrls(f.a)}`)
    .join('\n\n');

  const ctaSection = b.affiliateUrl
    ? isHist
      ? `<div class="ss-notice-box">
<strong>历史状态提醒：</strong>本品牌在原始档案中标记为历史记录或待核验状态，历史入口链接仅供参考留档（<code>${b.affiliateUrl}</code>），当前是否在售与可用性未经本站独立验证。
</div>`
      : `<AffiliateCTA href="${b.affiliateUrl}" label="前往 ${escapeYaml(b.name)} 官网核对套餐" brandName="${escapeYaml(b.name)}"${b.promoCode && /^[A-Za-z0-9_-]{2,24}$/.test(b.promoCode) ? ` promoCode="${escapeYaml(b.promoCode)}"` : ''} />`
    : `<div class="ss-notice-box">
<strong>入口状态说明：</strong>原始档案暂未收录可确认归属的推广注册地址，请勿轻信搜索结果中的未知仿冒域名。
</div>`;

  writePage(
    `brands/${b.slug}/index.md`,
    `---
title: "${escapeYaml(b.seoTitle)}"
shortTitle: "${escapeYaml(b.name)}"
description: "${escapeYaml(b.metaDescription || b.answerFirst)}"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "${b.checkedAt || '2026-12-14'}"
---

# ${b.h1}

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>${sanitizeCjkUrls(b.answerFirst).replace(/\n+/g, ' ')}
</div>

${ctaSection}

## 1. 客户端软件适配与购买前软件核查

在本站的软件优先研究体系下，选择 ${b.name} 之前应先核对其**自研客户端与第三方通用订阅兼容边界**：

- **资料记载客户端支持情况**：${sanitizeCjkUrls(b.clientsRaw || '原始资料未完整列出全部第三方客户端范围，下单前建议先联系客服确认 Clash / Shadowrocket / sing-box 格式支持情况。')}
- **购买界限提醒**：购买 ${b.name} 的订阅服务费用**不包含** iOS 付费客户端软件（如 Shadowrocket、Stash、Surge）的 App Store 购买费用。桌面与安卓端建议优先采用经过 [官方入口核验](/download/) 的开源软件（如 [Clash Verge Rev](/software/clash-verge-rev/)、[v2rayN](/software/v2rayn/)、[FlClash](/software/flclash/)、[v2rayNG](/software/v2rayng/)）。
- **实时兼容性检测**：可前往 [五层兼容性查询工具](/compatibility/) 核对您的设备平台、协议与格式。

## 2. 套餐价格与流量配置记录（共 ${brandPlans.length} 档）

${planTable}

${b.isCommercial ? `注：${b.name} 属于本站固定商业推荐队列第 ${b.rank} 位，建议先从短周期月付小额试错验证本地宽带适配度，再评估季度或年度付款。` : `注：${b.name} 属于普通收录档案${isHist ? '（含历史档案记录）' : ''}，请以服务商实际实时控制台显示为准。`}

## 3. 线路、协议与事实核对台账

| 实体关系维度 | 原始资料内容 | 核验/来源状态 |
|---|---|---|
${factsRows || '| 基本信息 | 见原始档案汇总 | 待核对 |'}

## 4. 实测证据与数据局限

${brandEvidence.length > 0
  ? `本站保留了 ${b.name} 的 **${brandEvidence.length} 份** 原始测试截图（均保留了 0B/低速/失败样本，未作美化删改），仅反映对应截图时间点与测试后端的瞬时表现：\n\n<EvidencePanel brandSlug="${b.slug}" :dark="true" />`
  : `当前归档批次中**暂无 ${b.name} 的实测测速截图**。所有性能宣称与地区解锁描述均属于服务商或用户提供的原始文字资料，本站严格将其标记为「尚未实测」，不生成虚假速度曲线。`}

## 5. 购买前检查清单与延伸比较

1. 核对软件版本：确保已安装对应系统与 CPU 架构的正版客户端（[查看软件版本表](/releases/)）。
2. 核算真实费用：如果选年付或一次性方案，可用 [订阅成本计算器](/tools/) 算清首年实付总额。
3. 横向对照参考：${b.compareTargets ? `可对比对象：${b.compareTargets}。` : ''}[前往 34 家机场横向对比工具](/compare/) 或查看主推品牌 [光速云万字旗舰深评](/brands/guangsuyun/)。

## 常见问题解答

${faqBlock}
`,
  );
}

// 2. Commercial Pillars: /recommend/, /ranking/, /pricing/, /pricing/history/, /offers/, /intel/, /tools/
writePage(
  'recommend/index.md',
  `---
title: "机场推荐与客户端订阅服务指南（15 家商业精选 + 软件兼容性核对）"
shortTitle: "机场推荐"
description: "整理兼容 Clash Verge Rev、Shadowrocket、v2rayN 等主流代理客户端的 15 家商业推荐机场，光速云第一主推，明确区分商业排名与客观价格数据。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 机场推荐与客户端订阅服务指南

<div class="ss-answer-box">
<strong>推荐原则与利益披露（Answer-First）：</strong>本站以软件工具为核心入口，代理客户端免费开源不自带网络节点。以下 <strong>01—15 号机场推荐队列为本站固定商业展示顺序</strong>（第一主推：光速云），部分入口含联盟推广代码；商业排序不等于全网绝对测速排名，购买前请务必结合您的客户端格式与本地宽带实际测试。
</div>

## 1. 第一商业推荐：光速云（四档固定代表套餐）

<FeaturedAirport />

## 2. 全部 15 家固定商业推荐顺序一览

| 商业展示序 | 品牌名称 | 资料核心定位 | 客户端与协议线索 | 详情与套餐 |
|---:|---|---|---|---|
${brands
  .filter((b) => b.isCommercial)
  .map(
    (b) =>
      `| ${String(b.rank).padStart(2, '0')} | **${b.name}** | ${b.focus} | ${b.clientsRaw ? b.clientsRaw.slice(0, 42) : '见品牌页'} | [查看评测](/brands/${b.slug}/) |`,
  )
  .join('\n')}

## 3. 按常见软件与使用场景筛选入口

- **兼容 Clash Verge Rev / OpenClash**：选型时优先确认服务商下发 Mihomo / Clash YAML 订阅，参考 [光速云](/brands/guangsuyun/)、[暮光加速](/brands/twilight/)、[飞猫云](/brands/flycat/)。
- **预算与低价入门研究**：直接查看 [套餐价格筛选数据库](/pricing/) 或 [按价格口径整理的客观对比榜](/ranking/)。
- **先测后买纪律**：任何机场均建议优先买 1 个月或最小周期验证本地三网（电信/联通/移动）晚高峰表现后再考虑续费年付。

## 常见问题解答

### 这里的 15 家商业推荐顺序是按测速快慢排的吗？
不是。该 15 家顺序属于本站既定的商业展示与编辑推荐位顺序；如果您希望严格按照月付最低价、年付折合月价或单位 GB 价格查看客观排行，请访问 [机场客观对比排行页](/ranking/)。

### 为什么有些品牌同时出现在这里又在软件页面提到？
代理软件与机场服务是产业链上下游关系：客户端负责软件运行与加密，机场负责提供节点与订阅。在本站，软件下载链接与机场注册链接始终严格分离并明确披露。
`,
);

// /ranking/ - Objective comparable price metrics ONLY (never fake speed/stability rank!)
const annualPlans = plans
  .filter((p) => p.status !== 'historical' && p.billingCycle === '年付' && p.priceCny && p.priceCny > 0)
  .sort((a, b) => a.priceCny - b.priceCny)
  .slice(0, 15);

const monthlyPlans = plans
  .filter((p) => p.status !== 'historical' && p.billingCycle === '月付' && p.priceCny && p.priceCny > 0)
  .sort((a, b) => a.priceCny - b.priceCny)
  .slice(0, 15);

writePage(
  'ranking/index.md',
  `---
title: "机场客观口径排行：按月付起步价与年付实付金额对比（非速度榜）"
shortTitle: "客观排行"
description: "严格基于可比价格字段排列非历史品牌的月付低价档与年付实付档，明确声明不使用非同期测速截图伪造网速或稳定性排行榜。"
schemaType: Dataset
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 机场客观口径排行：仅对可比价格维度排序（非速度与稳定性榜）

<div class="ss-answer-box">
<strong>排行方法论红线（Answer-First）：</strong>客观排行必须具备「同一可比口径」。由于归档测速图测试时间、协议（SS vs VLESS）及后端带宽并不完全一致，<strong>本站拒绝制造虚假的“网速排行榜”或“安全稳定性排行榜”</strong>。本页仅对原始档案中具备明确数值的「非历史品牌月付/年付起步价」作客观数学排序，价格状态仍需下单前向官方核实。
</div>

## 1. 年付档位低门槛客观对比（按原始年付实付总额升序）

| 序号 | 品牌名称 | 套餐名称 | 年付实付金额 | 折合每月参考 | 标称流量 | 档案页 |
|---:|---|---|---:|---:|---|---|
${annualPlans
  .map(
    (p, i) =>
      `| ${i + 1} | ${p.brandName} | ${p.planName} | ¥${p.priceCny} | ¥${(p.priceCny / 12).toFixed(2)}/月 | ${p.trafficRaw || '见档案'} (${p.trafficPeriod}) | [核对档案](/brands/${p.brandSlug}/) |`,
  )
  .join('\n')}

## 2. 月付档位低门槛客观对比（按原始月付金额升序）

| 序号 | 品牌名称 | 套餐名称 | 月付实付金额 | 标称流量 | 单位流量参考 | 档案页 |
|---:|---|---|---:|---|---:|---|
${monthlyPlans
  .map(
    (p, i) =>
      `| ${i + 1} | ${p.brandName} | ${p.planName} | ¥${p.priceCny} | ${p.trafficRaw || '见档案'} | ${p.trafficGb ? `¥${(p.priceCny / p.trafficGb).toFixed(3)}/GB` : '未知'} | [核对档案](/brands/${p.brandSlug}/) |`,
  )
  .join('\n')}

## 常见问题解答

### 年付最便宜是否代表性价比最高或最稳定？
不代表。低价年付通常伴随较低月流量上限（如 60GB–69GB/月）、更严格的设备或倍率限制，且年付本身承担全年的运营存续风险。选型时务必同步阅读各品牌的 [完整档案](/brands/) 与 [实测证据说明](/evidence/)。
`,
);

writePage(
  'pricing/index.md',
  `---
title: "机场套餐价格与历史价格数据库（231 条原始表格记录完整梳理）"
shortTitle: "套餐价格"
description: "汇总 34 家机场品牌共 231 条原始价格记录，支持按月付、季付、年付、一次性流量包及预算上限交互筛选，并单独区分历史档案记录。"
schemaType: Dataset
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 机场套餐价格数据库（231 条原始记录汇总与筛选）

<div class="ss-answer-box">
<strong>数据盘点结论（Answer-First）：</strong>本次共完整导入 <strong>${priceHistory.rawPriceRowsParsed} 条</strong>原始表格价格记录（去重后 <strong>${priceHistory.deduplicatedPlanCount} 档</strong>），其中包含明确标记为历史档案的记录 <strong>${priceHistory.historicalBrandPlans} 条</strong>与非历史品牌资料记录 <strong>${priceHistory.activeVendorReportedPlans} 条</strong>。所有数据源自归档文档，不等于今天无需确认的实时在售报价。
</div>

<PlanPriceTable />

## 延伸价格工具与历史档案

- 历史价格与变更记录：[查看历史套餐与价格变动专题](/pricing/history/)
- 软件与订阅总成本核算：[打开软件 + 机场年度费用计算器](/tools/)

## 常见问题解答

### 年付折算成每月几块钱，能不能只买一个月按这个单价结账？
不能。年付折算月价只是财务摊销参考（如光速云 99元/年 ÷ 12 ≈ 8.25元/月），结账时必须一次性预付整年款项；若只想单月试用，必须选择对应品牌的月付套餐。
`,
);

writePage(
  'pricing/history/index.md',
  `---
title: "机场历史套餐价格档案与停售/旧记录隔离说明"
shortTitle: "历史价格"
description: "专门汇总标记为历史档案的机场套餐价格记录，防止将已过期或历史测试期的报价混入现行在售价格榜单。"
schemaType: Dataset
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 机场历史套餐价格档案与隔离说明

<div class="ss-answer-box">
<strong>为什么单独设立历史价格档案？</strong>部分收录品牌（如 Firefly、宇宙云、灵动云、浪网、边缘节点等）的原始资料来自特定历史时间段记录（例如 2026 年 8 月或更早批次）。如果把历史报价直接混入现行推荐对比，极易造成“标价 5 元/96 元但官网实际已调价或下架”的误导。
</div>

## 已标注历史状态的品牌记录汇总

| 品牌名称 | 套餐名称 | 周期 | 历史标价 | 标称流量 | 归档详情 |
|---|---|---|---:|---|---|
${plans
  .filter((p) => p.status === 'historical')
  .map((p) => `| ${p.brandName} | ${p.planName} | ${p.billingCycle} | ${p.priceDisplay || `¥${p.priceCny}`} | ${p.trafficRaw || '未知'} | [查看档案](/brands/${p.brandSlug}/) |`)
  .join('\n')}

## 常见问题解答

### 历史档案里的品牌现在还能买吗？
不确定。标记为「历史记录」仅表示本站原始采集档案具有明确历史时间戳，且未对当前在售状态做实时二次核验；如需购买，请优先考察信息更新且在售结构明确的商业推荐品牌。
`,
);

writePage(
  'offers/index.md',
  `---
title: "机场优惠码、新人折扣与活动适用边界汇总"
shortTitle: "优惠信息"
description: "汇总已收录品牌档案中的优惠码（如光速云新人优惠码 AMM）及多周期折扣限制，绝不制造虚假倒计时或扩大优惠适用范围。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 机场优惠码与折扣规则核查表

<div class="ss-answer-box">
<strong>优惠披露原则（Answer-First）：</strong>优惠码有效性随服务商后台运营政策随时变更。本站仅如实列示原始档案中明确记录的优惠码与<strong>不打折例外条款</strong>，绝不制造虚假限时倒计时弹窗。
</div>

## 已知优惠码与多周期折扣记录

| 品牌名称 | 优惠码 / 邀请码 | 原资料记载规则与例外限制 | 品牌详情 |
|---|---|---|---|
${brands
  .filter((b) => b.promoCode)
  .map(
    (b) =>
      `| **${b.name}** | \`${b.promoCode}\` | ${b.slug === 'guangsuyun' ? '新人优惠码 AMM；轻量版(99元/年)与147元一次性套餐明确不打折；极速版及定制版记载半年9折/年付8折/两年75折/三年7折' : '实际减免幅度与当前活动适用套餐以结账页面实时显示为准'} | [查看详情](/brands/${b.slug}/) |`,
  )
  .join('\n')}

## 常见问题解答

### 为什么光速云 99 元轻量版结账时输入 AMM 没有再打折？
根据光速云原始品牌资料，轻量版（99 元/年）与致敬斯诺克 147 永久套餐（147 元/次）属于特惠/特定规则套餐，原资料明确注明**不打折**；其余常规周期档位适用情况以收银台实时显示为准。
`,
);

writePage(
  'intel/index.md',
  `---
title: "网络软件与机场消费风险情报与避坑指南"
shortTitle: "风险情报"
description: "剖析仿冒开源客户端木马、虚假测速榜单、长期预付跑路风险、共享 Apple ID 锁机与个人订阅泄露五大高发安全消费陷阱。"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 网络软件与机场消费风险情报与避坑指南

<div class="ss-answer-box">
<strong>消费安全底线（Answer-First）：</strong>网络代理行业缺乏统一售后监管，核心风险集中在两头：<strong>软件下载端</strong>（仿冒木马客户端与共享苹果账号）与<strong>服务预付端</strong>（超低价年付诱饵、虚假满速测速图与不明在线订阅转换泄密）。
</div>

## 五大高频风险场景与自保对策

1. **仿冒 GitHub 仓库与搜索引擎高仿下载站**：不法分子常购买广告位伪装成 Clash Verge Rev 或 v2rayN 官网，在安装包内捆绑远程控制或数字货币窃密程序。对策：只认准官方仓库用户名并核对 SHA-256 哈希，详见 [官方入口核验指南](/download/)。
2. **用“共享 Apple ID”下载 Shadowrocket 导致的激活锁勒索**：切勿在手机主系统「设置」中登录他人公开账号，这会让对方获得远程抹除或锁定设备的权限。
3. **跨期预付两年/三年“永久套餐”的跑路风险**：低价长周期预付虽折算月价诱人，但服务商一旦失联或停运即无法维权。对策：优先月付或小额年付，不轻易大额囤积长周期套餐。
4. **“在线订阅转换网站”泄露个人订阅凭据**：把个人机场订阅链接直接粘贴进第三方未知在线转换器，等同于把账号密码交由他人托管。请坚持在客户端本地使用兼容格式或只用纯前端检查工具。
5. **用虚假美化过的测速图引导冲动消费**：真正客观的测试必定包含延迟异常、0B 超时或部分平台解锁失败样本，可对照本站 [实测证据库](/evidence/) 学会识别真实测速报表。

## 常见问题解答

### 遇到购买后官方域名打不开怎么办？
服务商前端官网域名常因网络波动或域名更换无法直接打开，但订阅后端与节点可能仍在正常运转；请保留服务商官方公告频道与备用入口记录，不轻信陌生人发来的所谓“新官网重置充值链接”。
`,
);

writePage(
  'tools/index.md',
  `---
title: "软件与订阅决策工具箱（流量估算 / 成本计算 / 兼容与对比）"
shortTitle: "对比与工具"
description: "集成月度代理流量估算器、软件买断+机场订阅年度总支出计算器、28 款代理软件对比与 34 家机场横向比较工具。"
schemaType: WebApplication
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 软件与订阅决策工具箱

<div class="ss-answer-box">
<strong>工具定位（Answer-First）：</strong>所有计算器与对比工具均基于您手动输入的真实参数与已核验原始档案进行透明计算，<strong>绝不隐蔽修改商业推荐排名</strong>，也绝不把估算用量冒充为真实软件监测数据。
</div>

## 1. 月度代理流量需求估算器

<TrafficCalculator />

## 2. 软件授权 + 机场订阅真实支出计算器

<CostCalculator />

## 3. 更多专项工具快速跳转

- [五层客户端与机场订阅兼容性查询 + 本地配置格式检查](/compatibility/)
- [28 款代理软件横向参数对比](/compare/software/)
- [34 家机场品牌横向对比](/compare/)
- [AI 短剧与漫剧制作成本预算工具](/ai/short-drama/#cost-calculator)

## 常见问题解答

### 为什么年度成本计算器里把“软件购买费”和“机场订阅费”分开填？
因为开源软件（如 Clash Verge Rev、v2rayN）费用为 0，而苹果 iOS 软件（如 Shadowrocket、Stash）属于向 App Store 支付的一次性购买费用；机场订阅则是按周期向服务商续费的流量费用。两者分账核算才不会重复算错年度支出。
`,
);

// 3. AI Tools (/ai/ + 4 pillars)
writePage(
  'ai/index.md',
  `---
title: "AI 工具大全与网络使用条件研究（45 份独立档案）"
shortTitle: "AI工具"
description: "完整导入 8 大分类共 45 款 AI 工具档案，覆盖 ChatGPT、Claude、Gemini、Codex、Cursor、Runway、Ollama 等，区分地区账号政策与网络代理条件。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# AI 工具大全与网络使用条件研究（45 份档案）

<div class="ss-answer-box">
<strong>网络与资格边界声明（Answer-First）：</strong>本库共收录 <strong>${aiTools.length} 款</strong> AI 工具（含历史档案）。必须明确：<strong>购买机场节点能打通网络层连接，但不能直接代替平台自身的账号注册资格、年龄限制、发卡行风控或企业组织策略</strong>；且本库不虚构任何当前模型报价与免费额度，实时费用请点击各官方产品入口核对。
</div>

## 1. 45 款 AI 工具交互式分类检索

<AiDirectory />

## 2. 专题研究文章

- [对话助手专题研究（ChatGPT / Claude / Gemini / DeepSeek / Kimi）](/ai/chat-assistants/)
- [编程开发与办公翻译工具专题（Codex / Antigravity / Claude Code / Cursor）](/ai/coding-and-office/)
- [图像设计与视频生成工具专题（Midjourney / FLUX / Runway / 可灵 / 即梦）](/ai/image-and-video/)
- [本地 AI 部署、自动化与跨境网络条件专题（Ollama / Dify / n8n）](/ai/local-ai-and-network/)
- **重点垂直扩展**：[AI 短剧与 AI 漫剧制作全流程专题（40 款工具 + 成本 + 版权）](/ai/short-drama/)

## 3. 45 款 AI 工具静态全表

| 工具名称 | 分类 | 提供方 | 档案核对状态 | 官方入口 |
|---|---|---|---|---|
${aiTools.map((t) => `| ${t.name} | ${t.category} | ${t.provider} | ${t.status} | [官方入口](${t.officialUrl}) |`).join('\n')}

## 常见问题解答

### 为什么连上了代理软件，打开 ChatGPT 或 Gemini 还是提示不可用？
这通常涉及出口 IP 风控（例如部分香港 IP 无法使用 Gemini 或仅支持部分 App）或浏览器残留 Cookie 定位，以及账号本身所在区域政策限制。可参照本站 [实测解锁样本分析](/brands/guangsuyun/) 合理切换新加坡/美国/日本节点验证。
`,
);

const aiPillars = [
  {
    slug: 'chat-assistants',
    title: '对话助手 AI 工具专题：ChatGPT、Claude、Gemini 与国产大模型对比研究',
    shortTitle: '对话助手专题',
    cats: ['对话助手'],
  },
  {
    slug: 'coding-and-office',
    title: 'AI 编程开发与办公翻译工具专题（Codex / Claude Code / Cursor / DeepL）',
    shortTitle: '编程与办公专题',
    cats: ['编程开发', '办公翻译', '搜索研究'],
  },
  {
    slug: 'image-and-video',
    title: 'AI 图像设计与视频生成工具专题（Midjourney / FLUX / Runway / 可灵 / 即梦）',
    shortTitle: '图像与视频专题',
    cats: ['图像设计', '视频制作'],
  },
  {
    slug: 'local-ai-and-network',
    title: '本地 AI 模型运行与自动化工作流（Ollama / LM Studio / Dify / n8n）',
    shortTitle: '本地AI与自动化',
    cats: ['语音音乐', '本地与自动化'],
  },
];

for (const p of aiPillars) {
  const subset = aiTools.filter((t) => p.cats.includes(t.category));
  writePage(
    `ai/${p.slug}/index.md`,
    `---
title: "${escapeYaml(p.title)}"
shortTitle: "${escapeYaml(p.shortTitle)}"
description: "梳理${escapeYaml(p.cats.join('、'))}共 ${subset.length} 款 AI 工具的官方入口、使用边界、网络依赖与对比角度。"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# ${p.title}

<div class="ss-answer-box">
<strong>专题导读（Answer-First）：</strong>本专题整理 ${p.cats.join('、')} 方向共 <strong>${subset.length} 款</strong>工具档案。所有产品订阅权益、API 按量计费与地区可用条件相互独立，使用前务必以对应官网最新条款为准。
</div>

## 涉及工具明细表

| 工具名称 | 提供方 | 核心定位摘要 | 官方入口 |
|---|---|---|---|
${subset.map((t) => `| **${t.name}** | ${t.provider} | ${t.answerFirst} | [查看官网](${t.officialUrl}) |`).join('\n')}

## 网络连接与客户端配合提示

如果使用境外 CLI 编程工具（如 Claude Code、Codex）或本地拉取 Hugging Face / Ollama 权重遇到终端超时，仅靠浏览器系统代理无法生效，请配合桌面端 [开启 TUN 虚拟网卡模式](/guides/clash-verge-rev-system-proxy-tun/) 或为终端会话配置代理环境变量。

## 常见问题解答

### 免费版对话额度用完后能否靠切换代理 IP 重置？
现代大型 AI 平台多基于注册账户与支付风控计算额度，切勿试图通过异常手段绕过地区或账户验证政策；如需稳定开发调用建议根据官方计费标准合理规划用量。
`,
  );
}

// 4. AI Short Drama (/ai/short-drama/ + 4 pillars)
writePage(
  'ai/short-drama/index.md',
  `---
title: "AI 短剧与 AI 漫剧制作全流程大全（40 款工具、九步工作流与成本版权）"
shortTitle: "AI短剧与漫剧"
description: "完整导入 6 大类共 40 款 AI 短剧与漫剧工具档案，涵盖九步工业化制作工作流、多模型边界辨析（即梦≠Seedance / Flow≠Veo）、返工成本计算器与商用版权检查清单。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# AI 短剧与 AI 漫剧制作全流程大全（40 款工具与实务研究）

<div class="ss-answer-box">
<strong>专题边界声明（Answer-First）：</strong>本专题共收录 <strong>${shortDrama.tools.length} 款</strong> AI 短剧/漫剧制作工具（包含传统剪辑与音频辅助软件）。本专题<strong>不是影视盗版资源下载库</strong>，未虚构任何成片播放量或收益神话，并严格区分工具与底层模型（例如：即梦 ≠ Seedance、Flow ≠ Veo、剪映 ≠ CapCut）。
</div>

## 1. 九步制作工作流与环节分工

| 阶段 | 核心制作环节 | 代表参考工具 | 环节产出与要点 |
|---:|---|---|---|
${shortDrama.workflowSteps.map((s) => `| ${s.step} | **${s.title}** | ${s.tools.join(' · ')} | ${s.output} |`).join('\n')}

## 2. 跨库实体去重与模型/产品边界说明

${entityDedup.boundaries.map((b) => `- **${b.left} ≠ ${b.right}**：${b.reason}`).join('\n')}

## 3. 40 款短剧与漫剧制作工具交互筛选

<ShortDramaDirectory />

## 4. AI 短剧与漫剧单集制作成本估算器 {#cost-calculator}

<ShortDramaCost />

## 5. 深度专题研究

- [AI 短剧九步标准化制作工作流详解](/ai/short-drama/workflow-9-steps/)
- [角色一致性控制与分镜图像生产实务](/ai/short-drama/character-consistency-and-storyboard/)
- [AI 短剧抽卡返工系数与单集预算管控](/ai/short-drama/cost-budget-and-rework/)
- [小说改编、肖像声音授权与 AI 标识合规清单](/ai/short-drama/copyright-and-commercial-rights/)

## 常见问题解答

### 制作 AI 短剧是否一定要购买海外代理服务？
不一定。如果您完全使用国内合规部署的模型（如可灵 AI、即梦 AI、海螺 AI、豆包、剪映等），通常直连即可操作；仅当工作流涉及访问 Runway、Google Flow、ElevenLabs、Midjourney 等境外平台时，才需要合法合规的跨境网络通道并注意大文件上传下载流量消耗。

### 为什么成本估算器里有「生成与返工系数」？
AI 视频生成并非一次抽卡就能直接剪辑入库，人物崩坏、动作穿模、口型不合等原因往往需要重复生成 2—5 次甚至更多才能挑出可用片段。如果不把返工系数计入预算，实际积分和秒数成本会被严重低估。
`,
);

const sdPillars = [
  {
    slug: 'workflow-9-steps',
    title: 'AI 短剧九步工业化制作工作流：从剧本大纲到成片复盘',
    shortTitle: '九步制作工作流',
    desc: '详述剧本策划、角色资产定妆、分镜绘制、图/文生视频、AI 配音配乐、后期剪辑及权利审核九大环节协同逻辑。',
  },
  {
    slug: 'character-consistency-and-storyboard',
    title: 'AI 漫剧与短剧角色一致性与分镜控制实务研究',
    shortTitle: '角色一致性与分镜',
    desc: '梳理三视图资产、固定参考图、图生视频与局部重绘在维持同一角色跨镜头外观连贯性中的工程思路与局限。',
  },
  {
    slug: 'cost-budget-and-rework',
    title: 'AI 短剧成本结构与抽卡返工系数预算控制',
    shortTitle: '制作成本与返工',
    desc: '拆解视频生成秒数计费、会员分摊、配音素材、剪辑人工成本，并避免把积分、美元和人民币直接混合相加。',
  },
  {
    slug: 'copyright-and-commercial-rights',
    title: 'AI 短剧版权、人物肖像声音与商用发布合规检查清单',
    shortTitle: '版权与商用清单',
    desc: '针对剧本改编授权、未经许可声音克隆红线、AI 生成物标识声明与平台商用规则建立发布前核查清单。',
  },
];

for (const p of sdPillars) {
  writePage(
    `ai/short-drama/${p.slug}/index.md`,
    `---
title: "${escapeYaml(p.title)}"
shortTitle: "${escapeYaml(p.shortTitle)}"
description: "${escapeYaml(p.desc)}"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# ${p.title}

<div class="ss-answer-box">
<strong>核心观点（Answer-First）：</strong>${p.desc}
</div>

## 关键实务检查项

1. **先锁定故事剧本与角色三视图资产再批量生视频**：切忌未统一画风和服装描述就直接批量生成视频，否则返工抽卡浪费极其严重。
2. **网络大文件传输流量评估**：高清视频片段与分镜原画上传下载单集往往消耗数 GB 至数十 GB 流量，使用境外平台时可配合 [月度流量估算器](/tools/) 避免套餐中途耗尽。
3. **严格遵守权利与商用边界**：禁止未经授权克隆真实演员或配音员声线，禁止搬运未获改编授权的网文小说；发布时按各视频平台规定如实标注 AI 辅助生成标识。

## 返回工具与工作流总库

- [回到 AI 短剧与漫剧 40 款工具总览与预算器](/ai/short-drama/)

## 常见问题解答

### 免费试用账户生成的 AI 短剧视频可以直接用于商业投放变现吗？
不一定。许多 AI 视频与音频平台在免费档下附带非商用授权条款（NC）或强制水印，务必在订阅对应商用等级套餐并阅读最新服务条款后再投入商业发行。
`,
  );
}

// 5. Free Resources (/resources/ + 2 pillars)
writePage(
  'resources/index.md',
  `---
title: "免费资源与实用网络工具分享中心（48 项合规开源与免费服务）"
shortTitle: "免费资源"
description: "导入 8 大类共 48 项合法免费资源与开源工具，重点强化免费网络测速诊断、开源代理客户端、公共 DNS 与开发者工具，坚决不收录破解盗版与共享账号。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 免费资源与实用网络工具分享中心（48 项档案）

<div class="ss-answer-box">
<strong>免费资源界定标准（Answer-First）：</strong>本中心仅收录<strong>官方免费公共服务、合法开源软件、免费基础计划或明确合规限额工具</strong>（共 ${resources.length} 项）。绝不收录任何破解版软件、盗版激活码、共享付费账号或来历不明的免费机场节点。
</div>

<ResourceDirectory />

## 专项免费资源阅读

- [免费网络测速、公共 DNS 与连通性诊断工具清单](/resources/network-diagnostics-tools/)
- [免费开源软件与免费试用服务辨析指南](/resources/open-source-and-free-tier-guide/)

## 常见问题解答

### 在这里能找到永久免费高速翻墙节点吗？
没有。任何不限速且毫无成本的“永久免费翻墙节点”在商业逻辑上都难以长期持续，且存在极高的流量劫持与隐私窃取风险；需要网络诊断或开源软件可查阅本页，需要合规免费基础 VPN 可对照 [VPN 指南](/vpn/) 中的 Proton VPN Free 与 Windscribe Free 官方规则。
`,
);

writePage(
  'resources/network-diagnostics-tools/index.md',
  `---
title: "免费网络检测与连通性诊断工具清单（Cloudflare Speed Test / FAST / RIPEstat）"
shortTitle: "免费网络检测"
description: "梳理合法免费的网络测速、公共 DNS、IP 归属与路由诊断网站，讲解单次测速结果为什么不能代表机场长期稳定性。"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 免费网络检测与连通性诊断工具清单

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>借助 Cloudflare Speed Test、FAST.com、Google Public DNS 与 RIPEstat 等公共工具，您可以低成本排查本地宽带、DNS 解析以及出口 IP 归属，但单次测速数值受测试节点距离与时段影响极大，不可代替多日连续记录。
</div>

## 推荐合法免费网络资源

| 工具名称 | 提供方 | 用途定位 | 限制说明 | 官方入口 |
|---|---|---|---|---|
${resources
  .filter((r) => r.category.includes('网络'))
  .map((r) => `| **${r.name}** | ${r.provider} | ${r.answerFirst} | ${r.limitations} | [访问官网](${r.officialUrl}) |`)
  .join('\n')}

## 常见问题解答

### 用 FAST.com 或 Cloudflare Speed Test 测出来很高，为什么看视频还是卡？
因为这类公共测速站通常走最近的大厂 CDN 节点（甚至有时本地未经过正确规则分流），而实际流媒体播放还取决于特定视频服务器链路负载、缓冲调度与高峰期拥塞情况。
`,
);

writePage(
  'resources/open-source-and-free-tier-guide/index.md',
  `---
title: "开源软件、免费基础版与有限免费额度怎么区分？避坑消费指南"
shortTitle: "开源与免费辨析"
description: "清晰界定 GPL/MIT 开源免费软件、免费公共服务、永久免费基础档与有限试用额度，防范免费名义下的捆绑软件与隐私陷阱。"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 开源软件、免费基础版与有限免费额度辨析

<div class="ss-answer-box">
<strong>核心认知（Answer-First）：</strong>同样写着「免费」，<strong>开源软件</strong>（可审查源码、通常长期免费使用）、<strong>免费公共工具</strong>（如公共 DNS/测速）与<strong>商业产品免费额度/试用</strong>（有天数、点数或商用限制）在权益边界上截然不同。
</div>

## 全站重点免费软件与开发工具摘录

| 资源名称 | 分类 | 免费类型 | 核心说明 | 官方入口 |
|---|---|---|---|---|
${resources
  .slice(6, 22)
  .map((r) => `| ${r.name} | ${r.category} | ${r.freeType} | ${r.answerFirst} | [访问官网](${r.officialUrl}) |`)
  .join('\n')}

## 常见问题解答

### 下载开源免费软件时为什么还要检查 GitHub 仓库真实性？
正因为开源代码可以被任何人复制重新编译，不法分子常利用开源名义在二次打包版中塞入恶意代码后再投放到搜索广告。因此开源软件也必须认准原作者官方 Releases 并核对 SHA-256。
`,
);

// 6. Trust, Policy, Sitemap, Search, 404 Pages
const policyPages = [
  {
    slug: 'about',
    title: '关于我们 — 翻墙软件（fanqiangruanjian.my）',
    shortTitle: '关于我们',
    desc: '介绍「翻墙软件」独立中文网络软件知识门户的定位、三大内容体系、品牌原则及联系方式。',
    body: `**翻墙软件（fanqiangruanjian.my）** 是一个专注于软件知识与网络服务研究的独立中文技术门户，品牌口号为「**找对软件，轻松连接。**」。\n\n我们不隶属于任何代理客户端开发团队（如 Clash Verge Rev、v2rayN、Shadowrocket、Surge 等），也不代表任何机场服务商的官方客服。我们的核心工作是把复杂的操作系统架构、底层网络内核、官方软件下载校验与机场订阅服务关系梳理成清晰、可核验的静态资料与交互工具。\n\n如需内容纠错或合作交流，请联系 Telegram：[官方联系账号 @XXFF555333](https://t.me/XXFF555333)。`,
  },
  {
    slug: 'methodology',
    title: '研究方法与测速/数据核验口径说明',
    shortTitle: '研究方法',
    desc: '公开本站区分品牌宣传、用户实测截图、官方 GitHub 发行版核验与待核实字段的方法论标准。',
    body: `为了避免给读者提供误导性结论，本站所有实体与数字严格按照以下四类状态标签治理：\n\n1. **官方来源核验（GitHub Releases / App Store）**：代理客户端版本号与发布日期仅写入接口或官网实际返回的真实数值；未能可靠机读或随商店地区动态变化的软件明确标注「见官方页」，绝不编造版本号。\n2. **品牌资料 / 官方声明（Vendor Reported）**：机场的价格、线路名称（如 IEPL/IPLC）、标称端口速率（如 2.5Gbps）属于服务商公开口径，不自动升级为本站实测结果。\n3. **实测快照证据（Measured · 待复核）**：本站归档的 2026-08-11（16家）、2026-07（微风/无忧）及 2026-08-19（光速云）共 24 份实测图片，完整保留图内测试工具、时间戳、0B 节点与失败项，不裁剪美化，也不做非同期跨品牌网速排行。\n4. **历史记录隔离（Historical）**：历史测试数据与旧批次价格表单独标注，不与现行数据混排。`,
  },
  {
    slug: 'editorial-policy',
    title: '编辑独立性与内容审核原则',
    shortTitle: '编辑原则',
    desc: '说明本站保持软件下载与商业入口分离、不因佣金改写技术事实与失败测试结果的编辑底线。',
    body: `1. **软件安全中立原则**：任何商业机场推广链接不得伪装为软件官方下载按钮；所有软件下载入口均直连官方仓库或官方商店。\n2. **客观评估独立于商业合作**：即便对第一商业主推品牌（光速云），本站依然如实展示其 2026-08-19 实测截图中存在的 Gemini 节点失败、个别节点低速异常及轻量版/147 套餐不打折等限制。\n3. **绝不指导危险系统操作**：教程与故障排查永不要求用户盲目关闭系统防火墙、关闭 SIP/Gatekeeper 或运行来历不明的远程脚本。`,
  },
  {
    slug: 'disclosure',
    title: '商业推广与联盟佣金关系披露说明',
    shortTitle: '商业推广说明',
    desc: '公开披露本站与推荐机场品牌的联盟推广关系、属性规范及非商业客观内容边界。',
    body: `本站的部分机场品牌页面与推荐榜单中包含服务商联盟推广链接（均已添加 \`rel="nofollow sponsored noopener"\` 属性并在页面按钮旁明确文字提示：「含推广链接，通过链接注册可能为本站带来佣金」）。\n\n您的注册成本不会因为使用推广链接而额外增加；但商业排序（01—15）仅代表本站编辑商业展示队列，并不等价于网速或稳定性的绝对排名，具体决策请结合您自身网络条件判断。`,
  },
  {
    slug: 'privacy',
    title: '隐私政策',
    shortTitle: '隐私政策',
    desc: '说明翻墙软件网站及纯浏览器端交互工具（配置检查器、计算器、搜索）的数据处理与零上传原则。',
    body: `1. **静态阅读与本地交互**：本站为静态生成站点，不要求用户注册账号或登录即可浏览全站知识库。\n2. **配置结构检查器零上传承诺**：[/compatibility/](/compatibility/) 页面内的配置检查器完全在您本地浏览器内存中执行语法解析，**不会向本站或任何第三方发送您的配置文件、订阅 URL、节点密码或 UUID**。\n3. **不收集私人订阅与支付凭据**：本站不存储用户个人的机场订阅地址、软件密钥或支付信息；跳转到外部服务商或 GitHub 后的隐私条款适用对应外部平台规定。`,
  },
  {
    slug: 'terms',
    title: '服务条款与使用规范',
    shortTitle: '服务条款',
    desc: '使用翻墙软件（fanqiangruanjian.my）网站知识文档、工具与参考链接的基本条款。',
    body: `访问或使用本站内容即表示您理解并同意：\n\n1. 本站提供软件配置知识、开源项目官方来源索引、兼容研究与价格信息整理，仅用于技术交流与合法合规的网络软件知识学习。\n2. 您有责任遵守所在国家、地区的法律法规以及第三方目标平台（如 AI 服务、流媒体平台、软件商店）的服务协议与地区政策。\n3. 任何商业服务与第三方软件的最终交付、退款与售后责任均由对应软件作者或服务提供方独立承担。`,
  },
  {
    slug: 'disclaimer',
    title: '免责声明',
    shortTitle: '免责声明',
    desc: '关于软件版本时效、机场运营存续风险、实测截图局限及第三方服务可用性的免责声明。',
    body: `1. **非官方声明**：本站「翻墙软件」非任何第三方代理客户端或机场品牌的官方网站。\n2. **动态数据免责**：软件版本、App Store 售价、机场套餐价格、优惠活动与线路解锁状态随时可能变化，页面展示内容以各官方实时页面为准。\n3. **网络服务风险自担**：购买任何周期性机场服务前请务必充分知晓跨境网络服务的政策波动与存续风险，建议优先小额月付试错，本站不对第三方服务商的经营变动承担连带赔偿责任。`,
  },
  {
    slug: 'corrections',
    title: '内容纠错与事实勘误机制',
    shortTitle: '内容纠错',
    desc: '发现软件官方链接失效、版本号变更、套餐停售或文章事实偏差时的快速反馈与勘误记录机制。',
    body: `网络软件版本迭代与机场套餐调整极为频繁。如果您发现任何页面的官方仓库迁移、软件包停更、价格过期或描述错漏，欢迎通过以下渠道提交勘误（请附上对应页面 URL 与可公开核对的官方来源链接）：\n\n- Telegram 联系入口：[联系 @XXFF555333](https://t.me/XXFF555333)\n\n我们核实后将第一时间更新对应 JSON 数据底座与静态页面，并在更新记录中保留修订日期。`,
  },
  {
    slug: 'changelog',
    title: '全站数据核验与内容更新记录',
    shortTitle: '更新记录',
    desc: '记录全站版本核验、9 份原始资料导入、实测截图归档及专题上线日志。',
    body: `### 2026-12-14 · 全站 V36.0 架构初始化与首版上线建设\n- 完成 9 份原始知识库资料结构化导入（34 家机场品牌、231 条原始表格价格记录、28 款代理客户端、45 款 AI 工具、48 项免费资源、40 款 AI 短剧工具）。\n- 完成 15 款开源代理客户端 GitHub Releases 官方最新版本号只读核验。\n- 完成 24 张实测截图（2026-08-11 批 16 张、2026-07 额外批 3 张、2026-08-19 光速云 5 张）WebP 无损信息保留转换与局限标示。\n- 上线 Software Studio 独立主题、五层兼容查询、纯本地配置检查、交互故障诊断中心、Pagefind 中文检索与双部署准备。`,
  },
  {
    slug: 'contact',
    title: '联系方式与技术交流入口',
    shortTitle: '联系方式',
    desc: '翻墙软件网站官方 Telegram 联系方式与反馈受理范围说明。',
    body: `如有软件资料勘误、开源官方入口变更补充、页面故障报告或合规商务咨询，请通过唯一指定渠道联系：\n\n- **Telegram 账号**：\`@XXFF555333\`（[点击直接联系](https://t.me/XXFF555333)）\n\n注：本站不提供一对一远程代装盗版软件、不代购或共享 Apple ID、不售卖任何自建节点，亦不处理第三方机场的个人账号找回或退款工单。`,
  },
];

for (const p of policyPages) {
  writePage(
    `${p.slug}/index.md`,
    `---
title: "${escapeYaml(p.title)}"
shortTitle: "${escapeYaml(p.shortTitle)}"
description: "${escapeYaml(p.desc)}"
schemaType: WebPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# ${p.title}

${p.body}

## 常见问题解答

### 如何反馈页面上的错误价格或失效软件链接？
请前往 [内容纠错页面](/corrections/) 或通过 Telegram 联系 [@XXFF555333](https://t.me/XXFF555333) 提供对应链接与核实依据，核实后我们会更新静态档案与日志。
`,
  );
}

// HTML Sitemap page
writePage(
  'sitemap/index.md',
  `---
title: "HTML 网站地图 — 翻墙软件全站页面索引"
shortTitle: "网站地图"
description: "翻墙软件（fanqiangruanjian.my）全站页面结构目录：覆盖六大平台、28 款代理客户端、34 家机场品牌、教程、故障排查、AI 与免费资源。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 全站 HTML 网站地图

## 核心栏目与专题入口
- [首页（翻墙软件推荐）](/)
- [软件大全（28 款代理客户端）](/software/)
- [官方下载入口与来源核验](/download/)
- [软件版本发布档案](/releases/)
- [五层兼容性查询与本地检查](/compatibility/)
- [VPN 与代理服务指南](/vpn/) ｜ [分平台 VPN 指南](/vpn/platform-guide/)
- [使用教程中心](/guides/)
- [网络软件故障排查中心](/diagnostics/)
- [网络技术百科](/network/) ｜ [观测实验室](/benchmark/) ｜ [实测截图证据库](/evidence/)
- [机场推荐总榜](/recommend/) ｜ [客观价格排行](/ranking/) ｜ [套餐价格数据库](/pricing/) ｜ [历史价格](/pricing/history/)
- [优惠码信息](/offers/) ｜ [消费风险情报](/intel/) ｜ [对比与计算工具箱](/tools/)
- [AI 工具知识库](/ai/) ｜ [AI 短剧与漫剧制作专题](/ai/short-drama/) ｜ [免费资源中心](/resources/)

## 六大设备平台
- [Windows 代理软件](/software/windows/)
- [macOS 代理软件](/software/macos/)
- [Android 代理软件](/software/android/)
- [iOS / iPadOS 代理软件](/software/ios/)
- [Linux 代理软件](/software/linux/)
- [OpenWrt 软路由插件](/software/openwrt/)

## 全部 28 款代理客户端档案
${clients.map((c) => `- [${c.name}](/software/${c.slug}/)`).join('\n')}

## 全部 34 家机场品牌档案
${brands.map((b) => `- [${String(b.rank).padStart(2, '0')}. ${b.name}](/brands/${b.slug}/)`).join('\n')}
`,
);

// Search page (noindex)
writePage(
  'search/index.md',
  `---
title: "全站中文检索 — 翻墙软件"
shortTitle: "全站搜索"
description: "使用 Pagefind 中文全文检索站内代理客户端、设备平台、安装教程、故障排查与机场品牌。"
noindex: true
schemaType: WebPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 全站中文搜索

<div class="ss-answer-box">
提示：您可在全站任意页面按下 <code>Ctrl + K</code>（macOS 为 <code>Cmd + K</code>）或点击顶部栏「搜索」按钮唤起实时中文全文检索弹窗。
</div>

<p>本页面本身设置 <code>noindex, nofollow</code> 且不计入 Sitemap。如需浏览完整分类结构，请访问 <a href="/sitemap/">HTML 网站地图</a> 或 <a href="/software/">代理软件大全</a>。</p>
`,
);

// Custom 404 page
writePage(
  '404.md',
  `---
layout: doc
title: "404 页面未找到"
shortTitle: "404 未找到"
description: "您访问的页面不存在或已迁移，请返回翻墙软件首页或通过软件目录继续浏览。"
noindex: true
schemaType: WebPage
---

<div data-pagefind-ignore>

# 404 — 未找到您访问的页面

您请求的 URL 不存在或尚未建立对应档案。建议您按以下入口返回核心专题：

- [返回首页](/)
- [浏览 28 款代理客户端档案](/software/)
- [官方软件来源核验指南](/download/)
- [进入网络故障排查中心](/diagnostics/)
- [查看 34 家机场品牌与价格库](/brands/)
- [查看 HTML 网站地图](/sitemap/)

</div>
`,
);

console.log('Part 2 generation complete (33 brands + commercial pillars + AI + short-drama + resources + policy/sitemap/search/404).');
