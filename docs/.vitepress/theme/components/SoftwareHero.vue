<script setup lang="ts">
import { ref } from 'vue';

const activePlatform = ref('Windows');

const concepts: Record<string, { clients: string; core: string; format: string; cmd: string; path: string }> = {
  Windows: {
    clients: 'Clash Verge Rev · v2rayN · FlClash',
    core: 'Mihomo / Xray-core / sing-box',
    format: 'Clash YAML / Base64 / sing-box JSON',
    cmd: 'SHA-256 核对官方 GitHub Releases x64/ARM64 安装包',
    path: '/software/windows/',
  },
  macOS: {
    clients: 'Clash Verge Rev · Surge Mac · Stash',
    core: 'Mihomo / Surge Engine / sing-box',
    format: 'Clash YAML / Surge Conf / JSON',
    cmd: '区分 Apple Silicon (arm64) 与 Intel (x86_64) DMG 资产',
    path: '/software/macos/',
  },
  Android: {
    clients: 'v2rayNG · Clash Meta · NekoBox · FlClash',
    core: 'Xray-core / Mihomo / sing-box',
    format: 'Base64 URI / Clash YAML / sing-box',
    cmd: '核对 arm64-v8a ABI 架构与系统 VPN 授权状态',
    path: '/software/android/',
  },
  iOS: {
    clients: 'Shadowrocket · Stash · Quantumult X · Surge 5',
    core: '自研引擎 / sing-box',
    format: 'Conf / URI / Clash YAML',
    cmd: '通过官方 App Store 对应地区商店页获取正版授权',
    path: '/software/ios/',
  },
};
</script>

<template>
  <section class="ss-hero">
    <div class="ss-hero-inner">
      <div class="ss-hero-copy">
        <span class="ss-badge">Software Studio · 网络软件与客户端知识门户</span>
        <h1 class="ss-hero-h1">翻墙软件推荐与代理客户端大全</h1>
        <p class="ss-hero-tagline">找对软件，轻松连接。</p>
        <p class="ss-hero-sub">
          汇集电脑与手机代理客户端、VPN软件、官方安装入口、机场订阅及网络使用教程，帮助用户了解软件功能、兼容条件与网络服务选择。
        </p>
        <div class="ss-hero-actions">
          <a href="/software/" class="ss-btn ss-btn-primary ss-mobile-full">浏览 28 款代理客户端</a>
          <a href="/download/" class="ss-btn ss-btn-official ss-mobile-full">官方入口核验指南</a>
          <a href="/recommend/" class="ss-btn ss-btn-secondary ss-mobile-full">查看机场订阅研究</a>
        </div>
      </div>

      <div class="ss-hero-window" aria-label="概念软件结构示意图">
        <div class="ss-window-bar">
          <span class="ss-dot" />
          <span class="ss-dot" />
          <span class="ss-dot" />
          <span class="ss-window-title">概念演示 · 软件与内核选型视图（非实测连接状态）</span>
        </div>
        <div class="ss-window-tabs">
          <button
            v-for="os in Object.keys(concepts)"
            :key="os"
            type="button"
            class="ss-chip"
            :class="{ 'is-active': activePlatform === os }"
            @click="activePlatform = os"
          >
            {{ os }}
          </button>
        </div>
        <div class="ss-window-body">
          <div class="ss-concept-row">
            <span class="ss-concept-label">常见客户端</span>
            <strong>{{ concepts[activePlatform].clients }}</strong>
          </div>
          <div class="ss-concept-row">
            <span class="ss-concept-label">底层内核</span>
            <code>{{ concepts[activePlatform].core }}</code>
          </div>
          <div class="ss-concept-row">
            <span class="ss-concept-label">配置与订阅</span>
            <span>{{ concepts[activePlatform].format }}</span>
          </div>
          <div class="ss-terminal-line">
            <span class="ss-prompt">$</span>
            <span>{{ concepts[activePlatform].cmd }}</span>
          </div>
          <div style="margin-top: 12px;">
            <a :href="concepts[activePlatform].path" class="ss-btn ss-btn-secondary" style="width: 100%;">
              进入 {{ activePlatform }} 平台专题 →
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ss-hero {
  background: linear-gradient(180deg, var(--ss-brand-light) 0%, var(--ss-bg) 100%);
  border-bottom: 1px solid var(--ss-border);
  padding: 56px 24px 52px;
}
.ss-hero-inner {
  max-width: 1240px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  gap: 44px;
  align-items: center;
}
.ss-hero-h1 {
  font-size: clamp(1.85rem, 3.2vw, 2.65rem);
  line-height: 1.22;
  font-weight: 800;
  color: var(--ss-ink);
  margin: 14px 0 10px;
}
.ss-hero-tagline {
  font-size: 1.28rem;
  font-weight: 700;
  color: var(--ss-brand);
  margin: 0 0 12px;
}
.ss-hero-sub {
  font-size: 1rem;
  line-height: 1.75;
  color: var(--ss-muted);
  margin: 0 0 24px;
  max-width: 580px;
}
.ss-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.ss-hero-window {
  background: var(--ss-surface);
  border: 1px solid var(--ss-border);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(25, 46, 42, 0.08);
}
.ss-window-bar {
  background: var(--ss-ink);
  color: #E9F3EE;
  padding: 11px 16px;
  display: flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
  overflow: hidden;
}
.ss-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #A5C7B8;
  opacity: 0.75;
  flex-shrink: 0;
}
.ss-window-title {
  margin-left: 6px;
  font-size: 0.78rem;
  font-family: var(--ss-font-mono);
  color: #C5D8D0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ss-window-tabs {
  display: flex;
  flex-wrap: nowrap;
  gap: 8px;
  padding: 14px 16px 0;
}
.ss-window-body {
  padding: 14px 16px 18px;
}
.ss-concept-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  padding: 10px 0;
  border-bottom: 1px dashed var(--ss-border);
  font-size: 0.88rem;
}
.ss-concept-row strong,
.ss-concept-row code,
.ss-concept-row span:last-child {
  text-align: right;
  word-break: break-word;
}
.ss-concept-label {
  color: var(--ss-muted);
  flex-shrink: 0;
  min-width: 72px;
}
.ss-terminal-line {
  margin-top: 14px;
  background: var(--ss-code-bg);
  color: #E9F3EE;
  padding: 11px 14px;
  border-radius: 6px;
  font-family: var(--ss-font-mono);
  font-size: 0.8rem;
  line-height: 1.55;
  display: flex;
  gap: 8px;
}
.ss-prompt {
  color: #6EE7B7;
  font-weight: 700;
}
@media (max-width: 960px) {
  .ss-hero {
    padding: 36px 20px;
  }
  .ss-hero-inner {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
@media (max-width: 640px) {
  .ss-mobile-full {
    width: 100%;
  }
}
@media (max-width: 420px) {
  .ss-window-tabs {
    flex-wrap: wrap;
  }
}
</style>
