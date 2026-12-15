---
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

本知识库完整收录了当前中文互联网与跨平台技术生态中最具代表性的 28 款代理客户端档案，涵盖桌面端、移动端、无头服务器以及家庭软路由固件插件。所有软件的仓库地址、商店产品编号、底层核心类型、开源协议与最近核验发行版本号（截至 `2026-12-14`）均已与官方项目页或商店页面完成逐一核对。对未提供公开 GitHub Tag 版本号的商店软件或官网分发套件，一律标注为「以官方页为准」，不作任何猜测或推算。

在阅读本库档案时，您可以重点关注三个核验维度：第一是**维护状态与仓库迁移记录**，例如 FlClash 的官方仓库迁移与 Clash Party 的更名，避免仍旧停留在失效链接或被第三方接管的旧分支；第二是**发行渠道属性**，明确区分 GitHub 开源免费发布与 Apple App Store 商店一次性买断或内购授权，防止将商业闭源工具与开源免费软件混为一谈；第三是**协议与格式边界**，提前确认自己手中的机场订阅或自建节点协议是否处于目标客户端当前版本的原生支持范围内。

## 1. 按六大设备平台筛选客户端

不同操作系统在网络栈接口、权限模型和图形界面依赖上差异极大。Windows 依赖系统代理注册表与 WinTUN 虚拟网卡服务，macOS 依赖 Apple Network Extension 与系统代理配置，Linux 需要应对发行版包管理与无头后台守护进程，Android 与 iOS 分别受限于系统 VPN Service 权限与 App Store 地区上架策略，而 OpenWrt 路由器则高度依赖固件分支与防火墙后端（如 `nftables` / `firewall4`）。请先通过下方平台入口定位您的设备环境：

<PlatformLauncher />

从收录数量与生态分布来看，28 款客户端在六大平台上的适配覆盖情况如下（部分跨平台软件同时适配多个系统，因此各平台计数之和大于 28）：

| 设备平台 | 收录客户端数 | 代表性开源客户端 | 代表性商业 / 专有客户端 | 主要架构标识 | 平台专题入口 |
|---|---|---|---|---|---|
| Windows | 10 款 | Clash Verge Rev、v2rayN、FlClash、Hiddify | Karing、Clash Mi（免费闭源/半开源） | `x64`、`ARM64` | [Windows 专题](/software/windows/) |
| macOS | 11 款 | Clash Verge Rev、v2rayN、FlClash、SFM | Surge Mac | `arm64`（Apple Silicon）、`x86_64`、`Universal` | [macOS 专题](/software/macos/) |
| Linux | 10 款 | v2rayA、Clash Verge Rev、FlClash、sing-box for Desktop | Karing、Clash Mi | `x86_64`（`amd64`）、`aarch64`（`arm64`）、`ARMv7` | [Linux 专题](/software/linux/) |
| Android | 8 款 | v2rayNG、Clash Meta for Android、FlClash、SFA | Karing、Clash Mi | `arm64-v8a`、`armeabi-v7a`、`x86_64` | [Android 专题](/software/android/) |
| iOS / iPadOS | 10 款 | Hiddify、SFI | Shadowrocket、Stash、Quantumult X、Surge 5、Streisand、Potatso、OneClick | `ARM64 (Apple)` | [iOS 专题](/software/ios/) |
| OpenWrt | 4 款 | OpenClash、PassWall2、Nikki、HomeProxy | 无 | `x86_64`、`aarch64`、`mips`、`armv7` | [OpenWrt 专题](/software/openwrt/) |

## 2. 全部 28 款代理客户端交互式目录

如果您已经明确自己手头的设备系统、机场提供的订阅格式或偏好的底层内核（例如需要原生支持 `Hysteria 2`、`TUIC` 或 `VLESS`），可以直接使用下方的交互式目录进行多维度组合过滤与检索。目录内每张卡片都可跳转至对应客户端的独立详情档案页，查看系统最低版本要求、历史变更提醒与常见问题解答。

<SoftwareDirectory />

## 3. 28 款客户端官方版本与内核静态总览表

下表汇总了全部 28 款代理客户端的核心静态档案。版本列记录的是最近一次核验（`2026-12-14`）从 GitHub Releases API 获取的已核验稳定发行版；对于通过 Apple App Store 或官网独立分发且不以 GitHub Releases 发布固定版本号的产品，统一注明「以官方页为准」。下载安装前，请务必点击「官方入口」核实项目归属与最新发布状态。

