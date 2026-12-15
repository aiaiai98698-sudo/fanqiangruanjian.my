---
title: "代理客户端官方版本发布档案（28 款软件维护状态表）"
shortTitle: "版本档案"
description: "实时记录 28 款代理客户端的官方核验版本号、发布日期、GitHub Releases 资产状态及维护情况，严格区分稳定版、预发布版与官方页核对状态。"
schemaType: Dataset
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 代理客户端官方版本发布档案（28 款软件维护状态表）

<div class="ss-answer-box">
<strong>核验口径说明：</strong>本档案表格由本站只读核验脚本直接向各开源项目官方 GitHub Releases API 查询生成（已获取 15 款开源项目明确版本号与发布日期），对于苹果 App Store 商业软件及官网分发项目（13 款）则保留「见官方页」与可访问状态，<strong>绝不使用本站编辑整理日期冒充软件发布日期，也绝不推算未知版本号</strong>。
</div>

<SoftwareReleaseTable />

## 1. 28 款客户端核验结构全景（15/28 与 13/28 分布解析）

网络代理工具的发布生态并不统一：有的托管在 GitHub 并严格遵循自动化发行流水线，有的仅通过 Apple App Store 分发而按地区动态展示版本号，还有的项目依托官方多平台文档页或主仓库源码分支发布。截至本次最近一次核验（2026-12-14），全站收录的 **28 款**代理客户端在发布通道上呈现出清晰的 **15 款 / 13 款** 二元结构：

| 核验通道分类 | 收录数量 | 占比 | 涵盖软件范围 | 数据采集依据 |
|---|---|---|---|---|
| **官方 GitHub Releases 精确版本核验** | 15 款 | 53.6% | Clash Verge Rev、v2rayN、FlClash、Clash Nyanpasu、Hiddify、Karing、Clash Mi、Mihomo Party (Clash Party)、v2rayNG、Clash Meta for Android、NekoBox for Android、v2rayA、OpenClash、PassWall2、Nikki | 直接读取各项目官方 GitHub Releases 最新稳定发行接口返回的版本标签、发布日期与可下载资产数量 |
| **Apple App Store 官方商店动态页** | 7 款 | 25.0% | Shadowrocket、Stash、Quantumult X、Surge 5、Streisand、Potatso、OneClick | 核验苹果官方商店产品链接（HTTP 200 可达），版本号随用户商店地区与设备系统要求实时展示 |
| **官方项目主页与多端分发文档** | 5 款 | 17.9% | SFA、SFI、SFM、sing-box for Desktop、Surge Mac | 核验开发者官方发布说明与多平台分发索引页面可达性（HTTP 200），安装版本以官方页为准 |
| **OpenWrt 主仓库分支状态核验** | 1 款 | 3.6% | HomeProxy | 核验官方 GitHub 仓库可达性与非归档活跃维护状态，具体包版本依各固件软件源与发行页为准 |

### 15 款 GitHub Releases 精确版本清单（2026-12-14 核验快照）

下表列出通过官方 GitHub Releases 接口直接核验的 15 款客户端原始记录，供跨端部署或比对镜像完整性时快速查阅：

