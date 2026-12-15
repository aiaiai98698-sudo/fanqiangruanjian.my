---
title: "代理软件安装与配置教程中心"
shortTitle: "使用教程"
description: "汇集 Clash Verge Rev、v2rayN、Shadowrocket、FlClash、OpenWrt 客户端的安装步骤、系统代理与 TUN 模式区别、配置备份及卸载恢复指南。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 代理软件安装与配置教程中心

<div class="ss-answer-box">
<strong>教程编写标准：</strong>本站每篇操作教程均严格标明适用平台、操作前置条件、官方来源入口与退出回滚方式；绝不指导无依据关闭操作系统安全防护或运行不明远程脚本。无论您使用 Windows、macOS、iOS、Android、Linux 还是 OpenWrt 路由器，均应先完成软件来源核验与配置备份，再依次推进安装、订阅导入与分流测试。
</div>

代理软件本身只是本地网络调度工具，并不自带境外服务器或传输带宽。在实际部署时，您需要同时理清「图形客户端（Client）— 底层代理内核（Core）— 订阅配置文件（Profile）— 网络接管模式（System Proxy / TUN）」这四层结构。教程中心将站内 10 篇实操指南按场景、操作系统与技术深度重新编排，帮助不同背景的用户在零试错成本的前提下完成稳定部署，并在异常发生时随时安全回滚至原始直连网络。对于初次接触网络代理工具的读者而言，花五分钟看懂各层分工，往往能省去后续数小时的盲目重装与断网排查时间。

## 全部 10 篇核心操作教程索引

下表汇总了本站教程体系中的全部 10 篇核心文档。每篇文档均包含前置环境检查、分步操作清单与异常回滚方案，建议在开始动手前先根据自己的设备组合锁定对应入口，并提前将恢复指南加入浏览器书签。

| 教程专题 | 适用平台 | 核心内容摘要 | 预计耗时 | 阅读链接 |
|---|---|---|---|---|
| Clash Verge Rev 上手 | Windows / macOS / Linux | 详细拆解 Clash Verge Rev 的官方 GitHub 安装包核对、WebView2 运行时确认、订阅链接导入、Mihomo 内核切换及规则模式基础操作。 | 15 分钟 | [阅读教程](/guides/clash-verge-rev-setup/) |
| 系统代理与 TUN 区别 | Windows / macOS | 深入对比代理客户端中的「系统代理模式」与「TUN 虚拟网卡模式」工作层级、命令行/AI IDE 接管效果、Fake-IP 解析机制与服务权限条件。 | 20 分钟 | [阅读教程](/guides/clash-verge-rev-system-proxy-tun/) |
| v2rayN 上手指南 | Windows / macOS / Linux | 解析开源客户端 v2rayN 在三大桌面平台的官方版本核对、Xray 与 sing-box/Mihomo 多核心差异、Base64 订阅导入及路由分流配置。 | 15 分钟 | [阅读教程](/guides/v2rayn-setup/) |
| Shadowrocket 指南 | iOS / iPadOS | 全面梳理 iPhone / iPad 上 Shadowrocket 的正规 App Store 购买前提、订阅格式适配、全局路由模式选择、按地区节点分流及排查要点，不涉及任何共享账号。 | 15 分钟 | [阅读教程](/guides/shadowrocket-setup/) |
| FlClash 跨平台指南 | Windows / macOS / Linux / Android | 介绍开源跨平台客户端 FlClash 在桌面端与移动端间的配置同步、Mihomo 内核运行特性、WebDAV 备份及 Android 端后台保活省电设置。 | 15 分钟 | [阅读教程](/guides/flclash-multiplatform/) |
| OpenWrt 安装条件 | OpenWrt | 讲解路由器部署代理插件前如何排查 CPU 架构、可用 Flash 与内存空间、firewall4 与 iptables 兼容性，以及防止路由器失联的备份方法。 | 25 分钟 | [阅读教程](/guides/openwrt-client-requirements/) |
| 备份升级与卸载恢复 | 全平台通用 | 解决「升级客户端后订阅全消失」「直接卸载代理软件导致电脑彻底断网」两大高频痛点，提供各系统命令行与图形界面安全还原步骤。 | 10 分钟 | [阅读教程](/guides/backup-upgrade-uninstall-recovery/) |
| 软件来源核验 | 全平台通用 | 手把手教学辨别 GitHub 真假仓库、检查发布者历史、比对 SHA-256 哈希与数字签名，避开搜索引擎广告仿冒木马陷阱。 | 10 分钟 | [阅读教程](/guides/software-source-verification/) |
| 免费软件与付费服务区别 | 全平台通用 | 澄清「免费软件 ≠ 免费流量」与「买机场 ≠ 买客户端」两大新手误区，帮助理性评估开源客户端、免费 VPN 与商业机场成本。 | 10 分钟 | [阅读教程](/guides/free-client-vs-paid-service/) |
| 内核技术演进关系 | 全平台通用 | 用通俗语言梳理原版 Clash 归档后，Mihomo（Clash.Meta）、sing-box 与 Xray-core 如何承接现代桌面、移动端与路由器客户端生态。 | 12 分钟 | [阅读教程](/guides/clash-mihomo-singbox-architecture/) |

