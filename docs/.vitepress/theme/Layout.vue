<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import DefaultTheme from 'vitepress/theme';
import { useRoute, useData } from 'vitepress';
import SearchDialog from './components/SearchDialog.vue';
import ArticleTocBar from './components/ArticleTocBar.vue';

const { Layout } = DefaultTheme;
const route = useRoute();
const { frontmatter, page } = useData();

const mobileMenuOpen = ref(false);
const searchOpen = ref(false);

const navItems = [
  {
    label: '软件大全',
    href: '/software/',
    children: [
      { label: '全平台软件目录 (28款)', href: '/software/' },
      { label: 'Windows 代理软件', href: '/software/windows/' },
      { label: 'macOS 代理软件', href: '/software/macos/' },
      { label: 'Android 安卓客户端', href: '/software/android/' },
      { label: 'iOS / iPadOS 客户端', href: '/software/ios/' },
      { label: 'Linux 客户端', href: '/software/linux/' },
      { label: 'OpenWrt 软路由插件', href: '/software/openwrt/' },
    ],
  },
  {
    label: '官方入口',
    href: '/download/',
    children: [
      { label: '官方软件下载指南', href: '/download/' },
      { label: '软件版本发布档案', href: '/releases/' },
      { label: '客户端兼容性查询', href: '/compatibility/' },
    ],
  },
  {
    label: 'VPN指南',
    href: '/vpn/',
    children: [
      { label: 'VPN 与代理软件区别', href: '/vpn/' },
      { label: '电脑与手机 VPN 研究', href: '/vpn/platform-guide/' },
    ],
  },
  {
    label: '机场推荐',
    href: '/recommend/',
    children: [
      { label: '机场推荐总榜 (15家)', href: '/recommend/' },
      { label: '光速云旗舰深评', href: '/brands/guangsuyun/' },
      { label: '全部 34 家机场品牌', href: '/brands/' },
      { label: '套餐价格与历史数据库', href: '/pricing/' },
      { label: '客观价格对比榜', href: '/ranking/' },
      { label: '优惠与风险避坑情报', href: '/offers/' },
    ],
  },
  {
    label: '使用教程',
    href: '/guides/',
    children: [
      { label: '安装与订阅教程索引', href: '/guides/' },
      { label: 'Clash Verge Rev 上手', href: '/guides/clash-verge-rev-setup/' },
      { label: '系统代理与 TUN 区别', href: '/guides/clash-verge-rev-system-proxy-tun/' },
      { label: 'Shadowrocket 配置指南', href: '/guides/shadowrocket-setup/' },
      { label: '卸载与网络恢复指南', href: '/guides/backup-upgrade-uninstall-recovery/' },
    ],
  },
  {
    label: '故障排查',
    href: '/diagnostics/',
    children: [
      { label: '交互式故障诊断中心', href: '/diagnostics/' },
      { label: '安装与启动失败排查', href: '/diagnostics/install-and-launch-failures/' },
      { label: '订阅导入与更新失败', href: '/diagnostics/subscription-import-update-errors/' },
      { label: 'TUN 与系统代理冲突', href: '/diagnostics/tun-and-system-proxy-conflicts/' },
      { label: '退出软件后断网恢复', href: '/diagnostics/post-exit-network-recovery/' },
    ],
  },
  {
    label: '网络百科',
    href: '/network/',
    children: [
      { label: '线路、协议与内核百科', href: '/network/' },
      { label: '网络性能观测实验室', href: '/benchmark/' },
      { label: '原始实测截图证据库', href: '/evidence/' },
    ],
  },
  {
    label: '对比与工具',
    href: '/tools/',
    children: [
      { label: '全站工具工作台', href: '/tools/' },
      { label: '代理软件横向对比', href: '/compare/software/' },
      { label: '五层兼容矩阵与格式检查', href: '/compatibility/' },
      { label: '机场横向比较', href: '/compare/' },
    ],
  },
  {
    label: 'AI与资源',
    href: '/ai/',
    children: [
      { label: 'AI 工具知识库 (45款)', href: '/ai/' },
      { label: 'AI 短剧与漫剧专题 (40款)', href: '/ai/short-drama/' },
      { label: '免费资源与检测中心 (48项)', href: '/resources/' },
    ],
  },
];

