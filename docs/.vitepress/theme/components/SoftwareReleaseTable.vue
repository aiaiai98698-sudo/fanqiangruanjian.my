<script setup lang="ts">
import { ref, computed } from 'vue';
import RELEASES from '../../../../data/software-releases.json';
import { formatDateYmd } from '../utils/siteData';

const filterMode = ref<'all' | 'verified' | 'store'>('all');

const rows = computed(() => {
  if (filterMode.value === 'verified') return RELEASES.filter((r: any) => Boolean(r.releaseVersion));
  if (filterMode.value === 'store') return RELEASES.filter((r: any) => !r.releaseVersion);
  return RELEASES;
});
</script>

<template>
  <div class="ss-section">
    <div class="ss-filter-row">
      <button type="button" class="ss-chip" :class="{ 'is-active': filterMode === 'all' }" @click="filterMode = 'all'">
        全部 28 款 ({{ RELEASES.length }})
      </button>
      <button type="button" class="ss-chip" :class="{ 'is-active': filterMode === 'verified' }" @click="filterMode = 'verified'">
        已核验 GitHub 版本 ({{ RELEASES.filter((r: any) => r.releaseVersion).length }})
      </button>
      <button type="button" class="ss-chip" :class="{ 'is-active': filterMode === 'store' }" @click="filterMode = 'store'">
        商店/官网入口核对 ({{ RELEASES.filter((r: any) => !r.releaseVersion).length }})
      </button>
    </div>

    <table>
      <thead>
        <tr>
          <th>软件名称</th>
          <th>平台范围</th>
          <th>核验版本号</th>
          <th>官方发布日期</th>
          <th>维护与核验状态</th>
          <th>官方入口</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r.clientId">
          <td>
            <a :href="`/software/${r.clientId}/`"><strong>{{ r.name }}</strong></a>
          </td>
          <td>{{ r.platforms.join(' / ') }}</td>
          <td>
            <code v-if="r.releaseVersion">{{ r.releaseVersion }}</code>
            <span v-else class="ss-badge ss-badge-muted">见官方页</span>
          </td>
          <td>{{ r.releaseDate ? formatDateYmd(r.releaseDate) : '未公布固定日期' }}</td>
          <td><span class="ss-badge">{{ r.maintenanceStatus }}</span></td>
          <td>
            <a :href="r.releaseUrl" target="_blank" rel="noopener noreferrer">官方发行页 ↗</a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