## 按使用人群划分的学习路线图

不同用户在网络知识储备、日常软件栈与设备数量上差异巨大。若按同一套路线硬套，新手容易在防火墙和覆写脚本里迷失，而开发者则可能因为未开 TUN 模式导致终端命令全部超时。请根据您的真实使用场景选择以下三条路径之一依次推进，切忌同时混用多篇不相关教程的参数。

### 路线一：零基础单机日常办公与海外查询用户

这类用户通常拥有一台 Windows 笔记本或 MacBook，外加一部 iPhone 或 Android 手机，主要需求是稳定访问海外网页、学术检索、流媒体视频或基础 AI 网页端，不希望研究复杂的 YAML 编程语法，更看重开机省心与随时可以退回普通直连上网。

1. **建立工具与服务分离认知**：先阅读 [免费软件与付费服务区别](/guides/free-client-vs-paid-service/)，明确开源客户端免费而网络传输节点需自备或购买合规订阅服务，避免在搜索引擎误下载捆绑恶意广告或挖矿脚本的所谓「一键免费翻墙软件」。
2. **安全获取正版客户端**：对照 [软件来源核验](/guides/software-source-verification/) 确认官方仓库发布者与文件校验值，Windows 和 macOS 桌面端优先选择 [Clash Verge Rev 上手教程](/guides/clash-verge-rev-setup/)，iOS 端阅读 [Shadowrocket 使用知识](/guides/shadowrocket-setup/)，Android 端可结合 [FlClash 跨平台指南](/guides/flclash-multiplatform/) 完成移动端部署。
3. **只开启规则模式与系统代理**：日常浏览网页时优先使用「规则模式（Rule）」配合「系统代理（System Proxy）」，既能自动让国内常用网站与银行客户端直连，又能避免网游加速器或企业内网软件被强行接管，同时无需处理复杂的虚拟网卡服务权限。
4. **提前收藏恢复手册**：在电脑正式安装前，花三分钟了解 [备份升级与卸载恢复](/guides/backup-upgrade-uninstall-recovery/) 中的五步安全退出顺序，确保未来切换客户端版本或临时停用软件时不会在系统网络设置里留下断网残留。

### 路线二：多设备开发者、AI IDE 与终端高频用户

开发者与科研人员不仅需要浏览器通畅，还频繁使用终端内的 `git`、`curl`、`npm`、`pip`、`cargo`、`brew`、`docker pull`，以及 Cursor、Claude Code、Codex CLI、Antigravity 等 AI 编程辅助工具。常规系统代理对大量命令行工具、语言包管理器和底层 Go/Rust 编译程序均不生效，容易出现「网页能开但命令行全红」的尴尬情况。

1. **理清现代内核与协议兼容性**：先阅读 [内核技术演进关系](/guides/clash-mihomo-singbox-architecture/)，了解当前主流机场订阅所采用的 VLESS Reality、Hysteria 2 或 Trojan 协议在 Mihomo、sing-box 与 Xray-core 上的实际支持差异。如果您偏向多核心调度与直接管理 Base64/JSON 节点，可同步参考 [v2rayN 上手指南](/guides/v2rayn-setup/)。
2. **部署桌面客户端并切换到 TUN 模式**：在完成 [Clash Verge Rev 上手教程](/guides/clash-verge-rev-setup/) 后，立刻进阶阅读 [系统代理与 TUN 模式区别](/guides/clash-verge-rev-system-proxy-tun/)，按操作系统规范安装 Windows Service Mode（服务模式）或授权 macOS 网络扩展权限，启用 TUN 虚拟网卡从网络层接管全部终端与开发工具流量。
3. **配置覆写脚本与局域网绕过**：通过 YAML 覆写（Merge 与 JavaScript Script）为公司内网域名、`localhost`、Docker 网桥网段、NAS 存储以及本地开发测试端口补充直连规则，同时合理区分 Fake-IP 与 Redir-Host 对容器镜像拉取、SSH 登录和企业内网域名解析的影响。
4. **跨设备保持地区与节点策略统一**：在笔记本、台式机与 Android 备机之间，可通过 [FlClash 跨平台指南](/guides/flclash-multiplatform/) 或统一 Clash YAML 订阅实现策略组行为一致，避免某台设备因自动测速跳到不支持地区的节点而触发 AI 账号或支付风控。

### 路线三：OpenWrt 家庭软路由与全屋多终端接入用户

如果家中设备包括智能电视（Apple TV、Android TV）、游戏主机（PS5、Xbox、Switch）或大量不支持安装独立代理客户端的物联网设备，在网关层部署透明代理比逐台安装软件更高效，但容错率也是所有方案中最低的——一次错误的防火墙或 DNS 配置就可能导致全屋设备同时失联。

