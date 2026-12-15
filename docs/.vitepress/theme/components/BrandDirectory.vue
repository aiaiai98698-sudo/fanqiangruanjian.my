<script setup lang="ts">
import { ref, computed } from 'vue';
import BRANDS from '../../../../data/brands.json';

const props = withDefaults(
  defineProps<{
    mode?: 'all' | 'commercial' | 'normal';
  }>(),
  {
    mode: 'all',
  },
);

const filterTier = ref(props.mode);
const query = ref('');

const filteredBrands = computed(() => {
  const q = query.value.trim().toLowerCase();
  return BRANDS.filter((b: any) => {
    if (filterTier.value === 'commercial' && !b.isCommercial) return false;
    if (filterTier.value === 'normal' && b.isCommercial) return false;
    if (q) {
      const hay = `${b.name} ${b.focus} ${b.networkRaw} ${b.clientsRaw}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
});
</script>

<template>
  <div class="ss-section">
    <div class="ss-card-soft" style="margin-bottom: 14px;">
      <div class="ss-grid-2" style="gap: 10px; align-items: end;">
        <div>
          <label style="font-size: 0.84rem; font-weight: 700;">筛选品牌名称、线路或客户端关键词</label>
          <input v-model="query" type="search" class="ss-input" placeholder="例如：光速云、IEPL、Clash、不限时" />
        </div>
        <div class="ss-filter-row" style="margin-bottom: 0;">
          <button type="button" class="ss-chip" :class="{ 'is-active': filterTier === 'all' }" @click="filterTier = 'all'">
            全部 34 家
          </button>
          <button type="button" class="ss-chip" :class="{ 'is-active': filterTier === 'commercial' }" @click="filterTier = 'commercial'">
            固定商业推荐 (15家)
          </button>
          <button type="button" class="ss-chip" :class="{ 'is-active': filterTier === 'normal' }" @click="filterTier = 'normal'">
            普通收录 (19家)
          </button>
        </div>
      </div>
    </div>

    <div class="ss-grid-2">
      <article v-for="b in filteredBrands" :key="b.brandId" class="ss-card">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 6px;">
          <div class="ss-brand-title" style="margin: 0; font-size: 1.05rem; font-weight: 700;">
            <a :href="b.canonicalUrl">{{ String(b.rank).padStart(2, '0') }}. {{ b.name }}</a>
          </div>
          <span class="ss-badge" :class="b.rank === 1 ? 'ss-badge-dark' : b.status === 'historical' ? 'ss-badge-warn' : ''">
            {{ b.status === 'historical' ? `${b.tier} · 历史档案` : b.tier }}
          </span>
        </div>
        <p style="font-size: 0.86rem; color: var(--ss-muted); margin: 0 0 8px;">{{ b.focus }}</p>
        <div style="font-size: 0.82rem; color: var(--ss-ink); margin-bottom: 10px;">
          记录套餐数：{{ b.planCountDedup }} 档
          <span v-if="b.promoCode"> · 优惠/邀请码：<code>{{ b.promoCode }}</code></span>
        </div>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <a :href="b.canonicalUrl" class="ss-btn ss-btn-primary" style="padding: 6px 12px; min-height: 34px; font-size: 0.82rem;">
            查看评测与套餐详情
          </a>
          <a
            v-if="b.affiliateUrl"
            :href="b.affiliateUrl"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="ss-btn ss-btn-secondary"
            style="padding: 6px 12px; min-height: 34px; font-size: 0.82rem;"
          >
            官网入口（含推广）
          </a>
        </div>
      </article>
    </div>
  </div>
</template>