| 软件名称 | 适用平台 | 底层内核 | 许可与收费 | 已核验发行版本 | 发布日期 | 官方入口 |
|---|---|---|---|---|---|---|
| [Clash Verge Rev](/software/clash-verge-rev/) | Windows / macOS / Linux | Mihomo (Clash Meta) | GPL-3.0 免费开源 | v2.5.10 | 2026-11-03 | [官方页](https://github.com/clash-verge-rev/clash-verge-rev) |
| [v2rayN](/software/v2rayn/) | Windows / macOS / Linux | Xray-core / sing-box / Mihomo | GPL-3.0 免费开源 | 7.25.6 | 2026-10-11 | [官方页](https://github.com/2dust/v2rayN) |
| [FlClash](/software/flclash/) | Windows / macOS / Android / Linux | Mihomo (Clash Meta) | GPL-3.0 免费开源 | v0.9.5 | 2026-11-26 | [官方页](https://github.com/concord-net/FlClash) |
| [Clash Nyanpasu](/software/clash-nyanpasu/) | Windows / macOS / Linux | Mihomo (Clash Meta) / Clash Rust | GPL-3.0 免费开源 | v2.0.1 | 2026-10-31 | [官方页](https://github.com/LibNyanpasu/clash-nyanpasu) |
| [Hiddify](/software/hiddify/) | Windows / macOS / Android / iOS / Linux | sing-box | GPL-3.0 免费开源 | v5.9.15 | 2026-11-19 | [官方页](https://github.com/hiddify/hiddify-app) |
| [Karing](/software/karing/) | Windows / macOS / Android / iOS / Linux | sing-box | GPL-3.0 免费 | v1.2.28.3100 | 2026-12-13 | [官方页](https://github.com/KaringX/karing) |
| [Clash Mi](/software/clash-mi/) | Windows / macOS / Android / iOS / Linux | Mihomo (Clash Meta) | 开源免费 | v1.0.34.2003 | 2026-12-07 | [官方页](https://github.com/KaringX/clashmi) |
| [Mihomo Party](/software/clash-party/) | Windows / macOS / Linux | Mihomo (Clash Meta) | GPL-3.0 免费开源 | v2.0.5 | 2026-11-20 | [官方页](https://github.com/mihomo-party-org/clash-party) |
| [v2rayNG](/software/v2rayng/) | Android | Xray-core | GPL-3.0 免费开源 | 2.3.15 | 2026-11-01 | [官方页](https://github.com/2dust/v2rayNG) |
| [Clash Meta for Android](/software/clash-meta-for-android/) | Android | Mihomo (Clash Meta) | GPL-3.0 免费开源 | v2.11.38 | 2026-12-12 | [官方页](https://github.com/MetaCubeX/ClashMetaForAndroid) |
| [NekoBox for Android](/software/nekobox-android/) | Android | sing-box | GPL-3.0 免费开源（原仓已归档） | 1.4.2 | 2026-02-09 | [官方页](https://github.com/MatsuriDayo/NekoBoxForAndroid) |
| [SFA](/software/sing-box-android/) | Android | sing-box | GPL-3.0 免费开源 | 以官方页为准 | 以官方页为准 | [官方页](https://sing-box.sagernet.org/clients/) |
| [Shadowrocket](/software/shadowrocket/) | iOS | 自研引擎 | 闭源，App Store 一次性付费 | 以官方页为准 | 以官方页为准 | [官方页](https://apps.apple.com/us/app/shadowrocket/id932747118) |
| [Stash](/software/stash/) | iOS | Stash 自研兼容 Clash 内核 | 闭源，App Store 一次性付费 | 以官方页为准 | 以官方页为准 | [官方页](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) |
| [Quantumult X](/software/quantumult-x/) | iOS | 自研引擎 | 闭源，App Store 一次性付费 | 以官方页为准 | 以官方页为准 | [官方页](https://apps.apple.com/us/app/quantumult-x/id1443988620) |
| [Surge 5](/software/surge-ios/) | iOS | Surge 引擎 | 闭源，免费下载 + 买断/订阅授权 | 以官方页为准 | 以官方页为准 | [官方页](https://apps.apple.com/us/app/surge-5/id1442620678) |
| [SFI](/software/sing-box-ios/) | iOS | sing-box | GPL-3.0 免费 | 以官方页为准 | 以官方页为准 | [官方页](https://sing-box.sagernet.org/clients/apple/) |
| [Streisand](/software/streisand/) | iOS | Xray / sing-box | 闭源免费（含可选内购） | 以官方页为准 | 以官方页为准 | [官方页](https://apps.apple.com/us/app/streisand/id6450534064) |
| [Potatso](/software/potatso/) | iOS | 自研引擎 | 闭源，免费 / 内购 | 以官方页为准 | 以官方页为准 | [官方页](https://apps.apple.com/us/app/potatso/id1239860606) |
| [OneClick](/software/oneclick/) | iOS | 自研引擎 | 闭源免费 | 以官方页为准 | 以官方页为准 | [官方页](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197) |
| [Surge Mac](/software/surge-mac/) | macOS | Surge 引擎 | 闭源，商业买断授权 | 以官方页为准 | 以官方页为准 | [官方页](https://nssurge.com/support/mac/release-notes/) |
| [SFM](/software/sing-box-macos/) | macOS | sing-box | GPL-3.0 免费 | 以官方页为准 | 以官方页为准 | [官方页](https://sing-box.sagernet.org/clients/apple/) |
| [v2rayA](/software/v2raya/) | Windows / macOS / Linux | Xray-core / v2ray-core | AGPL-3.0 免费开源 | v2.5.17 | 2026-12-03 | [官方页](https://github.com/v2rayA/v2rayA) |
| [sing-box for Desktop](/software/sing-box-desktop/) | Windows / Linux | sing-box | GPL-3.0 免费开源 | 以官方页为准 | 以官方页为准 | [官方页](https://sing-box.sagernet.org/clients/) |
| [OpenClash](/software/openclash/) | OpenWrt | Mihomo (Clash Meta) | GPL-3.0 免费开源 | v0.48.002 | 2026-10-12 | [官方页](https://github.com/vernesong/OpenClash) |
| [PassWall2](/software/passwall2/) | OpenWrt | sing-box / Xray-core | MIT 免费开源 | 26.12.1-1 | 2026-12-01 | [官方页](https://github.com/Openwrt-Passwall/openwrt-passwall2) |
| [Nikki](/software/nikki/) | OpenWrt | Mihomo (Clash Meta) | MIT 免费开源 | v1.27.0 | 2026-12-12 | [官方页](https://github.com/nikkinikki-org/OpenWrt-nikki) |
| [HomeProxy](/software/homeproxy/) | OpenWrt | sing-box | GPL-3.0 免费开源 | 以官方页为准 | 以官方页为准 | [官方页](https://github.com/immortalwrt/homeproxy) |

## 4. 三大主流代理内核演进图谱（Mihomo、sing-box 与 Xray-core）

很多新手在下载客户端时容易被「界面名称」迷惑，实际上界面只负责配置管理与托盘交互，真正决定协议兼容性、分流效率、内存占用和连接稳定性的，是软件背后调用的代理内核。自原版 Clash、Clash for Windows（CFW）与旧版 Clash for Android 相继停止维护后，当前代理工具已演进为三大开源内核与若干商业自研引擎并立的格局。

### Mihomo（原 Clash.Meta）核心生态

Mihomo 继承并全面扩展了早期 Clash 的 YAML 配置规范，是当前桌面端与路由器插件最普及的内核之一。Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Mi、Clash Party（原 Mihomo Party）、Clash Meta for Android（CMFA）、OpenClash 以及 Nikki 均以 Mihomo 作为主力核心。相较于早已停更的原版 Clash 内核，Mihomo 增加了对 `VLESS`（含 REALITY 传输）、`Hysteria 2`、`TUIC`、`WireGuard`、Fake-IP 增强、`sniffer` 域名嗅探与 `rule-providers` 规则集热更新的支持。如果您使用的机场主要下发 Clash YAML 托管订阅，优先选择 Mihomo 系客户端能获得最高的结构还原度。

### sing-box 通用代理平台生态

sing-box 并非从某一款桌面软件拆分出来，而是从底层重新设计的通用代理平台，采用严格的 `JSON` 结构描述入站（Inbound）、出站（Outbound）、路由（Route）与 DNS 规则。官方直接维护了 Apple 端系列客户端（SFI / SFM）与 Android 端（SFA），同时衍生出 Hiddify、Karing、NekoBox（原仓已于 `2026-11-21` 归档）、PassWall2（多内核之一）和 HomeProxy 等主流客户端。sing-box 的核心优势在于内存控制优异、内置原生 TUN 栈以及对规则集（SRS 二进制规则集）的高效解析；其中 Hiddify 与 Karing 额外封装了配置转换层，允许用户直接导入 Clash YAML 或 Base64 订阅并由客户端本地转为 sing-box 配置运行。

### Xray-core 与多核心调度架构

Xray-core 源自 V2Ray（v2fly）分支，在 `VLESS` 协议、`XTLS` 流控以及 `REALITY` 抗主动探测特性上具有定义权。v2rayN（桌面端）、v2rayNG（Android）与 v2rayA（Web UI 端）均长期以 Xray-core 为核心底座，其中桌面端 v2rayN 还支持在同一个界面中切换 Xray-core、sing-box 与 Mihomo 三种核心。需要注意的是，多核心客户端中「同一条节点在 A 核心可连、换 B 核心报错」十分常见，原因在于不同核心对 `alpn`、`fingerprint`、`flow` 或早期传输字段的校验严格程度并不一致。

### 商业自研引擎（Apple 生态主力）

在 iOS 与 macOS 领域，Shadowrocket、Quantumult X、Surge 5 / Surge Mac 与 Stash 均采用开发者自研的高效网络扩展引擎（Network Extension / Packet Tunnel Provider）。它们针对 iOS 严格的内存上限（Packet Tunnel 进程通常只有数十 MB 内存配额）进行了深度优化，在规则加载、HTTP(S) 抓包调试、脚本重写与省电表现上与开源跨平台框架形成差异化定位。其中 Stash 与 Clash YAML 生态高度贴近，Surge 与 Quantumult X 则各自拥有独立完善的 `.conf` 配置与模块体系。

### 核心分流机制与传输协议代际差异（Fake-IP、REALITY 与 QUIC）

选择代理内核时，除了看配置格式，还必须关注内核对现代网络栈与抗干扰传输层的支持完整度：

1. **规则路由与 DNS 模式（Fake-IP 与 Redir-Host）**：传统规则模式需要客户端先完成真实 DNS 解析拿到目标 IP 再匹配 IP 规则，容易产生首包延迟或 DNS 污染风险；现代 Mihomo、sing-box 与 Surge 普遍支持 Fake-IP 模式，客户端直接为域名下发一段保留虚拟地址（如 `198.18.0.0/16`）并立即转发请求至远端代理节点解析，显著缩短网页打开耗时，但在局域网联机游戏或内网穿透场景下，需要在配置中将内网域名加入 `fake-ip-filter` 跳过列表。
2. **规则集性能演进（从文本域名列表到二进制 `.mrs` / `.srs`）**：早期全量规则动辄包含数万条文本规则，在低内存路由器或 iOS 扩展中极易引发内存溢出闪退。当前 Mihomo 已全面推广二进制 `.mrs` 规则集，sing-box 全面推行 `.srs` 二进制规则集，加载速度与内存占用较纯文本规则有数量级改善。
3. **传输层与新协议兼容门槛**：早期的 Shadowsocks 与 VMess 在部分网络环境下容易被主动特征识别；当前主流服务端已普遍迁移至 **VLESS + XTLS Vision + REALITY**（借用真实 TLS 握手指纹免除自建域名证书）以及基于 UDP QUIC 的 **Hysteria 2** 与 **TUIC**（改善高丢包宽带下的吞吐稳定性）。如果您购买的机场或自建面板提供了上述新协议节点，请务必确认本地客户端内核为持续更新的现代版本，老旧停更客户端即使能导入订阅也无法建立连接。

| 底层内核 / 引擎 | 配置原生格式 | 核心协议支持 | 生态代表客户端 | 最适用的用户场景 |
|---|---|---|---|---|
| Mihomo (Clash Meta) | Clash YAML / Mihomo YAML | SS / VMess / VLESS / Trojan / Hysteria 2 / TUIC / WireGuard | Clash Verge Rev、FlClash、Clash Party、CMFA、OpenClash、Nikki | 绝大多数中文机场 Clash 订阅、需要策略组与覆写脚本的用户 |
| sing-box | sing-box JSON（SRS 规则集） | VLESS / VMess / Trojan / SS / Hysteria 2 / TUIC / WireGuard / SSH | Hiddify、Karing、SFA、SFI、SFM、HomeProxy | 追求多协议兼容、低内存占用或跨 Apple/Desktop 统一配置的用户 |
| Xray-core | Xray JSON / URI 链接 | VLESS (REALITY/XTLS) / VMess / Trojan / SS / Socks | v2rayN、v2rayNG、v2rayA、Streisand | 自建 VPS（VLESS + REALITY）、使用 Base64 节点列表订阅的用户 |
| 自研商业引擎 | Conf / Override / 兼容 YAML | 依具体应用与商店版本而定 | Shadowrocket、Stash、Quantumult X、Surge 5、Surge Mac | iPhone / iPad / Mac 重度用户，需低功耗常驻或高级流量调试 |

## 5. 六大操作系统选型逻辑与跨平台协同策略

很多用户在多设备切换时最大的痛点，是每换一台设备都要重新适应一套配置逻辑。最省心的做法不是寻找「全平台唯一最好的一款软件」，而是先确定自己主用机场下发的订阅生态，再按操作系统特点建立「同生态跨端组合」。

### 桌面端与移动端生态配对方案

1. **Mihomo（Clash YAML）生态组合**：如果您采购的机场主打完整的策略组、流媒体分组与覆写模板，桌面端可在 Windows / macOS / Linux 选择 **Clash Verge Rev**（Tauri 轻量架构，支持全局覆写与服务模式 TUN）、**FlClash**（Flutter 统一 UI，支持 Windows/macOS/Linux/Android 四端）或 **Clash Party**（原 Mihomo Party）；Android 端搭配 **Clash Meta for Android** 或 **FlClash**；iOS 端选用 **Stash**（支持 Clash YAML 与 Stash Override）；家用旁路由或主路由搭配 **OpenClash** 或 **Nikki**。
2. **sing-box / 多协议全能生态组合**：如果您的机场同时提供 sing-box 远程配置与 Clash 订阅，或者您同时使用自建 `VLESS + REALITY`、`Hysteria 2` 节点与商用订阅，桌面与移动端可统一选择 **Hiddify** 或 **Karing**（两者均覆盖 Windows、macOS、Linux、Android 与 iOS 五大系统）；追求原生标准配置且习惯手动编写 JSON 的技术用户，可直接采用官方 **SFA / SFI / SFM / sing-box for Desktop** 并在 OpenWrt 搭配 **HomeProxy**。
3. **Base64 / Xray 原生节点列表组合**：如果您习惯使用轻量化的自建服务端（如 3x-ui、Xray-core 部署）或只提供纯节点列表的订阅，Windows / macOS / Linux 桌面端选择 **v2rayN**，Android 端选择 **v2rayNG**，iOS 端选择 **Shadowrocket** 或 **Streisand**，Linux 服务器或 NAS 设备部署 **v2rayA** Web 管理端。
4. **Apple 全家桶商业专业调试组合**：如果您的主力设备为 MacBook、iPhone、iPad 与 Apple TV，且看重网络抓包、HTTP 重写（MITM）、策略组精细调度及长年稳定的原生性能，可在 macOS 使用 **Surge Mac**，在 iOS 使用 **Surge 5** 或 **Quantumult X**（需注意两款软件在各自商店与官网采用独立授权体系，购买 iOS 版并不自动赠送 Mac 授权）。

### 典型使用人群的三套跨端落地配置参考

- **科研与开发者日常办公方案（Windows/Mac + 终端开发 + 手机）**：主力电脑安装 **Clash Verge Rev** 或 **v2rayN**，日常保持系统代理模式避免干扰国内网银与内网 VPN，终端开发需要拉取海外包时按需切换 TUN 模式或临时导出 `HTTP_PROXY` 环境变量；随身 Android 手机搭配 **FlClash** 或 **v2rayNG**，iPhone 搭配 **Shadowrocket** 或 **Stash**，实现同一份订阅在桌面与移动端的规则分流一致性。
- **极简多设备同步方案（不想研究规则语法与客户端差异）**：全平台统一选用 **Hiddify** 或 **Karing**。两者同时支持 Windows、macOS、Linux、Android 与 iOS，导入主流机场订阅后内置默认国内外分流规则，无需手写 YAML 覆写，适合希望在全部设备上保持一致交互界面的用户。
- **家庭多终端透明代理方案（电视盒子 / 游戏主机 / 智能家居）**：在具备 `firewall4` 的 OpenWrt / ImmortalWrt 软路由上部署 **OpenClash**、**Nikki**、**PassWall2** 或 **HomeProxy**，直接由路由器承担加密转发与国内外分流；未在路由层面开启代理的访客设备与工作电脑则保持独立可控，避免单个客户端内存过载影响全屋网络。

### 硬件与系统版本前置门槛核查

安装前务必确认设备是否满足最低系统要求，避免「下载了却打不开」或内核直接闪退：

- **Windows 环境**：当前主流 Mihomo / sing-box 客户端均要求 **Windows 10 及以上版本**；基于 Tauri 的 Clash Verge Rev 等软件需要系统内置 Microsoft Edge WebView2 运行时（Windows 11 已原生预装，部分精简版 Windows 10 需自行补装）。Windows 7 / Windows 8.1 已不再受现代核心官方支持。
- **macOS 环境**：Clash Verge Rev 明确要求 **macOS 11+**，SFM（sing-box for macOS）要求 **macOS 13+**；搭载 M1–M4 芯片的 Mac 优先选择 `arm64` / `aarch64` 或 `Universal` 通用安装包，切勿无意中使用 Rosetta 转译运行旧版 `x86_64` 包并开启高频虚拟网卡。
- **Android 环境**：当前主流客户端普遍要求 **Android 5.0 及以上**；主流 64 位手机必须选择 `arm64-v8a` 安装包，切勿为了兼容旧机器而给高性能手机安装 `armeabi-v7a` 降级运行；同时需将客户端加入系统电池优化白名单，防止息屏后台被厂商杀进程断流。
- **iOS / iPadOS 环境**：除 SFI 明确标记需 **iOS 15.0+** 外，其余商业与开源软件均需以对应地区 App Store 当前页面标注的系统版本为准；购买前还应留意开发商是否单独区分 iOS 授权与 macOS / tvOS 授权。
- **Linux 环境**：桌面发行版需确认 glibc 版本与桌面托盘（AppIndicator / Tray）扩展状态，无桌面环境的服务器或 Docker 宿主机优先使用 `v2rayA` 或原生 `sing-box` `systemd` 守护进程。
- **OpenWrt 环境**：插件对固件版本与防火墙架构有硬性要求，例如 **Nikki** 官方 README 明确要求 **OpenWrt 24.10 及以上、Linux 内核 5.13+ 与 `firewall4`（`nftables`）**，**HomeProxy** 定位 ImmortalWrt / OpenWrt 23.05+（`firewall4`）且主要面向 `ARM64` 与 `AMD64`，老旧的 OpenWrt 21.02 / 22.03 或 `iptables` 固件切勿强行安装。

## 6. 订阅格式与配置体系兼容矩阵（YAML、JSON、Base64 URI 与托管配置）

「订阅导入失败」是新手排障中占比最高的问题，超过一半的报错并非机场跑路或网络被阻断，而是**把 A 格式的订阅链接直接塞进了只认 B 格式的客户端**。理解四种主流配置格式的区别，可以避免大量无效折腾。

| 订阅 / 配置格式 | 数据结构特征 | 常见机场下发方式 | 原生兼容客户端举例 | 跨格式使用条件 |
|---|---|---|---|---|
| Clash YAML / Mihomo YAML | 包含 `proxies`、`proxy-groups`、`rules` 等缩进敏感的文本 | 订阅 URL 返回 YAML 文件（常附带 `subscription-userinfo` 流量响应头） | Clash Verge Rev、FlClash、Clash Party、CMFA、Stash、OpenClash、Nikki | Base64 客户端无法直接读取，需经机场后端或本地转换 |
| sing-box JSON | 严格 JSON 对象，包含 `inbounds`、`outbounds`、`route`、`dns` 字段 | 服务商专门提供的 `sing-box` 订阅或自建生成配置 | SFA、SFI、SFM、sing-box for Desktop、Hiddify、Karing、HomeProxy | 不同客户端对远程 JSON 模板版本要求敏感，旧版 JSON 字段可能被新版内核废弃 |
| Base64 / URI 节点列表 | Base64 编码的多行协议链接（`vless://`、`vmess://`、`trojan://`、`ss://`、`hysteria2://`） | 通用传统机场订阅、自建面板导出链接 | v2rayN、v2rayNG、v2rayA、Shadowrocket、Streisand、Hiddify、Karing | 仅含节点信息不含复杂分流策略；Clash 系客户端无法直接当作 YAML 配置文件导入 |
| Surge / Quantumult X Conf | INI 分段式配置（`[General]`、`[Proxy]`、`[Proxy Group]`、`[Rule]`） | 机场提供 Surge 或 QX 专用托管订阅链接 | Surge Mac、Surge 5、Quantumult X | 两家软件的字段与脚本语法并不完全通用，不可直接互换 |

### 使用订阅转换与覆写（Override）时的安全边界

当您购买的机场只提供 Base64 订阅，而您希望在 Clash Verge Rev 或 OpenClash 中使用完整规则分流时，往往会遇到「订阅转换」的需求：

1. **优先选用机场内置多格式接口**：正规服务商通常支持在订阅链接后附加标识参数或提供专属客户端订阅入口，优先使用服务商官方生成的对应格式订阅，减少中间环节。部分订阅服务器还会依据客户端请求头 `User-Agent` 动态下发不同格式的配置文件——例如当使用 `ClashMeta`、`Mihomo` 或 `sing-box` 请求头访问同一条订阅地址时，服务端返回的文本结构可能完全不同；如果在浏览器直接打开该地址却下载到一段无法辨认的 Base64 字符，并不代表订阅链接失效，只是浏览器 `User-Agent` 未触发专有格式匹配。
2. **慎用未知公共在线订阅转换站**：订阅链接本身包含您的用户认证令牌（Token）或节点密码，将完整订阅 URL 提交给来历不明的第三方在线转换网站，可能导致节点额度被盗刷或订阅信息泄露。如果确实需要自定义转换规则，建议在本地运行或使用自建后端工具。
3. **区分「订阅配置」与「全局扩展脚本（Override）」**：在 Clash Verge Rev、Clash Party 或 Stash 中，修改节点选择或补充分流规则应通过客户端自带的「覆写 / 扩展脚本（Script / Merge）」实现，而不要每次手动去修改远程下发的 YAML 原文——否则下次订阅自动更新时，您的手写改动会被远程文件直接覆盖。
4. **正确理解测速指标（TCPing 与 URL-Test 延迟）**：客户端内置的批量测速通常分为「TCP 握手延迟」与「真实 HTTPS 连通测试（URL-Test，向测试地址发起 HTTP 204 请求）」两类。很多用户疑惑为什么延迟显示几十毫秒却依然无法打开网页，往往是因为本地只完成了到中转入口的 TCP 握手，而远端落地节点或 DNS 解析并未畅通；在切换节点或排查故障时，应优先参考客户端内的真连接测试结果，并避免短时间内高频并发测速触发机场风控限流。

## 7. 官方渠道核验、防仿冒与签名校验标准流程

代理软件属于直接接触全部网络流量的高权限工具（桌面端开启 TUN 服务模式甚至需要管理员或 `root` 权限），一旦安装了被第三方二次打包植入后门或恶意 DNS 劫持的「李鬼客户端」，风险远高于软件不工作本身。请务必养成以下核验习惯：

### 警惕高发仿冒与仓库迁移陷阱

- **拒绝搜索引擎竞价广告「假官网」**：许多开源软件（如 Clash Verge Rev、v2rayN、Shadowrocket）从未设立过面向中文搜索引擎竞价推广的商业下载站。凡是通过搜索引擎顶部推广位出现、域名高度相似却强迫下载所谓「高速下载器」的站点，一律视为高危仿冒页。
- **注意官方仓库更名与组织迁移**：在核验记录中，**FlClash** 原个人仓库 `chen08209/FlClash` 已跳转至 `concord-net/FlClash`；**Mihomo Party** 官方已更名为 **Clash Party**（仓库地址 `mihomo-party-org/clash-party`）。关注旧教程链接时，必须核实跳转后的仓库所有者、历史提交记录与发布签名，切勿下载同名个人 Fork 仓库的构建产物。
- **警惕历史归档项目与第三方商店接管**：**NekoBox for Android** 原官方仓库 `MatsuriDayo/NekoBoxForAndroid` 已于 `2026-11-21` 归档，且原项目资料明确警告其同名 Google Play 版本已被第三方控制。对于已归档停止维护的项目，不建议作为新设备首选，也不应从第三方应用市场随意搜索安装同名应用。
- **Apple App Store 核验应用唯一编号（ID）**：在 iOS 商店搜索 Shadowrocket、Stash、Quantumult X、Surge 5 时，存在大量名称近似、图标相似的高仿付费软件（甚至利用订阅制每周扣费）。请务必核对我们在第 3 节总览表中列出的准确 App Store URL 及商品 `id`（例如 Shadowrocket 为 `id932747118`、Stash 为 `id1596063349`、Quantumult X 为 `id1443988620`、Surge 5 为 `id1442620678`），并确认开发者信息无误后再购买。
- **区分 Surge Mac 与 App Store**：Surge Mac 官方网站购买说明已明确指出，**Surge Mac 并不在 Mac App Store 分发**，而是通过官方网站 `nssurge.com` 独立提供下载与授权。切勿在 Mac App Store 搜索购买同名山寨应用。

### 安装前校验文件完整性（SHA-256）

对于从 GitHub Releases 下载的 Windows `.exe` / `.zip`、macOS `.dmg` 或 Linux `.deb` / `.rpm` / `.AppImage` 安装包，如果官方发布页提供了 `sha256sums.txt` 或在 Release 正文附带了校验哈希，建议在本地计算并比对后再双击运行：

```powershell
# Windows PowerShell 计算本地安装包 SHA-256 哈希
Get-FileHash -Path ".\Clash.Verge_2.5.10_x64-setup.exe" -Algorithm SHA256
```

```bash
# macOS / Linux 终端计算本地安装包 SHA-256 哈希
shasum -a 256 ./Clash.Verge_2.5.10_aarch64.dmg
# Linux 常见发行版亦可使用 sha256sum
sha256sum ./v2rayA_linux_x64.deb
```

比对输出的 64 位十六进制字符串与官方 Releases 页面记录完全一致，即可确认安装包在下载传输过程中未被篡改或损坏。更详细的系统级校验与防仿冒核对清单，可查阅 [官方软件来源核验与防仿冒指南](/download/)。

## 8. 代理客户端与机场服务的边界：授权、计费与合规声明

理清「软件客户端」与「节点服务（机场）」之间的职责和付费边界，能够避免用户在购买或排障时产生误解：

1. **免费开源软件不含任何节点**：Clash Verge Rev、v2rayN、FlClash、Hiddify、v2rayNG、OpenClash 等遵循 GPL-3.0、AGPL-3.0 或 MIT 协议的软件，其核心代码完全公开且免费使用。作者只提供网络协议客户端与图形界面，不运营任何境外服务器，也不对任何机场订阅的可用性负责。
2. **商业闭源软件的授权费独立于机场套餐**：以 iOS / macOS 为代表的商业客户端（Shadowrocket、Stash、Quantumult X、Surge 5、Surge Mac 等），其一次性买断或订阅授权费用完全归软件开发者及 App Store 平台所有。购买软件后，软件本身依然是「空壳」，您仍然需要自建合规节点或向具备资质的服务商订阅兼容节点。同理，购买了某个机场套餐，也不意味着机场会免费替您支付 App Store 软件授权费（除非该服务商自研了专属免费客户端）。
3. **切勿使用来历不明的「共享 Apple ID」**：为了省去几美元的 App Store 软件购买费用而登录网上公开传播的陌生共享账号，极易导致设备被远程锁定（开启丢失模式勒索）或 iCloud 同步数据泄露。请通过正规渠道注册自有外区账户并使用礼品卡或合规支付方式独立购买软件授权。
4. **先排障再更换软件与服务**：网络无法访问时，常见原因依次是「本机系统时间误差过大导致 TLS 握手失败」「旧客户端系统代理端口残留」「防火墙拦截虚拟网卡」「订阅格式与内核不匹配」以及「节点或本地宽带临时波动」。盲目卸载重装或连续购买多个机场并不能解决本地配置冲突，建议先进入 [网络软件故障诊断与恢复中心](/diagnostics/) 按症状逐项排查。

## 9. 2027 年全平台软件选型五步决策法与迁移清单

在实际部署或为家人朋友配置代理客户端时，建议严格按照以下五步顺序推进：

1. **确认设备平台与 CPU 指令集**：使用本页第 1 节平台专题或 [设备架构选择器](/download/) 确定准确的架构后缀（Windows 区分 `x64` 与 `ARM64`；macOS 区分 `arm64` 与 `x86_64`；Android 常规选择 `arm64-v8a`；Linux 区分 `amd64` 与 `aarch64` 以及 `.deb` / `.rpm` / `.AppImage` 包形态）。
2. **核对上游订阅格式与协议需求**：登录您的机场后台或查看自建面板输出，明确手里拿到的究竟是 `Clash YAML`、`sing-box JSON` 还是 `Base64 URI` 链接，以及是否用到了 `VLESS REALITY`、`Hysteria 2` 或 `TUIC` 等较新协议。通过 [五层客户端与机场订阅兼容性查询](/compatibility/) 验证软件与订阅是否匹配。
3. **优先选择持续维护的现代核心**：避免使用已停止更新的旧版 Clash for Windows、ClashX（原版）或已归档的 NekoBox 原仓库构建；优先在 Clash Verge Rev、v2rayN、FlClash、Hiddify、Karing、Shadowrocket、Stash、OpenClash、Nikki 等持续更新的产品中挑选。
4. **按需启用系统代理或 TUN 模式**：日常仅浏览网页与桌面浏览器访问时，优先使用轻量级的「系统代理（System Proxy）」；只有当命令行终端、Docker、游戏客户端或桌面 UWP/Electron 应用无法走代理时，再开启需要管理员权限的「TUN 虚拟网卡（服务模式）」。
5. **留存配置备份与断网回滚方案**：升级大版本或从旧客户端迁移前，先导出本地配置、覆写脚本与节点订阅链接，并牢记各自系统的代理重置入口，确保软件异常退出后能快速恢复正常国内上网。

### 订阅生态与传输协议选型速查矩阵

在筛选具体客户端之前，先对照服务商或自建节点所使用的核心协议与客户端兼容情况，可以避免反复试错：

| 核心传输协议 | 技术特点与适用网络环境 | 主力支持该协议的桌面端 | 主力支持该协议的移动端 / 路由端 |
|---|---|---|---|
| **VLESS + REALITY** | 无需自备域名证书，借助真实第三方网站指纹抗主动探测 | v2rayN、Clash Verge Rev、FlClash、Hiddify、Karing | v2rayNG、CMFA、Shadowrocket、Stash、Streisand、OpenClash、PassWall2 |
| **Hysteria 2** | 基于 UDP QUIC 的拥塞控制优化协议，适合跨海高丢包宽带 | Clash Verge Rev、FlClash、v2rayN、Hiddify、Karing、Surge Mac | CMFA、Shadowrocket、Stash、Surge 5、Streisand、OpenClash、Nikki |
| **TUIC** | 基于 QUIC 的低握手开销多路复用协议，延迟表现平稳 | Clash Verge Rev、FlClash、v2rayN、Hiddify、Karing、Surge Mac | CMFA、Shadowrocket、Stash、Surge 5、OpenClash、Nikki、HomeProxy |
| **Trojan / VMess / Shadowsocks** | 部署最普及的经典加密代理协议，全平台兼容度极高 | 全部现代桌面客户端均支持 | 全部主流移动端与 OpenWrt 插件（Potatso 需按商店新版核对） |
| **WireGuard** | 操作系统内核级轻量 VPN 隧道协议，适合组网与特定节点 | Clash Verge Rev、Hiddify、Karing、Surge Mac、SFM | v2rayNG、Shadowrocket、Stash、Surge 5、Streisand、SFA / SFI |

### 六大高频选型与使用误区自查表

在日常协助用户排查问题的过程中，以下六类认知偏差占比最高：

| 常见误区表现 | 真实技术原因 | 正确处理方式 |
|---|---|---|
| 下载开源客户端后直接找内置「免费节点开关」 | 全部 28 款代理客户端均为纯本地网络调度工具，不含服务器资源 | 自行搭建合规服务器节点，或向服务商订阅并在客户端导入配置文件 |
| 在搜索引擎第一条广告位下载「中文官网版客户端」 | 开源项目极少购买搜索引擎竞价广告，广告位常见捆绑或篡改包 | 严格核对本库第 3 节官方 GitHub 仓库或 App Store 唯一编号并校验 SHA-256 |
| 把 Base64 节点订阅链接直接当成 Clash YAML 导入 | 两类订阅的数据结构与字段规范完全不同，无法直接互认 | 优先在机场后台切换为对应客户端专用格式，或改用兼容多格式的客户端 |
| 只打开了系统代理，却抱怨命令行或游戏不走代理 | 系统代理仅修改浏览器的本地代理接口，不会接管底层全部进程 | 按需启用具备管理员或系统扩展权限的虚拟网卡模式，或配置终端环境变量 |
| 从第三方渠道安装旧版停更客户端以求「稳定」 | 旧版软件缺少新协议支持且存在历史安全漏洞与系统兼容性隐患 | 迁移至基于 Mihomo、sing-box 或 Xray-core 持续更新的现代客户端 |
| 遇到断网立刻反复重装系统或更换多家机场 | 常见诱因是系统代理开关残留、系统时间偏差或本地端口占用冲突 | 先按各平台回滚命令清理系统代理状态，再结合故障诊断中心逐项定位 |

需要进一步深入排查或对比方案，可参考以下配套专题：
- 各平台深度实战手册：[Windows 实战手册](/software/windows/) | [macOS 实战手册](/software/macos/) | [Linux 实战手册](/software/linux/) | [Android 实战手册](/software/android/) | [iOS 实战手册](/software/ios/) | [OpenWrt 实战手册](/software/openwrt/)
- 配置与排障进阶：[客户端图文部署教程](/guides/) | [系统代理与 TUN 冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) | [退出软件后断网恢复指南](/diagnostics/post-exit-network-recovery/)
- 服务商兼容对照：[支持常见订阅的机场推荐总榜](/recommend/)

## 常见问题解答

### 免费开源的代理客户端自带免费翻墙节点吗？
不自带。Clash Verge Rev、v2rayN、v2rayNG、FlClash、Hiddify、OpenClash 等软件本身只负责规则调度和加密通信协议，不含任何境外带宽节点。用户需要配合自建合法节点或向服务商订阅节点后才能连接外部网络。

### 为什么不同平台上的客户端不能混用同一个安装包？
操作系统内核与处理器指令集（如 Windows PE 可执行文件、macOS DMG、Android APK、iOS IPA）完全不同；即便同为 Windows 或 macOS，x64 与 ARM64 二进制指令也不兼容。请使用本页各平台专题或 [设备架构选择器](/download/) 确认包名后缀。

### 购买机场套餐后还需要在苹果 App Store 付费买软件吗？
通常需要。如果您在 iPhone 或 iPad 上使用 Shadowrocket、Stash、Quantumult X 或 Surge 等第三方商业软件，软件授权费归 App Store 开发者所有，与机场套餐彼此独立（除非服务商单独提供自研免费 App）。如果希望使用免费方案，也可核对服务商是否支持 SFI（sing-box for iOS）或 Hiddify 等免费客户端。

### 为什么把机场订阅链接导入客户端后提示「解析失败」或节点列表为空？
最常见的原因是订阅格式与客户端内核不匹配，例如将 Base64 编码的 URI 节点订阅直接导入仅接受 Clash YAML 的客户端，或反过来将 YAML 文件导入仅解析节点列表的软件。此外，部分机场后端会根据请求头 `User-Agent` 返回不同格式，也可在 [兼容性查询工具](/compatibility/) 核对格式对应关系。

### 旧版 Clash for Windows 还能继续使用吗？
不建议继续使用。原版 Clash 内核与 Clash for Windows 客户端已停止维护且不再获得安全补丁及新协议（如 `VLESS REALITY`、`Hysteria 2`）支持，旧版在部分环境下还曾暴露过配置安全隐患。建议迁移至基于 Mihomo 内核持续更新的 Clash Verge Rev、FlClash 或 Clash Party。

### 同为 Mihomo 内核的 Clash Verge Rev、FlClash 和 Clash Party 该怎么选？
三者底层代理核心均为 Mihomo，核心协议与 Clash YAML 兼容能力高度接近。其中 Clash Verge Rev 基于 Tauri 架构、内存占用较轻且规则覆写功能成熟；FlClash 基于 Flutter 开发，适合希望在 Windows、macOS、Linux 与 Android 上获得完全一致界面的用户；Clash Party（原 Mihomo Party）提供了友好的图形化内核参数与覆写配置界面。

### 为什么同一条节点在 v2rayN 里换个核心就无法连接？
v2rayN 同时支持调用 Xray-core、sing-box 与 Mihomo 等多个独立内核。不同内核对传输层参数（如 `XTLS Vision`、`REALITY shortId`、WebSocket 路径或 TLS 指纹）的支持与校验严格度存在差异，切换核心时必须同步确认节点协议是否被目标核心当前版本原生支持。

### 怎么判断下载到的安装包是不是官方正版、有没有被篡改？
请严格从第 3 节总览表列出的官方 GitHub 仓库 Releases 页面或 App Store 对应产品 ID 页面下载，切勿通过搜索引擎广告链接或网盘压缩包获取。对于 GitHub 分发的桌面包，可在本地使用 `Get-FileHash`（Windows）或 `shasum -a 256`（macOS / Linux）计算文件哈希并与官方发布页的校验和比对一致。

### 开启代理软件后浏览器可以打开网页，但终端命令行或游戏仍然直连怎么办？
这是典型的「仅开启了系统代理、未开启 TUN 模式」的表现。系统代理只会在操作系统网络设置中写入 HTTP/SOCKS 本地端口，浏览器和遵循系统代理的应用会主动走该端口，而 Git、Python、Docker 或部分桌面/游戏进程会忽略系统代理设置。此时需在客户端内开启虚拟网卡（TUN / Service Mode）或单独配置命令行代理环境变量。

### 为什么在 iOS 上买完 Shadowrocket 或 Stash 后，还是连不上外部网络？
因为 App Store 购买的软件只是本地网络工具，本身不含任何节点或服务器带宽。安装好软件后，您必须将合法自建的节点链接或机场后台提供的订阅 URL 导入客户端、更新节点列表并点击连接开关，系统状态栏出现「VPN」图标且规则生效后才能正常访问外部网络。

### 同一条节点在电脑端正常使用，为什么手机端或路由器插件上却无法加载？
常见原因包括：手机端客户端版本过旧尚不支持服务端新协议（如 VLESS REALITY 或 Hysteria 2）；机场套餐限制了同时在线的设备数量（IP 超限导致后连设备被踢出）；或者路由器固件防火墙架构（如旧版 `iptables` 与新版 `nftables`）与所选插件（例如要求 OpenWrt 24.10+ 的 Nikki）不兼容。建议先核对设备端软件版本，再到 [兼容性查询工具](/compatibility/) 逐层排查。

### 多台设备之间如何安全同步代理配置文件与自定义分流规则？
不要直接把整个客户端运行缓存目录放进网盘实时同步，否则锁文件与数据库冲突极易导致配置损坏。最稳妥的做法是在支持的客户端（如 Clash Verge Rev、Clash Party 等）中使用 WebDAV 仅同步订阅列表与覆写脚本，或者将静态导出的配置文件与订阅链接保存在加密密码管理器中按需导入。
