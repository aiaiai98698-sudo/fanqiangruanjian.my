---
title: "Surge 5下载与使用指南：移动端网络诊断、规则与授权"
shortTitle: "Surge 5"
description: "了解Surge 5的官方入口、移动端网络诊断、规则与授权、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "Surge 5"
operatingSystem: "iOS"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Surge 5客户端详解：移动端网络诊断、规则与授权、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>Surge 5（Surge iOS）是面向 iOS 与 iPadOS 平台的高级网络调试、流量抓包与规则代理工具箱（官方唯一商店入口为 App Store 产品页 <code>id1442620678</code>，当前版本号与区域授权价格均以官方商店及开发者页面实时状态为准）。其底层采用闭源 <strong>Surge 引擎</strong>，资料覆盖 Shadowsocks、VMess、Trojan、Hysteria 2、TUIC 与 WireGuard 等传输协议，原生支持 <code>Surge Conf</code> 配置文件与 <code>Surge 托管配置</code> 订阅。除基础规则分流外，Surge 5 以 HTTP/HTTPS 抓包分析、MitM 中间人解密、JavaScript 脚本重写以及 Surge Ponte 跨设备内网穿透能力见长。务必明确区分：Surge 5 采用「免费下载 + 应用内买断/订阅授权」模式，软件授权仅用于解锁本地工具功能，不包含任何机场节点或跨境带宽，切勿登录共享 Apple ID 或安装破解版 IPA。
</div>

<OfficialSourcePanel clientId="surge-ios" />

## 1. 软件核心档案与技术规格

在 Apple 生态代理工具矩阵中，[Shadowrocket](/software/shadowrocket/) 主打轻量与极低门槛，[Stash](/software/stash/) 专注于兼容桌面 Clash YAML 生态，而 **Surge 5** 则定位为面向开发者、网络工程师与深度进阶用户的专业级网络诊断工具箱。下表汇总了基于官方 App Store 产品页与项目资料核验的核心技术档案：

| 参数项 | 核验记录 | 工程选型提示 |
|---|---|---|
| **软件名称 / 别名** | Surge 5（Surge iOS） | 仅指代 iOS / iPadOS 端商店版本；与独立发行的 Surge Mac 属不同平台产品 |
| **软件分类** | iOS / iPadOS 高级网络调试工具 | 集规则分流、HTTP 抓包、MitM 解密、脚本引擎与跨网组建于一体 |
| **支持平台** | [iOS](/software/ios/)（含 iPadOS；Apple TV 及 Mac 联动见第 5 节） | 具体设备与系统最低版本要求以 App Store 当期页面标注为准 |
| **CPU 架构** | `ARM64 (Apple)` | 通过 App Store 自动下发适配设备的原生二进制架构 |
| **系统要求** | iOS / iPadOS（以商店为准） | 商店外部分地区可能存在上架可见性差异，购买前需先核对地区支持 |
| **底层内核** | `Surge 引擎` | 一体化闭源引擎，深度适配苹果 `Network Extension` 沙盒与内存约束 |
| **协议覆盖（资料）** | Shadowsocks、VMess、Trojan、Hysteria 2、TUIC、WireGuard | 实操前需对照当下版本发行说明核对具体传输封装与扩展参数兼容边界 |
| **配置与订阅格式** | `Surge Conf` ｜ `Surge 托管配置` | 原生使用类 INI 分段文本语法，支持 `#!MANAGED-CONFIG` 自动更新头 |
| **许可与费用** | 闭源商业软件（免费下载 + 买断/订阅授权） | 基础版或部分功能需通过应用内购买解锁，具体定价与版本策略以商店实时页为准 |
| **官方核验版本** | 以官方商店/发行页实时状态为准 | 本站不虚构或外推商店实时版本号，升级前请直接在 App Store 查验更新日志 |
| **最后核验日期** | `2026-12-14` | 已核对 App Store 官方页面可访问性与基础授权模式 |

## 2. 官方获取途径、安装核验与安全警示

