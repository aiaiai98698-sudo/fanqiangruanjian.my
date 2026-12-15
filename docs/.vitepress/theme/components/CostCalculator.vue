<script setup lang="ts">
import { ref, computed } from 'vue';
import { calculateSubscriptionCost } from '../utils/calculators';

const softwarePrice = ref(0);
const softwareRenew = ref(0);
const airportAmount = ref(99);
const cycle = ref<'月付' | '季付' | '半年付' | '年付' | '一次性'>('年付');
const oneTimeGb = ref(247);

const result = computed(() =>
  calculateSubscriptionCost({
    softwareInitialCost: softwarePrice.value,
    softwareRenewalAnnualCost: softwareRenew.value,
    airportFirstPurchaseAmount: airportAmount.value,
    airportCycle: cycle.value,
    oneTimeTotalGb: oneTimeGb.value,
  }),
);
</script>

<template>
  <div class="ss-card">
    <h3 style="margin-top: 0;">软件授权 + 机场订阅真实支出计算器（人民币）</h3>
    <p style="font-size: 0.86rem; color: var(--ss-muted);">
      清晰分离“一次性软件购买费用”与“周期性节点订阅支出”，避免将年付折合月价误以为每月可按该金额零买。
    </p>

    <div class="ss-grid-3" style="margin-bottom: 14px;">
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">客户端首次购买费用（元，开源填 0）</label>
        <input v-model.number="softwarePrice" type="number" min="0" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">客户端年度续费/内购（元）</label>
        <input v-model.number="softwareRenew" type="number" min="0" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">机场单次实付金额（元）</label>
        <input v-model.number="airportAmount" type="number" min="0" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">机场付款周期</label>
        <select v-model="cycle" class="ss-select">
          <option value="月付">月付</option>
          <option value="季付">季付</option>
          <option value="半年付">半年付</option>
          <option value="年付">年付</option>
          <option value="一次性">一次性流量包</option>
        </select>
      </div>
      <div v-if="cycle === '一次性'">
        <label style="font-size: 0.82rem; font-weight: 700;">一次性总流量（GB）</label>
        <input v-model.number="oneTimeGb" type="number" min="1" class="ss-input" />
      </div>
    </div>

    <div class="ss-answer-box" style="margin-bottom: 0;">
      <div><strong>首次实际支出（软件 + 机场首单）：</strong>¥{{ result.firstPaymentTotal }}</div>
      <div><strong>首年预计总支出：</strong>¥{{ result.estimatedAnnualTotal }}</div>
      <div v-if="result.annualAmortizedMonthly !== null">
        <strong>年付折合月价（仅作参考）：</strong>¥{{ result.annualAmortizedMonthly }}/月（实付仍为整年 ¥{{ airportAmount }}）
      </div>
      <div v-if="result.oneTimeCostPerGb !== null">
        <strong>一次性流量单位成本：</strong>¥{{ result.oneTimeCostPerGb }}/GB
      </div>
    </div>
  </div>
</template>
