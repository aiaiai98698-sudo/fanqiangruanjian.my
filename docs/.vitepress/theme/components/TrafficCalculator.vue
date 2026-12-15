<script setup lang="ts">
import { ref, computed } from 'vue';
import { calculateMonthlyTrafficGb } from '../utils/calculators';

const hdHours = ref(1.5);
const uhdHours = ref(0.5);
const downloads = ref(15);
const workDocs = ref(8);
const aiUploads = ref(5);
const otherGb = ref(5);
const multiplier = ref(1.0);

const res = computed(() =>
  calculateMonthlyTrafficGb({
    hdVideoHoursPerDay: hdHours.value,
    uhdVideoHoursPerDay: uhdHours.value,
    downloadGbPerMonth: downloads.value,
    workDocsGbPerMonth: workDocs.value,
    aiUploadGbPerMonth: aiUploads.value,
    otherGbPerMonth: otherGb.value,
    nodeMultiplier: multiplier.value,
  }),
);
</script>

<template>
  <div class="ss-card">
    <h3 style="margin-top: 0;">月度代理流量需求估算器</h3>
    <p style="font-size: 0.86rem; color: var(--ss-muted);">
      所有视频流量系数均为可调经验假设（1080p 默认按 1.5GB/小时、4K 按 5GB/小时），仅用于估算选型区间，不代表任何软件真实统计值。
    </p>

    <div class="ss-grid-3" style="margin-bottom: 14px;">
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">每日 1080p 视频（小时）</label>
        <input v-model.number="hdHours" type="number" min="0" step="0.5" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">每日 4K 视频（小时）</label>
        <input v-model.number="uhdHours" type="number" min="0" step="0.5" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">月度软件/模型下载（GB）</label>
        <input v-model.number="downloads" type="number" min="0" step="1" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">办公/文档同步（GB）</label>
        <input v-model.number="workDocs" type="number" min="0" step="1" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">AI 素材/音视频上传（GB）</label>
        <input v-model.number="aiUploads" type="number" min="0" step="1" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">目标节点平均流量倍率</label>
        <input v-model.number="multiplier" type="number" min="0.1" step="0.5" class="ss-input" />
      </div>
    </div>

    <div class="ss-answer-box" style="margin-bottom: 0;">
      <div><strong>估算原始月度用量：</strong>{{ res.rawGb }} GB/月</div>
      <div><strong>按 {{ multiplier }}x 倍率折算扣除额度：</strong>{{ res.billedGb }} GB/月</div>
      <div style="font-size: 0.84rem; color: var(--ss-muted); margin-top: 6px;">
        参考对照：光速云轻量版含 69GB/月（99元/年），极速版含 168GB/月（25元/月），量子版含 568GB/月（68元/月）；最终请结合各品牌 <a href="/pricing/">套餐价格表</a> 自主选择。
      </div>
    </div>
  </div>
</template>