由于 Surge 5 未在中国大陆区 App Store 上架，且软件单价在 iOS 同类工具中属于较高定位，网络上充斥着大量以「低价共享 Apple ID 兑换」「免费已购体验号」「免越狱破解版 Surge IPA」为诱饵的黑产链接。在安装与授权环节，必须建立绝对不可逾越的安全防线。

### 为什么「共享 Apple ID」与「破解版 IPA」是高危灾难？

1. **共享 Apple ID 的远程锁机与勒索风险**：一旦用户误将陌生人提供的共享 Apple ID 登录进手机系统「设置」顶部的 iCloud 主账户（而非仅切换 App Store 商店账户），账号控制方即可在数秒内通过「查找我的 iPhone」远程擦除整部手机数据、开启丢失模式并锁定激活锁，进而实施高额勒索；即便仅在 App Store 内临时登录，一旦共享号触发风控停用或改密，软件每次更新或恢复内购授权验证都会失效。
2. **授权机制与设备绑定冲突**：Surge 的专业版功能授权涉及 Apple ID 购买凭证或官方激活机制校验，共享账号极易因多台陌生设备高频验证触发异常锁定，导致正当权益无法恢复。
3. **破解版 IPA 与企业签名包的窃密隐患**：网络流传的第三方重打包 IPA 文件通常会注入恶意动态库，可以在后台无感知读取您配置的机场托管订阅链接、节点鉴权密码、MitM 解密后的明文 Cookie 与剪贴板敏感文本；同时企业签名证书随时可能被苹果官方吊销，致使应用在差旅途中突然闪退无法打开。

### 安全安装与最小可用配置流程

安全获取 Surge 5 的唯一正规路径是：保持手机系统「设置」顶部的个人主力 iCloud 账户完全不变，仅在「App Store」应用右上角切换至自己注册并绑定个人手机号双重认证的非大陆区 Apple ID，核对产品页地址指向 [Surge 5 App Store 官方页](https://apps.apple.com/us/app/surge-5/id1442620678) 后完成下载。

<GuideSteps
  title="Surge 5 核验安装与导入基础流程"
  platform="iOS / iPadOS"
  :prerequisites="[
    '确认设备操作系统满足要求：iOS / iPadOS（以商店为准），且已登录本人掌控的非大陆区商店账户',
    '仅通过上方官方 App Store 入口获取应用，绝对不使用共享 Apple ID 或第三方破解 IPA',
    '准备好合规的自建节点配置或服务商提供的原生 Surge 托管配置（Managed Config）链接'
  ]"
  :steps="[
    { heading: '核对商店身份并完成基础安装', detail: '打开上方官方 App Store 链接确认开发者身份，下载基础程序并按官方商店内购条款核对所需功能授权。' },
    { heading: '排查冲突的旧 VPN 描述文件', detail: '前往系统「设置 -> 通用 -> VPN 与设备管理」，确保未同时开启其他代理客户端或企业 VPN 抢占隧道通道。' },
    { heading: '导入托管配置或本地 Conf 文件', detail: '在配置管理页选择从 URL 下载 Surge 托管配置，或导入本地编辑好的 .conf 配置文件；切勿导入未经审计的陌生远程脚本模块。' },
    { heading: '授权 VPN 配置并切换至规则模式', detail: '点击启动开关允许添加 iOS VPN 配置，确认出站模式处于「规则判定（Rule-Based Proxy）」而非全程直连或强制全局代理。' }
  ]"
  rollback="如需停用或排查断网，请先在 Surge 5 主界面关闭总开关；若配置了自动接管规则导致关闭后又被拉起，请先关闭相关触发规则并前往系统「设置 -> 通用 -> VPN 与设备管理」确认隧道已断开，再检查 Wi-Fi DNS 是否为自动获取。"
/>

## 3. 优点、已知限制与商业授权边界

### 核心工程优势

