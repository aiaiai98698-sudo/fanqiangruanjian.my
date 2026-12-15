<script setup lang="ts">
import { ref, computed } from 'vue';
import BRANDS from '../../../../data/brands.json';

const leftSlug = ref('guangsuyun');
const rightSlug = ref('twilight');

const left = computed(() => BRANDS.find((b: any) => b.slug === leftSlug.value) || BRANDS[0]);
const right = computed(() => BRANDS.find((b: any) => b.slug === rightSlug.value) || BRANDS[1]);

function summarizePriceRange(b: any): string {
  const nums = (b.plans || []).map((p: any) => p.priceCny).filter((n: any) => typeof n === 'number' && n > 0);
  if (!nums.length) return '未知';
  return `¥${Math.min(...nums)} — ¥${Math.max(...nums)}`;
}
</script>

<template>
  <div class="ss-card">
    <h3 style="margin-top: 0;">机场品牌客观信息横向对比</h3>
    <div class="ss-grid-2" style="margin-bottom: 14px;">
      <div>
        <label style="font-size: 0.84rem; font-weight: 700;">品牌 A</label>
        <select v-model="leftSlug" class="ss-select">
          <option v-for="b in BRANDS" :key="b.slug" :value="b.slug">{{ String(b.rank).padStart(2, '0') }}. {{ b.name }}</option>
        </select>
      </div>
      <div>
        <label style="font-size: 0.84rem; font-weight: 700;">品牌 B</label>
        <select v-model="rightSlug" class="ss-select">
          <option v-for="b in BRANDS" :key="b.slug" :value="b.slug">{{ String(b.rank).padStart(2, '0') }}. {{ b.name }}</option>
        </select>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>核对维度</th>
          <th>{{ left.name }}</th>
          <th>{{ right.name }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>收录类别</td>
          <td>{{ left.tier }}</td>
          <td>{{ right.tier }}</td>
        </tr>
        <tr>
          <td>记录套餐数 / 价格区间</td>
          <td>{{ left.planCountDedup }} 档（{{ summarizePriceRange(left) }}）</td>
          <td>{{ right.planCountDedup }} 档（{{ summarizePriceRange(right) }}）</td>
        </tr>
        <tr>
          <td>线路与协议资料</td>
          <td>{{ left.networkRaw || '资料未完整披露' }}</td>
          <td>{{ right.networkRaw || '资料未完整披露' }}</td>
        </tr>
        <tr>
          <td>客户端与订阅条件</td>
          <td>{{ left.clientsRaw || '待向服务商确认' }}</td>
          <td>{{ right.clientsRaw || '待向服务商确认' }}</td>
        </tr>
        <tr>
          <td>优惠码 / 备注</td>
          <td>{{ left.promoCode || '无已知固定码' }}</td>
          <td>{{ right.promoCode || '无已知固定码' }}</td>
        </tr>
        <tr>
          <td>品牌档案页</td>
          <td><a :href="left.canonicalUrl">查看 {{ left.name }} 完整评测</a></td>
          <td><a :href="right.canonicalUrl">查看 {{ right.name }} 完整评测</a></td>
        </tr>
      </tbody>
    </table>
    <p class="ss-disclosure">注：对比仅基于资料核对维度展示，不同测试时间的快照不作为性能胜负排名。</p>
  </div>
</template>
