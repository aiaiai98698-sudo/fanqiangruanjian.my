<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue';

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: 'close'): void }>();

const query = ref('');
const categoryFilter = ref('全部');
const results = ref<Array<{ url: string; title: string; excerpt: string; category: string }>>([]);
const loading = ref(false);
const errorMsg = ref('');
const inputEl = ref<HTMLInputElement | null>(null);
let pagefindInstance: any = null;

const categories = ['全部', '代理软件', '设备平台', '使用教程', '故障诊断', '机场品牌', 'AI与短剧', '免费资源'];

const quickQueries = ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', '光速云', '99元年付', '订阅失败', 'TUN', 'AI短剧'];

function inferCategory(url: string): string {
  if (url.includes('/software/windows') || url.includes('/software/macos') || url.includes('/software/android') || url.includes('/software/ios') || url.includes('/software/linux') || url.includes('/software/openwrt')) return '设备平台';
  if (url.includes('/software/') || url.includes('/download/') || url.includes('/releases/')) return '代理软件';
  if (url.includes('/guides/')) return '使用教程';
  if (url.includes('/diagnostics/')) return '故障诊断';
  if (url.includes('/brands/') || url.includes('/pricing/') || url.includes('/recommend/')) return '机场品牌';
  if (url.includes('/ai/')) return 'AI与短剧';
  if (url.includes('/resources/')) return '免费资源';
  return '全站内容';
}

async function ensurePagefind() {
  if (pagefindInstance) return pagefindInstance;
  if (typeof window === 'undefined') return null;
  try {
    const pfUrl = '/pagefind/pagefind.js';
    const mod = await import(/* @vite-ignore */ pfUrl);
    await mod.init();
    pagefindInstance = mod;
    return mod;
  } catch {
    errorMsg.value = '本地开发模式下请先执行 npm run build 生成 Pagefind 中文索引（生产静态构建已包含完整索引）。';
    return null;
  }
}

async function runSearch() {
  const q = query.value.trim();
  if (!q) {
    results.value = [];
    return;
  }
  loading.value = true;
  errorMsg.value = '';
  const pf = await ensurePagefind();
  if (!pf) {
    loading.value = false;
    return;
  }
  try {
    const search = await pf.search(q);
    const items = await Promise.all(search.results.slice(0, 24).map((r: any) => r.data()));
    results.value = items.map((item: any) => ({
      url: item.url,
      title: item.meta?.title || item.url,
      excerpt: item.excerpt || '',
      category: inferCategory(item.url),
    }));
  } catch {
    errorMsg.value = '检索过程发生异常，请稍后重试或访问站点地图页面。';
  } finally {
    loading.value = false;
  }
}

function selectQuick(term: string) {
  query.value = term;
  runSearch();
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open) emit('close');
}

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await nextTick();
      inputEl.value?.focus();
    }
  },
);

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <div v-if="open" class="ss-search-overlay" role="dialog" aria-modal="true" aria-label="全站中文搜索" @click.self="emit('close')">
    <div class="ss-search-modal">
      <div class="ss-search-head">
        <input
          ref="inputEl"
          v-model="query"
          type="search"
          class="ss-input"
          placeholder="搜索软件、平台、品牌或故障关键词（如 Clash、小火箭、光速云、订阅失败）"
          @input="runSearch"
        />
        <button type="button" class="ss-btn ss-btn-secondary" @click="emit('close')">关闭</button>
      </div>

      <div class="ss-filter-row" style="margin-top: 10px;">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="ss-chip"
          :class="{ 'is-active': categoryFilter === cat }"
          @click="categoryFilter = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div v-if="!query.trim()" class="ss-search-empty">
        <p style="margin: 0 0 8px; font-size: 0.88rem; color: var(--ss-muted);">常用搜索入口：</p>
        <div class="ss-filter-row">
          <button v-for="t in quickQueries" :key="t" type="button" class="ss-chip" @click="selectQuick(t)">
            {{ t }}
          </button>
        </div>
      </div>

      <p v-if="errorMsg" class="ss-notice-box">{{ errorMsg }}</p>
      <p v-else-if="loading" style="font-size: 0.9rem; color: var(--ss-muted);">正在检索全站中文索引...</p>

      <div v-else-if="query.trim()" class="ss-search-results">
        <template v-for="item in results.filter(r => categoryFilter === '全部' || r.category === categoryFilter)" :key="item.url">
          <a :href="item.url" class="ss-search-item" @click="emit('close')">
            <div class="ss-search-item-top">
              <strong>{{ item.title }}</strong>
              <span class="ss-badge">{{ item.category }}</span>
            </div>
            <div class="ss-search-excerpt" v-html="item.excerpt" />
          </a>
        </template>
        <div
          v-if="results.filter(r => categoryFilter === '全部' || r.category === categoryFilter).length === 0 && !errorMsg"
          class="ss-card-soft"
        >
          未找到与「{{ query }}」匹配的页面。建议尝试更短的关键词，或前往 <a href="/software/" @click="emit('close')">软件大全</a> / <a href="/diagnostics/" @click="emit('close')">故障排查中心</a>。
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ss-search-overlay {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(16, 24, 39, 0.56);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 56px 16px 24px;
}
.ss-search-modal {
  width: 100%;
  max-width: 760px;
  max-height: 82vh;
  overflow-y: auto;
  background: var(--ss-surface);
  border: 1px solid var(--ss-border);
  border-radius: 8px;
  padding: 18px;
  box-shadow: 0 20px 50px rgba(16, 24, 39, 0.25);
}
.ss-search-head {
  display: flex;
  gap: 10px;
  align-items: center;
}
.ss-search-results {
  display: grid;
  gap: 8px;
  margin-top: 8px;
}
.ss-search-item {
  display: block;
  padding: 12px;
  border: 1px solid var(--ss-border);
  border-radius: 6px;
  text-decoration: none;
  color: var(--ss-ink);
  background: var(--ss-bg);
}
.ss-search-item:hover {
  border-color: var(--ss-brand);
  background: var(--ss-brand-light);
}
.ss-search-item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}
.ss-search-excerpt {
  font-size: 0.85rem;
  color: var(--ss-muted);
}
</style>