- **全链路网络诊断与可视化分析**：不同于普通代理工具只能简单看“连接成功或超时”，Surge 5 内置完善的「最近请求（Requests）」面板，可以实时记录每一条 TCP、UDP 与 HTTP/HTTPS 会话的耗时拆解（包含 DNS 解析耗时、TCP 握手耗时、节点转发耗时）、命中规则来源、目标 IP 与客户端进程特征，排查应用断网极度高效。
- **严谨的语法体系与模块（Module）机制**：通过 `.sgmodule` 模块化覆盖设计，用户可以在不破坏机场下发托管配置原文的前提下，像打补丁一样以声明式片段局部追加或修改 `[General]`、`[Rule]`、`[MITM]` 与 `[Script]`，完美解决「订阅一更新、自定义修改就被覆盖」的痛点。
- **低内存占用的自研引擎**：Surge 引擎针对 iOS 的 `Network Extension` 内存墙进行了长期精细化优化，在正常精简规则集下能够保持高并发吞吐与长续航待机稳定。

### 已知限制与使用边界

- **核验范围与版本实时性**：截至 `2026-12-14`，已完成官方商店页面入口与档案字段核对；由于软件为闭源商业发行且版本随地区商店滚动推送，具体功能模块开关、系统版本门槛及买断/订阅授权价格应以 App Store 实时购买页为准。
- **不兼容直接导入 Clash YAML**：Surge 5 原生体系使用 `Surge Conf`（INI 分段语法），无法直接像 Stash 那样把机场的 `Clash YAML` 链接直接粘贴运行。若您的服务商仅提供 Clash 或 Base64 订阅，切勿将真实订阅 URL 粘贴到互联网上陌生的第三方在线转换网站（存在极高令牌泄露风险），应向服务商确认是否提供原生 `Surge 托管配置` 入口，或先行使用 [本地配置结构检查器](/compatibility/) 评估格式适配情况。
- **纯工具属性声明**：软件授权费不包含任何代理节点与海外带宽；同样，购买机场 VIP 套餐也不会赠送正版 Surge 5 授权。

### 商业界限声明：软件授权制 vs 机场订阅制

许多新手最容易混淆「Surge 的订阅制授权」与「机场的月付流量订阅」。两者的法律主体与费用流向毫无关联：

- **Surge 软件授权**：您向软件开发方及 App Store 支付一次性买断费用或年度功能更新订阅，换取的是软件高级功能（如无限规则、MitM、JavaScript 脚本、Ponte 等）的使用权或新版本特性解锁权；哪怕您只用它做本地 HTTP 抓包、完全不连接任何境外代理服务器，这套软件工具依然独立成立。
- **机场线路或自建服务器费用**：您向云厂商或合规订阅服务商支付带宽与流量费用，用于获得实际可转发数据包的远端出口服务器。两笔费用各自独立，互不包含。

## 4. Surge 引擎、Surge Conf 语法与托管配置剖析

理解 Surge 5 的核心在于掌握 `Surge 引擎` 在 iOS 沙盒中的网络接管模型，以及 `.conf` 文件的模块化组织结构。

### Surge 引擎与 NEPacketTunnelProvider 内存边界

在 iOS 系统中，任何第三方代理工具都必须通过苹果官方提供的 `NEPacketTunnelProvider` 网络扩展创建一个虚拟网络接口来拦截本机 IP 数据包。苹果为了保证前台 App 流畅运行，对这个后台扩展进程施加了严苛的内存红线（通常仅数十 MB 左右），一旦内存峰值触顶，系统 `Jetsam` 守护进程会直接强杀网络扩展。

Surge 引擎通过高效内存池管理、按需加载外部 `RULE-SET` 以及高效的内置 DNS 缓存机制来规避内存溢出。同时在面对现代网站广泛启用的 HTTP/3（QUIC，基于 UDP 443）时，当用户所处宽带存在严重 UDP 限速或丢包，在策略中对发往远端普通 443 端口的 QUIC 流量做合理回落拒绝（注意区分客户端自身连接 Hysteria 2 / TUIC 节点的外部 UDP 通道），可以迫使浏览器迅速切换至更稳定的 TCP/TLS 通道，显著减少首屏白屏卡顿。

### Surge Conf 核心区块语法解剖

不同于 Clash 的缩进敏感型 YAML，Surge 使用清晰的分段 INI 文本语法（`.conf`）。以下是一份经过脱敏处理、不含任何真实密钥与未知远程脚本的标准结构参考：

