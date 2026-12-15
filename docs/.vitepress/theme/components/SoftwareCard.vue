<script setup lang="ts">
import { formatDateYmd } from '../utils/siteData';

defineProps<{
  client: any;
}>();
</script>

<template>
  <article class="ss-card ss-sw-card">
    <div class="ss-sw-head">
      <div>
        <h3 class="ss-sw-title">
          <a :href="client.canonicalUrl">{{ client.name }}</a>
        </h3>
        <div class="ss-sw-sub">{{ client.category }} · {{ client.license }}</div>
      </div>
      <span class="ss-badge">
        {{ client.releaseVersion ? client.releaseVersion : '官方页核对' }}
      </span>
    </div>
    <p class="ss-sw-desc">{{ client.focus }}：{{ client.factsText }}</p>
    <div class="ss-sw-meta">
      <span><strong>平台：</strong>{{ client.platforms.join(' / ') }}</span>
      <span><strong>内核：</strong>{{ client.core.join(' / ') }}</span>
      <span><strong>核验：</strong>{{ formatDateYmd(client.checkedAt) }}</span>
    </div>
    <div class="ss-sw-actions">
      <a :href="client.canonicalUrl" class="ss-btn ss-btn-primary">软件档案与教程</a>
      <a
        :href="client.sourceUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="ss-btn ss-btn-official"
      >
        官方来源入口
      </a>
    </div>
  </article>
</template>

<style scoped>
.ss-sw-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}
.ss-sw-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}
.ss-sw-title {
  margin: 0;
  font-size: 1.05rem;
}
.ss-sw-title a {
  color: var(--ss-ink);
  text-decoration: none;
}
.ss-sw-title a:hover {
  color: var(--ss-brand);
}
.ss-sw-sub {
  font-size: 0.8rem;
  color: var(--ss-muted);
}
.ss-sw-desc {
  margin: 0;
  font-size: 0.86rem;
  color: var(--ss-muted);
}
.ss-sw-meta {
  display: grid;
  gap: 3px;
  font-size: 0.8rem;
  color: var(--ss-ink);
  background: var(--ss-card);
  padding: 8px 10px;
  border-radius: 4px;
}
.ss-sw-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.ss-sw-actions .ss-btn {
  padding: 7px 12px;
  min-height: 36px;
  font-size: 0.82rem;
}
</style>
