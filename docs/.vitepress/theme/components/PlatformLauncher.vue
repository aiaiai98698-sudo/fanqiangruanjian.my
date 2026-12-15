<script setup lang="ts">
const platforms = [
  {
    name: 'Windows',
    href: '/software/windows/',
    arch: 'x64 / ARM64',
    clients: 'Clash Verge Rev · v2rayN · FlClash',
    note: '含系统代理、TUN 服务模式与 WebView2 说明',
  },
  {
    name: 'macOS',
    href: '/software/macos/',
    arch: 'Apple Silicon / Intel',
    clients: 'Clash Verge Rev · Surge Mac · Stash',
    note: '区分 arm64 / x86_64 DMG 与系统网络扩展权限',
  },
  {
    name: 'Android',
    href: '/software/android/',
    arch: 'arm64-v8a / v7a',
    clients: 'v2rayNG · FlClash · Clash Meta · NekoBox',
    note: 'APK 架构核对、后台保活与 VPN 授权限制',
  },
  {
    name: 'iOS / iPadOS',
    href: '/software/ios/',
    arch: 'ARM64 (App Store)',
    clients: 'Shadowrocket · Stash · Quantumult X · Surge 5',
    note: '正规商店购买条件与地区说明，不提供共享账号',
  },
  {
    name: 'Linux',
    href: '/software/linux/',
    arch: 'DEB / RPM / AppImage',
    clients: 'v2rayA · Clash Verge Rev · sing-box',
    note: '桌面端与无头服务器 Web UI、systemd 服务分离',
  },
  {
    name: 'OpenWrt',
    href: '/software/openwrt/',
    arch: 'aarch64 / x86_64 / mips',
    clients: 'OpenClash · PassWall2 · Nikki · HomeProxy',
    note: 'LuCI、firewall4 兼容、存储空间与备份回滚',
  },
];
</script>

<template>
  <div class="ss-grid-3">
    <a v-for="p in platforms" :key="p.href" :href="p.href" class="ss-card ss-plat-card">
      <div class="ss-plat-top">
        <strong>{{ p.name }}</strong>
        <span class="ss-badge">{{ p.arch }}</span>
      </div>
      <div class="ss-plat-clients">{{ p.clients }}</div>
      <div class="ss-plat-note">{{ p.note }}</div>
    </a>
  </div>
</template>

<style scoped>
.ss-plat-card {
  display: block;
  text-decoration: none;
  color: var(--ss-ink);
  transition: border-color 0.15s ease, transform 0.15s ease;
}
.ss-plat-card:hover {
  border-color: var(--ss-brand);
  background: var(--ss-card);
}
.ss-plat-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 1.05rem;
}
.ss-plat-clients {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--ss-brand);
  margin-bottom: 6px;
}
.ss-plat-note {
  font-size: 0.83rem;
  color: var(--ss-muted);
}
</style>
