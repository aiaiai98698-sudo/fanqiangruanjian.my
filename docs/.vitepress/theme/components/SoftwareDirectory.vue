<script setup lang="ts">
import { ref, computed } from 'vue';
import CLIENTS from '../../../../data/clients.json';
import SoftwareCard from './SoftwareCard.vue';

const props = withDefaults(
  defineProps<{
    initialPlatform?: string;
    limit?: number;
  }>(),
  {
    initialPlatform: '全部',
    limit: 0,
  },
);

const platformFilter = ref(props.initialPlatform);
const coreFilter = ref('全部');
const query = ref('');

const platforms = ['全部', 'Windows', 'macOS', 'Android', 'iOS', 'Linux', 'OpenWrt'];
const cores = ['全部', 'Mihomo', 'sing-box', 'Xray', '自研'];

const filteredClients = computed(() => {
  const q = query.value.trim().toLowerCase();
  let list = CLIENTS.filter((c: any) => {
    if (platformFilter.value !== '全部' && !c.platforms.includes(platformFilter.value)) {
      return false;
    }
    if (coreFilter.value !== '全部') {
      const joinedCores = c.core.join(' ').toLowerCase();
      if (coreFilter.value === '自研' && !joinedCores.includes('自研') && !joinedCores.includes('surge') && !joinedCores.includes('stash')) return false;
      if (coreFilter.value !== '自研' && !joinedCores.includes(coreFilter.value.toLowerCase())) return false;
    }
    if (q) {
      const hay = `${c.name} ${c.aliases.join(' ')} ${c.focus} ${c.platforms.join(' ')} ${c.protocols.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (props.limit > 0) {
    list = list.slice(0, props.limit);
  }
  return list;
});
</script>

<template>
  <div class="ss-section">
    <div v-if="limit === 0" class="ss-card-soft" style="margin-bottom: 16px;">
      <div class="ss-grid-2" style="gap: 12px; margin-bottom: 12px;">
        <div>
          <label style="font-size: 0.84rem; font-weight: 700; display: block; margin-bottom: 4px;">按名称/协议/别名筛选</label>
          <input v-model="query" type="search" class="ss-input" placeholder="例如：Clash、小火箭、VLESS、sing-box" />
        </div>
        <div>
          <label style="font-size: 0.84rem; font-weight: 700; display: block; margin-bottom: 4px;">按底层内核筛选</label>
          <div class="ss-filter-row" style="margin-bottom: 0;">
            <button
              v-for="core in cores"
              :key="core"
              type="button"
              class="ss-chip"
              :class="{ 'is-active': coreFilter === core }"
              @click="coreFilter = core"
            >
              {{ core }}
            </button>
          </div>
        </div>
      </div>
      <div class="ss-filter-row" style="margin-bottom: 0;">
        <button
          v-for="p in platforms"
          :key="p"
          type="button"
          class="ss-chip"
          :class="{ 'is-active': platformFilter === p }"
          @click="platformFilter = p"
        >
          {{ p }}
        </button>
      </div>
    </div>

    <p v-if="limit === 0" style="font-size: 0.86rem; color: var(--ss-muted); margin-bottom: 12px;">
      当前显示 {{ filteredClients.length }} / {{ CLIENTS.length }} 款客户端档案（仅整理官方信息，不含第三方节点）。
    </p>

    <div class="ss-grid-2">
      <SoftwareCard v-for="c in filteredClients" :key="c.clientId" :client="c" />
    </div>
  </div>
</template>
