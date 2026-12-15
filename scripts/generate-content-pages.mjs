#!/usr/bin/env node
/**
 * Generate Part 1 of site content pages:
 * - /software/, 6 OS hubs, 28 client dossiers
 * - /download/, /releases/, /compatibility/
 * - /guides/ + 10 guides
 * - /diagnostics/ + 5 diagnostic articles
 * - /compare/, /compare/software/ + 5 comparisons
 * - /vpn/ + /vpn/platform-guide/
 * - /network/, /benchmark/, /evidence/
 */
import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.join(process.cwd(), 'data');
const docsDir = path.join(process.cwd(), 'docs');

const clients = JSON.parse(fs.readFileSync(path.join(dataDir, 'clients.json'), 'utf8'));
const releases = JSON.parse(fs.readFileSync(path.join(dataDir, 'software-releases.json'), 'utf8'));
const brands = JSON.parse(fs.readFileSync(path.join(dataDir, 'brands.json'), 'utf8'));
const evidence = JSON.parse(fs.readFileSync(path.join(dataDir, 'evidence.json'), 'utf8'));
const diagnostics = JSON.parse(fs.readFileSync(path.join(dataDir, 'diagnostics.json'), 'utf8'));
const vpnList = JSON.parse(fs.readFileSync(path.join(dataDir, 'vpn.json'), 'utf8'));
const networkTerms = JSON.parse(fs.readFileSync(path.join(dataDir, 'network-terms.json'), 'utf8'));

function writePage(relPath, content) {
  const full = path.join(docsDir, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.trim() + '\n', 'utf8');
}