1. **硬件与固件硬指标核查**：动手前必须精读 [OpenWrt 安装条件](/guides/openwrt-client-requirements/)，在路由器 SSH 终端逐项核对 CPU 指令集架构、Overlay 剩余可写空间、Linux 内核版本以及防火墙架构（OpenWrt 22.03 及以上默认基于 `nftables` 的 `firewall4`，老旧固件为 `iptables`）。
2. **匹配内核与插件生态**：在 [内核技术演进关系](/guides/clash-mihomo-singbox-architecture/) 与 [软件档案库](/software/) 中对比 OpenClash（Mihomo）、Nikki（专为 OpenWrt 24.10 及以上 firewall4 优化的 Mihomo 插件）、PassWall2（Xray/sing-box）及 HomeProxy（ImmortalWrt 原生 sing-box 插件），切忌在内存小于 256MB 的老旧硬路由上硬塞全量 GeoSite 规则库。
3. **实施网关旁路与灾备回滚**：家庭初学部署优先采用旁路由（Bypass Gateway）模式验证稳定性，这样即便代理插件崩溃，家里其它不指向旁路由网关的设备仍能通过主路由正常上网；动手安装或升级插件前务必完整导出 `/etc/config` 备份，并熟练掌握 [备份升级与卸载恢复](/guides/backup-upgrade-uninstall-recovery/) 的应急思路。

## 选型决策：六大平台应该优先选哪款客户端？

面对 GitHub 与各大应用商店里琳琅满目的代理软件，新手最容易陷入「别人推荐什么就装什么，结果订阅格式对不上」的窘境。选择客户端的首要原则不是盲目追求界面花哨，而是看「是否仍在活跃维护」「是否匹配服务商提供的订阅格式」以及「是否贴合本机操作习惯」。

| 目标平台 | 首选稳妥方案 | 进阶 / 替代开源方案 | 选型核心考量与避坑提示 |
|---|---|---|---|
| Windows | Clash Verge Rev | v2rayN、FlClash、Clash Party | 订阅为 Clash YAML 首选 Clash Verge Rev；若只拿到 Base64 节点且习惯自由切换 Xray/sing-box 内核，可选 v2rayN |
| macOS | Clash Verge Rev | FlClash、Clash Party、SFM、Surge Mac | 务必严格区分 Apple Silicon（`aarch64`）与 Intel（`x64`）芯片版本；开源工具首次打开按规范在系统「隐私与安全性」放行 |
| iOS / iPadOS | Shadowrocket（小火箭） | Stash、Quantumult X、Surge 5、SFI | 仅支持通过本人合规非大陆区 App Store 购买或下载；Clash 规则重度用户可考虑 Stash，极简多协议需求可选 Shadowrocket |
| Android | FlClash / CMFA | v2rayNG、Karing、Clash Mi | 建议优先选用仍在持续维护的 FlClash 或 Clash Meta for Android；**避免继续首选已于 2026-11-21 归档的 NekoBox 原项目** |
| Linux 桌面 / 无头主机 | Clash Verge Rev（桌面） / v2rayA（Web UI） | v2rayN、FlClash、sing-box 核心 | 带图形桌面环境选 Clash Verge Rev 或 FlClash；纯命令行服务器或软路由旁机选带 Web 控制台的 v2rayA 或原生 sing-box |
| OpenWrt 软路由 | OpenClash / Nikki / PassWall2 | HomeProxy（ImmortalWrt） | 先看固件是 `firewall4` 还是 `firewall3`，再看剩余 Flash 空间；OpenWrt 24.10+ 新环境推荐 Nikki 或 PassWall2 |

## 全平台安装前核查清单（六大操作系统）

绝大多数「软件打不开」「提示架构不匹配」「订阅无法更新」问题，根源都发生在下载和安装前的准备阶段。以下针对六大常见操作系统整理了标准化的核查参数与终端验证命令，建议在点击下载按钮前先花一分钟对照核对。

