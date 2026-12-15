<script setup lang="ts">
defineProps<{
  title: string;
  platform?: string;
  prerequisites?: string[];
  steps: Array<{ heading: string; detail: string; caution?: string }>;
  rollback?: string;
}>();
</script>

<template>
  <div class="ss-card ss-guide-box">
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px;">
      <h2 style="margin: 0; font-size: 1.18rem; border-top: none; padding-top: 0;">{{ title }}</h2>
      <span v-if="platform" class="ss-badge">{{ platform }}</span>
    </div>

    <div v-if="prerequisites && prerequisites.length" class="ss-card-soft" style="margin-bottom: 14px;">
      <strong style="font-size: 0.88rem;">操作前核对条件：</strong>
      <ul style="margin: 6px 0 0; padding-left: 18px; font-size: 0.86rem;">
        <li v-for="(p, idx) in prerequisites" :key="idx">{{ p }}</li>
      </ul>
    </div>

    <ol class="ss-steps-list">
      <li v-for="(s, idx) in steps" :key="idx" class="ss-step-item">
        <div class="ss-step-num">步骤 {{ idx + 1 }}</div>
        <div>
          <strong>{{ s.heading }}</strong>
          <p style="margin: 4px 0 0; font-size: 0.9rem; color: var(--ss-muted);">{{ s.detail }}</p>
          <p v-if="s.caution" class="ss-step-caution">提示：{{ s.caution }}</p>
        </div>
      </li>
    </ol>

    <div v-if="rollback" class="ss-notice-box" style="margin-bottom: 0;">
      <strong>恢复与回滚方式：</strong>{{ rollback }}
    </div>
  </div>
</template>

<style scoped>
.ss-steps-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 12px;
}
.ss-step-item {
  display: grid;
  grid-template-columns: 76px 1fr;
  gap: 12px;
  padding: 12px;
  border: 1px solid var(--ss-border);
  border-radius: 6px;
  background: var(--ss-bg);
}
.ss-step-num {
  font-family: var(--ss-font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--ss-brand);
  background: var(--ss-brand-light);
  border-radius: 4px;
  padding: 4px 8px;
  height: fit-content;
  text-align: center;
}
.ss-step-caution {
  margin: 6px 0 0;
  font-size: 0.82rem;
  color: var(--ss-warn-ink);
}
@media (max-width: 560px) {
  .ss-step-item {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
</style>
