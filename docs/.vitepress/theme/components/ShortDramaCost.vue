<script setup lang="ts">
import { ref, computed } from 'vue';
import { calculateShortDramaCost } from '../utils/calculators';

const currencyLabel = ref('CNY (¥)');
const episodes = ref(10);
const secondsPerEpisode = ref(90);
const reworkFactor = ref(2.5);
const ratePerSecond = ref(0.8);
const swSub = ref(200);
const assets = ref(0);
const voice = ref(100);
const labor = ref(0);
const other = ref(0);

const res = computed(() =>
  calculateShortDramaCost({
    episodes: episodes.value,
    secondsPerEpisode: secondsPerEpisode.value,
    reworkFactor: reworkFactor.value,
    costPerGeneratedSecond: ratePerSecond.value,
    softwareSubscriptionAmortized: swSub.value,
    assetCost: assets.value,
    voiceCost: voice.value,
    laborCost: labor.value,
    otherCost: other.value,
  }),
);
</script>

<template>
  <div class="ss-card">
    <h3 style="margin-top: 0;">AI 短剧 / AI 漫剧制作成本估算器</h3>
    <p style="font-size: 0.86rem; color: var(--ss-muted);">
      请使用同一计费币种填写以下参数（切勿直接混用美元、人民币与平台积分）。估算结果仅供立项预算参考，不代表官方实时报价或成片收益保证。
    </p>

    <div class="ss-grid-3" style="margin-bottom: 14px;">
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">计费币种口径</label>
        <select v-model="currencyLabel" class="ss-select">
          <option value="CNY (¥)">人民币 CNY (¥)</option>
          <option value="USD ($)">美元 USD (\$)</option>
        </select>
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">计划集数</label>
        <input v-model.number="episodes" type="number" min="1" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">每集成片时长（秒）</label>
        <input v-model.number="secondsPerEpisode" type="number" min="5" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">生成与返工系数（倍）</label>
        <input v-model.number="reworkFactor" type="number" min="1" step="0.5" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">每秒视频生成单价（{{ currencyLabel }}）</label>
        <input v-model.number="ratePerSecond" type="number" min="0" step="0.1" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">软件会员分摊（{{ currencyLabel }}）</label>
        <input v-model.number="swSub" type="number" min="0" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">配音与音乐费用（{{ currencyLabel }}）</label>
        <input v-model.number="voice" type="number" min="0" class="ss-input" />
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">素材/人工及其他费用（{{ currencyLabel }}）</label>
        <input v-model.number="labor" type="number" min="0" class="ss-input" />
      </div>
    </div>

    <div class="ss-answer-box" style="margin-bottom: 0;">
      <div><strong>预计总生成时长：</strong>{{ res.estimatedGeneratedSeconds }} 秒（含 {{ reworkFactor }}x 返工抽卡）</div>
      <div><strong>视频生成费用：</strong>{{ res.generationCost }} {{ currencyLabel }}</div>
      <div><strong>估算总预算：</strong>{{ res.totalBudget }} {{ currencyLabel }}（单集均摊：{{ res.costPerEpisode }} {{ currencyLabel }}）</div>
    </div>
  </div>
</template>