| 操作系统 | 核心架构区分方式 | 最小运行环境与权限要求 | 首要安全核查动作 | 典型安装陷阱 |
|---|---|---|---|---|
| Windows 10 / 11 | 区分 `x64`（绝大多数 Intel/AMD 电脑）与 `arm64`（骁龙本） | 需具备 Microsoft Edge WebView2 运行时；开启 TUN 需管理员权限安装 Service Mode | 使用 PowerShell `Get-FileHash` 核对官方 Release 提供的 SHA-256 摘要 | 下载成 `arm64` 包导致无法运行；精简版系统缺失 WebView2 导致窗口白屏 |
| macOS | 区分 Apple Silicon（M1–M4 为 `aarch64` / `arm64`）与 Intel（`x64` / `x86_64`） | 建议 macOS 11 及以上；TUN 模式需授权系统网络扩展权限 | 通过终端 `shasum -a 256` 校验 DMG；仅在系统「隐私与安全性」逐次放行受信任程序 | M 系列芯片误装 Intel 版本靠 Rosetta 转译导致高耗电；盲目关闭系统 SIP 防护 |
| iOS / iPadOS | 统一为 Apple ARM64 | 需拥有本人合法控制的非大陆区 Apple ID 及合规付款方式 | 核对 App Store 开发者名称与页面 ID（如 Shadowrocket 为 `id932747118`） | 搜索误下载名称相似的高价山寨应用；使用来历不明共享账号导致设备锁死 |
| Android | 主流机型均为 `arm64-v8a`；老旧低端设备或电视盒可能为 `armeabi-v7a` | Android 5.0+（建议 Android 10+）；启用代理需授权系统 `VpnService` | 核对官方 GitHub Releases 签名包，警惕 Google Play 上非原作者控制的同名归档项目 | 一次下载通用包体过大，或误装不匹配的 `x86` 包闪退；后台被省电策略杀掉 |
| Linux 桌面/服务器 | 常见 `x86_64`（`amd64`）与 `aarch64`（`arm64`） | 桌面端依赖 `libwebkit2gtk` 等基础库；TUN 需 `CAP_NET_ADMIN` 或 root 服务 | 优先选用发行版仓库、`.deb`/`.rpm` 官方包或核验过哈希的 AppImage | 无桌面环境服务器强行启动 GUI 客户端；同时运行 Docker 与全局 TUN 引起回环 |
| OpenWrt / 软路由 | 须精确匹配 `x86_64`、`aarch64_cortex-a53`、`mipsel_24kc` 等精确目标 | 建议剩余 Overlay 空间不少于 32 MB（含内核与 Geo 数据库）；明确 `fw4` 或 `fw3` | 仅从官方插件库与 GitHub Releases 获取 `.ipk`/`.apk`；刷入前备份 `/etc/config` | 空间写满导致配置无法保存甚至变砖；在 OpenWrt 23.05 强行安装要求 24.10+ 的插件 |

在桌面端或路由器准备安装之前，您可以直接复制以下只读检查命令快速确认本地系统与 CPU 架构，并用标准工具计算下载安装包的 SHA-256 哈希值以比对官方发布页摘要：

```powershell
# Windows PowerShell：检查 CPU 架构与确认安装包 SHA-256 哈希
$env:PROCESSOR_ARCHITECTURE
Get-FileHash -Path "$env:USERPROFILE\Downloads\Clash.Verge_*.exe" -Algorithm SHA256
```

```zsh
# macOS / Linux 终端：检查芯片架构与验证下载文件 SHA-256 哈希
uname -m
shasum -a 256 ~/Downloads/*.dmg
```

```sh
# OpenWrt SSH 终端：核对固件版本、CPU 架构、剩余空间与防火墙类型
cat /etc/openwrt_release
opkg print-architecture
df -h /overlay
command -v fw4 && echo "nftables (firewall4)" || echo "iptables (firewall3)"
```

## 开源客户端最新核验版本与官方来源速查

搜索引擎广告与第三方网盘常充斥着版本号被篡改、捆绑木马或早已停止维护的僵尸项目。在动手阅读具体客户端教程之前，您可以先行对照本站依据官方项目主页与 GitHub Releases 核验的客户端档案速查表（核验基准日期为 2026-12-14）。对于未在 GitHub 发布独立二进制包或版本随苹果商店地区动态更新的应用，表中统一标注为「以官方页为准」，绝不臆测版本数字。