```ini
#!MANAGED-CONFIG https://example.invalid/surge.conf interval=86400 strict=false

[General]
# 控制 DNS 服务器与局域网/系统网段绕过
loglevel = notify
dns-server = system, 223.5.5.5, 119.29.29.29
skip-proxy = 127.0.0.1, 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, localhost, *.local
bypass-tun = 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12
ipv6 = false

[Proxy]
# 节点定义示例（实际使用时替换为自建或托管配置下发参数）
Direct = direct
Reject = reject
Example-Node = trojan, example-node.domain.invalid, 443, password=REDACTED_TOKEN, sni=cdn.example.invalid

[Proxy Group]
# 策略组：手动选择或自动延迟探测
Proxy = select, Auto-Test, Example-Node
Auto-Test = url-test, Example-Node, url = http://www.gstatic.com/generate_204, interval = 600, tolerance = 50

[Rule]
# 局域网与私有网段务必追加 no-resolve，避免域名先行触发本地 DNS 查询
IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
# 特定业务域名分流
DOMAIN-SUFFIX,github.com,Proxy
DOMAIN-SUFFIX,openai.com,Proxy
# 中国大陆 IP 直连与兜底规则
GEOIP,CN,DIRECT
FINAL,Proxy,dns-failed

[Host]
# 本地自定义静态域名映射示例
*.internal.example.invalid = 192.168.1.10
```

在阅读与编写 `Surge Conf` 时，建议特别把握三个工程细节：

1. **`#!MANAGED-CONFIG` 托管配置头的含义**：如果配置文件第一行带有 `#!MANAGED-CONFIG`，表明该配置由服务端托管，Surge 会按 `interval` 秒数自动向对应 URL 拉取最新节点并覆盖本地只读副本；若您手动在客户端中修改托管配置的节点或规则，下次自动更新时可能会被重置。因此，**个人自定义调整应优先通过独立的「模块（Module）」叠加注入**，而非直接魔改托管配置正文。
2. **`no-resolve` 与 `dns-failed` 的协作**：在 `IP-CIDR` 规则末尾加上 `no-resolve`，可以防止客户端在匹配规则阶段为了验证目标域名是否属于该 IP 段而提前发起阻塞式本地 DNS 查询；而末尾 `FINAL,Proxy,dns-failed` 中的 `dns-failed` 参数则告诉 Surge：当某个域名在本地 DNS 解析失败时，直接将其交给远端代理节点去解析并决定最终链路，大幅提升抗污染韧性。
3. **精简 `RULE-SET` 规模**：虽然 Surge 支持引用外部规则集列表，但盲目叠加数个动辄数十万行的文本去广告列表不仅会拖慢配置重载速度，还可能逼近 iOS 扩展内存上限引发掉线。

## 5. MitM、HTTP 抓包、脚本调试与跨端生态（Ponte / Mac / Apple TV）

如果说基础翻墙只需要节点与规则，那么 **HTTP 抓包（Capture）、MitM 解密、JavaScript 脚本调试** 以及 **跨苹果设备生态联动** 才是 Surge 5 不可替代的核心护城河。

### MitM 解密与脚本调试的标准安全工作流

开发人员或进阶用户在排查移动端 App 接口异常、调试自研 API 请求头或清理特定网页冗余响应时，会用到 Surge 5 的 MitM（中间人）解密功能：

1. **生成并本地安装独立根证书**：在 Surge 5 的「MitM」设置中点击生成仅属于您个人设备的 CA 根证书并安装描述文件，随后前往 iOS「设置 -> 通用 -> 关于本机 -> 证书信任设置」中手动开启对该 Surge 自签根证书的完全信任。
2. **严守 `hostname` 最小化白名单原则**：绝对不要在 `[MITM]` 的 `hostname` 中填入通配符 `*` 去解密全机所有 HTTPS 流量。一方面银行、支付与金融 App 普遍采用 SSL Pinning（证书固定），全量 MitM 会导致它们直接报网络错误拒绝服务；另一方面全量解密会极大推高扩展进程 CPU 与内存消耗。正确做法是只把当前需要调试的一两个特定域名精确写入 `hostname`。
3. **抓包与脚本（Script）验证后及时关闭**：打开 Surge「HTTP 抓包」开关复现请求，在「最近请求」中查看完整请求头、响应体与耗时，编写或测试对应 `[URL Rewrite]` / `[Script]` 规则；**调试完成后养成随手关闭「HTTP 抓包」与不必要 `MitM` 主机名的习惯**，节省电量与避免日志缓存暴涨。
4. **严格审计第三方脚本与模块**：网络上流传的各类 `.sgmodule` 或远程 `.js` 脚本能够读取并改写被 MitM 命中域名的所有请求头、Cookie 甚至账户 Token。切勿直接引用来源不明的第三方在线脚本 URL，使用前应先打开脚本源码逐行审阅其 `http-request` / `http-response` 目标范围，确认无异常外发逻辑后再本地加载。

