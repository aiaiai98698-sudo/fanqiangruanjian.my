<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import evidenceData from '../../../../data/evidence.json';

const props = withDefaults(
  defineProps<{
    brandSlug?: string;
    dark?: boolean;
  }>(),
  {
    brandSlug: '',
    dark: true,
  },
);

const items = computed(() => {
  if (!props.brandSlug) return evidenceData;
  return evidenceData.filter((e: any) => e.brandSlug === props.brandSlug);
});

const activeItem = ref<any | null>(null);

function openLightbox(item: any) {
  activeItem.value = item;
}

function closeLightbox() {
  activeItem.value = null;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && activeItem.value) closeLightbox();
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div v-if="items.length" :class="dark ? 'ss-dark-report' : 'ss-section'">
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px;">
      <h3 style="margin: 0;">实测截图与原始证据档案（共 {{ items.length }} 份）</h3>
      <span class="ss-badge ss-badge-warn">实测快照 · 待复核</span>
    </div>
    <p style="font-size: 0.88rem; margin-top: 0;">
      说明：以下图像均为用户归档的原始测试截图转 WebP 展示，保留 0B/低速/失败/送中等异常值。点击图片或「放大查看原图」可查看高清细节，仅代表截图当次测试后端与时间切片表现，不证明长期稳定性或跨品牌绝对排名。
    </p>

    <div class="ss-grid-2">
      <figure v-for="item in items" :key="item.evidenceId" :class="dark ? 'ss-evidence-figure' : 'ss-card'">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 8px;">
          <strong>{{ item.brandName }} · {{ item.protocolDisplayed }}</strong>
          <button
            type="button"
            class="ss-zoom-btn"
            :aria-label="`放大查看 ${item.brandName} 实测截图`"
            @click="openLightbox(item)"
          >
            放大查看原图
          </button>
        </div>
        <img
          :src="item.webPath"
          :alt="item.alt"
          :width="item.width"
          :height="item.height"
          loading="lazy"
          style="cursor: zoom-in;"
          @click="openLightbox(item)"
        />
        <figcaption :class="dark ? 'ss-evidence-caption' : 'ss-disclosure'">
          <div>{{ item.caption }}</div>
          <div style="margin-top: 4px; opacity: 0.85;">
            测试工具/环境：{{ item.toolFamily }} ｜ 数据状态：已记录实测截图（2026-08-11 / 07 / 08 批次）
          </div>
        </figcaption>
      </figure>
    </div>

    <div
      v-if="activeItem"
      class="ss-lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="实测截图高清放大预览"
      @click.self="closeLightbox"
    >
      <div class="ss-lightbox-panel">
        <div class="ss-lightbox-head">
          <strong>{{ activeItem.brandName }} · {{ activeItem.protocolDisplayed }}（{{ activeItem.testedAtDisplay }}）</strong>
          <button type="button" class="ss-btn ss-btn-secondary" @click="closeLightbox">关闭放大</button>
        </div>
        <div class="ss-lightbox-img-wrap">
          <img
            :src="activeItem.webPath"
            :alt="activeItem.alt"
            :width="activeItem.width"
            :height="activeItem.height"
          />
        </div>
        <p class="ss-lightbox-cap">{{ activeItem.caption }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ss-zoom-btn {
  padding: 4px 10px;
  font-size: 0.78rem;
  font-weight: 600;
  border-radius: 4px;
  border: 1px solid #3B4C6B;
  background: #1E293B;
  color: #E2E8F0;
  cursor: pointer;
}
.ss-zoom-btn:hover {
  border-color: #34D399;
  color: #6EE7B7;
}
.ss-lightbox-overlay {
  position: fixed;
  inset: 0;
  z-index: 140;
  background: rgba(16, 24, 39, 0.86);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.ss-lightbox-panel {
  width: 100%;
  max-width: 1080px;
  max-height: 92vh;
  background: #101827;
  border: 1px solid #2A384F;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: #F8FAFC;
}
.ss-lightbox-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.ss-lightbox-img-wrap {
  overflow: auto;
  max-height: 72vh;
  text-align: center;
  background: #0B111E;
  border-radius: 4px;
  padding: 8px;
}
.ss-lightbox-img-wrap img {
  max-width: 100%;
  width: auto;
  height: auto;
  margin: 0 auto;
}
.ss-lightbox-cap {
  margin: 0;
  font-size: 0.85rem;
  color: #CBD5E1;
}
</style>
