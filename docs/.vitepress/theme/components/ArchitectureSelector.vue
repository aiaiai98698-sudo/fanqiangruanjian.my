<script setup lang="ts">
import { ref, computed } from 'vue';

const os = ref('Windows');
const cpu = ref('x64');

const recommendations: Record<string, { desc: string; packageHint: string; caution: string }> = {
  'Windows-x64': {
    desc: '主流 Intel / AMD 台式机与笔记本均属 x64 (x86_64) 架构。',
    packageHint: '优先下载文件名含 x64-setup.exe 或 win-x64.zip 的官方安装包。',
    caution: '请勿误下 arm64 安装包；安装服务模式时按官方指引核验程序签名。',
  },
  'Windows-ARM64': {
    desc: '适用于 Snapdragon X / ARM 版 Surface 等 Windows on ARM 设备。',
    packageHint: '下载文件名含 arm64 的原生安装包（Clash Verge Rev / FlClash / v2rayN 均提供）。',
    caution: '部分旧版第三方内核可能仅在 x64 模拟下运行，原生 ARM64 更省电稳定。',
  },
  'macOS-ARM64': {
    desc: '适用于 M1 / M2 / M3 / M4 等 Apple Silicon 芯片 Mac。',
    packageHint: '选择名称含 aarch64、arm64 或 universal 的 .dmg 镜像。',
    caution: '切勿长期用 Rosetta 运行 x64 代理内核，可能导致系统网络扩展性能下降。',
  },
  'macOS-x64': {
    desc: '适用于 2020 年前发布的 Intel 芯片 MacBook / iMac。',
    packageHint: '选择名称含 x64、x86_64 或 universal 的 .dmg 镜像。',
    caution: '注意核对最低 macOS 系统版本要求（部分新版客户端要求 macOS 12/13+）。',
  },
  'Android-ARM64': {
    desc: '绝大多数 2018 年后发布的安卓手机与平板均采用 arm64-v8a。',
    packageHint: '优先安装后缀为 arm64-v8a.apk 的精简单架构包（或 universal.apk）。',
    caution: '避免从不明第三方网盘下载所谓“汉化破解版”APK。',
  },
  'Linux-x64': {
    desc: '常见于 Ubuntu / Debian / Fedora 桌面与云主机。',
    packageHint: '桌面使用可按发行版选 .deb / .rpm / .AppImage；服务器建议使用 v2rayA 或 sing-box 服务。',
    caution: '运行二进制包时注意文件权限与 systemd 服务配置文件隔离。',
  },
  'OpenWrt-ARM64': {
    desc: '常见于斐讯 N1、NanoPi R2S/R4S/R5S 等 ARM 软路由。',
    packageHint: '通过 opkg / apk 核对架构（aarch64_cortex-a53 / generic）与可用 Flash 存储空间。',
    caution: '升级插件前先导出配置备份；区分 iptables 与 firewall4 (nftables) 环境。',
  },
};

const currentInfo = computed(() => {
  const key = `${os.value}-${cpu.value}`;
  return recommendations[key] || {
    desc: `${os.value} (${cpu.value}) 平台组合。`,
    packageHint: '请前往对应客户端的官方 Releases 页面，核对文件名与您的设备 CPU 指令集是否一致。',
    caution: '如无法确定 CPU 架构，可在系统设置或终端执行 uname -m / systeminfo 核对。',
  };
});
</script>

<template>
  <div class="ss-card">
    <h3 style="margin-top: 0;">设备与安装包架构匹配速查</h3>
    <div class="ss-grid-2" style="margin-bottom: 12px;">
      <div>
        <label style="font-size: 0.85rem; font-weight: 700;">选择操作系统</label>
        <select v-model="os" class="ss-select">
          <option value="Windows">Windows 10 / 11</option>
          <option value="macOS">macOS</option>
          <option value="Android">Android</option>
          <option value="Linux">Linux</option>
          <option value="OpenWrt">OpenWrt</option>
        </select>
      </div>
      <div>
        <label style="font-size: 0.85rem; font-weight: 700;">选择 CPU 架构</label>
        <select v-model="cpu" class="ss-select">
          <option value="x64">x64 / x86_64 (Intel / AMD)</option>
          <option value="ARM64">ARM64 / arm64-v8a / Apple Silicon / aarch64</option>
        </select>
      </div>
    </div>
    <div class="ss-answer-box" style="margin: 0;">
      <p style="margin: 0 0 6px;"><strong>匹配结论：</strong>{{ currentInfo.desc }}</p>
      <p style="margin: 0 0 6px;"><strong>安装包特征：</strong>{{ currentInfo.packageHint }}</p>
      <p style="margin: 0; font-size: 0.86rem; color: var(--ss-muted);"><strong>注意事项：</strong>{{ currentInfo.caution }}</p>
    </div>
  </div>
</template>
