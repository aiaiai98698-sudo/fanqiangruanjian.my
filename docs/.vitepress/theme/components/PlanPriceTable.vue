<script setup lang="ts">
import { ref, computed } from 'vue';
import PLANS from '../../../../data/plans.json';
import PRICE_HISTORY from '../../../../data/price-history.json';

const cycleFilter = ref('全部');
const maxBudget = ref(300);
const includeHistorical = ref(false);

const cycles = ['全部', '月付', '季付', '半年付', '年付', '一次性', '免费'];

const filteredPlans = computed(() => {
  return PLANS.filter((p: any) => {
    if (!includeHistorical.value && p.status === 'historical') return false;
    if (cycleFilter.value !== '全部' && p.billingCycle !== cycleFilter.value) return false;
    if (p.priceCny !== null && p.priceCny > maxBudget.value) return false;
    return true;
  });
});
</script>

<template>
  <div class="ss-section">
    <div class="ss-card-soft" style="margin-bottom: 14px;">
      <div style="display: flex; flex-wrap: wrap; gap: 14px; align-items: end; margin-bottom: 12px;">
        <div style="min-width: 200px;">
          <label style="font-size: 0.84rem; font-weight: 700;">预算上限：¥{{ maxBudget }}</label>
          <input v-model.number="maxBudget" type="range" min="10" max="1000" step="10" style="width: 100%;" />
        </div>
        <label style="display: flex; align-items: center; gap: 6px; font-size: 0.86rem; cursor: pointer;">
          <input v-model="includeHistorical" type="checkbox" />
          包含历史档案品牌记录（{{ PRICE_HISTORY.historicalBrandPlans }} 条）
        </label>
      </div>
      <div class="ss-filter-row" style="margin-bottom: 0;">
        <button
          v-for="c in cycles"
          :key="c"
          type="button"
          class="ss-chip"
          :class="{ 'is-active': cycleFilter === c }"
          @click="cycleFilter = c"
        >
          {{ c }}
        </button>
      </div>
    </div>

    <p style="font-size: 0.86rem; color: var(--ss-muted);">
      数据库共解析原始表格记录 {{ PRICE_HISTORY.rawPriceRowsParsed }} 条，去重后 {{ PRICE_HISTORY.deduplicatedPlanCount }} 档；当前筛选命中 {{ filteredPlans.length }} 档（均源自品牌原始资料，发布前仍需核对在售状态）。
    </p>

    <table>
      <thead>
        <tr>
          <th>品牌</th>
          <th>套餐名称</th>
          <th>计费周期</th>
          <th>实际付款</th>
          <th>标称流量</th>
          <th>折算参考</th>
          <th>资料状态</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in filteredPlans" :key="p.planId">
          <td>
            <a :href="`/brands/${p.brandSlug}/`"><strong>{{ p.brandName }}</strong></a>
          </td>
          <td>{{ p.planName }}</td>
          <td>{{ p.billingCycle }}</td>
          <td><strong>{{ p.priceDisplay || (p.priceCny !== null ? `¥${p.priceCny}` : '未知') }}</strong></td>
          <td>{{ p.trafficRaw || '见品牌页' }} ({{ p.trafficPeriod }})</td>
          <td>
            <span v-if="p.billingCycle === '年付' && p.priceCny">
              折合 ¥{{ (p.priceCny / 12).toFixed(2) }}/月
            </span>
            <span v-else-if="p.billingCycle === '一次性' && p.priceCny && p.trafficGb">
              约 ¥{{ (p.priceCny / p.trafficGb).toFixed(2) }}/GB
            </span>
            <span v-else>—</span>
          </td>
          <td>
            <span class="ss-badge" :class="p.status === 'historical' ? 'ss-badge-warn' : 'ss-badge-muted'">
              {{ p.status === 'historical' ? '历史记录' : '品牌资料' }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
