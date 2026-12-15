<script setup lang="ts">
import { ref, computed } from 'vue';
import RESOURCES from '../../../../data/resources.json';

const category = ref('全部');
const categories = computed(() => ['全部', ...Array.from(new Set(RESOURCES.map((r: any) => r.category)))]);

const filtered = computed(() => {
  if (category.value === '全部') return RESOURCES;
  return RESOURCES.filter((r: any) => r.category === category.value);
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
      <article v-for="r in filtered" :id="r.resourceId" :key="r.resourceId" class="ss-card">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 6px;">
          <h3 style="margin: 0; font-size: 1.02rem;">{{ r.name }}</h3>
          <span class="ss-badge">{{ r.freeType }}</span>
        </div>
        <div style="font-size: 0.8rem; color: var(--ss-muted); margin-bottom: 6px;">
          {{ r.category }} · 提供方：{{ r.provider }}
        </div>
        <p style="font-size: 0.86rem; margin: 0 0 8px;">{{ r.answerFirst }}</p>
        <p style="font-size: 0.8rem; color: var(--ss-warn-ink); margin: 0 0 10px;">
          限制：{{ r.limitations }}
        </p>
        <a :href="r.officialUrl" target="_blank" rel="noopener noreferrer" class="ss-btn ss-btn-secondary" style="padding: 6px 12px; min-height: 34px; font-size: 0.82rem;">
          官方入口 ↗
        </a>
      </article>
    </div>
  </div>
</template>
