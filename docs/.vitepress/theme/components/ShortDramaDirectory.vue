<script setup lang="ts">
import { ref, computed } from 'vue';
import SHORT_DRAMA from '../../../../data/short-drama.json';

const category = ref('全部');
const categories = [
  '全部',
  '剧本策划与故事开发',
  '角色设计与分镜图像',
  '视频生成模型与创作平台',
  '一站式创作与短剧工作室',
  '配音、音乐与音频制作',
  '剪辑、字幕与画质交付',
];

const tools = computed(() => {
  if (category.value === '全部') return SHORT_DRAMA.tools;
  return SHORT_DRAMA.tools.filter((t: any) => t.category === category.value);
});
</script>

<template>
  <div class="ss-section">
    <div class="ss-filter-row">
      <button
        v-for="cat in categories"
        :key="cat"
        type="button"
        class="ss-chip"
        :class="{ 'is-active': category === cat }"
        @click="category = cat"
      >
        {{ cat }}
      </button>
    </div>

    <div class="ss-grid-2">
      <article v-for="t in tools" :id="t.toolId" :key="t.toolId" class="ss-card">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 6px;">
          <h3 style="margin: 0; font-size: 1.02rem;">{{ t.name }}</h3>
          <span class="ss-badge">{{ t.sourceStatus }}</span>
        </div>
        <div style="font-size: 0.8rem; color: var(--ss-brand); margin-bottom: 6px;">
          {{ t.category }} · {{ t.productType }}
        </div>
        <p style="font-size: 0.86rem; margin: 0 0 8px;">{{ t.focus }}</p>
        <p style="font-size: 0.8rem; color: var(--ss-muted); margin: 0 0 10px;">
          边界与限制：{{ t.limitations }}
        </p>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <a :href="t.officialUrl" target="_blank" rel="noopener noreferrer" class="ss-btn ss-btn-secondary" style="padding: 6px 12px; min-height: 34px; font-size: 0.82rem;">
            官网线索 ↗
          </a>
          <a v-if="t.existingEntityId" :href="`/ai/#${t.existingEntityId}`" class="ss-btn ss-btn-primary" style="padding: 6px 12px; min-height: 34px; font-size: 0.82rem;">
            查看 AI 主档案
          </a>
        </div>
      </article>
    </div>
  </div>
</template>
