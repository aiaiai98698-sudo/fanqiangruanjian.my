<script setup lang="ts">
import { computed } from 'vue';
import chartStats from '../../../../data/chart-stats.json';
import { SITE_IDENTITY } from '../utils/siteData';

const props = defineProps<{
  type:
    | 'platform-coverage'
    | 'core-distribution'
    | 'compatibility-matrix'
    | 'gsy-plan-costs'
    | 'evidence-coverage'
    | 'network-schematic'
    | 'price-distribution'
    | 'traffic-cost-curve'
    | 'entitlement-overview'
    | 'ai-unlock-status'
    | 'historical-batches'
    | 'price-history-summary';
  title?: string;
}>();

const watermark = SITE_IDENTITY.chartWatermark;

const platformCounts = computed(() => chartStats.platformCounts);
const coreCounts = computed(() => chartStats.coreCounts);
const priceDistribution = computed(() => chartStats.priceDistribution);
const unitCostPlans = computed(() => chartStats.unitCostPlans);
const entitlementOverview = computed(() => chartStats.entitlementOverview);
const priceHistorySummary = computed(() => chartStats.priceHistorySummary);
const evidenceStats = computed(() => chartStats.evidenceStats);

const maxPriceDist = computed(() => Math.max(...priceDistribution.value.map((x: any) => x.count), 1));
const maxUnitCost = computed(() => Math.max(...unitCostPlans.value.map((x: any) => x.unitCost), 0.2));

const gsyPlans = [
  { name: '轻量版(年)', price: 99, gb: 69, unitLabel: '¥99/年 (69GB/月)' },
  { name: '极速版(月)', price: 25, gb: 168, unitLabel: '¥25/月 (168GB)' },
  { name: '流光版(月)', price: 34, gb: 268, unitLabel: '¥34/月 (268GB)' },
  { name: '量子版(月)', price: 68, gb: 568, unitLabel: '¥68/月 (568GB)' },
  { name: '无界版(月)', price: 138, gb: 900, unitLabel: '¥138/月 (900GB)' },
  { name: '147永久(次)', price: 147, gb: 247, unitLabel: '¥147/次 (247GB)' },
];
</script>