### Surge 5 (iOS) 与 Surge Mac、Apple TV、Surge Ponte 的生态边界

很多拥有多台苹果设备的用户容易误以为「在 iPhone 上买了 Surge 5，就能顺便在 Mac 上免费用，或者所有功能都完全一致」。实际上各平台授权与产品形态有明确区隔：

| 苹果生态产品形态 | 授权与分发渠道独立性 | 核心能力差异与协同场景 |
|---|---|---|
| **Surge 5（iOS / iPadOS）** | App Store 独立分发（`id1442620678`），iPhone 与 iPad 登录同一私人购买账号可通用下载 | 移动端随身规则分流、HTTP 抓包、MitM 调试、Wi-Fi/蜂窝网络按需切换；也可配合 iCloud 同步配置档案（需谨慎避免覆盖不同端规则） |
| **Surge Mac（macOS 独立版）** | **不通过 Mac App Store 分发**，需从官网独立下载与独立购买桌面授权（见 [Surge Mac 档案](/software/surge-mac/) 与 [官方发布说明](https://nssurge.com/support/mac/release-notes/)） | 提供桌面级 Enhanced Mode（虚拟网卡接管终端/Docker）、Gateway 网关模式（充当局域网旁路由）及更充裕的桌面硬件抓包内存 |
| **Surge for Apple TV（tvOS）** | 随苹果生态版本支持与官方授权规则而定（以商店及官方说明为准） | 用于在 Apple TV 上直接承载分流代理，无需额外配置硬件软路由即可在客厅大屏播放流媒体 |
| **Surge Ponte（跨设备内网穿透）** | Surge 生态原生私有组网机制，需遵循官方版本与设备搭配授权条件 | 可将家中常驻在线的 Surge Mac 或 Apple TV 设为家端节点，在外出的 iPhone Surge 5 上直接安全回连家中 NAS、路由器管理页或内网服务，无需向公网暴露路由器端口 |

**重要提示**：购买 iOS 端 Surge 5 授权**并不会**自动赠送 macOS 端 Surge Mac 的授权。两者属于独立定价与独立发行的两套产品（具体跨端优惠或套餐政策需查阅开发者官网实时公告）。如果桌面端预算有限且仅需日常代理与分流，Mac 端完全可以选用开源免费的 [Clash Verge Rev](/software/clash-verge-rev/) 或 [FlClash](/software/flclash/)，并不强求桌面与移动端绑定同一软件品牌。

## 6. 常见故障定位矩阵与断网恢复流程

在配置 Surge 5 复杂规则或切换家庭/蜂窝网络时，偶发的配置语法错误、证书信任冲突或双层代理死锁都有清晰可查的日志依据。下表整理了六类典型问题的排查思路：

| 故障现象 | 最可能根因 | 标准化排查与修复动作 | 关联排障指南 |
|---|---|---|---|
| **导入托管配置提示失败或解析报错** | 订阅 URL 实际返回的是 Clash YAML / Base64 而非 Surge Conf、或订阅链接被本地网络阻断 | 检查服务商后台是否提供专门的「Surge 托管配置」链接；尝试切换蜂窝/Wi-Fi 重试，或联系机场客服核实格式 | [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/) |
| **所有节点测速超时或无法建立连接** | 手机本地系统时间误差、节点服务器已失效、或底层配置参数与当前 Surge 版本不匹配 | 检查 iPhone「设置 -> 通用 -> 日期与时间」开启自动校准；更新托管配置并查看「事件日志」中的具体 TLS/握手报错 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| **部分金融 / 银行 App 开启 Surge 后无法联网** | 在 `[MITM]` 中意外加入了该 App 域名（触发 SSL Pinning 校验失败），或系统开着 iCloud 专用代理冲突 | 从 `[MITM] hostname` 中移除金融类域名并加入 `skip-proxy`；若使用 Safari 异常，检查是否同时开启了 iCloud+ 专用代理（Private Relay） | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| **回家连上软路由 Wi-Fi 后手机反而彻底断网** | 家里已部署 [OpenClash](/software/openclash/) 等透明代理软路由，手机 Surge 仍在运行引发双层隧道与 Fake-IP 冲突 | 利用 Surge 的 Wi-Fi 例外策略或「按需连接 / 场景（SSID）切换」，在连接家庭软路由 Wi-Fi 时自动切换为直连或停用本地隧道 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| **特定 AI 或流媒体依然提示地区不支持** | 规则遗漏了鉴权或风控域名导致部分请求走了 `DIRECT`、旧连接缓存未清、或节点自身出口 IP 受限 | 打开 Surge「最近请求」过滤该 App 域名确认全部命中目标海外策略组；彻底杀掉目标 App 进程并开关飞行模式后重开 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| **关闭 Surge 开关后全机突然打不开网页** | 系统网络接口仍残留手动代理/异常静态 DNS、或底层按需规则立刻重新拉起了隧道 | 先关闭客户端内自动触发规则再关闭总开关；检查 Wi-Fi 详情页确认「配置 DNS」为自动、「配置代理」为关闭 | [退出后断网恢复指南](/diagnostics/post-exit-network-recovery/) |

### 同平台可替代与横向对比参考

如果您还在评估 iOS 端究竟应该买一次性买断的轻量化工具、兼容 Clash YAML 的工具，还是完全免费的开源跨平台客户端，可以先阅读 [Shadowrocket、Stash 与 Surge 5 横向深度对比](/compare/shadowrocket-vs-stash-vs-surge/)，或对照以下同平台档案：

- [Shadowrocket](/software/shadowrocket/)：iOS / iPadOS 轻量代理工具（内核：自研引擎），App Store 一次性低门槛买断，适合纯翻墙分流、注重性价比与低内存占用的绝大多数用户。
- [Stash](/software/stash/)：iOS / iPadOS Clash 规则客户端（内核：Stash 自研兼容 Clash 内核），适合桌面端使用 Clash Verge Rev 且希望 iPhone 直接复用同一套 YAML 与 Override 的用户。
- [Quantumult X](/software/quantumult-x/)：iOS / iPadOS 规则与脚本客户端（内核：自研引擎），以精巧的策略组交互、HTTP 重写与脚本任务生态见长。
- [Hiddify](/software/hiddify/) / [Karing](/software/karing/) / [Clash Mi](/software/clash-mi/)：免费跨平台多端客户端矩阵，适合预算有限或追求手机与电脑操作界面完全统一的场景。

## 7. 相关订阅服务兼容性边界说明

使用 Surge 5 前务必牢记：客户端与机场服务没有任何从属关系。市面上不少仅提供自研客户端登录的机场并不提供 `Surge 托管配置`，哪怕部分机场开放了通用订阅，也可能只输出 `Clash YAML` 或 `Base64`，需要通过服务商官方提供的格式转换开关（如有）或选用原生兼容服务才可直接接入。

若您需要提前核查特定机场品牌或某档具体套餐是否明确支持第三方订阅与 Surge 生态，请直接使用本站 [五层兼容性查询工具](/compatibility/) 逐项查验，或结合 [免费客户端与付费机场服务边界说明](/guides/free-client-vs-paid-service/) 理清选购预算，切勿仅凭他人旧帖截图盲目下单长期年付套餐。

## 常见问题解答

### Surge 5 官方下载入口在哪里？如何确认自己没有下到山寨软件？
本次核对的官方唯一商店入口为 [Surge 5 App Store 官方页](https://apps.apple.com/us/app/surge-5/id1442620678)（数字产品标识为 `id1442620678`，非大陆地区商店请核对同一 ID 与开发商名称）。切勿在搜索引擎下载第三方网站提供的 IPA 安装包，也不要购买任何「已购共享 Apple ID」兑换码，以防遭遇远程锁机或订阅令牌窃取风险。

### 购买 iOS 版本的 Surge 5 授权后，会自动获得 Surge Mac 桌面端授权吗？
不能假定，且实际上两者的授权体系相互独立。根据官方说明，Surge Mac 并不在 Mac App Store 上架，而是通过开发者官网独立分发与授权（见 [Surge Mac 档案](/software/surge-mac/)）。iPhone 与 iPad 之间只要在 App Store 登录同一已完成购买的私人 Apple ID 即可通用下载 Surge 5，但 Mac 端需单独评估授权规则或改用其他免费开源桌面客户端。

### Surge 5 的内购买断或订阅制费用，包含机场节点和海外流量吗？
完全不包含。App Store 中支付的买断或功能更新订阅费用全部归属于 Surge 软件开发者与苹果商店，换取的是软件高级网络调试、MitM、脚本与跨设备功能的使用权。如果您没有自行搭建合规境外服务器，仍需另行向支持 `Surge 托管配置` 的合规服务商购买网络订阅服务。

### Surge 5 能直接使用所有机场的套餐吗？手头只有 Clash 订阅怎么办？
不能保证。能否正常使用取决于服务商及您购买的套餐是否开放第三方订阅，以及是否提供原生的 `Surge 托管配置` 入口。由于 Surge 5 原生使用 INI 风格的 `Surge Conf` 语法而非 `Clash YAML`，如果机场完全不提供 Surge 链接，千万不要把带有个人账号 Token 的真实订阅地址粘贴到搜索引擎找来的陌生在线订阅转换网站中，建议联系服务商确认官方转换参数或改用原生支持 Clash 的客户端（如 [Stash](/software/stash/)）。

### 为什么网上再三警告绝对不能用共享 Apple ID 或破解版 Surge？
原因有两重致命威胁：首先，若误将共享账号登录到系统「设置 -> iCloud」顶部，账号原主人可利用「查找我的 iPhone」直接远程抹除您的全部数据并锁定设备进行敲诈；其次，破解版 IPA 或企业签名包常被植入恶意动态库，会在后台静默窃取您的托管配置 URL、节点密钥及 MitM 抓取的登录 Cookie，且企业证书随时会被苹果吊销导致软件彻底无法启动。

### 开启 MitM 功能后，为什么某些银行 App 或支付软件突然报网络错误？
这是正常的安全拦截保护机制。金融、银行与部分高安全级别客户端普遍启用了 SSL Pinning（证书固定），当系统检测到流经该域名的 HTTPS 握手证书被本地 Surge MitM 根证书替换时，会主动断开连接以防止中间人攻击。解决方式是严格遵守 `[MITM] hostname` 最小化原则，仅在需要抓包调试的特定测试域名上启用 MitM，并将银行、支付域名移出列表或加入 `skip-proxy`。

### 如果没有编程或抓包需求，普通用户有必要花高价购买 Surge 5 吗？
如果您日常需求仅仅是连接节点浏览网页、看流媒体与使用常见海外工具，并不需要 HTTP 请求抓包、MitM 解密调试、JavaScript 改写或 Surge Ponte 内网组网，那么轻量买断的 [Shadowrocket](/software/shadowrocket/)（适合通用订阅）或 [Stash](/software/stash/)（适合复用桌面 Clash 配置），乃至免费开源跨平台的 [Hiddify](/software/hiddify/)、[SFI](/software/sing-box-ios/) 往往更具性价比。

### 家里已经部署了 OpenClash 软路由，手机上的 Surge 5 需要一直开着吗？
不需要，且不建议在连接同一软路由 Wi-Fi 时同时开启手机端隧道。手机本地代理与路由器透明代理叠加会导致双重分流甚至因 Fake-IP 冲突而断网。建议在 Surge 5 中利用配置策略或「按需连接 / 场景切换」功能，设置连入家庭软路由 Wi-Fi SSID 时自动停止本地代理或切至直连模式，出门切回蜂窝网络时再自动接管。
