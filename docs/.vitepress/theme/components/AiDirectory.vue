<script setup lang="ts">
import { ref, computed } from 'vue';
import AI_TOOLS from '../../../../data/ai-tools.json';

const category = ref('全部');
const query = ref('');

const categories = ['全部', '对话助手', '办公翻译', '编程开发', '搜索研究', '图像设计', '视频制作', '语音音乐', '本地与自动化'];

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return AI_TOOLS.filter((t: any) => {
    if (category.value !== '全部' && t.category !== category.value) return false;
    if (q) {
      const hay = `${t.name} ${t.provider} ${t.answerFirst}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
});
</script>

<template>
  <div class="ss-section">
    <div class="ss-card-soft" style="margin-bottom: 14px;">
      <input v-model="query" type="search" class="ss-input" placeholder="检索 45 款 AI 工具（如 ChatGPT、Claude、Cursor、可灵AI、Ollama）" style="margin-bottom: 10px;" />
      <div class="ss-filter-row" style="margin-bottom: 0;">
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
    </div>

    <div class="ss-grid-2">
      <article v-for="t in filtered" :id="t.toolId" :key="t.toolId" class="ss-card">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 6px;">
          <h3 style="margin: 0; font-size: 1.04rem;">{{ t.name }}</h3>
          <span class="ss-badge" :class="t.isHistorical ? 'ss-badge-warn' : ''">{{ t.category }}</span>
        </div>
        <div style="font-size: 0.8rem; color: var(--ss-muted); margin-bottom: 6px;">
          提供方：{{ t.provider }} · 状态：{{ t.status }}
        </div>
        <p style="font-size: 0.87rem; margin: 0 0 10px;">{{ t.answerFirst }}</p>
        <a :href="t.officialUrl" target="_blank" rel="noopener noreferrer" class="ss-btn ss-btn-secondary" style="padding: 6px 12px; min-height: 34px; font-size: 0.82rem;">
          官方产品入口 ↗
        </a>
      </article>
    </div>
  </div>
</template>
