<script setup lang="ts">
import { ref, onMounted, watch, nextTick } from 'vue';
import { useData, useRoute } from 'vitepress';
import { formatDateYmd } from '../utils/siteData';

const { frontmatter, page } = useData();
const route = useRoute();
const headings = ref<Array<{ id: string; text: string }>>([]);

function collectHeadings() {
  if (typeof document === 'undefined') return;
  const nodes = Array.from(document.querySelectorAll('main h2[id]'));
  headings.value = nodes
    .map((el) => ({
      id: el.getAttribute('id') || '',
      text: (el.textContent || '').replace(/#$/, '').trim(),
    }))
    .filter((h) => h.id && h.text);
}

onMounted(() => {
  nextTick(collectHeadings);
});

watch(
  () => route.path,
  () => {
    nextTick(() => setTimeout(collectHeadings, 80));
  },
);
</script>

<template>
  <div v-if="frontmatter.pageClass !== 'ss-home-page' && !page.isNotFound" class="ss-article-meta-bar">
    <div class="ss-meta-strip">
      <span class="ss-badge">专题实操手册与核验档案</span>
      <span v-if="frontmatter.shortTitle" class="ss-meta-item">栏目：<strong>{{ frontmatter.shortTitle }}</strong></span>
      <span v-if="frontmatter.dateModified" class="ss-meta-item">最近核验：{{ formatDateYmd(frontmatter.dateModified) }}</span>
    </div>

    <details v-if="headings.length >= 3" class="ss-mobile-toc">
      <summary>展开本页章节目录（{{ headings.length }} 节快速跳转）</summary>
      <ol class="ss-mobile-toc-list">
        <li v-for="h in headings" :key="h.id">
          <a :href="`#${h.id}`">{{ h.text }}</a>
        </li>
      </ol>
    </details>
  </div>
</template>

<style scoped>
.ss-article-meta-bar {
  margin-bottom: 18px;
}
.ss-meta-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;
  padding: 10px 14px;
  background: var(--ss-card);
  border: 1px solid var(--ss-border);
  border-radius: 6px;
  font-size: 0.84rem;
  color: var(--ss-muted);
}
.ss-mobile-toc {
  display: none;
  margin-top: 10px;
  background: var(--ss-surface);
  border: 1px solid var(--ss-border);
  border-radius: 6px;
  padding: 10px 14px;
}
.ss-mobile-toc summary {
  cursor: pointer;
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--ss-brand);
}
.ss-mobile-toc-list {
  margin: 10px 0 2px;
  padding-left: 18px;
  display: grid;
  gap: 5px;
  font-size: 0.85rem;
}
.ss-mobile-toc-list a {
  text-decoration: none;
  color: var(--ss-ink);
}
@media (max-width: 1180px) {
  .ss-mobile-toc {
    display: block;
  }
}
</style>