| 客户端名称 | 适用平台 | 底层核心 | 官方核心来源 | 核验版本（发布日期） | 适配订阅格式 |
|---|---|---|---|---|---|
| Clash Verge Rev | Windows / macOS / Linux | Mihomo (Clash Meta) | `github.com/clash-verge-rev/clash-verge-rev` | `v2.5.10`（2026-11-03） | Clash / Mihomo YAML |
| v2rayN | Windows / macOS / Linux | Xray-core / sing-box / Mihomo | `github.com/2dust/v2rayN` | `7.25.6`（2026-10-11） | Base64 / SIP008 / sing-box JSON |
| FlClash | Windows / macOS / Android / Linux | Mihomo (Clash Meta) | `github.com/concord-net/FlClash` | `v0.9.5`（2026-11-26） | Clash / Mihomo YAML |
| Clash Nyanpasu | Windows / macOS / Linux | Mihomo / Clash Rust | `github.com/LibNyanpasu/clash-nyanpasu` | `v2.0.1`（2026-10-31） | Clash / Mihomo YAML |
| Clash Party（原 Mihomo Party） | Windows / macOS / Linux | Mihomo (Clash Meta) | `github.com/mihomo-party-org/clash-party` | `v2.0.5`（2026-11-20） | Clash / Mihomo YAML |
| Hiddify | Windows / macOS / Android / iOS / Linux | sing-box | `github.com/hiddify/hiddify-app` | `v5.9.15`（2026-11-19） | sing-box / Clash / Base64 |
| Karing | Windows / macOS / Android / iOS / Linux | sing-box | `github.com/KaringX/karing` | `v1.2.28.3100`（2026-12-13） | Clash / sing-box / Base64 |
| Clash Mi | Windows / macOS / Android / iOS / Linux | Mihomo (Clash Meta) | `github.com/KaringX/clashmi` | `v1.0.34.2003`（2026-12-07） | Clash / Mihomo YAML |
| v2rayNG | Android | Xray-core | `github.com/2dust/v2rayNG` | `2.3.15`（2026-11-01） | Base64 / URI 节点链接 |
| Clash Meta for Android | Android | Mihomo (Clash Meta) | `github.com/MetaCubeX/ClashMetaForAndroid` | `v2.11.38`（2026-12-12） | Clash / Mihomo YAML |
| Shadowrocket | iOS / iPadOS | 自研引擎 | App Store 官方页面（`id932747118`） | 以官方页为准 | Base64 / SIP008 / Clash |
| Stash | iOS / iPadOS / tvOS / macOS | 自研兼容 Clash 内核 | App Store 官方页面（`id1596063349`） | 以官方页为准 | Clash YAML / Stash Override |
| Surge 5 | iOS / iPadOS | Surge 引擎 | App Store 官方页面（`id1442620678`） | 以官方页为准 | Surge 托管配置 |
| OpenClash | OpenWrt | Mihomo (Clash Meta) | `github.com/vernesong/OpenClash` | `v0.48.002`（2026-10-12） | Clash / Mihomo YAML |
| PassWall2 | OpenWrt | sing-box / Xray-core | `github.com/Openwrt-Passwall/openwrt-passwall2` | `26.12.1-1`（2026-12-01） | Base64 / sing-box |
| Nikki | OpenWrt (24.10+ / fw4) | Mihomo (Clash Meta) | `github.com/nikkinikki-org/OpenWrt-nikki` | `v1.27.0`（2026-12-12） | Clash / Mihomo YAML |
| HomeProxy | OpenWrt / ImmortalWrt | sing-box | `github.com/immortalwrt/homeproxy` | 以官方仓库发行页为准 | sing-box JSON / Base64 |

特别提醒：原 Android 端项目 `MatsuriDayo/NekoBoxForAndroid` 已于 2026-11-21 归档（最终核验版本 `1.4.2`，2026-02-09 发布），且公开资料记录其 Google Play 同名应用存在被第三方控制的安全警示，不再建议新手将其作为首选客户端；此外，原 `chen08209/FlClash` 仓库已迁移跳转至 `concord-net/FlClash`，原 Mihomo Party 已更名为 Clash Party，阅读旧版网络博客时务必注意仓库迁移与更名信息，避免从第三方仿冒仓库下载。完整版本台账可在 [软件版本发布档案](/releases/) 随时复核。

## 新手必懂的代理架构与核心概念词典

读懂教程的前提是区分七个经常被混淆的底层概念。理解这些概念后，遇到「导入报错」「部分软件连不上」「流量扣得特别快」时，您就能直接判断问题出在哪一层，而不是盲目卸载重装。

### 客户端（GUI）与代理内核（Core）

图形客户端（如 Clash Verge Rev、v2rayN）负责提供可视界面、管理订阅链接、写入系统代理开关和开关 TUN 网卡；真正执行加密打包、TCP/UDP 转发和域名分流规则匹配的，是藏在客户端背后的命令行内核（如 Mihomo、sing-box、Xray-core）。同一份客户端软件升级往往包含界面体验修正，而更新内置内核才会新增对 Hysteria 2、VLESS Reality 或 AnyTLS 等新型传输协议的支持。

### 订阅格式（Base64、Clash YAML、sing-box JSON）

订阅链接本质上是一个返回特定文本格式的 HTTPS URL。**Base64 / URI 订阅**只包含加密后的服务器节点列表（如 `vless://`、`ss://`），本身不含精细的分流规则，主要供 v2rayN、v2rayNG 等工具导入后由客户端套用本地规则；**Clash YAML 订阅**则同时包含节点列表（`proxies`）、策略组（`proxy-groups`）和分流规则（`rules`），适合 Clash Verge Rev、FlClash、OpenClash 与 Nikki 直接加载；**sing-box JSON** 是新一代统一配置格式，由 Hiddify、Karing、HomeProxy 原生解析。如果服务商只提供 Clash 链接而您使用纯 Xray 客户端，切勿随意丢给未知在线转换网站，以免泄露带有认证 Token 的订阅链接。

### 传输协议（Shadowsocks、VMess、VLESS、Trojan、Hysteria 2）

不同协议决定了数据包在跨境链路上的加密与伪装形态。Shadowsocks 轻量普及、路由器开销最低；VMess 依赖本地与服务器时间误差不超过 90 秒；Trojan 与 VLESS Reality 通过贴近标准 HTTPS TLS 握手特征提升稳定性；而 Hysteria 2 与 TUIC 基于 QUIC（UDP）拥塞控制，在跨洋高丢包弱网下吞吐表现突出，但容易受到部分企业 Wi-Fi 或校园网对 UDP 限速的影响。

### 系统代理（System Proxy）与 TUN 虚拟网卡