| 客户端名称 | 适用平台 | 核验版本号 | 官方发布日期 | 发行资产数 | 官方仓库归属 |
|---|---|---|---|---|---|
| Clash Verge Rev | Windows / macOS / Linux | `v2.5.10` | 2026-11-03 | 8 | [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) |
| v2rayN | Windows / macOS / Linux | `7.25.6` | 2026-10-11 | 8 | [2dust/v2rayN](https://github.com/2dust/v2rayN) |
| FlClash | Windows / macOS / Android / Linux | `v0.9.5` | 2026-11-26 | 8 | [concord-net/FlClash](https://github.com/concord-net/FlClash) |
| Clash Nyanpasu | Windows / macOS / Linux | `v2.0.1` | 2026-10-31 | 8 | [LibNyanpasu/clash-nyanpasu](https://github.com/LibNyanpasu/clash-nyanpasu) |
| Hiddify | Windows / macOS / Android / iOS / Linux | `v5.9.15` | 2026-11-19 | 8 | [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) |
| Karing | Windows / macOS / Android / iOS / Linux | `v1.2.28.3100` | 2026-12-13 | 8 | [KaringX/karing](https://github.com/KaringX/karing) |
| Clash Mi | Windows / macOS / Android / iOS / Linux | `v1.0.34.2003` | 2026-12-07 | 8 | [KaringX/clashmi](https://github.com/KaringX/clashmi) |
| Mihomo Party (Clash Party) | Windows / macOS / Linux | `v2.0.5` | 2026-11-20 | 8 | [mihomo-party-org/clash-party](https://github.com/mihomo-party-org/clash-party) |
| v2rayNG | Android | `2.3.15` | 2026-11-01 | 8 | [2dust/v2rayNG](https://github.com/2dust/v2rayNG) |
| Clash Meta for Android | Android | `v2.11.38` | 2026-12-12 | 6 | [MetaCubeX/ClashMetaForAndroid](https://github.com/MetaCubeX/ClashMetaForAndroid) |
| NekoBox for Android | Android | `1.4.2` | 2026-02-09 | 4 | [MatsuriDayo/NekoBoxForAndroid](https://github.com/MatsuriDayo/NekoBoxForAndroid)（原项目已于 2026-11-21 归档） |
| v2rayA | Windows / macOS / Linux | `v2.5.17` | 2026-12-03 | 8 | [v2rayA/v2rayA](https://github.com/v2rayA/v2rayA) |
| OpenClash | OpenWrt | `v0.48.002` | 2026-10-12 | 2 | [vernesong/OpenClash](https://github.com/vernesong/OpenClash) |
| PassWall2 | OpenWrt | `26.12.1-1` | 2026-12-01 | 8 | [Openwrt-Passwall/openwrt-passwall2](https://github.com/Openwrt-Passwall/openwrt-passwall2) |
| Nikki | OpenWrt | `v1.27.0` | 2026-12-12 | 8 | [nikkinikki-org/OpenWrt-nikki](https://github.com/nikkinikki-org/OpenWrt-nikki) |

### 13 款商店、官网与源码分支分发软件核验明细（显示「见官方页」）

对于未在 GitHub Releases 提供单一标准化版本标签的 13 款客户端，本站巡检机制在 `2026-12-14` 逐一验证了其官方商店产品页、开发者官网发布说明页或源码仓库根接口的真实可达性（HTTP 200），并严格遵循“不推算、不伪造”原则将版本号展示为「见官方页」：

| 客户端名称 | 分发渠道类型 | 适用平台 | 核验状态说明 | 官方核验直达入口 |
|---|---|---|---|---|
| Shadowrocket | Apple App Store | iOS / iPadOS | 官方商店页可访问（版本随地区更新） | [App Store id932747118](https://apps.apple.com/us/app/shadowrocket/id932747118) |
| Stash | Apple App Store | iOS / iPadOS / tvOS | 官方商店页可访问（版本随地区更新） | [App Store id1596063349](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) |
| Quantumult X | Apple App Store | iOS / iPadOS | 官方商店页可访问（版本随地区更新） | [App Store id1443988620](https://apps.apple.com/us/app/quantumult-x/id1443988620) |
| Surge 5 | Apple App Store | iOS / iPadOS | 官方商店页可访问（版本随地区更新） | [App Store id1442620678](https://apps.apple.com/us/app/surge-5/id1442620678) |
| Streisand | Apple App Store | iOS / iPadOS | 官方商店页可访问（版本随地区更新） | [App Store id6450534064](https://apps.apple.com/us/app/streisand/id6450534064) |
| Potatso | Apple App Store | iOS / iPadOS | 官方商店页可访问（版本随地区更新） | [App Store id1239860606](https://apps.apple.com/us/app/potatso/id1239860606) |
| OneClick | Apple App Store | iOS / iPadOS | 官方商店页可访问（版本随地区更新） | [App Store id1545555197](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197) |
| Surge Mac | 开发者官网独立分发 | macOS | 官网发布说明页可访问（非 Mac App Store） | [Surge Mac 官方发布说明](https://nssurge.com/support/mac/release-notes/) |
| SFA | 官方客户端索引页 | Android | sing-box 官方客户端文档入口可访问 | [sing-box 客户端目录](https://sing-box.sagernet.org/clients/) |
| SFI | 官方 Apple 文档页 | iOS / iPadOS | sing-box 官方 Apple 客户端文档入口可访问 | [sing-box Apple 客户端目录](https://sing-box.sagernet.org/clients/apple/) |
| SFM | 官方 Apple 文档页 | macOS | sing-box 官方 Apple 客户端文档入口可访问 | [sing-box Apple 客户端目录](https://sing-box.sagernet.org/clients/apple/) |
| sing-box for Desktop | 官方客户端索引页 | Windows / Linux | sing-box 官方桌面客户端入口可访问 | [sing-box 客户端目录](https://sing-box.sagernet.org/clients/) |
| HomeProxy | OpenWrt 源码仓库 | OpenWrt / ImmortalWrt | 官方仓库可访问且未归档（具体随固件源） | [immortalwrt/homeproxy](https://github.com/immortalwrt/homeproxy) |

需要补充说明的是，GitHub Releases 核验表中的“发行资产数”并不等同于“所有平台都包含”，而是反映该项目当次打包提供的资产文件数量（例如 OpenClash 单次稳定版通常提供 2 个压缩/安装包资产，而支持多操作系统与多 CPU 架构的 FlClash、Clash Verge Rev、v2rayN 或 PassWall2 则会提供 6 至 8 个以上的架构分包与校验资产）。

## 2. 版本状态定义说明与工程解读

在阅读上方的动态检索表与本页档案时，不同的“维护状态”标签代表了完全不同的技术含义与操作预期：

- **已核验稳定版**：已通过官方 GitHub Releases 最新正式版接口取得确切的 `tag_name` 版本标签与 `published_at` 发布日期，且安装包资产可直接从上游发行页定位。这是普通用户日常装机最稳妥的参考基准。
- **预发布版本（Prerelease）**：当项目方仅推送带有预发布标记的测试构建时使用。预发布版本往往包含新协议实验支持或内核重构，但也可能存在界面闪退、规则迁移不兼容或端口残留 Bug。**升级预发布版本前务必完整备份本地配置目录与订阅链接**，非排障测试需求不建议主力生产环境盲目追新。
- **官方商店页可访问（版本随商店地区更新）**：适用于 Shadowrocket、Stash、Quantumult X、Surge 5、Streisand、Potatso、OneClick 等苹果生态软件。Apple App Store 不对外暴露统一的静态跨区版本号接口，不同国家/地区商店及不同 iOS 系统版本能安装到的兼容构建号可能存在差异，因此显示「见官方页」。
- **官网入口可访问**：适用于 Surge Mac 以及官方 `sing-box` 图形客户端家族（SFA、SFI、SFM、sing-box for Desktop）。开发者通过官方网站页面汇总 TestFlight、商店跳转、安装包与发行说明，应直接以官网实时页面为准。
- **以官方仓库发行页为准**：适用于 `HomeProxy` 等直接作为固件源码包集成或随上游发行分支（如 ImmortalWrt）同步构建的 OpenWrt 插件，其版本与对应固件镜像构建周期强绑定，需结合您本地的 `ubus call system board` 环境在仓库及软件源中核对。

### 什么时候应该立即升级，什么时候建议先观察？

面对开源客户端频繁推送的小版本更新，并不需要每次都“见新必升”。按软件工程风险与收益权衡，可参照以下决策原则判断是否立即更新：

1. **建议优先跟进升级的三类场景**：
   - **底层核心或 TLS 传输存在安全修补**：Release Notes 中明确标注修复了本地管理 API 鉴权绕过、DNS 内存泄漏或高危传输协议漏洞；
   - **操作系统大版本升级后的兼容性修复**：例如刚刚将电脑升级至新版 macOS、Windows 重大年度更新，或者手机升级至新版 Android / iOS 后出现虚拟网卡无法创建、状态栏图标消失或权限弹窗崩溃，此时通常需要升级到跟进了系统 SDK 适配的最新稳定版；
   - **机场新增了现代传输协议支持**：如节点全面切换至新版 Hysteria 2 参数或特定 Reality 传输扩展，而当前旧版客户端内置核心尚无法识别对应字段。
2. **建议暂缓升级、先留档观察的三类场景**：
   - **主力工作机或家庭主路由器遇上刚发布几小时的 `Pre-release` 预发布版**：除非您正在帮开发者复现特定 Bug，否则等正式稳定版发布后再切换更稳妥；
   - **重大跨主版本号重构初期（例如 `v1.x` 刚跃迁至 `v2.0.0`）**：这类更新经常伴随配置文件目录迁移、旧版覆写脚本 API 调整或部分 UI 重写，建议先看几天仓库 `Issues` 区的反馈并确认无普遍破坏性缺陷后，再执行备份与升级；
   - **当前版本运行极其稳定且您即将出差或进入重要会议周**：生产环境切忌在临出门前盲目升级路由器插件或主力电脑客户端，万一新版触发了特定配置兼容故障，没有充裕时间排查回滚反而影响正常使用。

## 3. 版本编号体系差异：语义化版本、构建号与日期型标签

很多新手容易产生误解，认为“版本号数字越大，功能就越强、发布就越新”。实际上，28 款软件采用了至少四种截然不同的版本编号规则，跨软件直接比较数字大小没有任何意义：

| 版本编号体系 | 典型代表软件 | 标签示例 | 编号含义解读 |
|---|---|---|---|
| **标准语义化版本（SemVer）** | Clash Verge Rev、FlClash、Clash Nyanpasu、Hiddify、Mihomo Party、v2rayA、Nikki | `v2.5.10`、`v0.9.5`、`v1.27.0` | `主版本号.次版本号.修订号`。主版本号变更（如 `v1.x` 升至 `v2.x`）通常意味架构调整或配置文件结构不向后兼容；修订号递增多为漏洞修复与内核小升级 |
| **四段式含构建号版本** | Karing、Clash Mi | `v1.2.28.3100`、`v1.0.34.2003` | 前三位表示功能迭代主次版本，第四位（如 `3100`、`2003`）通常对应内部编译流水线序号或跨平台统一构建编号 |
| **无 `v` 前缀或大主版本号体系** | v2rayN、v2rayNG、NekoBox for Android | `7.25.6`、`2.3.15`、`1.4.2` | 同一作者（如 `2dust`）在不同平台也会采用独立计数节奏，`v2rayN 7.25.6` 与 `v2rayNG 2.3.15` 分别对应桌面端与安卓端，切勿认为 `7.x` 比 `2.x` 新一代 |
| **日期型/周期型版本号** | PassWall2 | `26.12.1-1` | 前缀直接对应年份与月份/日期（如 `26.12.1` 对应 2026 年 12 月 1 日批次），末尾 `-1` 为 OpenWrt 打包修订号（Package Release），常见于高频随内核规则同步更新的路由器插件 |

**选型提示**：`FlClash`（`v0.9.5`）与 `Clash Verge Rev`（`v2.5.10`）虽然一个以 `0.x` 开头、一个以 `2.x` 开头，但两者底层都在使用现代 `Mihomo` 内核且均处于活跃维护期，功能成熟度不能靠主版本号首位数来评判。

### 务必分清“客户端外壳版本”与“底层代理核心版本”

很多用户查完版本档案表后会有疑问：“我把客户端升到了最新版，为什么某条新协议节点还是连不上？”或者“两个界面不同的客户端，为什么连同一个节点的稳定性差异却不大？”这涉及到现代代理软件的**双层版本结构**：

- **外层客户端（GUI / LuCI 外壳）版本**：本档案表格主要追踪的是外层管理软件的版本（例如 `Clash Verge Rev v2.5.10` 或 `OpenClash v0.48.002`）。它负责图形界面展示、订阅定时拉取、本地配置覆写、系统代理注册表开关、以及管理守护进程启停。
- **内层代理引擎（Core 内核）版本**：真正负责加密握手、规则匹配与 TUN 数据包转发的是内嵌或独立调用的底层二进制内核（如 `Mihomo`、`Xray-core`、`sing-box`）。
- **两者的耦合与独立性**：像 `v2rayN`、`Clash Verge Rev`、`OpenClash` 与 `PassWall2` 这类客户端支持在设置中查看或手动切换不同版本的内核（例如从 `Xray-core` 切到 `sing-box`，或在保留外壳不变的情况下单独升级 `Mihomo` 核心）；而像 `Shadowrocket`、`Stash`、`Quantumult X`、`Surge` 与 `Hiddify`、`Karing` 则多将引擎深度集成在软件发版周期中。因此排查协议兼容性问题时，除了看外层软件版本号，别忘了在软件的「关于/内核设置」页面核对内置核心的实际编译版本。

## 4. 识别项目归档（Archived）、更名与仓库迁移信号

在代理软件生态中，开源项目的生命周期变化非常频繁。看懂维护状态里的“归档”与“迁移”信号，是防止继续安装过时客户端或落入第三方接盘陷阱的关键：

1. **原仓库正式归档（Archived）——以 NekoBox for Android 为例**：
   - 本站核验档案明确记录，原项目 `MatsuriDayo/NekoBoxForAndroid` 已于 **2026-11-21** 进入归档状态（最新历史发行版停留在 `1.4.2`，发布于 `2026-02-09`），且资料记录其同名 Google Play 商店页面存在被第三方控制的警告。
   - **操作准则**：一旦上游仓库被作者标记为只读归档，意味着今后不再修复新的操作系统兼容问题（如新版 Android 权限变更或内核 TLS 漏洞）。老用户应当保留原有配置并规划向仍在活跃维护的 **Karing**、**Hiddify**、**SFA** 或 **v2rayNG** 迁移，切忌轻信搜索出来的“民间接盘续更官网”。
2. **项目组织合法迁移——以 FlClash 为例**：
   - 过去大量教程中写的仓库路径是 `chen08209/FlClash`，经本站访问核验，该原仓库目前已自动跳转至 **`concord-net/FlClash`**。保留原路径记录仅用于帮助读者识别历史教程，实际下载核验必须以跳转后的正式组织仓库为准。
3. **品牌更名与别名保留——以 Mihomo Party 更名为 Clash Party 为例**：
   - 原知名桌面客户端 `Mihomo Party` 目前官方仓库与发行页面已正式启用 **`Clash Party`**（`mihomo-party-org/clash-party`）名称。升级时不要误以为原项目“停更跑路”，只需通过原组织仓库确认新名称资产签名并提前备份本地配置目录。

### 已停更归档与高仿“续命分支”的鉴别原则

过去几年中，部分经典开源客户端（如早年原版 Clash 系项目及本文提到的 NekoBox for Android）陆续停止维护或归档。每当知名项目归档，互联网上总会迅速冒出一批打着“原班人马接手续更”、“某某 Plus 增强复活版”旗号的非官方下载站点。读者在面对这类情况时，请坚守三条判断原则：

1. **查看原归档仓库是否有官方指定继承声明**：真正的团队接力或组织更名，原仓库 `README` 顶部或原跳转地址会明确写明新仓库坐标（例如 `chen08209/FlClash` 直接跳转至 `concord-net/FlClash`）；若原仓库彻底静默归档且没有任何外部跳转指向，那么外部突然冒出的所谓“官网续作”必须一律视为未经背书的第三方分支甚至高危仿冒品。
2. **切忌从第三方编译站下载未开源源码的“热心续更包”**：开源项目归档后，即便有社区开发者合法 Fork 继续维护，真正可信的分支也必定在 GitHub 保持完整公开源码提交、透明的构建工作流（GitHub Actions）与清晰的发行历史，而不是只丢出一个网盘压缩包。
3. **优先向主流活跃生态平稳迁移**：当旧软件归档后，与其冒着安全风险去赌不知底细的小众魔改版，不如趁早将订阅链接导出，迁移到本档案中依然保持活跃官方迭代的同类工具（如桌面端转向 Clash Verge Rev、FlClash、Clash Party 或 v2rayN；Android 端转向 v2rayNG、FlClash、Karing、Hiddify 或 SFA）。

## 5. 事实透明原则：发布日期与网站核验日期的严格区分

在互联网上很多软件下载站，您经常会看到所有软件的“更新日期”永远显示为“今天”。这种用站点刷新时间冒充软件真实发布时间的做法，会严重误导用户的安全判断——让一款其实已经两年无人维护的老软件看起来像“昨天刚更新”。

本站在数据结构与页面展示上坚持三条不可妥协的工程底线：

| 时间/状态字段 | 数据来源 | 真实含义 | 为什么绝不混用 |
|---|---|---|---|
| **软件官方发布日期**（如 `2026-11-03`） | 上游 GitHub Releases API 返回的 `published_at` | 开发者实际打包并公开发布该版本安装包的那一天 | 用来判断项目是否处于活跃维护、内核是否跟进了最新协议补丁 |
| **本站核验日期**（如 `2026-12-14`） | 本站自动化只读巡检脚本执行 HTTP/API 检查的日期 | 我们最近一次确认上游链接可用、版本未撤回或未归档的日期 | 核验日期最新，只说明“我们今天复查过入口”，绝不代表商店 App 或开源作者今天发布了新版 |
| **动态/未知版本号标注**（`见官方页`） | 无法通过单一无认证 API 稳定拉取跨区版本的商店或官网页 | 代表真实版本取决于您的 App Store 地区、设备架构或官方主页实时公告 | 凡未取得确定官方接口标签的 13 款软件，一律留空为「见官方页」，**绝不靠猜、绝不写假版本号** |

### 如何利用版本发布档案排查“突发断流”与“版本撤回”异常？

当某款客户端在大规模推送更新后突然出现广泛反馈的崩溃 Bug、虚拟网卡驱动冲突或安全审计隐患时，开源开发者通常会在 GitHub Releases 页面采取两种应急措施：要么快速发布一个紧邻的修订号热修复版本（例如在几天内从 `.0` 跳到 `.1`），要么直接撤回有缺陷的资产文件（表现为 Releases 标签保留但下载列表临时减少，或标记为 Pre-release）。

读者在升级前查看本页档案时，如果发现某款平时更新稳健的软件刚刚在 24 小时内发布了新版本，或者您从第三方镜像站看到的所谓“最新版本号”在本档案及上游 GitHub 官方 Releases 中均查无此号，请务必多留一个心眼：**切勿从外部网盘抢先下载尚未在上游官方标签列出的“抢跑版本”**；遇到新版本上线初期，不妨先对照仓库的发行说明与 Issue 讨论区观察一天，确认没有紧急回撤或兼容性退化，再配合本地配置备份平稳升级。

### 避免陷入“更新频率焦虑”：客观理解软件节奏与线路质量的关系

部分用户在查看版本发布档案时，容易产生另一种误解：认为“这个月刚发过新版的客户端一定比上个月发版的快”、“更新越勤快的软件节点速度就越稳”。从网络工程架构上讲，这是把**本地客户端软件维护节奏**与**远端服务线路质量**混为一谈：

- **客户端更新频率主要反映开发者响应速度**：开源跨平台软件（如 Karing、Clash Mi、Clash Meta for Android、Nikki）经常保持一周至数周一次的小步快跑迭代，主要用于紧跟上游核心、修复不同手机或路由器系统的边角 Bug 与完善界面细节；而闭源商业工具或高度成熟的软件往往只在需要适配新系统版本或解决关键问题时发版，每次发布周期可能长达数月，这并不代表后者“没人管了”。
- **客户端不决定物理带宽上限**：只要您选用的客户端工作在活跃维护的现代核心（如 Mihomo、Xray-core、sing-box 或 Shadowrocket/Stash/Surge 引擎）且未触发设备硬件瓶颈（如老旧硬路由 CPU 算力不足或 iOS 扩展内存溢出），更换客户端版本号本身通常不会让一条原本丢包严重的跨国线路突然变快。真正决定传输体验的是节点服务器的网络路由质量、协议抗丢包特性以及本地防火墙/DNS 配置是否无泄漏冲突。

## 6. 跨平台安全升级、配置备份与版本回滚标准作业流程（SOP）

无论版本号提示多大的改进，**“直接覆盖升级导致原有订阅、分流规则或路由设置全部清空”** 依然是新手最常遇到的痛点。建议每次升级前严格执行以下五步标准作业流程：

### 第一步：三项必备前置备份

1. **订阅 URL 与节点密钥离线备份**：把正在使用的所有订阅地址、自建节点 URI（`vless://`、`ss://` 等）复制保存在本地纯文本笔记或密码管理器中，不要只保存在客户端内部数据库里。
2. **配置文件与覆写规则导出**：
   - **桌面端（Clash Verge Rev / Clash Party / Clash Nyanpasu / v2rayN）**：通过软件内「导出配置/备份」功能，或直接复制客户端本地配置目录中的 `profiles/`、`config.yaml` 及自定义 JavaScript/YAML 覆写脚本至桌面新建备份文件夹。
   - **Android 端（v2rayNG / FlClash / CMFA / Karing / Hiddify）**：利用应用内置备份功能导出 `.json` / `.zip` 配置至手机 `Download` 目录。
   - **iOS 端（Shadowrocket / Stash / Quantumult X / Surge 5）**：由于 App Store 不支持随意回退旧版本，升级前务必将本地 `.conf` 或 `.yaml` 备份至系统「文件（Files）」App。
   - **OpenWrt 软路由（OpenClash / PassWall2 / Nikki / HomeProxy）**：**强制要求**在 LuCI「系统 -> 备份与升级」下载 `.tar.gz` 全量系统配置归档到本地电脑，或通过 SSH 执行 `sysupgrade -b /tmp/backup-pre-upgrade.tar.gz` 备份后再拉取到本地。
3. **记录当前可用内核与版本标签**：记下当前正在稳定运行的客户端精确版本号（例如 `v2.5.10`），万一新版出现兼容性回归，可立即精准找回旧版资产。

### 第二步：安全下载与关闭驻留进程

- 前往 [官方软件下载入口与来源安全核验指南](/download/) 确认仓库路径，下载对应架构的安装包并执行 `Get-FileHash`（Windows）或 `shasum -a 256`（macOS/Linux）核对校验和。
- **升级前先断开连接并彻底退出旧版**：尤其是开启了 TUN 模式、系统代理或 Windows 服务模式（Service Mode）的桌面软件，务必先在应用内关闭「系统代理」与「TUN/虚拟网卡」，并从系统托盘/状态栏彻底退出程序（必要时等待 3 秒确认后台核心进程已释放端口），再运行新版本安装程序。

### 第三步：异常回滚决策

如果在升级完成后出现以下任意现象，说明新版本可能存在配置迁移兼容问题或系统冲突，应立即停用并回滚：

- 启动后系统代理无法自动接管，或提示配置文件字段解析错误（常见于跨主版本升级，如旧版 Clash 配置字段在新版 Mihomo 中被废弃）；
- 卸载或退出后系统依然断网（此时请优先参照 [退出代理后网络恢复指南](/diagnostics/post-exit-network-recovery/) 重置系统代理与 DNS）。

回滚操作时，先断开并退出新版，安装之前保留的旧版官方安装文件（Android 需先备份后卸载新版再装回旧版，OpenWrt 可通过停止插件并恢复 `.tar.gz` 归档），导入第 1 步备份的配置文件即可恢复工作状态。

### 各平台常见配置目录与升级前只读查验参考

为了方便高级用户在执行覆盖升级前手动拷贝完整配置目录（包括自定义规则集、本地覆写脚本与图标缓存），下表整理了各操作系统下桌面端与网关端配置文件的典型存放逻辑（具体子目录名以各软件「设置 -> 打开配置目录」按钮实际打开位置为准）：

| 平台环境 | 常见配置存储路径特征 | 升级前推荐打包方式 | 升级后快速状态验证建议 |
|---|---|---|---|
| **Windows 桌面端** | 安装版通常位于 `%APPDATA%\<软件名>` 或 `%USERPROFILE%\.config\`；绿色便携版位于解压同级目录的 `config` / `guiConfigs` | 退出软件后，直接将整个配置文件夹右键压缩为 `.zip` 并以日期命名存放于桌面 | 启动新版后，核对系统代理是否正常接管、任务管理器是否存在重复残留旧核心进程 |
| **macOS 桌面端** | 通常位于 `~/Library/Application Support/<软件名>` 或 `~/.config/` 目录（可在应用内点击「打开配置目录」直达） | 复制配置文件夹并单独导出当前订阅 URL 与自定义 JS/YAML 覆写脚本 | 在终端只读检查本地代理端口监听状态与系统网络代理开关是否与界面一致 |
| **Linux 桌面与服务端** | 通常位于 `~/.config/<软件名>`、`/etc/v2raya/` 或 `/etc/systemd/system/` 服务单元 | 使用 `cp -r` 或 `tar -czf` 归档配置目录（注意排除几十 MB 的纯地理数据库大缓存以缩小体积） | 若作为 `systemd` 后台服务运行，升级包后检查服务日志确认无配置字段废弃报错 |
| **OpenWrt 软路由** | 核心 UCI 配置位于 `/etc/config/`（如 `openclash`、`passwall2`、`nikki`、`homeproxy`），附带资源位于 `/etc/openclash/` 等对应目录 | 统一使用 LuCI「生成备份」或 `sysupgrade -b` 生成全量 `.tar.gz` 归档下载到电脑本地 | 升级插件并重启服务后，观察 LuCI 实时日志与内存剩余量，确认无 `nftables` 报错或端口冲突 |

升级桌面端完成后，如果不放心系统代理是否残留了异常配置，可以在终端使用只读命令辅助核对当前本机端口与系统代理指向（不修改任何系统设置）：

```bash
# macOS 只读查看当前 Wi-Fi 接口 HTTP/HTTPS/SOCKS 系统代理状态
networksetup -getwebproxy "Wi-Fi"
networksetup -getsecurewebproxy "Wi-Fi"
networksetup -getsocksfirewallproxy "Wi-Fi"
```

```powershell
# Windows PowerShell 只读查看当前用户系统代理（Internet Settings）注册表状态
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" | Select-Object ProxyEnable, ProxyServer, AutoConfigURL
```

### 应用内“自动检查更新”按钮的局限性与多设备版本对齐原则

许多现代桌面代理客户端（如 Clash Verge Rev、FlClash、Karing、Hiddify 等）都在设置界面内置了“检查更新”或“应用内静默更新”按钮。虽然点击按钮升级非常省力，但在实际运维中仍需注意两个常被忽视的工程细节：

1. **为什么内置自动更新常常卡死或报校验失败？** 首先，应用内更新器依然需要向 GitHub Releases 请求元数据和二进制文件，若此时本地代理本身处于断开、半连接或即将被覆盖重启的状态，下载进程极易在半途超时截断；其次，Windows 平台如果以受限权限运行安装版程序，自更新程序在替换正在被 Windows 服务模式占用的内核文件时常发生文件锁冲突。因此遇到大版本更迭时，手动到官方页面下载完整包、核对 SHA-256、退出旧进程与后台服务再覆盖安装，成功率远高于应用内一键更新。
2. **多终端跨设备版本的协同对齐**：如果您在电脑、手机与 OpenWrt 软路由上共同使用同一份机场托管订阅或同一套自建节点规则，那么建议每半年对照本页版本档案，将所有仍在活跃维护的终端同步拉齐至同一时期的稳定版本。很多“同一条订阅在电脑上正常、在另一台旧设备却导入报错”的案例，往往是因为机场下发的新配置文件中启用了新版 Mihomo 或 sing-box 才引入的字段（如新型传输参数或特定二进制规则集），而那台久未更新的老设备内核太旧无法识别。保持各端核心年代大致对齐，能大幅减少跨端配置排查成本。

### 本站版本档案巡检逻辑与纠错反馈机制

为了保证全站 28 款软件的状态数据长期保持可追溯与零幻觉，本站版本巡检工作严格遵循“先机器校验、后人工复核”的双层机制：巡检脚本只读取公开仓库与官方页面的标准响应状态，遇到接口限流、仓库重定向、组织更名或产品归档状态变更时，不会用旧快照自动续命，也不会在未知版本号字段里填入推测数字。如果您在对照官网安装时发现某款开源项目近期刚刚发布了新的正式稳定标签、切换了官方组织仓库或宣布进入只读归档状态，欢迎通过本站的 [纠错与更新反馈通道](/corrections/) 提交官方仓库链接与发行标签依据，编辑团队会在核实上游记录后同步更新档案并标注最新核验日期。

## 7. 版本发布与维护相关延伸专题

- 来源核验手册：[官方软件下载入口与来源安全核验指南](/download/)
- 备份与恢复详解：[软件升级、配置备份与异常恢复指南](/guides/backup-upgrade-uninstall-recovery/)
- 兼容性矩阵：[五层客户端与机场订阅兼容性查询](/compatibility/)
- 架构选型总览：[桌面与移动端客户端架构与体系指南](/software/)
- 故障排障中心：[软件安装与启动失败排查](/diagnostics/install-and-launch-failures/)

## 常见问题解答

### 软件版本号越大是否意味着功能一定最好？
不一定。不同客户端遵循完全不同的版本编号体系——例如有的使用语义化版本（`v0.9.5`、`v2.5.10`），有的带四位构建号（`v1.2.28.3100`），还有的采用日期编号（`26.12.1-1`）。不能跨软件直接比较版本号数字大小，选型时应重点关注该软件是否在持续修复安全漏洞、底层核心是否跟进最新传输协议以及是否兼容您的订阅格式。

### 为什么 28 款软件里只有 15 款显示具体版本号，另外 13 款显示“见官方页”？
因为这 15 款全部在 GitHub 上提供标准的开源 GitHub Releases API 接口，本站脚本可以直接读取到精确的版本标签、发布日期与资产数量；而其余 13 款中，7 款是随商店地区动态展示版本的 Apple App Store 应用，5 款通过官方网站多端汇总页发布，1 款（HomeProxy）依托仓库源码与固件集成周期发布。本站坚持不编造未知版本号的原则，因此如实引导至官方页面核对。

### 表格里的“核验日期”是不是就等于软件最近一次更新的日期？
不是。软件发布日期（Release Date）是开发者在 GitHub 实际发布该安装包的日期；而核验日期（Checked At）是本站巡检脚本最近一次访问确认链接有效、仓库未归档的日期。两者严格分离展示，绝不会用编辑整理日期冒充软件更新日期。

### 看到某个开源客户端推出了“预发布版（Prerelease）”，普通用户应该升级吗？
通常不建议主力生产环境第一时间升级预发布版。预发布版主要用于开发者测试新内核特性或修补特定机型问题，稳定性与配置向后兼容性不如正式稳定版。如果您确实需要测试预发布版中的新协议修复，请先完整导出原有配置和订阅链接并保留当前稳定版安装包以便随时回滚。

### 如果档案里提示某款软件“已归档（Archived）”，旧手机里还能继续用吗？
短期内如果当前协议仍然连通，本地已有版本往往还能继续运行，但从长期稳定性与安全角度看并不推荐继续作为主力工具——因为归档项目不再接收系统兼容补丁与安全修复。例如 `NekoBox for Android` 原项目已于 2026-11-21 归档且其同名 Play 商店版本存在警告，建议尽早备份配置并平滑迁移至活跃维护的替代客户端。

### 为什么升级桌面代理软件时，有时会提示旧的配置文件报错？
当客户端主版本号跃迁或底层内核（如由早期 Clash 内核全面转向 Mihomo / sing-box）发生重大演进时，部分已被上游废弃的旧配置字段或实验性参数可能不再被解析。建议每次大版本升级前都先阅读该版本的 Release Notes（发行说明）里的 Breaking Changes 提示，并留存原配置文件备份。

### 升级客户端前如何避免原有订阅链接和自定义分流规则丢失？
最可靠的方法是执行“双层备份”：第一层将机场订阅 URL 与自建节点链接单独保存在客户端之外的离线笔记或密码库；第二层在软件内部导出全量配置备份文件，或者直接把客户端本地配置目录（及 OpenWrt 的 `.tar.gz` 系统配置归档）复制到安全目录。升级前务必先关闭 TUN 与系统代理并彻底退出旧客户端进程。

### OpenWrt 上的 PassWall2 为什么版本号长成 `26.12.1-1` 这种格式？
PassWall2 采用的是基于发布日期的打包版本号体系（例如 `26.12.1-1` 对应 2026 年 12 月 1 日发布批次及对应的包修订号 `-1`），这在频繁随代理核心及规则库更新的 OpenWrt 插件中十分常见。安装时除了核对日期标签，更重要的是确认包后缀与路由器 `opkg print-architecture` 或 `apk` 架构完全一致。

### 在本档案页面点击官方链接时，如果打不开 GitHub 页面怎么办？
开源软件仓库主要托管于 GitHub，部分网络环境下直连访问 GitHub 或下载其 Releases 资产可能出现超时或连接重置。请勿因此去搜索引擎随便下载第三方聚合站打包的客户端（这是仿冒木马重灾区），建议排查本地网络与 DNS 环境后访问官方仓库，下载完成后务必通过 `shasum -a 256` 或 `Get-FileHash` 核验官方哈希值。

### 看到 Clash Verge Rev、v2rayN 或 OpenClash 发布了新版，是不是必须立刻跟着升级？
不一定。如果您当前使用的版本运行非常稳定、不存在影响使用的新系统兼容问题或安全通告，且并未引入您急需的新协议特性，完全可以保持当前稳定版本继续使用，待阅读完新版本的发行说明并确认无破坏性配置变更、且做好本地配置与订阅 URL 备份后再择机平滑升级；尤其不建议在出差或关键任务前夕盲目追新升级预发布版本。
