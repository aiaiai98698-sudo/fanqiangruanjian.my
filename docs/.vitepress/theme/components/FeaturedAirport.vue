<script setup lang="ts">
import { SITE_IDENTITY } from '../utils/siteData';
import AffiliateCTA from './AffiliateCTA.vue';

const gsy = SITE_IDENTITY.primaryAirport;
const plans = SITE_IDENTITY.homepageRepresentativePlans;
</script>

<template>
  <div class="ss-card ss-featured-gsy">
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 10px;">
      <div>
        <span class="ss-badge ss-badge-dark">第一商业推荐 · 旗舰品牌研究</span>
        <h3 style="margin: 8px 0 4px;">{{ gsy.name }}（自 {{ gsy.foundedYear }} 年运营 · 资料记载）</h3>
        <p style="margin: 0; font-size: 0.88rem; color: var(--ss-muted);">
          提供自研客户端并支持 Clash / Shadowrocket 第三方订阅，资料列 IEPL 专线、部分套餐 IPLC 及 VLESS 协议。完整七档套餐与实测截图请查看品牌深评。
        </p>
      </div>
      <a href="/brands/guangsuyun/" class="ss-btn ss-btn-secondary">查看光速云万字深评与 7 档套餐</a>
    </div>

    <div class="ss-grid-4" style="margin: 16px 0;">
      <div v-for="plan in plans" :key="plan.name" class="ss-card-soft ss-gsy-plan">
        <div style="font-size: 0.8rem; color: var(--ss-brand); font-weight: 700;">{{ plan.cycle }}</div>
        <div style="font-size: 1rem; font-weight: 800; margin: 2px 0;">{{ plan.name }}</div>
        <div style="font-size: 1.3rem; font-weight: 800; color: var(--ss-ink); margin: 6px 0;">
          ¥{{ plan.price }}<span style="font-size: 0.8rem; font-weight: 500;"> / {{ plan.cycle === '月付' ? '月' : plan.cycle === '年付' ? '年' : '次' }}</span>
        </div>
        <div style="font-size: 0.85rem; color: var(--ss-muted);">{{ plan.traffic }}</div>
        <div v-if="plan.cycle === '年付'" style="font-size: 0.78rem; color: var(--ss-muted); margin-top: 4px;">
          年付折合 ¥8.25/月（实际年付 ¥99，不打折）
        </div>
        <div v-else-if="plan.cycle === '一次性'" style="font-size: 0.78rem; color: var(--ss-muted); margin-top: 4px;">
          一次性总流量（非月度重置，不打折）
        </div>
      </div>
    </div>

    <AffiliateCTA
      :href="gsy.affiliateUrl"
      label="前往光速云官网注册"
      :brand-name="gsy.name"
      :promo-code="gsy.promoCode"
      compact
    />
  </div>
</template>

<style scoped>
.ss-featured-gsy {
  border-top: 4px solid var(--ss-brand);
}
.ss-gsy-plan {
  display: flex;
  flex-direction: column;
}
</style>