开启「系统代理」时，软件只是向 Windows 注册表或 macOS 网络偏好设置写入一个本地监听地址（例如 `127.0.0.1:7897`），浏览器与遵守系统设定的应用会主动把请求发过去；而「TUN 模式」会在内核层创建一张虚拟网卡，把所有符合路由表规则的 IP 数据包直接拦截进代理内核。前者轻量无需管理员权限，但无法接管命令行与多数直连应用；后者能实现全局终端与 AI IDE 接管，但需要高权限且不能与其它 VPN 共存。

### 规则（Rule）、全局（Global）与直连（Direct）

「规则模式」依据 GeoIP、域名清单与进程名称自动分流：访问国内银行、微信、B 站走直连，访问海外站点走代理节点；「全局模式」将几乎所有流量（除局域网保留段外）强制送往选定的海外节点，不仅会让国内网站变慢，还会白白消耗付费流量（尤其是存在 `2x`、`5x` 流量倍率的专线节点）；「直连模式」仅用于临时排错，表示客户端依然监听端口但不经任何境外节点转发。

### DNS 解析机制（Fake-IP 与 Redir-Host）

在访问一个域名时，客户端必须防止本地运营商 DNS 劫持或误判地区。**Redir-Host** 先向可信 DNS 查询真实 IP 再根据规则决定转发或直连，兼容常规局域网联调但可能因异步查询带来轻微首包延迟；**Fake-IP** 在请求发出瞬间即返回一个 `198.18.0.0/16` 保留段内的虚假 IP 给应用程序，代理内核在收到真实数据包后再反查域名并交由远端服务器解析，零本地等待且能彻底杜绝 DNS 泄露，但在关闭软件未清理缓存或结合 Docker、企业内网域名使用时需要额外排除直连后缀。

### 流量倍率（Multiplier）与落地 IP 属性

在购买商业服务或查看节点名称时经常能见到 `1x`、`0.5x`、`2x` 等标识。这代表每真实传输 1 GB 数据会从套餐额度中扣除多少流量（例如通过 `2x` 节点下载 1 GB 文件会扣除 2 GB 额度）。此外，机房 IP（Datacenter）常用于普通网页与大带宽传输，而原生 IP 或住宅 IP（ISP/Residential）在面对流媒体解锁或部分 AI 服务风控时通过率往往更高，但带宽成本也成倍增加，切忌不加区分地在全局模式下用高倍率落地节点下载大文件。

## 商业服务核验清单：在订阅机场前必须确认的四件事

很多新手按照教程配好了全部客户端参数，却发现买来的服务商根本不提供通用订阅，或者手机、电脑一同时在线就被踢下线。在决定购买任何网络服务配合开源客户端使用前，建议对照以下四条客观核验清单：

1. **确认是否支持「第三方客户端通用订阅」**：部分品牌（如一些只提供专属登录客户端的服务商）明确不提供标准 Clash YAML 或 Base64 订阅链接，这意味着您无法在 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由上配置它们。购前务必确认官网套餐说明明确标注支持您打算使用的第三方客户端格式。
2. **区分「允许同时在线设备数」与「IP 限制策略」**：有些套餐标明「不限设备数」，但在条款里限制同一时间仅允许 2 到 3 个出口 IP 并发连接；若家中既有手机开着 5G、电脑开着公司宽带、家里还挂着软路由，很容易同时触发多个 IP 并发被短暂封禁订阅。
3. **核对主力节点是否支持您需要的协议与核心**：例如如果服务商全线节点已升级为 VLESS Reality 或 Hysteria 2，而您仍在使用停更多年的老旧原版 Clash 客户端，导入后必定报错无法识别节点。配合现代 Mihomo 或 sing-box 核心客户端即可避免协议断代。
4. **评估月度真实流量消耗与节点倍率**：日常仅浏览网页与查资料通常每月 50 GB 至 100 GB 绰绰有余；若经常在全局或分流下观看 4K 流媒体、拉取大型 Docker 镜像或高频同步海外代码库，应提前通过 [站内实用工具中心](/tools/) 中的流量估算器结合节点倍率核算真实预算，切勿仅看月费单价忽视隐形倍率。

## 八大高频配置误区与高危操作避坑清单