const segmentLabels: Record<string, string> = {
  software: '软件大全',
  windows: 'Windows',
  macos: 'macOS',
  android: 'Android',
  ios: 'iOS / iPadOS',
  linux: 'Linux',
  openwrt: 'OpenWrt',
  download: '官方入口',
  releases: '版本档案',
  compatibility: '兼容查询',
  vpn: 'VPN指南',
  recommend: '机场推荐',
  brands: '机场品牌',
  guangsuyun: '光速云',
  ranking: '客观排行',
  pricing: '套餐价格',
  history: '历史价格',
  guides: '使用教程',
  diagnostics: '故障排查',
  network: '网络百科',
  benchmark: '观测实验室',
  evidence: '实测证据',
  tools: '对比与工具',
  compare: '横向比较',
  ai: 'AI工具',
  'short-drama': 'AI短剧与漫剧',
  resources: '免费资源',
  offers: '优惠信息',
  intel: '风险情报',
  about: '关于我们',
  methodology: '研究方法',
  'editorial-policy': '编辑原则',
  disclosure: '商业推广说明',
  privacy: '隐私政策',
  terms: '服务条款',
  disclaimer: '免责声明',
  corrections: '内容纠错',
  changelog: '更新记录',
  contact: '联系方式',
  sitemap: '网站地图',
  search: '全站搜索',
};

const breadcrumbs = computed(() => {
  const path = route.path || '/';
  if (path === '/') return [];
  const parts = path.split('/').filter(Boolean);
  const list = [{ label: '首页', href: '/' }];
  let acc = '';
  parts.forEach((seg, idx) => {
    const cleanSeg = seg.replace(/\.html$/, '');
    acc += `/${cleanSeg}`;
    const isLast = idx === parts.length - 1;
    const label = isLast && frontmatter.value?.shortTitle
      ? frontmatter.value.shortTitle
      : (segmentLabels[cleanSeg] || cleanSeg);
    list.push({ label, href: `${acc}/` });
  });
  return list;
});

function onGlobalKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchOpen.value = true;
  }
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown);
});
onUnmounted(() => {
  window.removeEventListener('keydown', onGlobalKeydown);
});
</script>

