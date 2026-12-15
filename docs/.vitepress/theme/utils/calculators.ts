/**
 * Pure deterministic calculation, compatibility & local config structure inspection logic.
 * Zero network requests, zero mutation of commercial ranking, zero currency mixing.
 */

export interface TrafficInput {
  hdVideoHoursPerDay: number;
  uhdVideoHoursPerDay: number;
  downloadGbPerMonth: number;
  workDocsGbPerMonth: number;
  aiUploadGbPerMonth: number;
  otherGbPerMonth: number;
  nodeMultiplier: number;
}

export function calculateMonthlyTrafficGb(input: TrafficInput): {
  rawGb: number;
  billedGb: number;
  breakdown: Record<string, number>;
} {
  const hdGb = Math.max(0, input.hdVideoHoursPerDay) * 1.5 * 30;
  const uhdGb = Math.max(0, input.uhdVideoHoursPerDay) * 5.0 * 30;
  const dlGb = Math.max(0, input.downloadGbPerMonth);
  const workGb = Math.max(0, input.workDocsGbPerMonth);
  const aiGb = Math.max(0, input.aiUploadGbPerMonth);
  const otherGb = Math.max(0, input.otherGbPerMonth);
  const rawGb = Number((hdGb + uhdGb + dlGb + workGb + aiGb + otherGb).toFixed(2));
  const multiplier = Math.max(0.1, input.nodeMultiplier || 1);
  const billedGb = Number((rawGb * multiplier).toFixed(2));
  return {
    rawGb,
    billedGb,
    breakdown: {
      hdVideoGb: Number(hdGb.toFixed(2)),
      uhdVideoGb: Number(uhdGb.toFixed(2)),
      downloadGb: dlGb,
      workDocsGb: workGb,
      aiUploadGb: aiGb,
      otherGb,
    },
  };
}

export interface CostInput {
  softwareInitialCost: number;
  softwareRenewalAnnualCost: number;
  airportFirstPurchaseAmount: number;
  airportCycle: '月付' | '季付' | '半年付' | '年付' | '一次性';
  oneTimeTotalGb?: number;
  planMonthlyOrCycleGb?: number;
}

export function calculateSubscriptionCost(input: CostInput): {
  firstPaymentTotal: number;
  estimatedAnnualTotal: number;
  annualAmortizedMonthly: number | null;
  oneTimeCostPerGb: number | null;
} {
  const swInit = Math.max(0, input.softwareInitialCost || 0);
  const swRenew = Math.max(0, input.softwareRenewalAnnualCost || 0);
  const apPay = Math.max(0, input.airportFirstPurchaseAmount || 0);

  const firstPaymentTotal = Number((swInit + apPay).toFixed(2));

  let airportAnnual = apPay;
  if (input.airportCycle === '月付') airportAnnual = apPay * 12;
  else if (input.airportCycle === '季付') airportAnnual = apPay * 4;
  else if (input.airportCycle === '半年付') airportAnnual = apPay * 2;
  else if (input.airportCycle === '年付') airportAnnual = apPay;
  else if (input.airportCycle === '一次性') airportAnnual = apPay;

  const estimatedAnnualTotal = Number((swInit + swRenew + airportAnnual).toFixed(2));
  const annualAmortizedMonthly =
    input.airportCycle === '年付' ? Number((apPay / 12).toFixed(2)) : null;

  const oneTimeCostPerGb =
    input.airportCycle === '一次性' && input.oneTimeTotalGb && input.oneTimeTotalGb > 0
      ? Number((apPay / input.oneTimeTotalGb).toFixed(3))
      : null;

  return {
    firstPaymentTotal,
    estimatedAnnualTotal,
    annualAmortizedMonthly,
    oneTimeCostPerGb,
  };
}

export interface ShortDramaCostInput {
  episodes: number;
  secondsPerEpisode: number;
  reworkFactor: number;
  costPerGeneratedSecond: number;
  softwareSubscriptionAmortized: number;
  assetCost: number;
  voiceCost: number;
  laborCost: number;
  otherCost: number;
}

export function calculateShortDramaCost(input: ShortDramaCostInput): {
  estimatedGeneratedSeconds: number;
  generationCost: number;
  totalBudget: number;
  costPerEpisode: number;
} {
  const episodes = Math.max(1, Math.floor(input.episodes || 1));
  const sec = Math.max(0, input.secondsPerEpisode || 0);
  const rework = Math.max(1, input.reworkFactor || 1);
  const rate = Math.max(0, input.costPerGeneratedSecond || 0);

  const estimatedGeneratedSeconds = Number((episodes * sec * rework).toFixed(2));
  const generationCost = Number((estimatedGeneratedSeconds * rate).toFixed(2));
  const extras =
    Math.max(0, input.softwareSubscriptionAmortized || 0) +
    Math.max(0, input.assetCost || 0) +
    Math.max(0, input.voiceCost || 0) +
    Math.max(0, input.laborCost || 0) +
    Math.max(0, input.otherCost || 0);
  const totalBudget = Number((generationCost + extras).toFixed(2));
  const costPerEpisode = Number((totalBudget / episodes).toFixed(2));

  return {
    estimatedGeneratedSeconds,
    generationCost,
    totalBudget,
    costPerEpisode,
  };
}