1. **误把机场买成软件，或认为开源软件自带节点**：在 GitHub 下载完 Clash Verge Rev 或 v2rayN 后发现没有节点可以连，便四处寻找所谓的「破解版内嵌节点客户端」。开源客户端一律为空壳工具，任何在第三方下载站号称内置永久免费节点的打包程序极可能含有木马或流量劫持后门。
2. **同时运行多个代理软件、企业 VPN 或游戏加速器**：在电脑上同时开着 Clash Verge Rev 的 TUN 模式、公司 Cisco AnyConnect/WireGuard 以及某款网游加速器，会导致系统路由表和 DNS 抢占，最终表现为所有网页和终端全部超时。
3. **直接将真实订阅 URL 粘贴到第三方在线订阅转换网站**：订阅链接的 URL 路径或查询参数里往往带有您的唯一用户密码与 Token。将明文链接提交到陌生第三方 Web 转换站，等同于把账号流量额度交给他人共享甚至被后台自动扫描消耗。如需格式排查，应使用纯本地执行的 [配置结构检查器](/compatibility/) 验证脱敏片段。
4. **为了安装或开启 TUN 盲目关闭操作系统安全防护**：部分低质量教程让 Windows 用户永久关闭 Defender 实时防护，或让 macOS 用户进入恢复模式执行 `csrutil disable` 关闭 SIP 及 Gatekeeper。正规开源签名版或校验通过的客户端完全可以在开启系统安全防护的前提下正常运行。
5. **在系统时间不准的设备上强行连接 VMess 或 TLS 节点**：VMess 协议以及现代 TLS 1.3 握手强依赖客户端与服务端时间同步（通常允许误差不超过 60 至 90 秒）。双系统（Windows/Linux）切换后主板 BIOS 时区错乱导致时间偏差数小时时，换再多节点都会全部超时。
6. **未关闭系统代理或服务模式就直接强杀进程或卸载软件**：当客户端在开启「系统代理」或「TUN 服务模式」的状态下被直接卸载或强制结束任务，Windows 注册表中的 `ProxyEnable=1` 或 macOS 的 `127.0.0.1` 代理端口不会被清除，导致电脑瞬间断网。
7. **在 iOS 上通过网络搜索购买或借用共享 Apple ID 下载小火箭**：登录他人共享 Apple ID 不仅存在远程锁机（丢失模式勒索）风险，而且无法正常接收后续版本更新，极易因账号封禁连带影响个人设备数据安全。
8. **忽视流量倍率与全局模式误操作**：在全局模式下挂着 3 倍或 5 倍流量的高阶节点下载大型模型权重、Docker 镜像或 4K 视频，往往数小时就会将月度流量包消耗殆尽。

## 教程与诊断中心、核验工具箱的联动工作流

本站的所有模块均围绕「先核验条件、再执行配置、最后可回滚排障」这一闭环设计。在真正遇到连不上网或节点全部超时时，切忌胡乱删改配置文件，建议先执行一套通用的「黄金三步自查法」：第一步，校准本机操作系统时间与国际标准时间保持一致，并登录服务商后台确认套餐尚在有效期内、可用流量未耗尽；第二步，检查电脑或手机后台是否同时启动了另一款代理客户端、企业 VPN 或游戏加速器，确保同一时刻只有一套代理核心在接管端口与路由；第三步，区分是「网页与所有应用全部不通」还是「浏览器能开但命令行或 AI 工具失败」，从而精准定位究竟是节点链路问题、DNS 污染问题还是系统代理与 TUN 接管层级问题。当您在阅读某一篇具体教程遇到卡点时，建议按照以下联动路线定位原因，而不是盲目删库重装：

- **确认客户端与机场套餐是否匹配**：如果您尚未购买服务或不确定手头订阅能否在新客户端跑通，先查阅 [兼容性矩阵](/compatibility/) 核对内核（Mihomo / sing-box / Xray）与协议支持情况，或用 [纯本地配置结构检查器](/compatibility/) 检测配置文本结构是否完整。
- **核实官方发布版本与项目迁移状态**：教程中提到的仓库如果出现 404 或页面更名，请对照 [软件版本发布档案](/releases/) 与 [软件档案总览](/software/) 核对最新官方源，不要在搜索引擎随便点击高仿域名。
- **按症状直接进入故障排查分支**：配置完成后若遇到浏览器正常但终端失败、导入提示格式错误、节点全部超时或退出后断网，请直接进入 [故障排查中心](/diagnostics/) 对号入座，按低风险到高风险的顺序逐步排除。
- **规划多设备预算与流量开销**：如果您打算用客户端搭配多台设备运行 AI 工具或观看海外高清流媒体，可通过 [站内实用工具中心](/tools/) 中的成本计算器与流量估算器提前核算节点倍率与月度套餐余量。

### 多终端同步与日常运维最佳实践

在同时管理笔记本电脑、手机和家庭路由器时，一套清晰有序的运维习惯比记住几十条命令更重要。首先，建议为每一台主力设备仅保留 **一个** 处于启用状态的代理客户端，将其余备用软件完全退出并取消开机自启；当您需要尝试新客户端时，先用五步顺序停用当前工具再启动测试。其次，订阅链接与自定义覆写脚本应当像银行卡密码一样妥善存放在本地加密密码库中，切勿为了图省事把原始链接直接发往社交群、网盘公开分享链接或在线文本格式化网页。最后，每逢大版本客户端更新或重装系统前，花两分钟把配置目录与控制台原始订阅地址分别导出归档，遇到任何服务模式异常或升级兼容问题即可随时秒级回滚。