<template>
  <div class="ss-shell">
    <header class="ss-header" data-pagefind-ignore>
      <div class="ss-header-inner">
        <a href="/" class="ss-logo-link" aria-label="翻墙软件 首页">
          <img src="/brand/logo.svg" alt="翻墙软件 Logo" width="168" height="36" />
        </a>

        <nav class="ss-nav-desktop" aria-label="主导航">
          <div v-for="item in navItems" :key="item.href" class="ss-nav-item">
            <a
              :href="item.href"
              class="ss-nav-link"
              :class="{ 'is-active': route.path.startsWith(item.href) }"
            >
              {{ item.label }}
            </a>
            <div class="ss-nav-dropdown">
              <a v-for="sub in item.children" :key="sub.href" :href="sub.href" class="ss-nav-sublink">
                {{ sub.label }}
              </a>
            </div>
          </div>
        </nav>

        <div class="ss-header-actions">
          <button
            type="button"
            class="ss-search-btn"
            aria-label="搜索站内软件、平台、品牌或教程"
            @click="searchOpen = true"
          >
            <span>搜索</span>
            <kbd class="ss-search-kbd">Ctrl K</kbd>
          </button>
          <button
            type="button"
            class="ss-mobile-menu-btn"
            :aria-expanded="mobileMenuOpen"
            aria-label="展开导航菜单"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            {{ mobileMenuOpen ? '✕' : '☰' }}
          </button>
        </div>
      </div>

      <div class="ss-mobile-drawer" :class="{ 'is-open': mobileMenuOpen }">
        <div v-for="item in navItems" :key="item.href" class="ss-mobile-group">
          <a :href="item.href" class="ss-mobile-group-title" @click="mobileMenuOpen = false">
            {{ item.label }}
          </a>
          <div class="ss-mobile-sublinks">
            <a
              v-for="sub in item.children"
              :key="sub.href"
              :href="sub.href"
              @click="mobileMenuOpen = false"
            >
              {{ sub.label }}
            </a>
          </div>
        </div>
      </div>
    </header>

    <nav v-if="breadcrumbs.length > 0" class="ss-breadcrumb-bar" aria-label="面包屑导航" data-pagefind-ignore>
      <ol class="ss-breadcrumb-list">
        <li v-for="(crumb, idx) in breadcrumbs" :key="crumb.href">
          <span v-if="idx > 0" aria-hidden="true">/ </span>
          <a v-if="idx < breadcrumbs.length - 1" :href="crumb.href">{{ crumb.label }}</a>
          <span v-else aria-current="page">{{ crumb.label }}</span>
        </li>
      </ol>
    </nav>

    <main v-if="page.isNotFound" class="ss-container" style="padding: 48px 20px;" data-pagefind-ignore>
      <div class="ss-card">
        <span class="ss-badge ss-badge-warn">HTTP 404 · 页面不存在</span>
        <h1 style="margin-top: 12px;">404 — 未找到您访问的页面</h1>
        <p>您请求的 URL 不存在或尚未建立对应档案。请通过以下规范入口继续浏览：</p>
        <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px;">
          <a href="/" class="ss-btn ss-btn-primary">返回首页</a>
          <a href="/software/" class="ss-btn ss-btn-secondary">代理软件大全 (28款)</a>
          <a href="/diagnostics/" class="ss-btn ss-btn-secondary">网络故障诊断中心</a>
          <a href="/brands/" class="ss-btn ss-btn-secondary">机场品牌与价格库</a>
          <a href="/sitemap/" class="ss-btn ss-btn-secondary">HTML 网站地图</a>
        </div>
      </div>
    </main>
    <Layout v-else>
      <template #doc-before>
        <ArticleTocBar />
      </template>
    </Layout>

    <footer class="ss-footer" data-pagefind-ignore>
      <div class="ss-footer-grid">
        <div>
          <img src="/brand/logo-dark.svg" alt="翻墙软件" width="168" height="36" />
          <p class="ss-footer-tagline">找对软件，轻松连接。</p>
          <p class="ss-footer-desc">
            翻墙软件（fanqiangruanjian.my）是独立中文网络软件知识门户，专注全平台代理客户端研究、官方下载来源核验、五层兼容性梳理、故障排查及机场订阅服务比较，非任何软件开发者或服务商官方站点。
          </p>
        </div>

        <div>
          <h3 class="ss-footer-col-title">核心专题导航</h3>
          <ul class="ss-footer-links">
            <li><a href="/software/">软件大全（28 款代理客户端）</a></li>
            <li><a href="/download/">官方下载入口与来源核验</a></li>
            <li><a href="/vpn/">VPN 软件与代理服务研究</a></li>
            <li><a href="/recommend/">机场推荐与光速云专栏</a></li>
            <li><a href="/guides/">客户端安装与配置教程</a></li>
            <li><a href="/diagnostics/">网络软件故障排查中心</a></li>
            <li><a href="/network/">线路、协议与内核百科</a></li>
            <li><a href="/tools/">软件对比、兼容查询与计算器</a></li>
            <li><a href="/ai/">AI 工具、AI 短剧与免费资源</a></li>
          </ul>
        </div>

        <div>
          <h3 class="ss-footer-col-title">研究治理与联系</h3>
          <ul class="ss-footer-links">
            <li><a href="/methodology/">研究方法与测试口径</a></li>
            <li><a href="/releases/">软件官方来源与版本档案</a></li>
            <li><a href="/evidence/">实测截图与事实证据库</a></li>
            <li><a href="/editorial-policy/">编辑独立性与审核原则</a></li>
            <li><a href="/disclosure/">商业推广与佣金披露说明</a></li>
            <li><a href="/corrections/">内容纠错与事实勘误</a></li>
            <li><a href="/contact/">联系方式与勘误反馈</a></li>
            <li>
              <a href="https://t.me/XXFF555333" target="_blank" rel="noopener noreferrer">
                Telegram：@XXFF555333
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="ss-footer-bottom">
        <span>© 2026 翻墙软件 · fanqiangruanjian.my</span>
        <div class="ss-footer-legal">
          <a href="/about/">关于我们</a>
          <a href="/privacy/">隐私政策</a>
          <a href="/terms/">服务条款</a>
          <a href="/disclaimer/">免责声明</a>
          <a href="/corrections/">内容纠错</a>
          <a href="/changelog/">更新记录</a>
          <a href="/sitemap/">Sitemap</a>
        </div>
      </div>
    </footer>

    <SearchDialog :open="searchOpen" @close="searchOpen = false" />
  </div>
</template>