<template>
  <figure class="ss-dark-report ss-chart-box">
    <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px;">
      <strong style="font-size: 1rem; color: #F8FAFC;">
        {{ title || '结构化数据图表视图' }}
      </strong>
      <span class="ss-badge ss-badge-dark">基于已导入真实数据生成</span>
    </div>

    <svg
      v-if="type === 'platform-coverage'"
      xmlns="http://www.w3.org/2000/svg"
      width="760"
      height="260"
      viewBox="0 0 760 260"
      role="img"
      aria-label="六大平台客户端数量分布图"
    >
      <rect width="760" height="260" rx="6" fill="#182234" />
      <text x="24" y="34" fill="#F8FAFC" font-size="14" font-weight="700">28 款代理客户端覆盖六大平台分布（支持跨平台重复计数）</text>
      <g v-for="(item, idx) in platformCounts" :key="item.label" :transform="`translate(24, ${54 + idx * 30})`">
        <text x="0" y="16" fill="#CBD5E1" font-size="13">{{ item.label }}</text>
        <rect x="110" y="3" width="520" height="16" rx="3" fill="#2A384F" />
        <rect x="110" y="3" :width="Math.min(520, item.count * 26)" height="16" rx="3" fill="#34D399" />
        <text :x="120 + Math.min(520, item.count * 26)" y="16" fill="#F8FAFC" font-size="12" font-weight="700">{{ item.count }} 款</text>
      </g>
      <text x="736" y="246" text-anchor="end" fill="#94A3B8" font-size="11">{{ watermark }}</text>
    </svg>

    <svg
      v-else-if="type === 'core-distribution'"
      xmlns="http://www.w3.org/2000/svg"
      width="760"
      height="220"
      viewBox="0 0 760 220"
      role="img"
      aria-label="代理客户端底层内核分布图"
    >
      <rect width="760" height="220" rx="6" fill="#182234" />
      <text x="24" y="34" fill="#F8FAFC" font-size="14" font-weight="700">28 款客户端底层内核架构分布（部分客户端支持多内核切换）</text>
      <g v-for="(item, idx) in coreCounts" :key="item.label" :transform="`translate(24, ${58 + idx * 34})`">
        <text x="0" y="17" fill="#CBD5E1" font-size="13">{{ item.label }}</text>
        <rect x="165" y="4" width="460" height="18" rx="3" fill="#2A384F" />
        <rect x="165" y="4" :width="Math.min(460, item.count * 34)" height="18" rx="3" fill="#10B981" />
        <text :x="175 + Math.min(460, item.count * 34)" y="17" fill="#F8FAFC" font-size="12" font-weight="700">{{ item.count }} 款</text>
      </g>
      <text x="736" y="206" text-anchor="end" fill="#94A3B8" font-size="11">{{ watermark }}</text>
    </svg>

    <svg
      v-else-if="type === 'network-schematic'"
      xmlns="http://www.w3.org/2000/svg"
      width="760"
      height="220"
      viewBox="0 0 760 220"
      role="img"
      aria-label="代理客户端到目标服务概念路径原理示意图"
    >
      <rect width="760" height="220" rx="6" fill="#182234" />
      <text x="24" y="32" fill="#F8FAFC" font-size="14" font-weight="700">原理示意图：代理客户端、传输链路与落地节点分工（非真实物理拓扑）</text>
      <rect x="24" y="64" width="146" height="84" rx="6" fill="#1E293B" stroke="#34D399" stroke-width="1.5" />
      <text x="97" y="96" text-anchor="middle" fill="#F8FAFC" font-size="13" font-weight="700">本地设备与软件</text>
      <text x="97" y="118" text-anchor="middle" fill="#94A3B8" font-size="11">系统代理 / TUN</text>
      <text x="97" y="135" text-anchor="middle" fill="#34D399" font-size="11">Mihomo / sing-box</text>
      <line x1="170" y1="106" x2="220" y2="106" stroke="#34D399" stroke-width="2" />
      <rect x="220" y="64" width="154" height="84" rx="6" fill="#1E293B" stroke="#60A5FA" stroke-width="1.5" />
      <text x="297" y="96" text-anchor="middle" fill="#F8FAFC" font-size="13" font-weight="700">国内接入入口</text>
      <text x="297" y="118" text-anchor="middle" fill="#94A3B8" font-size="11">BGP 多线 / 专线</text>
      <text x="297" y="135" text-anchor="middle" fill="#60A5FA" font-size="11">TLS / VLESS 握手</text>
      <line x1="374" y1="106" x2="424" y2="106" stroke="#60A5FA" stroke-width="2" stroke-dasharray="5 3" />
      <rect x="424" y="64" width="150" height="84" rx="6" fill="#1E293B" stroke="#A5C7B8" stroke-width="1.5" />
      <text x="499" y="96" text-anchor="middle" fill="#F8FAFC" font-size="13" font-weight="700">跨境转发与落地</text>
      <text x="499" y="118" text-anchor="middle" fill="#94A3B8" font-size="11">IEPL / IPLC / 公网</text>
      <text x="499" y="135" text-anchor="middle" fill="#A5C7B8" font-size="11">港 / 日 / 新 / 美</text>
      <line x1="574" y1="106" x2="616" y2="106" stroke="#A5C7B8" stroke-width="2" />
      <rect x="616" y="64" width="120" height="84" rx="6" fill="#1E293B" stroke="#FBBF24" stroke-width="1.5" />
      <text x="676" y="96" text-anchor="middle" fill="#F8FAFC" font-size="13" font-weight="700">目标服务</text>
      <text x="676" y="118" text-anchor="middle" fill="#94A3B8" font-size="11">AI / 学术 / 流媒体</text>
      <text x="676" y="135" text-anchor="middle" fill="#FBBF24" font-size="11">地区与账号校验</text>
      <text x="24" y="188" fill="#94A3B8" font-size="11">图例：实线表示本地或固定入口连接，虚线表示跨境链路路径随服务商方案与节点波动而异。</text>
      <text x="736" y="206" text-anchor="end" fill="#94A3B8" font-size="11">{{ watermark }}</text>
    </svg>

    <svg
      v-else-if="type === 'gsy-plan-costs'"
      xmlns="http://www.w3.org/2000/svg"
      width="760"
      height="260"
      viewBox="0 0 760 260"
      role="img"
      aria-label="光速云常规套餐标称流量与售价对照图"
    >
      <rect width="760" height="260" rx="6" fill="#182234" />
      <text x="24" y="34" fill="#F8FAFC" font-size="14" font-weight="700">光速云 6 档常规套餐流量规格与定价对比（不含 ¥680 定制专线）</text>
      <g v-for="(item, idx) in gsyPlans" :key="item.name" :transform="`translate(24, ${54 + idx * 31})`">
        <text x="0" y="16" fill="#CBD5E1" font-size="12">{{ item.name }}</text>
        <rect x="130" y="3" width="440" height="16" rx="3" fill="#2A384F" />
        <rect x="130" y="3" :width="Math.min(440, Math.round(item.gb / 900 * 440))" height="16" rx="3" fill="#34D399" />
        <text :x="140 + Math.min(440, Math.round(item.gb / 900 * 440))" y="16" fill="#F8FAFC" font-size="11">{{ item.unitLabel }}</text>
      </g>
      <text x="736" y="246" text-anchor="end" fill="#94A3B8" font-size="11">{{ watermark }}</text>
    </svg>

    <svg
      v-else-if="type === 'price-distribution'"
      xmlns="http://www.w3.org/2000/svg"
      width="760"
      height="240"
      viewBox="0 0 760 240"
      role="img"
      aria-label="231条机场套餐计费周期分布图"
    >
      <rect width="760" height="240" rx="6" fill="#182234" />
      <text x="24" y="34" fill="#F8FAFC" font-size="14" font-weight="700">全库 231 档去重套餐计费周期分布（含历史记录）</text>
      <g v-for="(item, idx) in priceDistribution" :key="item.label" :transform="`translate(24, ${56 + idx * 32})`">
        <text x="0" y="16" fill="#CBD5E1" font-size="13">{{ item.label }}</text>
        <rect x="110" y="3" width="480" height="16" rx="3" fill="#2A384F" />
        <rect x="110" y="3" :width="Math.round((item.count / maxPriceDist) * 480)" height="16" rx="3" fill="#34D399" />
        <text :x="120 + Math.round((item.count / maxPriceDist) * 480)" y="16" fill="#F8FAFC" font-size="12" font-weight="700">{{ item.count }} 档</text>
      </g>
      <text x="736" y="226" text-anchor="end" fill="#94A3B8" font-size="11">{{ watermark }}</text>
    </svg>

    <svg
      v-else-if="type === 'traffic-cost-curve'"
      xmlns="http://www.w3.org/2000/svg"
      width="760"
      height="280"
      viewBox="0 0 760 280"
      role="img"
      aria-label="非历史品牌名义单位流量成本对照图"
    >
      <rect width="760" height="280" rx="6" fill="#182234" />
      <text x="24" y="34" fill="#F8FAFC" font-size="14" font-weight="700">非历史品牌月付/一次性套餐名义单价低位样本（¥/GB，仅供参考）</text>
      <g v-for="(item, idx) in unitCostPlans" :key="item.label + idx" :transform="`translate(24, ${56 + idx * 29})`">
        <text x="0" y="15" fill="#CBD5E1" font-size="11.5">{{ item.label }}</text>
        <rect x="195" y="3" width="380" height="15" rx="3" fill="#2A384F" />
        <rect x="195" y="3" :width="Math.max(12, Math.round((item.unitCost / maxUnitCost) * 360))" height="15" rx="3" fill="#60A5FA" />
        <text :x="205 + Math.max(12, Math.round((item.unitCost / maxUnitCost) * 360))" y="15" fill="#F8FAFC" font-size="11">¥{{ item.unitCost }}/GB ({{ item.cycle }})</text>
      </g>
      <text x="736" y="266" text-anchor="end" fill="#94A3B8" font-size="11">{{ watermark }}</text>
    </svg>

    <svg
      v-else-if="type === 'entitlement-overview'"
      xmlns="http://www.w3.org/2000/svg"
      width="760"
      height="200"
      viewBox="0 0 760 200"
      role="img"
      aria-label="34家品牌客户端支持与订阅边界分布图"
    >
      <rect width="760" height="200" rx="6" fill="#182234" />
      <text x="24" y="34" fill="#F8FAFC" font-size="14" font-weight="700">34 家收录品牌第三方订阅与自研客户端边界分布</text>
      <g v-for="(item, idx) in entitlementOverview" :key="item.label" :transform="`translate(24, ${58 + idx * 36})`">
        <text x="0" y="17" fill="#CBD5E1" font-size="12.5">{{ item.label }}</text>
        <rect x="195" y="4" width="430" height="18" rx="3" fill="#2A384F" />
        <rect x="195" y="4" :width="Math.round((item.count / 34) * 430)" height="18" rx="3" fill="#10B981" />
        <text :x="205 + Math.round((item.count / 34) * 430)" y="17" fill="#F8FAFC" font-size="12" font-weight="700">{{ item.count }} 家</text>
      </g>
      <text x="736" y="186" text-anchor="end" fill="#94A3B8" font-size="11">{{ watermark }}</text>
    </svg>

    <svg
      v-else-if="type === 'price-history-summary'"
      xmlns="http://www.w3.org/2000/svg"
      width="760"
      height="200"
      viewBox="0 0 760 200"
      role="img"
      aria-label="非历史品牌与历史档案价格记录隔离统计图"
    >
      <rect width="760" height="200" rx="6" fill="#182234" />
      <text x="24" y="34" fill="#F8FAFC" font-size="14" font-weight="700">231 条价格记录按品牌时效状态隔离统计</text>
      <g v-for="(item, idx) in priceHistorySummary" :key="item.label" :transform="`translate(24, ${58 + idx * 36})`">
        <text x="0" y="17" fill="#CBD5E1" font-size="12.5">{{ item.label }}</text>
        <rect x="210" y="4" width="420" height="18" rx="3" fill="#2A384F" />
        <rect x="210" y="4" :width="Math.round((item.count / 231) * 420)" height="18" rx="3" fill="#FBBF24" />
        <text :x="220 + Math.round((item.count / 231) * 420)" y="17" fill="#F8FAFC" font-size="12" font-weight="700">{{ item.count }} 条</text>
      </g>
      <text x="736" y="186" text-anchor="end" fill="#94A3B8" font-size="11">{{ watermark }}</text>
    </svg>

    <svg
      v-else
      xmlns="http://www.w3.org/2000/svg"
      width="760"
      height="230"
      viewBox="0 0 760 230"
      role="img"
      aria-label="事实证据与数据核验覆盖率报告图"
    >
      <rect width="760" height="230" rx="6" fill="#182234" />
      <text x="24" y="34" fill="#F8FAFC" font-size="14" font-weight="700">全站事实证据、软件发行版与机场实测资料覆盖进度</text>
      <g v-for="(item, idx) in evidenceStats" :key="item.label" :transform="`translate(24, ${58 + idx * 36})`">
        <text x="0" y="17" fill="#CBD5E1" font-size="13">{{ item.label }}</text>
        <rect x="195" y="4" width="440" height="18" rx="3" fill="#2A384F" />
        <rect x="195" y="4" :width="Math.round((item.value / item.total) * 440)" height="18" rx="3" fill="#60A5FA" />
        <text :x="205 + Math.round((item.value / item.total) * 440)" y="17" fill="#F8FAFC" font-size="12" font-weight="700">
          {{ item.value }} / {{ item.total }}
        </text>
      </g>
      <text x="736" y="216" text-anchor="end" fill="#94A3B8" font-size="11">{{ watermark }}</text>
    </svg>
  </figure>
</template>