对于需要兼顾办公、开发与家庭多设备长期稳定的用户，建议每季度做一次轻量级环境巡检：第一，前往 [软件版本发布档案](/releases/) 核对当前使用客户端及内置内核是否存在已修复的安全漏洞或协议更新，确认仍处于活跃维护分支而非已归档仓库；第二，检查常用策略组是否因服务商调整节点名称而出现空组或默认回退至高倍率线路的情况；第三，清理不再使用的历史订阅卡片与浏览器旧代理扩展，确保本地监听端口、系统代理设置与服务模式始终保持精简干净。养成先核验来源、再备份修改、最后验证回滚的习惯，才能让跨平台网络工具真正成为稳定高效的生产力基础设施。

## 常见问题解答

### 新手应该先看哪一篇教程？
Windows 与 macOS 用户建议优先从 [Clash Verge Rev 上手指南](/guides/clash-verge-rev-setup/) 入门，如需使用终端命令或 AI 编程工具再接着阅读 [系统代理与 TUN 模式区别](/guides/clash-verge-rev-system-proxy-tun/)；iPhone 与 iPad 用户请先看 [Shadowrocket 使用知识](/guides/shadowrocket-setup/)；Android 或跨设备用户可看 [FlClash 跨平台指南](/guides/flclash-multiplatform/)；无论使用哪个平台，在重装或卸载前强烈建议先收藏 [备份升级与卸载恢复教程](/guides/backup-upgrade-uninstall-recovery/)。

### 为什么软件安装成功了还是无法翻墙上网？
因为代理客户端（如 Clash Verge Rev、v2rayN、Shadowrocket）都是纯本地网络管理程序，本身不包含任何境外服务器节点或带宽流量。软件安装完成后，必须导入您合法自建的节点配置或兼容的第三方服务商订阅链接，选择可用节点并开启「系统代理」或「TUN 模式」开关后才能开始代理转发。

### 安装教程里同时出现 Mihomo、sing-box 和 Xray，我必须全部安装吗？
不需要全部安装。Mihomo、sing-box 与 Xray-core 是底层代理内核，现代图形客户端通常已经内置好其中一个或多个内核（例如 Clash Verge Rev 与 FlClash 内置 Mihomo，Hiddify 与 Karing 内置 sing-box，v2rayN 支持同时管理 Xray、sing-box 与 Mihomo）。您只需根据机场或节点提供的订阅格式选择对应的一套客户端即可。

### 电脑上可以同时安装 Clash Verge Rev 和 v2rayN 吗？
可以同时安装在硬盘里作为备用，但绝对不能同时运行并开启代理或 TUN 模式。多个客户端同时监听默认的本地混合端口（如 `7890`、`7897` 或 `10808`）或争抢系统代理注册表与虚拟网卡路由，会导致端口占用报错和全网超时。切换软件前，务必先完全退出正在运行的客户端。

### 为什么有些教程说要用 TUN 模式，有些说只开系统代理就行？
「系统代理」只向操作系统写入本地代理地址，浏览器和常规桌面软件会自动遵守，优点是零权限门槛且不干扰游戏或部分内网软件；「TUN 模式」则创建三层虚拟网卡强制接管系统全部流量，适合终端 `git`、`curl`、`docker`、Cursor CLI 等不读系统代理变量的开发工具，但需要 Windows 服务模式权限或 macOS 网络扩展授权。日常轻度浏览开系统代理即可，开发场景建议切换 TUN。

### 第三方机场提供的订阅链接可以直接发给在线转换工具吗？
强烈不建议将真实订阅 URL 提交给来源不明的第三方在线转换网站。绝大多数订阅链接本身即包含您的账户认证凭据或 Token，一旦在公共转换站提交记录日志，存在订阅被盗刷流量的风险。如果现有客户端不支持该格式，首选更换支持该原生格式的客户端，或仅将脱敏后的文本片段放入本地工具检测。

### OpenWrt 路由器装好插件后需要再在电脑和手机上装客户端吗？
如果在家庭主路由或旁路由上已经稳定运行 OpenClash、Nikki、PassWall2 或 HomeProxy 并接管局域网流量，同一局域网下的手机、电脑和电视盒无需再开启本地代理客户端；但当您携带手机或笔记本外出离开家庭 Wi-Fi 时，仍需要在对应终端上各自安装并启用客户端。

### 教程里为什么不推荐直接关闭防火墙或禁用 macOS SIP？
关闭系统防火墙、杀毒软件或禁用 macOS 系统完整性保护（SIP）与 Gatekeeper 会极大扩大整台电脑的恶意代码暴露面。通过官方 GitHub Releases 核验过 SHA-256 哈希的开源客户端，只需在 Windows 正常授予服务模式权限或在 macOS「隐私与安全性」中逐次点击允许即可合规运行，完全没有必要牺牲整机系统安全。

### 如果按照教程操作到一半把电脑弄断网了怎么还原？
请先检查是否误开了 TUN 模式或残余系统代理设置：若客户端还能打开，先依次关闭「TUN 模式」与「系统代理」并退出程序；若程序已闪退或被直接卸载，可按 [备份升级与卸载恢复教程](/guides/backup-upgrade-uninstall-recovery/) 中的命令行和图形路径，关闭 Windows 手动代理开关或清空 macOS 网络高级设置中的代理与自定义 DNS。