export interface ConfigCheckResult {
  detectedFormat: 'Clash / Mihomo YAML' | 'sing-box JSON' | 'URI 节点列表' | '未知格式';
  lineCount: number;
  hasSecretWarning: boolean;
  findings: Array<{ level: 'info' | 'warn' | 'error'; message: string }>;
}

/**
 * Purely local client-side structural checker. Never transmits or logs user secrets.
 */
export function inspectConfigStructureLocally(rawText: string): ConfigCheckResult {
  const text = (rawText || '').trim();
  const lines = text ? text.split(/\r?\n/) : [];
  const findings: ConfigCheckResult['findings'] = [];
  const hasSecretWarning = /(password|uuid|token|secret|auth|private-key)/i.test(text);

  if (!text) {
    return {
      detectedFormat: '未知格式',
      lineCount: 0,
      hasSecretWarning: false,
      findings: [{ level: 'warn', message: '请输入公开示例配置或本地待检查文本（纯浏览器内存检查，不上传）。' }],
    };
  }

  if (text.startsWith('{') || text.startsWith('[')) {
    try {
      const parsed = JSON.parse(text);
      const keys = Object.keys(parsed || {});
      if (keys.includes('outbounds') || keys.includes('inbounds') || keys.includes('route')) {
        findings.push({ level: 'info', message: `识别为 sing-box / Xray JSON 结构，顶层字段：${keys.join('、')}。` });
        if (!parsed.outbounds) {
          findings.push({ level: 'warn', message: '缺少 outbounds 字段，请核对是否为完整出站配置。' });
        }
      } else {
        findings.push({ level: 'info', message: `合法 JSON，但未检测到典型 outbounds/route 节点字段（包含字段：${keys.slice(0, 6).join('、')}）。` });
      }
      return { detectedFormat: 'sing-box JSON', lineCount: lines.length, hasSecretWarning, findings };
    } catch (e: any) {
      findings.push({ level: 'error', message: `JSON 语法解析失败：${e?.message || '存在多余逗号或括号未闭合'}。` });
      return { detectedFormat: 'sing-box JSON', lineCount: lines.length, hasSecretWarning, findings };
    }
  }

  if (/^(ss|vmess|vless|trojan|hysteria2|hy2|tuic):\/\//m.test(text)) {
    const uriLines = lines.filter((l) => /^[a-z0-9]+:\/\//i.test(l.trim()));
    findings.push({ level: 'info', message: `识别到 ${uriLines.length} 条节点分享 URI（适用于 v2rayN / v2rayNG / Shadowrocket 等）。` });
    findings.push({ level: 'warn', message: '注意：URI 分享链接不含完整 Clash 分流规则集，导入 Clash Verge Rev 等桌面端时建议优先使用服务商提供的新版 YAML 订阅。' });
    return { detectedFormat: 'URI 节点列表', lineCount: lines.length, hasSecretWarning, findings };
  }

  if (/^(proxies:|proxy-groups:|rules:|mixed-port:|port:|dns:)/m.test(text)) {
    const hasProxies = /^proxies:/m.test(text);
    const hasGroups = /^proxy-groups:/m.test(text);
    const hasRules = /^rules:/m.test(text);
    const hasTabIndent = /^\t+/m.test(text);
    findings.push({
      level: 'info',
      message: `识别为 Clash / Mihomo YAML 结构（proxies: ${hasProxies ? '有' : '无'}，proxy-groups: ${hasGroups ? '有' : '无'}，rules: ${hasRules ? '有' : '无'}）。`,
    });
    if (hasTabIndent) {
      findings.push({ level: 'error', message: '检测到行首存在 Tab 制表符缩进，YAML 规范仅允许空格缩进，极易导致导入失败。' });
    }
    if (!hasProxies && !/^proxy-providers:/m.test(text)) {
      findings.push({ level: 'warn', message: '未找到 proxies 或 proxy-providers 字段，可能只是片段规则文件。' });
    }
    return { detectedFormat: 'Clash / Mihomo YAML', lineCount: lines.length, hasSecretWarning, findings };
  }

  findings.push({ level: 'warn', message: '未能识别为标准 Clash YAML、sing-box JSON 或 URI 列表；如为 Base64 编码订阅字符串，请勿直接粘贴真实密文到第三方在线解码站。' });
  return { detectedFormat: '未知格式', lineCount: lines.length, hasSecretWarning, findings };
}