function escapeYaml(str) {
  return String(str || '').replace(/"/g, '\\"').replace(/\n+/g, ' ').trim();
}

function cleanUrlMarkdown(url, label = '官方入口') {
  if (!url) return '见官方公布页面';
  return `[${label}](${url})`;
}

// 1. /software/index.md
writePage(
  'software/index.md',
  `---
title: "翻墙软件与代理客户端大全（28 款全平台知识库）"
shortTitle: "软件大全"
description: "汇集 Windows、macOS、Android、iOS、Linux 与 OpenWrt 六大平台共 28 款代理客户端档案，核对官方下载入口、最新发行版本、底层内核与协议兼容条件。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 翻墙软件与代理客户端大全（28 款全平台知识库）

<div class="ss-answer-box">
<strong>核心定位（Answer-First）：</strong>代理客户端（如 Clash Verge Rev、v2rayN、Shadowrocket、FlClash 等）是运行在您电脑、手机或路由器上的网络连接与规则调度软件，本身不包含境外服务器节点。选型时必须先确定操作系统与 CPU 架构，再核对官方项目来源与服务商支持的订阅格式。
</div>

## 1. 按六大设备平台筛选客户端

<PlatformLauncher />

## 2. 全部 28 款代理客户端交互式目录

<SoftwareDirectory />

## 3. 28 款客户端官方版本与内核静态总览表

| 软件名称 | 适用平台 | 底层内核 | 许可与收费 | 已核验发行版本 | 官方入口 |
|---|---|---|---|---|---|
${clients
  .map(
    (c) =>
      `| [${c.name}](/software/${c.slug}/) | ${c.platforms.join(' / ')} | ${c.core.join(' / ')} | ${c.pricing} | ${c.releaseVersion || '以官方页为准'} | ${cleanUrlMarkdown(c.sourceUrl, '官方页')} |`,
  )
  .join('\n')}

## 4. 2027 年软件选型四步决策法

1. **先分平台与架构**：Windows / Linux 区分 x64 与 ARM64，macOS 区分 Apple Silicon（arm64）与 Intel（x86_64），Android 常规优先 \`arm64-v8a\`，iOS 需通过正规地区 App Store 获取。
2. **明确内核代际差异**：优先选择基于 **Mihomo（原 Clash.Meta）**、**sing-box** 或 **Xray-core** 持续维护的现代客户端，避开早已停止维护的旧版 Clash for Windows 或未知第三方魔改打包。
3. **核对订阅格式与机场权限**：如果您购买的机场提供 Clash YAML 订阅，推荐搭配 Clash Verge Rev、FlClash、Stash 或 OpenClash；若主要提供 Base64 URI 节点链接，v2rayN、v2rayNG 或 Shadowrocket 往往无需转换即可导入。
4. **先学排查再更换服务**：遇到连不上、部分应用不通或退出软件后断网时，先使用 [故障诊断中心](/diagnostics/) 完成本地核对。

## 常见问题解答

### 免费开源的代理客户端自带免费翻墙节点吗？
不自带。Clash Verge Rev、v2rayN、v2rayNG、FlClash、Hiddify、OpenClash 等软件本身只负责规则调度和加密通信协议，不含任何境外带宽节点。用户需要配合自建合法节点或向服务商订阅节点后才能连接外部网络。

### 为什么不同平台上的客户端不能混用同一个安装包？
操作系统内核与处理器指令集（如 Windows PE 可执行文件、macOS DMG、Android APK、iOS IPA）完全不同；即便同为 Windows 或 macOS，x64 与 ARM64 二进制指令也不兼容。请使用本页各平台专题或 [设备架构选择器](/download/) 确认包名后缀。

### 购买机场套餐后还需要在苹果 App Store 付费买软件吗？
通常需要。如果您在 iPhone 或 iPad 上使用 Shadowrocket、Stash、Quantumult X 或 Surge 等第三方商业软件，软件授权费归 App Store 开发者所有，与机场套餐彼此独立（除非服务商单独提供自研免费 App）。
`,
);

// 2. Six OS Platform Hubs
const platformConfigs = [
  {
    slug: 'windows',
    osName: 'Windows',
    title: 'Windows 翻墙软件与电脑代理客户端大全（Win10 / Win11）',
    shortTitle: 'Windows 软件',
    desc: '整理适用于 Windows 10 与 Windows 11（x64 与 ARM64）的代理客户端，重点剖析 Clash Verge Rev、v2rayN、FlClash、Hiddify、Karing 的官方来源、系统代理与 TUN 服务模式条件。',
    archNote: 'Windows 桌面用户主要区分 x64（绝大多数 Intel/AMD 台式机与笔记本）以及 ARM64（高通 Snapdragon X 等 ARM 设备）。下载 .exe 安装包时切勿下错架构。',
    extraSections: `### 系统代理与 TUN 模式在 Windows 下的权限边界
- **系统代理模式**：修改 Windows「设置 -> 网络和 Internet -> 代理」中的本地端口，不需要管理员权限即可切换，浏览器可立即生效，但命令行终端（PowerShell / Git / Python）和桌面端直连程序可能绕过。
- **TUN 虚拟网卡模式**：在 Windows 下需要通过客户端内置的「服务模式（Service Mode）」以管理员权限注册系统服务创建虚拟网卡，能够接管全局或按进程分流流量。请勿因排查 TUN 问题而盲目彻底关闭 Windows Defender 防火墙。
- **WebView2 运行时**：基于 Tauri 框架的客户端（如 Clash Verge Rev）依赖 Microsoft Edge WebView2 运行时，Windows 11 默认内置，精简版 Win10 若白屏需从微软官网补装 WebView2。`,
  },
  {
    slug: 'macos',
    osName: 'macOS',
    title: 'Mac 翻墙软件与 macOS 代理客户端研究（Apple Silicon / Intel）',
    shortTitle: 'macOS 软件',
    desc: '梳理适用于 M1–M4 Apple Silicon 与 Intel 芯片 MacBook 的代理客户端，包括 Clash Verge Rev、Surge Mac、Stash、FlClash 与 sing-box for macOS，解析 DMG 安装与网络扩展权限。',
    archNote: 'macOS 必须严格核对芯片架构：M 系列芯片下载 aarch64 / arm64 版（或通用 Universal 版），2020 年前旧款 Intel Mac 下载 x86_64 / x64 版。',
    extraSections: `### macOS 权限授权与安全性原则
- **网络扩展与 Helper 工具**：Surge Mac、Stash 或桌面端开启增强模式（Enhanced Mode / TUN）时，macOS 会弹窗提示在「系统设置 -> 通用 -> 登录项与扩展 / 网络扩展」中允许安装网络配置。属于系统合规机制。
- **未在 App Store 上架的开源 DMG**：若从官方 GitHub Releases 核验 SHA-256 后首次打开开源软件遇到“无法验证开发者”提示，可在系统「隐私与安全性」中查看并按官方指引单独放行该应用，**绝不建议通过终端命令全局关闭 Gatekeeper 或 SIP 系统完整性保护**。`,
  },
  {
    slug: 'android',
    osName: 'Android',
    title: '安卓翻墙软件与 Android 代理客户端选型（v2rayNG / FlClash / NekoBox）',
    shortTitle: 'Android 软件',
    desc: '汇总 Android 手机与平板可用的开源代理客户端，说明 arm64-v8a 与 armeabi-v7a APK 区别、系统 VPN 权限互斥与各手机厂商后台保活限制。',
    archNote: '现代安卓手机绝大多数使用 arm64-v8a 指令集；极老旧入门机或部分机顶盒可能为 armeabi-v7a，模拟器多为 x86_64。若不明确，可优先选择官方提供的 universal 全架构包。',
    extraSections: `### 安卓系统常见使用限制与自查
- **VPN 连接槽位互斥**：Android 系统原生同一时间仅允许一个应用持有系统 VPN 接口权限。开启代理软件时，系统内置的广告过滤 VPN 或其它游戏加速器会自动断开。
- **国产深度定制系统的后台冻结**：部分安卓手机默认会在锁屏数分钟后休眠后台进程，导致断流。建议在系统电池设置中仅对代理客户端单独调整允许后台运行，无需关闭整机省电机制。`,
  },
  {
    slug: 'ios',
    osName: 'iOS',
    title: 'iPhone 与 iPad 代理软件大全（Shadowrocket / Stash / Quantumult X / Surge）',
    shortTitle: 'iOS 软件',
    desc: '梳理 iOS 与 iPadOS 平台主流代理客户端，对比 Shadowrocket、Stash、Quantumult X、Surge 5 与 sing-box 官方商店入口、收费方式及订阅格式差异。',
    archNote: 'iPhone 与 iPad 全部基于 Apple ARM64 架构运行，所有合法客户端均通过官方 App Store 安装与更新（部分开源工具亦提供 TestFlight 测试入口）。',
    extraSections: `### iOS 软件购买条件与安全红线
- **商店地区与购买独立性**：上述多数 App Store 工具未在中国大陆区商店上架，且 Shadowrocket、Stash、Quantumult X 属一次性付费购买软件（Surge 为免费下载+内购订阅/买断）。具体价格与最低系统版本要求以所在区 App Store 实时展示为准。
- **严禁使用来历不明的“共享 Apple ID”**：在手机「设置」中登录他人公开共享的 Apple ID 存在极高的设备被远程锁死（激活锁勒索）或相册/备忘录隐私同步泄露风险；本站不提供任何共享账号或破解 IPA。`,
  },
  {
    slug: 'linux',
    osName: 'Linux',
    title: 'Linux 代理软件与服务器客户端指南（Ubuntu / Debian / v2rayA / sing-box）',
    shortTitle: 'Linux 软件',
    desc: '覆盖 Linux 桌面环境与无头服务器代理客户端方案，比较 v2rayA、Clash Verge Rev、FlClash 与 sing-box 的 DEB、RPM、AppImage 包形态及 systemd 运行权限。',
    archNote: 'Linux 设备跨度极大，X86 服务器与 PC 下载 amd64/x86_64，树莓派及 ARM 云主机选择 arm64/aarch64；包格式需与发行版对应（Debian/Ubuntu 用 .deb，Fedora/RHEL 用 .rpm）。',
    extraSections: `### 桌面 GUI 与无头服务器（Headless）的分工
- **图形桌面环境**：Ubuntu/Arch/Fedora 桌面版可直接使用 Clash Verge Rev、FlClash 或 Clash Nyanpasu 获取托盘图标与可视化规则管理。
- **纯命令行/NAS 环境**：无图形界面的服务器、Docker 宿主机或家庭 NAS 建议采用 [v2rayA](/software/v2raya/)（提供本地 Web 管理面板）或直接部署 \`sing-box\` systemd 服务，通过端口监听提供局域网或本机代理。`,
  },
  {
    slug: 'openwrt',
    osName: 'OpenWrt',
    title: 'OpenWrt 软路由代理客户端插件研究（OpenClash / PassWall2 / Nikki / HomeProxy）',
    shortTitle: 'OpenWrt 插件',
    desc: '深入解析 OpenWrt 路由器四款核心代理插件：OpenClash、PassWall2、Nikki 与 HomeProxy，重点核对固件版本、firewall4 环境、Flash 存储与回滚机制。',
    archNote: '安装 OpenWrt 插件前必须先确认路由器的 CPU 架构（如 x86_64、aarch64_generic、mipsel_24kc），架构不匹配将无法通过 opkg / apk 安装或直接报错。',
    extraSections: `### 路由器部署前必须完成的五项安全检查
1. **核对防火墙后端**：OpenWrt 22.03 及以后版本默认从 \`iptables\` 切换为基于 \`nftables\` 的 \`firewall4\`。例如 Nikki 与 HomeProxy 专为现代 firewall4 架构设计。
2. **核查可用存储（Overlay / Flash）**：16MB 小闪存硬路由通常无法容纳完整的 Mihomo/sing-box 内核与大型 GeoIP 数据库，强行写入会导致配置无法保存甚至重启恢复出厂。
3. **禁止盲目执行不明远程脚本**：切忌直接 \`curl | sh\` 运行来路不明的一键脚本，防止恶意劫持路由器 DNS 或开放外网管理端口。
4. **先备份再变更**：每次更新内核或插件前，在 LuCI 后台下载系统配置备份归档，确保异常时可通过网线直连 LAN 口回滚。`,
  },
];

for (const p of platformConfigs) {
  const matchedClients = clients.filter((c) => c.platforms.includes(p.osName));
  writePage(
    `software/${p.slug}/index.md`,
    `---
title: "${p.title}"
shortTitle: "${p.shortTitle}"
description: "${p.desc}"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# ${p.title}

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>本专题共收录 <strong>${matchedClients.length} 款</strong>适配 ${p.osName} 平台的代理客户端（含跨平台工具与专属软件）。${p.archNote}
</div>

## 1. ${p.osName} 平台适配客户端筛选器

<SoftwareDirectory initialPlatform="${p.osName}" />

## 2. ${p.osName} 客户端详细档案汇总表

| 客户端名称 | 底层内核 | 核心适用格式 | 收费与许可 | 官方核验版本 | 档案链接 |
|---|---|---|---|---|---|
${matchedClients
  .map(
    (c) =>
      `| ${c.name} | ${c.core.join(' / ')} | ${c.configFormats.join(' / ')} | ${c.pricing} | ${c.releaseVersion || '见官方页'} | [查看详情](/software/${c.slug}/) |`,
  )
  .join('\n')}

## 3. ${p.osName} 架构选型与系统注意事项

<ArchitectureSelector />

${p.extraSections}

## 4. 相关使用教程与故障诊断入口

- 新手必读：[官方软件来源核验与防仿冒指南](/download/)
- 兼容性查询：[五层客户端与机场订阅兼容性查询](/compatibility/)
- 排障中心：[网络软件故障诊断与恢复中心](/diagnostics/)
- 商业服务参考：[支持常见订阅的机场推荐总榜](/recommend/)

## 常见问题解答

### ${p.osName} 平台上哪款代理客户端最合适新手？
并不存在唯一的“绝对最佳软件”。对于支持 Clash YAML 订阅的机场，桌面/移动端基于 Mihomo 或 sing-box 的开源客户端上手较快；如果您已购买 App Store 工具（如 iOS 端的 Shadowrocket），亦可继续沿用。请优先核对您打算使用的机场提供哪类订阅格式。

### 安装 ${p.osName} 客户端时遇到架构不兼容提示怎么办？
请先确认当前设备的 CPU 指令集（如 x64 与 ARM64），返回官方 GitHub Releases 或官网重新下载文件名后缀完全一致的发行包；切勿从第三方聚合下载站随意下载未标明构建信息的压缩包。
`,
  );
}

// 3. All 28 Client Dossiers
const flagshipSlugs = new Set([
  'clash-verge-rev', 'shadowrocket', 'v2rayn', 'v2rayng', 'flclash',
  'surge-ios', 'stash', 'quantumult-x', 'hiddify', 'karing', 'openclash',
]);

for (const c of clients) {
  const isFlagship = flagshipSlugs.has(c.slug);
  const altClients = clients
    .filter((other) => other.slug !== c.slug && other.platforms.some((os) => c.platforms.includes(os)))
    .slice(0, 4);

  const relatedBrands = brands
    .filter((b) => {
      const raw = (b.clientsRaw || '').toLowerCase();
      if (c.configFormats.some((f) => f.includes('Clash')) && raw.includes('clash')) return true;
      if (c.slug === 'shadowrocket' && raw.includes('shadowrocket')) return true;
      return false;
    })
    .slice(0, 5);

  const deepSection = isFlagship
    ? `## 4. 核心工程特性、协议边界与安装条件深度解析

在同平台生态中，${c.name} 的定位非常清晰：专注于「${c.focus}」。根据已核验的项目公开资料，其底层主要依赖 **${c.core.join('、')}**，这意味着它在协议解析层具备对 ${c.protocols.join('、')} 的对应支持能力（实际具体参数与版本变动以官方 Releases 说明为准）。

### 为什么必须区分「软件界面（GUI）」与「网络内核」？
很多用户常把 ${c.name} 与底层内核混为一谈。事实上，GUI 负责提供图形界面、系统托盘菜单、系统代理开关、配置文件订阅拉取与日志查看；而真正负责加密握手、分流规则匹配（GEOIP / GEOSITE / RULE-SET）与本地端口转发的是底层内核（如 ${c.core.join(' / ')}）。当出现某机场新增了 Hysteria 2 或 VLESS Reality 节点却在软件中无法连接时，往往需要核对客户端内置内核版本是否同步更新，而非单纯反复重装界面。

### 系统要求与安装包选型要点
- **最低系统环境**：${c.minOS}。
- **架构匹配范围**：${c.architecture.join('、')}。安装前务必核对处理器架构，切勿把 ARM64 与 x64 安装包混用。
- **配置与订阅边界**：${c.name} 常用配置格式为 **${c.configFormats.join(' / ')}**，订阅方式适配 **${c.subscriptionFormats.join(' / ')}**。如果您拿到的机场订阅格式与上述清单不一致，请勿盲目使用来历不明的在线订阅转换网站（可能导致真实订阅链接与密码泄露），建议先查看 [本地配置结构检查器](/compatibility/) 或联系服务商确认原生订阅入口。`
    : `## 4. 软件特点、底层内核与系统安装条件

${c.name} 归属「${c.category}」，重点聚焦于「${c.focus}」。${c.factsText}

- **运行内核**：${c.core.join('、')}
- **支持协议（资料记载）**：${c.protocols.join('、')}
- **常用配置与订阅格式**：${c.configFormats.join(' / ')}（订阅：${c.subscriptionFormats.join(' / ')}）
- **CPU 架构与系统门槛**：${c.architecture.join(' / ')}｜${c.minOS}`;

  const faqBlock = (c.faq && c.faq.length > 0
    ? c.faq
    : [
        { q: `${c.name} 的官方下载入口在哪里？`, a: `请通过本文上方官方来源面板提供的官方项目或商店入口访问，避免通过陌生第三方搬运站或网盘下载未核验安装包。` },
        { q: `${c.name} 是否包含免费网络节点？`, a: `不包含。${c.name} 仅是本地网络代理客户端软件，需要配合合规的自建节点或第三方订阅服务才能正常访问境外网络。` },
      ]
  )
    .map((f) => {
      const cleanA = String(f.a || '').replace(/(https?:\/\/[^\s)）\]`<>，。；：]+)/g, ' [$1]($1) ');
      return `### ${f.q}\n${cleanA}`;
    })
    .join('\n\n');

  writePage(
    `software/${c.slug}/index.md`,
    `---
title: "${escapeYaml(c.seoTitle || `${c.name} 下载与使用指南`)}"
shortTitle: "${escapeYaml(c.name)}"
description: "${escapeYaml(c.metaDescription || c.answerFirst)}"
schemaType: SoftwareApplication
softwareName: "${escapeYaml(c.name)}"
operatingSystem: "${escapeYaml(c.platforms.join(', '))}"
datePublished: "2026-12-14"
dateModified: "${c.checkedAt || '2026-12-14'}"
---

# ${c.h1 || `${c.name} 软件档案、官方入口与配置研究`}

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>${String(c.answerFirst || '').replace(/\n+/g, ' ')}
</div>

<OfficialSourcePanel clientId="${c.slug}" />

## 1. 软件核心档案与技术规格

| 参数项 | 核验记录 |
|---|---|
| **软件名称 / 别名** | ${c.name}${c.aliases && c.aliases.length ? `（${c.aliases.join('、')}）` : ''} |
| **软件分类** | ${c.category} |
| **支持平台** | ${c.platforms.map((os) => `[${os}](/software/${os.toLowerCase()}/)`).join(' / ')} |
| **CPU 架构** | ${c.architecture.join(' · ')} |
| **系统要求** | ${c.minOS} |
| **底层内核** | ${c.core.join(' / ')} |
| **协议覆盖（资料）** | ${c.protocols.join('、')} |
| **配置与订阅格式** | ${c.configFormats.join(' / ')} ｜ ${c.subscriptionFormats.join(' / ')} |
| **许可与费用** | ${c.license}（${c.pricing}） |
| **官方核验版本** | ${c.releaseVersion ? `${c.releaseVersion}（发布日期 ${c.releaseDate || '见发行页'}）` : '以官方商店/发行页实时状态为准'} |
| **最后核验日期** | ${c.checkedAt || '2026-12-14'} |

## 2. 安装前核对与基础使用步骤

<GuideSteps
  title="${c.name} 核验安装与导入基础流程"
  platform="${c.platforms.join(' / ')}"
  :prerequisites="[
    '确认设备操作系统满足要求：${escapeYaml(c.minOS)}',
    '仅通过上方官方来源入口获取安装文件或商店授权，不下载第三方修改版',
    '准备好合规的自建节点或机场订阅链接（支持 ${escapeYaml(c.subscriptionFormats.join(' / '))}）'
  ]"
  :steps="[
    { heading: '核对架构与来源完整性', detail: '访问官方入口，对比自身 CPU 架构（${escapeYaml(c.architecture.join('/'))}）；GitHub 开源项目建议对照官方 Releases SHA-256 校验值。' },
    { heading: '安装并检查冲突进程', detail: '安装完成后，确保本机没有同时运行其它占用 7890 / 10808 端口的代理软件或冲突 VPN。' },
    { heading: '导入订阅并核对格式', detail: '在配置/订阅管理栏粘贴对应格式订阅并拉取节点；若导入失败，优先核对本机系统时间与订阅格式是否匹配。' },
    { heading: '开启系统代理或 TUN 验证', detail: '先开启基础系统代理测试浏览器连通性；如命令行/桌面软件未走代理，再按需启用 TUN 虚拟网卡权限。' }
  ]"
  rollback="如需卸载或停止使用，请先在软件界面手动关闭「系统代理」与「TUN 模式」再完全退出程序；若退出后网页打不开，请参照退出后断网恢复指南清理系统代理残留。"
/>

## 3. 优点、已知限制与避坑说明

- **核心优势**：聚焦「${c.focus}」，${c.factsText}
- **已知限制**：
${(c.limitations || []).map((l) => `  - ${l}`).join('\n')}
- **商业界限声明**：第三方客户端软件与机场订阅相互独立。软件免费开源不代表自带免费流量；同样，任何机场注册入口都不等于 ${c.name} 软件官方下载地址。

${deepSection}

## 5. 常见故障定位与同平台替代软件

遇到无法启动、订阅导入报错或节点全超时时，可按以下路径排查：
- 启动闪退或架构报错 → [安装与启动失败排查](/diagnostics/install-and-launch-failures/)
- 导入订阅提示格式无效 → [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/)
- 浏览器能上但终端/游戏不通 → [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/)

### 同平台可替代/参考客户端
${altClients.map((a) => `- [${a.name}](/software/${a.slug}/)：${a.category}（内核：${a.core.join('/')}，支持 ${a.platforms.join('/')}）`).join('\n')}

## 6. 相关订阅服务兼容性参考

${relatedBrands.length > 0
  ? `以下收录品牌在其资料中记载支持 Clash 或 Shadowrocket 订阅格式（具体套餐实际兼容性与可用性请点击查看档案并核对，本站不将其自动等同为全部版本已实测）：\n\n` +
    relatedBrands
      .map(
        (b) =>
          `- [${b.name}](/brands/${b.slug}/)（${b.tier}）— 资料记载：${b.clientsRaw || '需确认套餐订阅格式'}`,
      )
      .join('\n')
  : `若需查询具体机场套餐是否兼容 ${c.name}，请使用 [五层兼容性查询工具](/compatibility/) 逐层核对。`}

## 常见问题解答

${faqBlock}
`,
  );
}

// 4. /download/index.md and /releases/index.md
writePage(
  'download/index.md',
  `---
title: "官方软件下载入口与来源安全核验指南"
shortTitle: "官方入口"
description: "梳理 28 款代理软件的官方 GitHub Releases 仓库与苹果 App Store 正规来源，详解如何核对开发者身份、CPU 架构、SHA-256 哈希值与辨别仿冒软件。"
schemaType: TechArticle
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 官方软件下载入口与来源安全核验指南

<div class="ss-answer-box">
<strong>核心原则（Answer-First）：</strong>本站不直接托管或重新打包任何第三方客户端安装包，也绝不把机场注册链接伪装成「软件下载按钮」。所有开源软件均引导至开发者官方 GitHub Releases 或官方主页，iOS/macOS 商业软件均引导至正规 App Store 页面。
</div>

## 1. 设备与安装包架构快速核对

<ArchitectureSelector />

## 2. 防范仿冒代理客户端的五项核验步骤

搜索引擎广告与来历不明的聚合下载站是「仿冒挖矿木马」或「窃密魔改客户端」的高发渠道。下载前请逐一核对：

1. **核对 GitHub 仓库归属（Owner / Repo）**：真正的开源项目有清晰的作者账号、长期提交历史与 Issue 讨论区。警惕与正版名称仅差一个字母或横杠的同名高仿仓库（例如把官网域名拼写为近似域名放在搜索广告首位）。
2. **核对发行说明（Release Notes）与资产后缀**：进入仓库的 \`Releases\` 页面后，只选择带明确版本标签的资产文件，核对操作系统（Windows/macOS/Linux/Android）与 CPU 架构（x64 / arm64 / universal），避免下载未知的第三方网盘搬运链接。
3. **验证官方提供的 SHA-256 校验值**：若官方在 Release 页面附带了 \`.sha256\` 文件或正文公布校验字符串，下载完成后可在终端执行校验命令比对（仅当哈希逐字符完全一致时才说明文件未被中间人篡改或损坏）：
   \`\`\`bash
   # macOS / Linux 校验 SHA-256 示例
   shasum -a 256 <已下载安装包文件名>

   # Windows PowerShell 校验 SHA-256 示例
   Get-FileHash <已下载安装包文件名> -Algorithm SHA256
   \`\`\`
4. **理解系统权限弹窗**：不要盲目信任声称“一键免权限、需先关闭杀毒软件与防火墙”的安装包。开源客户端开启虚拟网卡（TUN）需要网络配置权限属于正常操作系统交互，关闭系统全部安全防护并非正当要求。
5. **警惕「免费破解版」与「共享 Apple ID」**：付费 App Store 软件（如 Shadowrocket、Stash、Surge）在越狱/破解或共享账号模式下存在极高资产与隐私风险；开源免费客户端本身就是免费的，不存在“付费破解更稳定”的版本。

## 3. 28 款软件官方入口与版本总览

<SoftwareReleaseTable />

## 常见问题解答

### 为什么本站不直接提供本地高速下载链接？
直接二次打包分发他人开源软件不仅增加维护滞后风险，也不利于用户亲自学会核验软件上游真实性。引导至官方项目仓库或官方应用商店并配合 SHA-256 校验知识，才是长期防仿冒的根本做法。

### 找不到对应软件的最新版本号怎么办？
如果本文版本档案表格某行显示「见官方页」，表示该软件（如 App Store 商店软件或无标准 Releases API 的项目）版本号随商店地区或官网动态发布，本站严格遵循不编造版本号原则，点击「官方发行页」即可查看实时状态。
`,
);

writePage(
  'releases/index.md',
  `---
title: "代理客户端官方版本发布档案（28 款软件维护状态表）"
shortTitle: "版本档案"
description: "实时记录 28 款代理客户端的官方核验版本号、发布日期、GitHub Releases 资产状态及维护情况，严格区分稳定版、预发布版与官方页核对状态。"
schemaType: Dataset
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 代理客户端官方版本发布档案（28 款软件维护状态表）

<div class="ss-answer-box">
<strong>核验口径说明：</strong>本档案表格由本站只读核验脚本直接向各开源项目官方 GitHub Releases API 查询生成（已获取 ${releases.filter((r) => r.releaseVersion).length} 款开源项目明确版本号与发布日期），对于苹果 App Store 商业软件及官网分发项目（${releases.filter((r) => !r.releaseVersion).length} 款）则保留「见官方页」与可访问状态，<strong>绝不使用本站编辑整理日期冒充软件发布日期，也绝不推算未知版本号</strong>。
</div>

<SoftwareReleaseTable />

## 版本状态定义说明

- **已核验稳定版**：已通过官方 GitHub Releases 最新正式版接口取得 \`tag_name\` 与 \`published_at\` 日期。
- **预发布版本**：项目当前最新标签标记为 \`prerelease\`，升级前建议备份原有本地配置文件。
- **官方商店页可访问 / 官网入口可访问**：如 Shadowrocket、Stash、Quantumult X、Surge、sing-box 官方分发页面，具体版本号随您的商店地区及操作系统兼容版本动态展示。

## 常见问题解答

### 软件版本号越大是否意味着功能一定最好？
不一定。不同客户端遵循不同的版本编号体系（例如语义化版本 v2.x 与日期型或构建号版本 26.x / 7.x），不能跨软件直接比较版本号大小，应重点关注该软件是否在持续修复安全与系统兼容问题。

### 升级软件前如何避免原有订阅和配置丢失？
在更新桌面端或 OpenWrt 插件之前，请先将订阅 URL 备份到本地离线记事本，并导出客户端配置目录或 YAML 文件；详细步骤可阅读 [软件升级与配置备份指南](/guides/backup-upgrade-uninstall-recovery/)。
`,
);

// 5. /compatibility/index.md
writePage(
  'compatibility/index.md',
  `---
title: "代理客户端五层兼容性查询与本地配置结构检查"
shortTitle: "兼容查询"
description: "提供基于设备、CPU 架构、软件 GUI、网络内核、传输协议、订阅格式与机场品牌套餐的五层兼容性查询，以及纯浏览器本地运行的 YAML/JSON/URI 配置检查工具。"
schemaType: WebApplication
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 代理客户端五层兼容性查询与本地配置结构检查

<div class="ss-answer-box">
<strong>为什么「机场支持某个协议」不等于「你的软件就能直接导入使用」？</strong><br/>
代理连接涉及五个互相独立的层次：<strong>设备与系统 → GUI 与网络内核 → 代理协议 → 配置/订阅格式 → 机场品牌具体套餐权益</strong>。例如：VLESS 是一种传输协议，而 Clash YAML 是一种配置文件格式，v2rayN 常规读取 Base64 URI 而不直接读取 Clash YAML；只有五层全部匹配，订阅才能顺利落地。
</div>

## 1. 五层客户端与订阅兼容性查询工具

<CompatibilityMatrix />

## 2. 纯本地配置结构检查器（100% 不上传隐私）

<ConfigStructureCheck />

## 3. 核心概念辨析：Clash、Mihomo、sing-box 与订阅格式

| 概念名称 | 所属层级 | 核心定位 | 常见误区纠正 |
|---|---|---|---|
| **Clash (原版)** | 历史网络内核 | 早期规则代理核心（已停止上游维护） | 不应再把它和现代客户端界面混为一谈 |
| **Mihomo (Clash.Meta)** | 现代网络内核 | 兼容 Clash YAML 并新增 VLESS / Hysteria 2 等 | Mihomo 是内核，Clash Verge Rev / FlClash / OpenClash 才是套壳客户端 |
| **sing-box** | 现代通用内核 | 原生 JSON 配置的统一代理平台内核 | Hiddify / Karing 等内置了兼容转换器，纯官方端需 sing-box JSON |
| **Xray-core** | 现代代理内核 | 驱动 VLESS / Reality 的主流内核 | 不原生解析 Clash YAML，通常搭配 v2rayN / v2rayNG 使用 |
| **VLESS vs Clash YAML** | 协议 vs 格式 | VLESS 是传输协议；YAML 是配置语法 | 支持 VLESS 协议的节点未必一定提供 Clash YAML 订阅，取决于服务商下发模板 |

<SvgChart type="core-distribution" title="28 款客户端底层内核生态分布" />

## 常见问题解答

### 在本地配置检查器粘贴片段会泄露我的机场节点密码吗？
本工具纯在浏览器前端内存中运行，不会向本站或任何第三方发起网络请求。但出于良好安全习惯，我们仍强烈建议您仅粘贴公开示例或已将真实 \`password\` / \`uuid\` / 域名抹除后的脱敏片段进行格式排查。

### 为什么把订阅链接导入旧版 Clash 客户端提示不支持协议？
多数现代机场已逐步引入 VLESS（如 Reality）或 Hysteria 2 节点，早年停更的旧版 Clash 内核并不认识这些协议字段，请迁移至基于 **Mihomo** 或 **sing-box** 的新版客户端（如 Clash Verge Rev、FlClash、Hiddify）。
`,
);

// 6. Guides Hub + 10 Guides
const guidesList = [
  {
    slug: 'clash-verge-rev-setup',
    title: 'Clash Verge Rev 安装与订阅管理完整指南（Windows / macOS / Linux）',
    shortTitle: 'Clash Verge Rev 上手',
    desc: '详细拆解 Clash Verge Rev 的官方 GitHub 安装包核对、订阅链接导入、内核版本切换及规则模式基础操作。',
    platform: 'Windows / macOS / Linux',
    steps: [
      { heading: '核对系统与 CPU 架构安装包', detail: '前往 Clash Verge Rev 官方 GitHub Releases，Windows 选择 x64-setup.exe（ARM 设备选 arm64），macOS 区分 Apple Silicon (aarch64) 与 Intel (x64) DMG。' },
      { heading: '检查本地端口与运行环境', detail: '确认未开启其它旧版 Clash 或代理工具（避免 7897/7890 端口占用）；精简版 Win10 若界面空白需先补装微软 WebView2 运行时。' },
      { heading: '导入机场提供的 Clash YAML 订阅', detail: '打开软件左侧「订阅（Profiles）」，粘贴服务商提供的 Clash 订阅地址点击导入；如拉取失败，先确认本地没有其它失效系统代理挡住网络。' },
      { heading: '核对内核并开启系统代理', detail: '在「设置 -> Clash 内核」确认已启用最新内置 Mihomo 内核；在「代理」页选择可用节点分组后，回到主页开启「系统代理」开关。' },
    ],
    rollback: '停止使用时先关闭界面上的「系统代理」和「TUN 模式」开关再退出程序；若卸载后浏览器无法打开网页，请清除系统网络设置中的手动代理。',
  },
  {
    slug: 'clash-verge-rev-system-proxy-tun',
    title: 'Clash Verge Rev 系统代理与 TUN 模式有什么区别？如何安全开启',
    shortTitle: '系统代理与 TUN 区别',
    desc: '深入对比代理客户端中的「系统代理模式」与「TUN 虚拟网卡模式」工作层级、命令行/AI IDE 接管效果与 Windows/macOS 服务权限条件。',
    platform: 'Windows / macOS',
    steps: [
      { heading: '理解「系统代理」适用范围', detail: '系统代理仅改写操作系统 HTTP/SOCKS 代理注册表或偏好设置，Chrome/Edge/Safari 会遵守，但部分命令行终端、游戏、Docker 或特定桌面端软件会直接忽略。' },
      { heading: '何时必须切换为「TUN 模式」', detail: '当发现浏览器能访问目标站点但终端 git/curl、Cursor/Codex 客户端或海外桌面软件超时，说明需要通过 TUN 虚拟网卡在三层网络接口接管流量。' },
      { heading: '以合规方式安装服务模式权限', detail: 'Windows 用户在设置中先点击「服务模式（Service Mode）」右侧管理按钮授权安装系统服务，再打开 TUN 开关；macOS 用户按提示允许网络扩展权限即可，无需关闭系统安全防护。' },
      { heading: '核对 DNS Fake-IP 防止本机解析回环', detail: '开启 TUN 时确保客户端已接管 DNS（常见为 Fake-IP 模式）；若同时开启公司内网 VPN，请先关闭其中一方避免虚拟路由表冲突。' },
    ],
    rollback: '若开启 TUN 后出现局域网打印机或内网网站无法访问，先关闭 TUN 开关回到普通系统代理即可立即恢复原状。',
  },
  {
    slug: 'v2rayn-setup',
    title: 'v2rayN 桌面端使用指南：多内核切换、订阅格式与路由设置',
    shortTitle: 'v2rayN 上手指南',
    desc: '解析开源客户端 v2rayN 在 Windows、macOS、Linux 下的官方版本核对、Xray 与 sing-box/Mihomo 内核差异及 Base64 订阅导入流程。',
    platform: 'Windows / macOS / Linux',
    steps: [
      { heading: '区分官方发布包是否自带 Core', detail: '在 GitHub Releases 页面注意区分完整包（含常用内核二进制）与精简包；普通用户建议直接选用带有完整内核的对应系统版本并核对 SHA-256。' },
      { heading: '添加分组订阅并核对格式', detail: '在「订阅分组 -> 订阅分组设置」中添加服务商提供的 V2Ray/Base64 订阅地址；若服务商仅给出 Clash YAML，可确认新版 v2rayN 内置内核支持情况或改用 Clash 客户端。' },
      { heading: '理解底部状态栏与系统代理行为', detail: '在底部控制栏选择「自动配置系统代理」或开启「Tun 模式」；注意路由规则默认选择「绕过大陆（Bypass mainland）」以免国内网站误走境外节点。' },
      { heading: '校验系统时间精度', detail: '使用 VMess/VLESS 节点时，若本地系统时钟与标准时间偏差超过 90 秒会导致握手失败，建议保持操作系统自动同步网络时间。' },
    ],
    rollback: '退出 v2rayN 前确保底部代理开关已设为「清除系统代理」，或直接点击软件菜单正常退出而非强杀进程。',
  },
  {
    slug: 'shadowrocket-setup',
    title: 'Shadowrocket（小火箭）使用知识：商店购买条件、订阅导入与分流规则',
    shortTitle: 'Shadowrocket 指南',
    desc: '全面梳理 iPhone / iPad 上 Shadowrocket 的正规 App Store 购买前提、订阅格式适配、按地区节点分流及排查要点，不涉及任何共享账号或盗版方法。',
    platform: 'iOS / iPadOS',
    steps: [
      { heading: '确认正规 App Store 获取前提', detail: 'Shadowrocket 为 iOS/iPadOS 商业付费软件，未在大陆区商店提供。需使用您本人拥有合法账单与充值渠道的对应地区 Apple ID 在官方 App Store 购买。' },
      { heading: '确认机场是否提供兼容订阅格式', detail: '小火箭支持标准 Base64 订阅、SIP008 以及部分新版 Clash 配置导入。导入后点击右侧信息图标核对节点协议与延迟字段是否解析完整。' },
      { heading: '根据目标服务合理配置分流模式', detail: '在「全局路由」中通常选择「配置（Config）」而非「代理（Proxy）」，这样可依赖分流规则实现国内网站直连、境外流量走节点，节省手机电量与套餐额度。' },
      { heading: '避免长期挂载其它 VPN 冲突', detail: 'iOS 只允许一个 VPN 描述文件激活。若开启后自动断开，检查「设置 -> 通用 -> VPN与设备管理」中是否有其它软件反复抢占连接。' },
    ],
    rollback: '出现断网或规则异常时，在 Shadowrocket 首页关闭总开关，并在配置页恢复默认规则配置即可。',
  },
  {
    slug: 'flclash-multiplatform',
    title: 'FlClash 跨平台客户端使用指南：基于 Flutter 与 Mihomo 的统一体验',
    shortTitle: 'FlClash 跨平台指南',
    desc: '介绍开源跨平台客户端 FlClash 在 Windows、macOS、Linux 与 Android 间的配置同步、内核运行与移动端省电配置技巧。',
    platform: 'Windows / macOS / Linux / Android',
    steps: [
      { heading: '按平台获取对应官方发行版', detail: 'Windows/macOS/Linux 按各自芯片架构获取安装包；Android 手机首选 arm64-v8a.apk，避免从未知渠道下载未签名安装包。' },
      { heading: '导入 Mihomo / Clash 订阅文件', detail: '在配置页面输入订阅 URL 下载配置文件，系统自动交由内置 Mihomo 核心解析节点与策略组。' },
      { heading: '配置移动端后台运行权限', detail: '在安卓端首次启动时允许系统创建 VPN 隧道，并在手机电池优化设置中允许 FlClash 保持后台常驻，避免锁屏断流。' },
      { heading: '跨设备配置迁移与备份', detail: '建议使用本地 WebDAV 或手动导出脱敏后的配置文档做跨端备份，切勿将含敏感节点的配置传至公共网盘。' },
    ],
    rollback: '移动端关闭应用通知栏常驻开关即可释放系统 VPN 接口；桌面端关闭代理开关再退出。',
  },
  {
    slug: 'openwrt-client-requirements',
    title: 'OpenWrt 软路由客户端安装条件检查（OpenClash / PassWall2 / Nikki / HomeProxy）',
    shortTitle: 'OpenWrt 安装条件',
    desc: '讲解路由器部署代理插件前如何排查 CPU 架构、可用 Flash 空间、firewall4 与 iptables 兼容性、以及防止路由器失联的备份方法。',
    platform: 'OpenWrt',
    steps: [
      { heading: '通过 SSH 或系统总览核对硬件参数', detail: '查看 OpenWrt 版本号（区分 21.02 及以前的 iptables 与 22.03/23.05+ 的 firewall4）、处理器架构与 `/overlay` 剩余空间。' },
      { heading: '依据架构匹配合适插件', detail: '偏好 Clash YAML 规则生态可选 OpenClash 或专攻 firewall4 的 Nikki；偏好 sing-box 原生与轻量结构可评估 HomeProxy 或 PassWall2。' },
      { heading: '预先生成整机配置备份', detail: '在 LuCI「系统 -> 备份/升级」中生成当前可用状态的 `.tar.gz` 备份保存到本地电脑。' },
      { heading: '测试 DNS 劫持与局域网直连兜底', detail: '启用前先确认内网 DHCP 与本地 SSH 访问不受阻，切勿盲目执行未知远程一键安装脚本。' },
    ],
    rollback: '一旦部署导致路由器外网异常，先在插件界面停止运行并重启 dnsmasq/network；如后台完全卡死可通过保存好的本地配置备份恢复。',
  },
  {
    slug: 'backup-upgrade-uninstall-recovery',
    title: '代理软件安全升级、配置备份与卸载后网络恢复完整教程',
    shortTitle: '备份升级与卸载恢复',
    desc: '解决「升级客户端后订阅全消失」「直接卸载代理软件导致电脑彻底断网」两大高频痛点，提供各系统安全还原代理设置的详细步骤。',
    platform: '全平台通用',
    steps: [
      { heading: '升级前导出订阅与覆写脚本', detail: '在任何客户端升级前，把控制台原始订阅链接与自定义覆写规则另存到本地加密笔记或离线文档，切勿仅依赖旧版程序缓存目录。' },
      { heading: '卸载前先关闭代理与服务模式', detail: '依次关闭「TUN 模式」→ 卸载「服务模式」→ 关闭「系统代理」→ 完全退出程序，最后再执行应用卸载。' },
      { heading: 'Windows 残留代理修复', detail: '若卸载后浏览器仍提示“代理服务器无响应”，打开 Windows「设置 -> 网络和 Internet -> 代理」，手动关闭「使用代理服务器」并清空 `127.0.0.1` 地址。' },
      { heading: 'macOS 网络位置与 DNS 还原', detail: '打开 macOS「系统设置 -> 网络」，检查当前 Wi-Fi/以太网「详细信息 -> 代理」中的网页代理/安全网页代理/SOCKS 代理是否全部处于关闭状态，并将 DNS 还原为默认自动获取。' },
    ],
    rollback: '按以上三四步清理系统级代理变量后，重启浏览器或重新连接一次 Wi-Fi 即可恢复正常直连网络。',
  },
  {
    slug: 'software-source-verification',
    title: '如何核对代理软件官方来源与校验文件完整性',
    shortTitle: '软件来源核验',
    desc: '手把手教学辨别 GitHub 真假仓库、检查发布者历史、比对 SHA-256 哈希与数字签名，避开搜索引擎仿冒木马陷阱。',
    platform: '全平台通用',
    steps: [
      { heading: '从本库已核验官方档案跳转', detail: '直接对比项目仓库所有者用户名与代码活跃度，警惕新近注册且只上传单个编译包、关闭 Issue 区的空壳模仿仓库。' },
      { heading: '核对文件名中的系统与架构标识', detail: '确认下载文件名清晰标明操作系统（win/mac/linux/android）与处理器架构（x64/arm64），拒绝名称模糊的可执行文件。' },
      { heading: '终端核对 SHA-256 摘要值', detail: '对比下载后的文件哈希与发布页公布的哈希值，逐位一致再执行安装程序。' },
      { heading: '拒绝“魔改内置节点”客户端', detail: '正规开源客户端绝不会把商业代理服务器写死在安装包内；遇到内置不明节点且要求高危权限的打包版请立即删除。' },
    ],
    rollback: '若误下载可疑文件但尚未运行，直接彻底删除文件并清空回收站；若已运行，请立刻断网并使用正规系统安全软件扫描检查启动项。',
  },
  {
    slug: 'free-client-vs-paid-service',
    title: '免费代理软件与收费机场/VPN服务有什么本质区别？',
    shortTitle: '免费软件与付费服务区别',
    desc: '澄清「免费软件 ≠ 免费流量」与「买机场 ≠ 买客户端」两大新手误区，帮助理性评估开源客户端、免费 VPN 与商业机场成本。',
    platform: '全平台通用',
    steps: [
      { heading: '识别「客户端软件」层的收费逻辑', detail: '桌面与安卓生态大量顶级客户端（Clash Verge Rev、v2rayN、v2rayNG、FlClash）均为 GPL 开源免费软件；iOS 生态如 Shadowrocket、Stash 为一次性买断商业软件。' },
      { heading: '识别「网络传输服务」层的成本来源', detail: '跨境带宽、服务器租赁、IEPL/IPLC 专线维护与域名运维均会产生持续刚性成本，因此正规稳定的机场或商业 VPN 需要按月/季/年或一次性流量付费。' },
      { heading: '区分合法免费公共 VPN 与高危免费节点', detail: '如 Proton VPN Free 或 Windscribe Free 依托付费用户补贴提供有限额度的合法免费档；而网上来源不明的“永久免费不限速破解节点”极易存在流量监听或中间人注入风险。' },
      { heading: '用真实年度预算评估选型', detail: '结合自身每月真实流量与终端系统，使用本站 [成本计算器](/tools/) 核算客户端软件支出与节点订阅支出总和。' },
    ],
    rollback: '无需退回，明确上述分层认知即可避开绝大多数消费误导与安全陷阱。',
  },
  {
    slug: 'clash-mihomo-singbox-architecture',
    title: 'Clash、Mihomo、Xray 与 sing-box 技术关系详解（给非开发者看懂内核演进）',
    shortTitle: '内核技术演进关系',
    desc: '用通俗语言梳理原版 Clash 归档后，Mihomo（Clash.Meta）、sing-box 与 Xray-core 如何承接现代桌面与移动端客户端生态。',
    platform: '全平台通用',
    steps: [
      { heading: '了解「原版 Clash」的历史定位', detail: '原版 Clash 内核早已停止开发并归档；如今口语中常说的“用 Clash”，实际指兼容 Clash YAML 语法的新一代软件。' },
      { heading: '认识现代主力核心 Mihomo', detail: 'Mihomo（原 Clash.Meta）在保持 Clash YAML 分流体验的同时加入了对 VLESS、Hysteria 2、TUIC 与现代 TLS 指纹的支持，是目前 Clash Verge Rev、FlClash、OpenClash 的核心引擎。' },
      { heading: '认识跨平台后起之秀 sing-box', detail: 'sing-box 以 Go 语言从零重构了统一的 JSON 配置协议栈，天然适配桌面、iOS/Android 原生商店客户端（SFA/SFI/SFM）及 Hiddify、Karing、HomeProxy 等多端软件。' },
      { heading: '明确 Xray-core 的稳固生态', detail: 'Xray-core 是驱动 v2rayN 与 v2rayNG 的主力内核，围绕 VLESS + XTLS Vision + Reality 构建了高效传输标准。' },
    ],
    rollback: '切换内核或客户端前导出旧订阅链接并查看新软件支持的配置格式，随时可切回原客户端。',
  },
];

writePage(
  'guides/index.md',
  `---
title: "代理软件安装与配置教程中心"
shortTitle: "使用教程"
description: "汇集 Clash Verge Rev、v2rayN、Shadowrocket、FlClash、OpenWrt 客户端的安装步骤、系统代理与 TUN 模式区别、配置备份及卸载恢复指南。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 代理软件安装与配置教程中心

<div class="ss-answer-box">
<strong>教程编写标准：</strong>本站每篇操作教程均严格标明适用平台、操作前置条件、官方来源入口与退出回滚方式；绝不指导无依据关闭操作系统安全防护或运行不明远程脚本。
</div>

## 全部 10 篇核心操作教程索引

| 教程专题 | 适用平台 | 核心内容摘要 | 阅读链接 |
|---|---|---|---|
${guidesList.map((g) => `| ${g.shortTitle} | ${g.platform} | ${g.desc} | [阅读教程](/guides/${g.slug}/) |`).join('\n')}

## 常见问题解答

### 新手应该先看哪一篇教程？
Windows / Mac 用户建议从 [Clash Verge Rev 上手指南](/guides/clash-verge-rev-setup/) 与 [系统代理与 TUN 区别](/guides/clash-verge-rev-system-proxy-tun/) 入手；iPhone / iPad 用户请先看 [Shadowrocket 使用知识](/guides/shadowrocket-setup/)；在卸载或重装客户端前强烈建议先浏览 [备份与卸载恢复指南](/guides/backup-upgrade-uninstall-recovery/)。
`,
);

for (const g of guidesList) {
  writePage(
    `guides/${g.slug}/index.md`,
    `---
title: "${escapeYaml(g.title)}"
shortTitle: "${escapeYaml(g.shortTitle)}"
description: "${escapeYaml(g.desc)}"
schemaType: TechArticle
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# ${g.title}

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>${g.desc}（适用平台：${g.platform}）。动手前请确认软件均来自官方项目仓库或官方应用商店，切勿泄露个人订阅链接与密钥。
</div>

<GuideSteps
  title="${escapeYaml(g.shortTitle)}标准操作步骤"
  platform="${escapeYaml(g.platform)}"
  :prerequisites="[
    '确认本地设备操作系统版本与 CPU 架构符合官方说明',
    '所有安装包均已通过官方渠道核对来源',
    '已提前记录好当前可用网络恢复方式与原有配置备份'
  ]"
  :steps='${JSON.stringify(g.steps).replace(/'/g, '&#39;')}'
  rollback="${escapeYaml(g.rollback)}"
/>

## 实操延伸说明与安全边界

1. **避免多种接管模式同时抢占路由**：当您开启了当前客户端的 TUN 模式时，务必关闭电脑或手机里同时安装的其它 VPN、企业内网拨号软件或游戏加速器，否则路由表冲突会导致全部网页超时。
2. **切勿直接公开分享或在线转换个人订阅**：任何机场订阅 URL 中通常都直接包含您的账户认证凭据或 Token。如果服务商原生提供的订阅格式恰好与当前客户端不匹配，优先更换匹配的客户端，或只在本站 [纯本地配置结构检查器](/compatibility/) 检验脱敏片段。
3. **如遇异常按风险梯度排查**：如果完成上述步骤仍无法连接，请访问 [故障排查中心](/diagnostics/) 或查看 [软件版本发布档案](/releases/) 核对内核是否过期。

## 常见问题解答

### 按照本教程配置后浏览器能打开但终端命令仍超时怎么办？
这是因为普通「系统代理」只接管遵守环境变量的浏览器与部分桌面程序；您可以按 [系统代理与 TUN 模式区别指南](/guides/clash-verge-rev-system-proxy-tun/) 启用 TUN 虚拟网卡，或在终端会话中手动设置对应的 \`http_proxy\` / \`https_proxy\` 本地端口。

### 操作失败需要恢复成安装前的正常网络状态怎么办？
请先完全关闭程序内的「系统代理」与「TUN 模式」开关再退出应用，然后检查系统网络设置中的手动代理是否已清空、DNS 是否恢复为自动获取。完整步骤见 [备份与卸载恢复教程](/guides/backup-upgrade-uninstall-recovery/)。
`,
  );
}

// 7. Diagnostics Hub + 5 Troubleshooting Guides
const diagArticles = [
  {
    slug: 'install-and-launch-failures',
    title: '代理软件无法安装或启动闪退排查指南（架构错误 / 端口占用 / WebView2）',
    shortTitle: '安装与启动失败',
    desc: '排查 Windows/macOS/Android 安装代理客户端时提示“无法在此电脑运行”“解析包错误”或打开后白屏闪退的常见低风险原因。',
    steps: [
      { heading: '核对安装包的 CPU 指令集后缀', detail: 'Windows 确认 x64 vs ARM64，macOS 确认 Apple Silicon (arm64) vs Intel (x64)，Android 确认 arm64-v8a；架构错误是最常见的无法安装原因。' },
      { heading: '检查 Windows WebView2 与程序运行库', detail: 'Tauri 桌面软件依赖 Edge WebView2。如遇打开白屏或闪退，从微软官方渠道安装标准 Evergreen Bootstrapper 运行库。' },
      { heading: '排查端口冲突与残留内核进程', detail: '若此前装过其它代理软件未完全退出，7890 / 7897 / 10808 等本地监听端口被占用会导致新软件内核启动失败。打开任务管理器或活动监视器清理旧内核进程后重启。' },
      { heading: '校验安装包 SHA-256 防止下载半截损坏', detail: '若下载过程中网络中断，安装包尾部缺失会导致签名校验失败或 APK 解析包错误，请重新从官方 Releases 下载并核对哈希。' },
    ],
  },
  {
    slug: 'subscription-import-update-errors',
    title: '订阅导入失败与订阅更新超时排查指南（格式兼容 / 代理回环 / 系统时间）',
    shortTitle: '订阅导入更新失败',
    desc: '针对“导入订阅提示 Invalid Config”“拉取订阅超时”或“节点数显示为 0”的逐项排查方案，保护订阅密钥不外泄。',
    steps: [
      { heading: '先关掉系统现有失效代理再更新订阅', detail: '最常见隐蔽故障：旧代理已断连但系统代理开关未关，导致新客户端拉取订阅请求先走失效本地端口而超时。请先关闭所有代理开关再点更新。' },
      { heading: '核对客户端与订阅格式的匹配度', detail: 'Clash Verge Rev / FlClash / Stash 需要 YAML 格式；v2rayN / v2rayNG 常规需要 Base64 或 URI 节点串；sing-box 纯原版需要 JSON。格式不对必定解析报错。' },
      { heading: '排查链接复制污染与本地校验', detail: '检查订阅网址首尾是否混入空格、换行符或中文标点；如果套餐已过期或流量用尽，服务商接口也会返回空节点列表。' },
      { heading: '检查本地设备系统时钟', detail: 'HTTPS 证书验证和 VMess 协议对设备时间高度敏感，请开启系统「自动设置时间与时区」。' },
    ],
  },
  {
    slug: 'tun-and-system-proxy-conflicts',
    title: '节点连接超时、TUN 模式异常与系统代理冲突排查',
    shortTitle: 'TUN 与系统代理冲突',
    desc: '解决开启代理后所有节点显示 Timeout、或仅部分应用有效而终端/桌面软件无法联网的问题，给出安全权限操作边界。',
    steps: [
      { heading: '单开客户端并排查多 VPN 互斥', detail: '在 Android/iOS 上系统只允许一个 VPN 生效；桌面端同时运行企业 VPN、网游加速器与代理客户端会导致路由抢占。测试前先退出其它加速工具。' },
      { heading: '合理区分系统代理与 TUN 服务模式权限', detail: 'Windows 桌面端开启 TUN 前必须安装服务模式（Service Mode）；macOS 须在系统设置中允许网络扩展。不要因此彻底禁用系统防火墙。' },
      { heading: '检查节点测速 URL 与实际可用性', detail: '部分客户端测速使用 gstatic 或 cp.cloudflare.com，若仅测速超时但网页能打开，核对测试目标地址或切换到有响应的落地节点再试。' },
    ],
  },
  {
    slug: 'dns-and-partial-app-failures',
    title: '连接后部分应用或网站不可用排查（DNS 分流 / Fake-IP / 地区风控区分）',
    shortTitle: 'DNS 与部分应用异常',
    desc: '分析为什么连上节点后 YouTube 正常但 ChatGPT、Gemini 或国内银行/公司内网打不开，区分 DNS 分流问题与目标站点风控问题。',
    steps: [
      { heading: '区分「国内网站变慢」与「目标站点风控」', detail: '若打开国内网站变慢甚至公司内网失联，通常是开启了「全局（Global）」模式或 DNS 规则将内网域名误判为代理；应切回「规则（Rule）」模式并补充直连绕过名单。' },
      { heading: '清理操作系统 DNS 缓存与 Fake-IP 残留', detail: '切节点或切规则后若页面依旧报错，可在系统终端刷新本地 DNS 缓存，防止浏览器继续访问旧的 Fake-IP 映射地址。' },
      { heading: '识别 AI 与流媒体平台的节点/账户独立限制', detail: '如同本站光速云实测图所显示，很多机场的香港节点仅支持 App 或屏蔽 Gemini，换用新加坡/美国/日本节点往往就能判断是节点出口风控还是软件故障。' },
    ],
  },
  {
    slug: 'post-exit-network-recovery',
    title: '退出或卸载代理软件后电脑无法上网怎么办？系统网络恢复手册',
    shortTitle: '退出后断网恢复',
    desc: '三分钟解决因强制结束进程、电脑突然重启或直接卸载代理软件导致的 Windows/macOS 系统代理残留断网故障。',
    steps: [
      { heading: 'Windows：清理手动 HTTP 代理开关', detail: '打开「设置 -> 网络和 Internet -> 代理」，找到「手动设置代理 -> 使用代理服务器」，若仍指向 127.0.0.1:7890 等本地端口，将其切换为「关闭」并保存。' },
      { heading: 'macOS：清除 Wi-Fi 高级代理勾选项', detail: '打开「系统设置 -> 网络 -> 当前连接（Wi-Fi 或以太网）-> 详细信息 -> 代理」，关闭「网页代理 (HTTP)」「安全网页代理 (HTTPS)」「SOCKS 代理」三项开关。' },
      { heading: '检查网卡 DNS 是否被改写为本机回环', detail: '若代理曾开启 TUN 后崩溃，进入网卡 DNS 设置查看是否残留 `127.0.0.1` 或 `198.18.0.2`，若存在请清除并恢复为自动获取（DHCP）或公共 DNS。' },
      { heading: '重建系统网络接口或重连 Wi-Fi', detail: '断开 Wi-Fi 重新连接，或重新打开刚才的代理软件一次并点正常「退出」，通常也可触发软件自动清理注册表残留。' },
    ],
  },
];

writePage(
  'diagnostics/index.md',
  `---
title: "网络软件故障诊断中心（16 类常见异常与交互排查）"
shortTitle: "故障排查"
description: "交互式网络代理软件故障检查流程：涵盖无法安装、启动闪退、订阅导入失败、节点超时、TUN 权限冲突、DNS 异常与退出后断网恢复，低风险优先，不盲目关闭防火墙。"
schemaType: WebApplication
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 网络软件故障诊断中心（交互排查与恢复手册）

<div class="ss-answer-box">
<strong>诊断定位（Answer-First）：</strong>遇到客户端连不上或更新失败时，<strong>超过 70% 的情况源于本地时间误差、旧代理未关闭导致的更新回环、架构版本不匹配或系统 VPN 槽位冲突</strong>，并不需要第一时间更换或重买机场。请先使用下方交互式排查流程定位原因。
</div>

<DiagnosticFlow />

## 专项故障深度排查文档

| 故障分类 | 适用系统 | 核心原因与恢复要点 | 详细指南 |
|---|---|---|---|
${diagArticles.map((d) => `| ${d.shortTitle} | 全平台 / 桌面 / 移动 | ${d.desc} | [查看排查方案](/diagnostics/${d.slug}/) |`).join('\n')}

## 常见问题解答

### 故障排查工具会读取我的本地订阅密码或扫描设备吗？
不会。本页交互流程完全基于您手动勾选的症状和操作系统给出静态低风险排查建议，不读取本地磁盘文件，不执行真实网络探测，也不会要求上传配置或日志。

### 为什么排查建议里不让我直接关闭杀毒软件和系统防火墙？
盲目关闭操作系统防火墙或 SIP/Gatekeeper 会将设备暴露在真实网络攻击风险之下；正规代理软件通过标准系统服务权限或网络扩展即可工作，若必须放行也是针对特定已核验程序做最小化授权。
`,
);

for (const d of diagArticles) {
  writePage(
    `diagnostics/${d.slug}/index.md`,
    `---
title: "${escapeYaml(d.title)}"
shortTitle: "${escapeYaml(d.shortTitle)}"
description: "${escapeYaml(d.desc)}"
schemaType: TechArticle
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# ${d.title}

<div class="ss-answer-box">
<strong>核心排查结论（Answer-First）：</strong>${d.desc}请按照由低风险到高风险的顺序逐条检查，改写任何系统网络选项前先确认恢复方法。
</div>

<GuideSteps
  title="${escapeYaml(d.shortTitle)}检查流程"
  platform="全平台参考"
  :prerequisites="[
    '优先确认软件来源为官方正版渠道',
    '排查过程中暂不要同时运行多个 VPN 或游戏加速器'
  ]"
  :steps='${JSON.stringify(d.steps).replace(/'/g, '&#39;')}'
  rollback="若调整系统代理或 DNS 后导致常规直连网站打不开，请立即切回自动获取（DHCP）并关闭手动代理开关。"
/>

## 返回诊断中心或查阅关联教程

- 交互式选型排查：[回到网络软件故障诊断中心](/diagnostics/)
- 配置结构检查：[纯本地配置格式校验工具](/compatibility/)
- 安全安装与升级：[客户端官方来源核验指南](/download/)

## 常见问题解答

### 按排查清单检查后所有节点依然全部超时怎么判断？
如果已核对本机系统时间准确、无其它 VPN 冲突、订阅能正常拉取更新且格式无误，但所有节点均无延迟响应，则需登录您的服务商官网控制台核对套餐是否仍在有效期内、流量是否耗尽，或联系服务商工单确认当前线路是否处于维护窗口。
`,
  );
}

// 8. Comparisons Hub + Software Comparison + 5 Editorial Comparison Articles
const compArticles = [
  {
    slug: 'clash-verge-rev-vs-flclash',
    title: 'Clash Verge Rev 与 FlClash 深度对比：桌面重度分流与极简跨平台怎么选？',
    shortTitle: 'Clash Verge Rev vs FlClash',
    desc: '对比同为 Mihomo 内核的 Clash Verge Rev 与 FlClash 在界面框架、平台覆盖（含 Android）、资源占用及配置深度上的真实差异。',
    rows: [
      ['覆盖平台', 'Windows / macOS / Linux（无移动端）', 'Windows / macOS / Linux / Android（含手机端）'],
      ['底层技术框架', 'Tauri + Rust + WebView2 (桌面原生感强)', 'Flutter 跨平台统一 UI 渲染'],
      ['底层网络内核', 'Mihomo (Clash.Meta)', 'Mihomo (Clash.Meta)'],
      ['核验版本参考', `${clients.find((c) => c.slug === 'clash-verge-rev')?.releaseVersion || '见官方页'}`, `${clients.find((c) => c.slug === 'flclash')?.releaseVersion || '见官方页'}`],
      ['核心强项', '桌面配置覆写、脚本扩展、系统服务模式极完善', '多端操作逻辑完全一致，轻量化且适合安卓桌面通吃用户'],
    ],
  },
  {
    slug: 'clash-vs-v2rayn',
    title: 'Clash Verge Rev 与 v2rayN 有什么区别？内核、配置与适用人群对比',
    shortTitle: 'Clash vs v2rayN 区别',
    desc: '从配置文件语法（YAML vs Base64/JSON）、多内核支持度（Mihomo vs Xray/sing-box）以及新手理解成本对比 Clash 系与 v2rayN。',
    rows: [
      ['核心配置逻辑', '以强规则分流为核心（Clash YAML）', '以节点分组与灵活内核切换为核心（URI / JSON）'],
      ['支持内核生态', '主打 Mihomo (Clash.Meta)', '可切换 Xray-core、sing-box、Mihomo 等多内核'],
      ['规则分流门槛', '机场 YAML 订阅通常已内置完整国内外分流规则', '默认内置常用绕过规则，精细化自定义需配置路由集'],
      ['核验版本参考', `${clients.find((c) => c.slug === 'clash-verge-rev')?.releaseVersion || '见官方页'}`, `${clients.find((c) => c.slug === 'v2rayn')?.releaseVersion || '见官方页'}`],
      ['适合对象', '偏好订阅即用、规则自动分流的 Clash 生态用户', '自建 VLESS/Reality 节点、或需要多内核折腾的技术用户'],
    ],
  },
  {
    slug: 'shadowrocket-vs-stash-vs-surge',
    title: 'Shadowrocket、Stash 与 Surge 5 怎么选？iPhone 苹果代理软件横向对比',
    shortTitle: 'Shadowrocket vs Stash vs Surge',
    desc: '详细对比 iOS 端三大付费商业客户端在价格结构、规则语法兼容性、MitM 调试与 Apple TV 支持上的差异。',
    rows: [
      ['产品定位', '轻量全协议高性价比日常工具（俗称小火箭）', '专注 Clash YAML 生态的现代苹果端规则工具', '网络开发者级高级调试与流量规则工作台'],
      ['授权与收费方式', 'App Store 一次性买断（价格最低）', 'App Store 一次性买断（中等价位）', '免费下载 + 高阶买断/订阅授权（价格较高）'],
      ['配置语法优势', '兼容 Base64、URI、部分 Clash 订阅', '原生高度兼容 Clash / Mihomo YAML 与 Override', '独立 Surge Conf 语法 + 强大脚本/MitM/抓包调试'],
      ['延伸平台支持', 'iOS / iPadOS（及部分 Apple Silicon Mac 兼容）', 'iOS / iPadOS / macOS / tvOS', 'iOS (Surge 5) 与独立桌面端 Surge Mac'],
      ['推荐匹配场景', '常规日常连通、低成本一次性购入', '桌面端用 Clash Verge Rev、想在手机/tvOS无缝沿用 YAML', '开发抓包调试、复杂重写脚本与网络研究工程师'],
    ],
  },
  {
    slug: 'mihomo-vs-sing-box',
    title: 'Mihomo 与 sing-box 内核对比：协议覆盖、配置结构与客户端生态',
    shortTitle: 'Mihomo vs sing-box',
    desc: '拆解两大主流开源网络内核在配置格式（YAML vs JSON）、跨平台统一性、OpenWrt 适配及客户端生态上的差异。',
    rows: [
      ['原生配置格式', 'YAML（继承并扩展 Clash 配置生态）', 'JSON（结构化 Schema 严格校验）'],
      ['上游项目演进', '由原 Clash.Meta 开源维护延续至 Mihomo', 'SagerNet 团队从零设计的通用现代代理平台'],
      ['主流桌面/移动端 GUI', 'Clash Verge Rev、FlClash、Clash Party、Clash Meta', 'Hiddify、Karing、NekoBox、官方 SFA/SFI/SFM'],
      ['OpenWrt 插件生态', 'OpenClash、Nikki', 'HomeProxy、PassWall2'],
      ['选用建议', '绝大多数机场原生即下发 Clash YAML，迁移零门槛', '追求官方全平台统一架构、强 JSON 校验或自建多协议栈'],
    ],
  },
  {
    slug: 'self-developed-vs-third-party-clients',
    title: '机场自研客户端与开源第三方客户端有什么区别？安全性与灵活性对比',
    shortTitle: '自研端 vs 第三方端',
    desc: '比较机场官方自研客户端与 Clash Verge Rev、v2rayN、Shadowrocket 等通用客户端在隐私透明度、多机场切换与系统兼容上的优劣。',
    rows: [
      ['代码透明度', '通常闭源打包，普通用户无法审查网络行为', '开源软件代码公开，可在 GitHub 核对提交与发行哈希'],
      ['使用门槛', '登录账号即连，无需理解订阅地址或配置语法', '需手动复制并导入订阅链接，对新手稍有理解步骤'],
      ['跨服务商切换', '通常绑定单一品牌，无法同时接入多家备选机场', '可把多家机场订阅整合在同一个客户端内切换容灾'],
      ['新系统/新协议适配', '依赖单家服务商开发排期，部分停更较快', '活跃开源社区跟进极快（如快速支持 macOS 新版与 ARM64）'],
      ['选型建议', '完全不懂技术的轻度用户可先试官方自研端', '长期使用者强烈建议掌握至少一款主流开源第三方通用客户端'],
    ],
  },
];

writePage(
  'compare/software/index.md',
  `---
title: "代理软件与网络内核横向对比中心"
shortTitle: "软件对比"
description: "支持任意两款客户端交互参数对照，并提供 Clash Verge Rev vs FlClash、Clash vs v2rayN、Shadowrocket vs Stash vs Surge 等深度横向对比文章。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 代理软件与网络内核横向对比中心

<div class="ss-answer-box">
<strong>对比原则（Answer-First）：</strong>本站不制造脱离具体平台与订阅格式的“通用软件排行榜”。下面提供 28 款客户端任意两两参数对照表，并针对高搜索频次的几组核心分歧撰写了独立研究。
</div>

<SoftwareComparison />

## 5 篇核心软件与内核深度对比研究

| 对比主题 | 核心对比焦点 | 详细对比 |
|---|---|---|
${compArticles.map((a) => `| ${a.shortTitle} | ${a.desc} | [阅读完整对比](/compare/${a.slug}/) |`).join('\n')}

## 常见问题解答

### 为什么不直接排出 28 款软件的 1 到 28 名总榜？
因为不同软件服务于完全不同的操作系统、协议栈与付费体系（例如把 OpenWrt 路由器插件 OpenClash 与 iPhone 商业应用 Shadowrocket 放在一起打分没有任何工程参考价值）。
`,
);

for (const a of compArticles) {
  writePage(
    `compare/${a.slug}/index.md`,
    `---
title: "${escapeYaml(a.title)}"
shortTitle: "${escapeYaml(a.shortTitle)}"
description: "${escapeYaml(a.desc)}"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# ${a.title}

<div class="ss-answer-box">
<strong>核心对比结论（Answer-First）：</strong>${a.desc}选择前请先确认您所使用的终端系统以及所持有的机场订阅格式。
</div>

## 关键维度对照表

| 对比维度 | 方案 A | 方案 B（或方案 C） |
|---|---|---|
${a.rows.map((r) => `| **${r[0]}** | ${r[1]} | ${r[2]} |`).join('\n')}

## 实操交互工具延伸

如果您想自由切换其它客户端型号对比参数，可使用 [28 款代理软件横向参数对照工具](/compare/software/)；若需核对特定机场套餐是否支持其中某一款，请使用 [五层兼容性查询工具](/compatibility/)。

## 常见问题解答

### 换用另一款代理客户端后需要重新购买机场套餐吗？
不需要。只要您的机场支持通用第三方订阅（且您自己保留了有效订阅链接），在符合套餐同时在线设备数上限的前提下，即可在不同客户端之间免费切换或导出导入配置。
`,
  );
}

writePage(
  'compare/index.md',
  `---
title: "软件与机场品牌横向对比工作台"
shortTitle: "横向比较"
description: "同时提供 28 款代理软件参数对比工具与 34 家机场品牌客观事实对比工具，辅助用户理性决策，不基于佣金修改比较口径。"
schemaType: WebApplication
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 软件与机场品牌横向对比工作台

<div class="ss-answer-box">
<strong>对照原则：</strong>软件对比看「系统、架构、内核、许可与格式」，机场对比看「套餐周期、流量、设备限制、客户端兼容与已有实测证据」；历史记录与品牌宣传不与实测快照混排。
</div>

## 1. 代理软件横向对比

<SoftwareComparison />

## 2. 机场品牌横向对比

<BrandComparison />

## 常见问题解答

### 在哪里可以查看完整的 5 篇热门软件对比长文？
请前往 [代理软件横向对比专题](/compare/software/)，查看 Clash Verge Rev vs FlClash、Clash vs v2rayN、Shadowrocket vs Stash vs Surge 等独立长文研究。
`,
);

// 9. VPN Hub & Platform Guide
writePage(
  'vpn/index.md',
  `---
title: "VPN 软件与代理客户端研究：核心区别、免费 VPN 限制与安全选型"
shortTitle: "VPN指南"
description: "全面解析 VPN 软件与机场代理客户端的区别、免费 VPN（Proton VPN Free / Windscribe Free）真实使用条件、游戏加速器差异及全平台 VPN 选型建议。"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# VPN 软件与代理客户端研究：核心区别、免费 VPN 限制与安全选型

<div class="ss-answer-box">
<strong>核心区别（Answer-First）：</strong>常规商业 <strong>VPN 软件</strong>（如 Proton VPN、Mullvad）把「客户端程序 + 全球服务器网络 + 隐私审计」打包成一个整体账号服务；而 <strong>代理客户端 + 机场</strong> 把「本地软件（如 Clash Verge Rev / Shadowrocket）」与「节点订阅（如光速云等服务商）」解耦。后者具备精细国内外规则分流与更低带宽单价，前者强调一体化开箱隐私通信与完整系统隧道。
</div>

## 1. VPN 软件 vs 机场代理客户端 vs 游戏加速器对比

| 对比维度 | 一体化商业 VPN 软件 | 代理客户端 + 机场订阅 | 网络游戏加速器 |
|---|---|---|---|
| **服务构成** | 厂商自营软件 + 自营节点一体化订阅 | 开源/买断客户端 + 第三方节点订阅 | 专有客户端 + 游戏进程路由加速节点 |
| **底层协议特点** | WireGuard / OpenVPN / IKEv2 为主 | Shadowsocks / VLESS / Trojan / Hysteria 2 | 私有 UDP/TCP 游戏包转发通道 |
| **规则分流灵活性** | 多数默认全局接管或简易 Split Tunneling | 支持极其精细的域名、IP、GEO 与应用规则分流 | 仅按特定游戏进程或主机区服端口分流 |
| **适用核心场景** | 公共 Wi-Fi 加密保护、跨国企业办公、合规隐私需求 | 境外网页浏览、跨境编程开发、AI 工具与流媒体分流 | 降低海外联机游戏（Steam / PS5 / Switch）延迟丢包 |
| **能否互替** | 不可直接用作游戏低抖动专线 | 游戏体验不如专业加速器；对严格隐私审计需求不如专业 VPN | 绝大多数游戏加速器仅允许访问游戏端口，不能通用上网 |

## 2. 合法公开免费 VPN 与基础商业产品事实对比

以下信息全部依据各产品官网公开资料整理，**未独立实测，不把官方隐私声明或免费宣传直接等同于无限可用性或独立安全保证**：

| 产品名称 | 提供方 | 覆盖平台 | 免费额度与收费类型 | 设备上限（官网标注） | 隐私与已知使用限制 | 官方入口 |
|---|---|---|---|---|---|---|
${vpnList
  .map(
    (v) =>
      `| **${v.name}** | ${v.provider} | ${v.platforms.join(' / ')} | ${v.pricingType}（${v.freeQuota}） | ${v.deviceLimit} | ${v.privacyClaim}；限制：${v.limitations} | ${cleanUrlMarkdown(v.officialUrl, '官网')} |`,
  )
  .join('\n')}

## 3. 分设备 VPN 专题延伸

有关 Windows、macOS、Android 与 iPhone 上各类 VPN 与代理通道的系统权限差异，以及浏览器代理扩展的局限性，请继续阅读：[电脑与手机 VPN 分平台使用指南](/vpn/platform-guide/)。

## 常见问题解答

### 免费 VPN 和免费代理软件是一回事吗？
不是。Proton VPN Free 等属于“提供有限免费服务器节点的商业 VPN”；而 Clash Verge Rev、v2rayN 等属于“只提供本地软件而不提供任何节点的开源客户端”。免费客户端本身不包含流量服务。

### 手机连接 VPN 或代理后，为什么国内 App 打开变慢了？
传统全局 VPN 会将所有流量都绕道境外服务器后再返回，导致微信、国内视频与网盘访问变慢；而合理配置规则分流的代理客户端可让国内域名直接连接本地网络，只让境外请求通过代理。
`,
);

writePage(
  'vpn/platform-guide/index.md',
  `---
title: "电脑与手机 VPN 选型研究：Windows / macOS / Android / iPhone 与浏览器代理区别"
shortTitle: "分平台 VPN 指南"
description: "梳理手机 VPN、电脑 VPN、浏览器扩展代理及企业远程访问 VPN 的系统权限、加密机制与连接限制。"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 电脑与手机 VPN 选型研究：桌面、移动端与浏览器代理区别

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>浏览器扩展代理仅控制单个浏览器的网页流量；手机端 VPN（Android/iOS）强制受限于系统单 VPN 槽位互斥机制；电脑端（Windows/macOS）在企业内网访问与全局接管下需特别注意多虚拟网卡路由冲突。
</div>

## 1. 四类终端使用场景对比

1. **手机端（iPhone 与 Android）**：移动端操作系统基于沙盒隔离原则，常规软件必须通过系统级 \`NEPacketTunnelProvider\`（iOS）或 \`VpnService\`（Android）创建虚拟隧道。因此手机上同时只能开启一款 VPN 或代理工具，且部分国产安卓机需要允许应用在后台保活以防止锁屏断线。
2. **电脑端（Windows 与 macOS）**：桌面系统既支持修改「系统 HTTP/SOCKS 代理」（无需创建虚拟网卡，不接管命令行），也支持安装虚拟网卡驱动或 TUN 服务实现全系统接管。企业员工在使用公司 SSL VPN 内网拨号时，必须暂时关闭个人代理的 TUN 模式，避免路由表相互覆盖。
3. **浏览器扩展代理（如 SwitchyOmega 类思路）**：浏览器代理插件本身不加密数据流也不自带节点，只是控制浏览器将请求发往本机正在运行的代理客户端端口（例如 \`127.0.0.1:7890\`），方便实现多端口快速切换。
4. **合规与隐私边界**：任何 VPN 或代理的隐私声明都只能说明服务商的公开承诺口径；涉及高度敏感企业通信或个人隐私安全时，请同时遵守所在地法律与所在机构 IT 安全规范。

## 常见问题解答

### 浏览器里装一个代理插件就能直接翻墙吗？
如果插件仅仅是规则切换器（如本地代理分流插件），它必须配合本机正在运行的 Clash/v2rayN 或其它代理内核端口才能工作；除非是自带远端服务器账号的商业 VPN 浏览器扩展。
`,
);

// 10. /network/, /benchmark/, /evidence/
writePage(
  'network/index.md',
  `---
title: "网络技术百科：IEPL/IPLC 专线、VLESS/Hysteria2 协议、内核与 IP 属性详解"
shortTitle: "网络百科"
description: "系统讲解跨境网络传输技术：IEPL/IPLC/BGP 线路差异、VLESS/VMess/Trojan/Shadowsocks/Hysteria 2 协议原理、Mihomo/sing-box/Xray 内核、TUN 与原生/住宅 IP 属性。"
schemaType: DefinedTermSet
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 网络技术百科：传输线路、代理协议、内核与性能指标详解

<div class="ss-answer-box">
<strong>知识体系说明（Answer-First）：</strong>理解网络代理技术只需要把握四个层级：<strong>接入与跨境线路</strong>（决定物理传输延迟与晚高峰稳定性）、<strong>代理传输协议</strong>（决定抗干扰与加密开销）、<strong>本地内核与接管方式</strong>（决定软件功能上限），以及<strong>落地出口 IP 属性</strong>（决定目标平台风控宽容度）。
</div>

<SvgChart type="network-schematic" title="原理示意图：本地软件、国内接入、跨境转发与落地服务关系" />

## 核心术语定义总表

| 术语名称 | 技术分类 | 原理解析与消费避坑提示 |
|---|---|---|
${networkTerms.map((t) => `| **${t.term}** | ${t.category} | ${t.summary} |`).join('\n')}

## 关键性能指标口径：别被单一数字误导

1. **延迟（RTT / TLS RTT / HTTPS Ping）**：单次 ICMP Ping 或 TCP/TLS 握手耗时的毫秒数；其中 **HTTPS 体感延迟** 最贴近真实网页首次加载耗时，单看 ICMP Ping 极易被机房策略优化误导。
2. **吞吐带宽（Mbps vs MB/s）**：注意单位换算（\`1 MB/s = 8 Mbps\`）。例如实测图中显示的 \`50MB/s\` 大约对应 \`400Mbps\` 传输吞吐；而服务商常写的“单节点最高 2.5Gbps”指的是服务器物理端口上限，并非单个用户端实测速度保证。
3. **流量倍率（Multiplier）**：查看节点名称旁标注的 \`0.5x\`、\`1x\`、\`2x\` 等倍率标记，直接影响真实扣除套餐流量速度。

## 常见问题解答

### 机场宣传「IEPL 专线」就一定不会受到任何网络波动影响吗？
不是。虽然 IEPL/IPLC 物理链路可避开公网普通出口拥堵，但实际体验仍然受国内入口端 BGP 调度质量、同时在线并发用户人数、落地机房上游状态以及软件节点端口负载均衡情况的影响；必须以长期或实际时段测试为准。
`,
);

writePage(
  'benchmark/index.md',
  `---
title: "网络性能观测实验室（实测批次、协议分布与方法论边界）"
shortTitle: "观测实验室"
description: "深色专业网络观测报告：完整披露 2026-08-11（16家）、2026-07（微风/无忧）及 2026-08-19（光速云三网与 VLESS 解锁）三批实测快照的数据口径与限制。"
schemaType: Dataset
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 网络性能观测实验室（实测批次与科学边界）

<div class="ss-dark-report">
  <span class="ss-badge ss-badge-warn">深色观测报告 · 实测快照待复核</span>
  <h2 style="margin-top: 10px;">观测口径声明：为什么本站拒绝制作虚假的「全网速度排行榜」？</h2>
  <p>根据本站归档资料与方法论规范，跨品牌严谨横向排名必须满足：<strong>同一测试时间窗口、同一测试后端带宽、同一协议（如统一 VLESS 或 SS）、同一并发线程数以及多日重复采样</strong>。</p>
  <p>当前归档的 2026-08-11 批次（16 家）跨凌晨至晚间不同时段测试，且同时混用 <code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 5Gbps）与 <code>miaosu 4.7.0</code>（珠海联通 9Gbps）两套界面与 Shadowsocks/VLESS 不同协议；因此，本站将这些真实图片作为<strong>单品牌独立瞬时证据</strong>完整公示，绝不强行编排所谓“第一名到第十六名测速榜”。</p>
</div>

<SvgChart type="evidence-coverage" title="全站数据底座与 24 份实测证据覆盖率" />

## 1. 三大实测批次归档清单

| 实测批次 | 涉及品牌数 | 截图数量 | 测试日期窗口 | 测试工具与协议显示 | 核心局限声明 |
|---|---:|---:|---|---|---|
| **标准 16 品牌测速批** | 16 家 | 16 份 | 2026-08-11 00:21—22:46 CST | MAI-TEST-BOT (SS) / 喵速 4.7.0 (VLESS) | 单日不同时段快照；可信云完整日期需与原始记录核对；不含 AI 解锁 |
| **独立历史测试批（额外图）** | 2 家 | 3 份 | 2026-07-18 至 2026-07-19 | 喵速 4.7.0 (珠海联通 9Gbps 32线程 / VLESS) | 含微风网络（台湾02 0.00B、日本05 8.00KB）及无忧链接（SIN-02 17.59KB、HKG-01 送中） |
| **光速云三网与 VLESS 专项批** | 1 家 | 5 份 | 2026-08-19 归档批 | 喵速 SC-2.3.1 (电信/移动/联通@2Gbps) 与 喵速 4.7.0 (9Gbps 单线程) | 完整记录 OpenAI/Gemini/流媒体差异与 US02 1.60KB 异常 |

## 2. 代表性实测证据预览

有关全部 24 张经过无损归档并转为轻量 WebP 的高清原始测试截图，请前往 [完整实测证据画廊](/evidence/) 查看逐图说明、尺寸与核验状态。

<EvidencePanel brandSlug="guangsuyun" :dark="true" />

## 常见问题解答

### 为什么实测截图里保留了 0B、几十 KB 和「解锁失败」的行，不把它们裁掉？
0B 节点、异常高延迟与流媒体/AI 解锁失败本来就是代理服务客观测试中必然存在的现象。裁切或删改失败样本属于虚假宣传行为；保留完整原始图表才能帮助读者建立真实的预期并合理设置客户端故障切换规则。
`,
);

writePage(
  'evidence/index.md',
  `---
title: "全部 24 份实测截图与原始事实证据库"
shortTitle: "实测证据"
description: "集中展示 2026-08-11 批次 16 家品牌测速截图、2026-07 微风网络/无忧链接实测与解锁图，以及 2026-08-19 光速云 5 份三网及 VLESS 解锁实测截图。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 全部 24 份实测截图与原始事实证据库

<div class="ss-answer-box">
<strong>证据真实性与审核状态声明：</strong>以下共展示 <strong>${evidence.length} 份</strong>由原始归档素材转换而来的 WebP 高清实测截图（原始压缩包 SHA-256：<code>22BBBCDF4AE9F2D82DADAD9EFCBB55DBFEE6681720B0032EB31BB92C66F0D9D4</code>）。所有图片均保留图内原有测试时间、节点异常值与失败标记，当前数据状态统一标注为「实测快照 · 待复核」。
</div>

<EvidencePanel :dark="true" />

## 常见问题解答

### 本页展示的测试图片可以用来证明某家机场全年 24 小时都很稳吗？
不可以。每一张图都仅反映该图底部标注的时间点、当时所用的测试服务器带宽以及对应协议的瞬时结果。长期稳定性必须结合服务商运营周期与您自身网络环境下多时段的实际验证。
`,
);

console.log('Part 1 generation complete (software + platforms + 28 clients + download/releases/compat + 10 guides + 5 diagnostics + 5 comparisons + vpn + network/benchmark/evidence).');
