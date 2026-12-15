<script setup lang="ts">
import { ref } from 'vue';

const props = withDefaults(
  defineProps<{
    href: string;
    label?: string;
    brandName?: string;
    promoCode?: string | null;
    compact?: boolean;
  }>(),
  {
    label: '前往官网注册',
    brandName: '',
    promoCode: null,
    compact: false,
  },
);

const copied = ref(false);

async function copyPromoCode() {
  if (!props.promoCode) return;
  try {
    await navigator.clipboard.writeText(props.promoCode);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2000);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <div class="ss-cta-wrap" :class="{ 'is-compact': compact }">
    <div class="ss-cta-row">
      <a
        :href="href"
        target="_blank"
        rel="nofollow sponsored noopener"
        class="ss-btn ss-btn-commercial"
      >
        {{ label }}
      </a>
      <span v-if="promoCode" class="ss-promo-box">
        <span class="ss-badge">
          优惠码：<code>{{ promoCode }}</code>
        </span>
        <button
          type="button"
          class="ss-copy-btn"
          :aria-label="`复制优惠码 ${promoCode}`"
          @click="copyPromoCode"
        >
          {{ copied ? '已复制 ✓' : '复制优惠码' }}
        </button>
      </span>
    </div>
    <p class="ss-disclosure">
      商业提示：含推广链接，通过链接注册可能为本站带来佣金。本入口指向{{ brandName || '服务商' }}服务订阅页面，非第三方软件官方安装包下载入口。
    </p>
  </div>
</template>

<style scoped>
.ss-cta-wrap {
  margin: 12px 0;
  padding: 12px 14px;
  background: var(--ss-card);
  border: 1px solid var(--ss-border);
  border-radius: 6px;
}
.ss-cta-wrap.is-compact {
  padding: 10px 12px;
}
.ss-cta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.ss-promo-box {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ss-copy-btn {
  padding: 4px 10px;
  font-size: 0.78rem;
  font-weight: 700;
  border-radius: 4px;
  border: 1px solid var(--ss-border);
  background: var(--ss-surface);
  color: var(--ss-brand);
  cursor: pointer;
}
.ss-copy-btn:hover {
  background: var(--ss-brand-light);
  border-color: var(--ss-brand);
}
</style>
