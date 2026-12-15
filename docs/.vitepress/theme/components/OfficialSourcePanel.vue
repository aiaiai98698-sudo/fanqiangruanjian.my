<script setup lang="ts">
import { computed } from 'vue';
import CLIENTS from '../../../../data/clients.json';
import { formatDateYmd } from '../utils/siteData';

const props = defineProps<{ clientId: string }>();

const client = computed(() => CLIENTS.find((c: any) => c.clientId === props.clientId));
</script>

<template>
  <div v-if="client" class="ss-card ss-official-panel">
    <div class="ss-official-head">
      <div>
        <span class="ss-badge ss-badge-dark">官方来源核验档案</span>
        <h2 style="margin: 8px 0 4px; font-size: 1.2rem; border-top: none; padding-top: 0;">{{ client.name }} 官方入口与版本状态</h2>
      </div>
      <span class="ss-badge">
        {{ client.releaseVersion ? `已核验版本：${client.releaseVersion}` : '请以官方页实时版本为准' }}
      </span>
    </div>

    <div class="ss-grid-2" style="margin: 12px 0;">
      <div class="ss-card-soft">
        <div><strong>提供方/归属：</strong>{{ client.provider }}</div>
        <div><strong>支持平台：</strong>{{ client.platforms.join(' / ') }}</div>
        <div><strong>适用架构：</strong>{{ client.architecture.join(' · ') }}</div>
        <div><strong>系统要求：</strong>{{ client.minOS }}</div>
      </div>
      <div class="ss-card-soft">
        <div><strong>软件许可：</strong>{{ client.license }}</div>
        <div><strong>收费方式：</strong>{{ client.pricing }}</div>
        <div><strong>维护状态：</strong>{{ client.maintenanceStatus }}</div>
        <div><strong>最近核验日期：</strong>{{ formatDateYmd(client.checkedAt) }}</div>
      </div>
    </div>

    <div class="ss-official-actions">
      <a
        :href="client.sourceUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="ss-btn ss-btn-official"
      >
        前往官方项目 / 应用商店页面 ↗
      </a>
      <a href="/download/" class="ss-btn ss-btn-secondary">如何核对 SHA-256 与防仿冒</a>
    </div>

    <p class="ss-disclosure">
      安全提示：本站不直接托管安装包。开源软件请核对发布者用户名与 Releases SHA-256 校验值；iOS 软件请仅通过官方 App Store 获取，切勿使用来历不明的共享 Apple ID 或第三方破解包。
    </p>
  </div>
</template>

<style scoped>
.ss-official-panel {
  border-left: 4px solid var(--ss-ink);
  margin: 1.2rem 0;
}
.ss-official-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}
.ss-official-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
}
</style>
