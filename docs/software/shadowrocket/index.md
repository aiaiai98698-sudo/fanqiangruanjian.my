---
title: "Shadowrocket下载与使用指南：Apple设备规则代理、订阅及购买条件"
shortTitle: "Shadowrocket"
description: "了解Shadowrocket的官方入口、Apple设备规则代理、订阅及购买条件、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "Shadowrocket"
operatingSystem: "iOS"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Shadowrocket客户端详解：Apple设备规则代理、订阅及购买条件、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>Shadowrocket（俗称小火箭）是面向 iOS 与 iPadOS（其他 Apple 设备兼容性以商店实时页面为准）的闭源商业网络配置与规则代理客户端，官方唯一商店入口为 App Store 产品页（标识 <code>id932747118</code>），具体版本号、系统要求与售价以官方 App Store 页面为准。软件本身采用自研引擎，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC 与 WireGuard 等主流协议，兼容 URI 链接、Base64 订阅、Shadowrocket Conf 以及部分 Clash 订阅格式。Shadowrocket 属于纯本地网络工具，不包含任何节点或机场流量；购买软件后仍需配合合法自建节点或合规第三方服务订阅方可使用。
</div>

<OfficialSourcePanel clientId="shadowrocket" />

## 1. 软件核心档案与技术规格

在 Apple 移动端代理生态中，Shadowrocket 是普及度高、内存占用极其克制且长期维持活跃更新的轻量级工具之一。与桌面端常见的开源客户端不同，它依托 iOS 原生 Network Extension 框架运行，并在 App Store 中以一次性买断形式分发。下表汇总了基于官方商店页与项目档案核验的核心技术规格。

| 参数项 | 核验记录与说明 |
|---|---|
| **软件名称与别名** | Shadowrocket（中文社区常称小火箭） |
| **软件分类** | iOS / iPadOS 轻量级规则代理客户端 |
| **支持平台** | [iOS](/software/ios/) / iPadOS（部分 Apple Silicon Mac 兼容运行情况以商店页实时标注为准） |
| **CPU 架构** | ARM64 (Apple)（由 App Store 自动匹配设备分发瘦身包） |
| **系统要求** | iOS / iPadOS（最低系统版本要求以 App Store 当前商店页面为准） |
| **底层内核** | 自研引擎（单进程集成多协议解析与规则匹配） |
| **协议覆盖（资料）** | Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC、WireGuard |
| **配置与订阅格式** | Shadowrocket Conf / URI 链接；Base64 / Shadowrocket 订阅 / Clash 订阅 |
| **许可与费用** | 闭源商业软件（App Store 一次性买断付费，具体价格依商店国家或地区而异） |
| **官方核验版本** | 以官方 App Store 页面为准 |
| **最后核验日期** | 2026-12-14 |

### Apple 生态跨设备兼容边界

很多用户在 iPhone 上购买之后，会关心能否顺便在 iPad 或 Mac 上安装。按照苹果应用商店的通用购买（Universal Purchase）与芯片兼容机制：

1. **iPhone 与 iPad 共用权限**：只要两台设备在 App Store 登录了同一个已完成购买的私人 Apple ID，在 iPad 上即可免费重新下载适配大屏布局的 Shadowrocket，无需重复付费。
2. **Apple Silicon（M 系列芯片）Mac**：由于 M1/M2/M3/M4 系列 Mac 采用与 iPhone 同源的 ARM64 架构，若开发者未主动取消 macOS 商店可见性，部分用户可以在外区 Mac App Store 的「iPhone 与 iPad App」标签下找到并运行它。不过桌面端仍缺乏部分 macOS 原生增强代理或命令行系统代理联动能力，实际兼容状态及可用功能需以购买时商店页的「兼容性」清单为准。
3. **Intel 芯片旧款 Mac**：因指令集与系统架构完全不同，Intel Mac 无法运行 Shadowrocket，建议参考 [macOS 客户端专区](/software/macos/) 选用原生桌面客户端。

## 2. 正规获取途径、Apple ID 购买条件与安装步骤

由于 Shadowrocket 并未在中国大陆区 App Store 上架，获取正版软件的前置门槛集中在非大陆区 Apple ID 准备、商店防伪辨识以及账户安全隔离三个环节。

### 四项核心安全与防伪核验清单

1. **核对唯一数字产品标识（id932747118）**：外区商店搜索栏常存在大量名称接近、同样采用白色火箭图标的仿冒软件，部分山寨应用采用“免费下载 + 每周高额自动续费订阅”诱导扣费。点击购买前，务必核对目标页面的官方分享链接是否指向 [Shadowrocket 官方商店页](https://apps.apple.com/us/app/shadowrocket/id932747118) ，并确认开发者信息与历史更新记录完整真实。
2. **仅使用本人注册并掌控的个人非大陆区 Apple ID**：切勿购买来历不明的“成品黑号”，更不要在设备上登录任何网页、电报群或视频评论区提供的“免费已购共享 Apple ID”。一旦误将他人账号登录进手机系统「设置」顶部的 iCloud 账户，原账号控制者可以通过「查找我的 iPhone」直接远程抹除整机数据或开启丢失模式锁死设备进行勒索；即便只登录了 App Store，后续一旦该共享账号被苹果风控停用或改密，每次版本更新都会无限弹窗索要旧密码，导致无法升级新协议。
3. **分离系统 iCloud 主账号与商店下载账号**：安全切换外区商店的标准做法是，保持手机「设置」顶部的个人主力 iCloud 账号完全不动（确保照片、通讯录、备忘录与查找设备安全），仅打开「App Store」应用，点击右上角头像拉到底部退出当前商店账户，再登录您自己注册且已绑定手机号双重认证（2FA）的非大陆区 Apple ID 完成购买与下载。下载完毕后即可切回原区商店账号，已购应用不会丢失。
4. **严禁安装破解版 IPA 或来历不明的企业签名包**：网络流传的所谓“免越狱破解版小火箭 IPA”往往通过重打包插入恶意动态库，能够在后台静默窃取您的机场订阅链接、节点密码乃至剪贴板加密资产地址；同时企业证书或个人 7 天自签证书随时可能被吊销，一旦在无网环境下证书失效，应用将彻底闪退无法启动。

<GuideSteps
  title="Shadowrocket 核验安装与导入基础流程"
  platform="iOS / iPadOS"
  :prerequisites="[
    '确认设备满足系统要求（以 App Store 当前商店页面为准），且已登录本人掌控的非大陆区商店账户',
    '核对官方商店产品 ID 为 id932747118，不下载任何第三方修改版 IPA 或使用共享 Apple ID',
    '准备好合规的自建节点 URI 或机场提供的原生订阅链接（优先选用 Base64 / Shadowrocket 订阅）'
  ]"
  :steps="[
    { heading: '核对商店身份并完成正版安装', detail: '通过上方官方来源面板进入 App Store，核对开发者与 id932747118 无误后完成一次性购买并下载安装。' },
    { heading: '清理冲突的旧版 VPN 描述文件', detail: '打开系统「设置 -> 通用 -> VPN 与设备管理」，确认没有其它代理软件残留连接或开启自动重连抢占网络通道。' },
    { heading: '导入订阅并核对全局路由模式', detail: '在首页右上角点击加号选择类型 Subscribe 粘贴订阅 URL；拉取节点后将「全局路由」设置为「配置（Config）」而非全程代理。' },
    { heading: '授权系统 VPN 配置并验证连通', detail: '首次开启连接开关时允许系统添加 VPN 配置并验证面容/密码；先测试延迟与目标站点分流是否符合预期。' }
  ]"
  rollback="如需停用或排查断网，请先在 Shadowrocket 首页关闭总开关，若系统会自动重连则进入「按需连接」关闭触发条件；必要时前往 iPhone「设置 -> 通用 -> VPN 与设备管理」手动断开配置并核对 Wi-Fi DNS 是否为自动。"
/>

## 3. 协议矩阵、自研内核特性与流量接管机制

相比桌面端动辄拆分成“前端界面 + 外部 Mihomo/sing-box 核心”的架构，Shadowrocket 将协议栈、分流引擎与图形界面整合在一个自研二进制体系中。这种闭源一体化的工程取舍，使它在移动设备有限的硬件配额下具备极高能效比，但也决定了用户无法自行替换独立内核。

### 支持协议与常见参数边界对照

| 传输协议 | 资料支持状态 | 常见传输层与扩展参数要点 | 实操常见兼容注意 |
|---|---|---|---|
| **Shadowsocks** | 支持 | 支持经典 AEAD（如 `aes-256-gcm`、`chacha20-ietf-poly1305`）及现代 `2022-blake3-*` 系列 | 老旧订阅若仍采用已淘汰的流加密方式，可能因安全策略或配置异常无法握手 |
| **VMess** | 支持 | 支持 WebSocket、TCP、HTTP/2、gRPC 及 TLS 传输封装 | 最常见报错源于手机系统本地时间偏差超过 90 秒，导致认证时间戳失效 |
| **VLESS** | 支持 | 支持 XTLS Vision 流控与 Reality 抗探测传输 | Reality 需要节点服务端公钥（`pbk`）、`sid` 与指纹（`fp`）完整解析，旧版客户端需升级至新版商店包 |
| **Trojan** | 支持 | 基于标准 TLS 的 TCP/WebSocket/gRPC 承载 | 若自建节点使用自签名证书且未开启跳过验证或未配置正确 SNI，握手将直接重置 |
| **Hysteria 2** | 支持 | 基于 QUIC（UDP）的高吞吐拥塞控制协议，支持端口跳跃与 `obfs` 混淆 | 依赖手机端与蜂窝/Wi-Fi 网络放行 UDP 出站；若运营商严厉限速 UDP，吞吐会剧烈抖动 |
| **TUIC** | 支持 | 基于 QUIC 的低延迟异步多路复用协议（v5 令牌认证体系） | 需核对拥塞控制算法（如 `bbr` / `cubic`）及客户端最新版本中的具体参数解析 |
| **WireGuard** | 支持 | 基于 UDP 的现代内核级虚拟专网隧道，支持多端对等密钥配置 | 若与机场动态规则嵌套（例如链式代理），需注意 MTU 分片大小设置，建议在 1280 至 1420 间调优 |

### NEPacketTunnelProvider 内存天花板与 Jetsam 保护机制

在 iOS 操作系统安全模型下，任何第三方代理客户端都无法直接修改系统底层的内核路由表，而必须通过苹果提供的 `NEPacketTunnelProvider` 网络扩展（Network Extension）申请虚拟网卡权限。苹果为防止后台扩展进程过度消耗系统 RAM 影响前台应用体验，对 Network Extension 施加了极其严苛的内存限制——通常处于 **15MB 至 50MB** 的窄幅区间（随具体设备总内存与 iOS 系统版本略有差异）。

一旦代理扩展在运行过程中的峰值内存越过系统阈值，iOS 内核的内存回收机制（`Jetsam`）会**瞬间强制终止隧道进程**。在用户视角下，这通常表现为以下两种典型症状：

- 刷网页或看视频几分钟后，手机屏幕右上角或控制中心里的 `VPN` 标识突然自动消失，紧接着过几秒又被重新拉起；
- 表面上 `VPN` 图标依然挂在状态栏，但所有网页和 App 全部陷入无响应转圈状态。

因此，Shadowrocket 在日常配置中切忌像桌面端电脑那样同时挂载几十万行的文本广告过滤规则或数十个庞大的外部规则集，保持规则精简正是它在 iPhone 上维持长时间稳定不掉线的关键原则。

### 运营商 UDP QoS 协同与 HTTP/3（QUIC）处理

现代视频平台与大型海外站点普遍优先尝试使用基于 UDP 443 端口的 HTTP/3（QUIC）协议建立连接。当用户处于存在高强度 UDP 丢包或 QoS 限速的宽带或移动网络环境下，如果代理规则允许直连或转发异常 UDP 443 数据包，浏览器往往会经历长达十余秒的白屏超时，直到降级回落至标准 HTTPS（TCP 443）。

在 Shadowrocket 的进阶规则调优中，许多成熟的默认分流配置会加入一条拒绝规则，主动拦截目标端口为 443 的普通 UDP 流量（注意：这条规则仅针对经过隧道内部转发的应用层 QUIC 流量，**不会影响**客户端自身外层连接 Hysteria 2、TUIC 或 WireGuard 服务器所使用的 UDP 通信），从而迫使浏览器和视频 App 立即回退到稳定、低丢包的 TCP/TLS 通道，显著提升首屏打开速度。

## 4. 订阅格式兼容、Shadowrocket Conf 语法与分流规则实战

理解 Shadowrocket 如何处理不同格式的导入内容，是避免“明明节点通了却分流错乱”的核心。很多用户把机场提供的 Clash YAML 订阅链接直接粘贴进小火箭，却发现策略组和部分域名规则表现与电脑端不一致，这源于两者底层语法模型的本质差异。

### 三类主流导入格式的解析差异

| 导入格式 | 适用场景与来源 | 小火箭本地解析机制与工程注意点 |
|---|---|---|
| **Base64 / Shadowrocket 订阅（首选）** | 机场提供的「通用订阅」或「Shadowrocket 专用订阅」 | 直接解析标准节点 URI 列表并保留完整参数（包含最新 VLESS Reality 与 Hysteria 2 字段），配合小火箭本地独立的 `.conf` 分流规则文件运行，结构最稳定、内存占用最低。 |
| **URI 单节点链接 / 扫码导入** | 个人自建服务器或临时测试单条线路 | 支持 `ss://`、`vmess://`、`vless://`、`trojan://`、`hysteria2://`、`tuic://` 与 `wg://` 等标准链接，适合快速新增单节点。 |
| **Clash YAML 订阅** | 仅提供 Clash 链接的机场（部分新版支持自动转译节点） | 小火箭内建对 Clash 配置的节点解析器，可提取其中的 `proxies` 节点列表；但复杂的 Mihomo 专属字段、`proxy-providers` 远程集或 JavaScript 覆写脚本通常无法 1:1 映射。 |

如果遇到某个机场既没有提供 Shadowrocket 专用订阅，又附带了复杂的不兼容格式，**请绝对不要将包含个人账号 Token 的真实订阅 URL 粘贴进搜索引擎找到的陌生在线“订阅转换网站”**。在线转换服务端可以直接记录您的订阅凭证、盗用账号流量并窥探您的访问习惯。稳妥做法是先利用本站的 [本地配置结构检查器](/compatibility/) 进行纯浏览器本地脱敏检验，或者联系机场客服获取原生兼容入口。

### Shadowrocket Conf 配置文件结构解析

与 Clash 的 YAML 缩进语法不同，Shadowrocket 使用类 INI 的分段文本格式（`.conf`），主要由以下几个核心区块组成（以下为标准安全语法示例，不包含任何真实节点密钥或远程不受信任脚本）：

```ini
[General]
# 关闭系统级 bypass 避免关键请求绕过，保留局域网与本地回环直连
bypass-system = true
skip-proxy = 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, localhost, *.local
bypass-tun = 10.0.0.0/8, 100.64.0.0/10, 127.0.0.0/8, 169.254.0.0/16, 172.16.0.0/12, 192.168.0.0/16
dns-server = system, 223.5.5.5, 119.29.29.29
ipv6 = false
prefer-ipv6 = false

[Rule]
# 本地局域网与保留网段强制直连
IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
# 匹配特定海外开发或 AI 服务走代理策略
DOMAIN-SUFFIX,openai.com,PROXY
DOMAIN-SUFFIX,github.com,PROXY
# 中国大陆常见域名与 IP 段直连（依赖内置 GeoIP 库）
GEOIP,CN,DIRECT
# 未命中上述任何规则的兜底策略
FINAL,PROXY
```

在配置分流时，需要特别注意以下三个高频实操细节：

1. **正确选择「全局路由」模式**：在 Shadowrocket 首页，一共有「配置（Config）」、「代理（Proxy）」、「直连（Direct）」与「场景（Scene）」四个核心选项。日常使用**务必保持在「配置（Config）」模式**，这样国内银行、网购、微信和音视频才会走 `DIRECT` 本地直连，既节省机场流量与手机电量，又能避免国内网站风控；仅当排查某冷门海外 App 是否因漏配域名规则而断网时，才临时切换至「代理（Proxy）」做对比验证。
2. **`no-resolve` 关键字的作用**：在 `IP-CIDR` 规则末尾添加 `no-resolve` 极其重要。如果缺失该参数，每当手机访问一个域名时，小火箭都必须先在本地发起一次 DNS 查询拿到 IP 后再比对这条 CIDR 规则，这不仅增加首包延迟，还可能导致本该送给远端节点解析的海外域名在本地提前触发 DNS 污染。对于域名类分流应优先匹配 `DOMAIN-SUFFIX` / `DOMAIN-KEYWORD`，把 `GEOIP,CN,DIRECT` 放在规则靠后位置。
3. **慎用自动更新远程外部规则与 URL Rewrite**：虽然 `.conf` 支持 `[URL Rewrite]` 与远程 `RULE-SET` 引用，但引入未知第三方的全量广告过滤列表往往会瞬间塞满 Network Extension 内存。日常仅保留必要的精简分流配置即可；关于更详细的新手图文导入与分流逻辑，也可以结合阅读 [Shadowrocket 新手安装与分流设置指南](/guides/shadowrocket-setup/)。

## 5. On-Demand 按需连接、快捷指令自动化与多端同步安全

在苹果生态中，Shadowrocket 提供了高度成熟的底层自动化接口，让用户不必每次切换网络环境都手动打开应用点开关，但配置自动化时同样存在网络环路与深度链接安全陷阱。

### On-Demand 按需连接：避免家中“软路由 + 小火箭”双重套娃

如果您家中已经部署了运行 [OpenClash](/software/openclash/) 或其它透明代理插件的 OpenWrt 软路由，回家连上家里 Wi-Fi 后如果手机上的 Shadowrocket 依然处于开启状态，就会形成“手机隧道封装后的数据包再次被路由器尝试劫持或走 Fake-IP 冲突”的**双层代理死局**，轻则网速暴跌，重则彻底断网。

利用 Shadowrocket 的「按需连接（On Demand）」功能可以优雅地解决这一痛点：

1. 进入 Shadowrocket「设置 -> 按需连接」，开启按需连接总开关；
2. 添加「无线局域网（Wi-Fi）」例外条件，输入家里软路由对应的 Wi-Fi 名称（SSID），并将动作设为「断开（Disconnect）」；
3. 同时将默认的「蜂窝网络」或其它未知 Wi-Fi 动作设为「连接（Connect）」。

配置完成后，只要手机回到家连入指定家庭 Wi-Fi，iOS 系统会自动断开本地代理并无缝交由软路由网关接管；出门走出 Wi-Fi 覆盖切回 5G 蜂窝数据时，系统又会在几秒内自动恢复小火箭隧道。

### 快捷指令与 URL Scheme 自动化安全边界

Shadowrocket 支持苹果原生的「快捷指令（Shortcuts）」App Intents 动作与 URL Scheme（例如按特定 App 打开自动连接、切换全局路由模式或更新订阅）。在利用这些自动化功能时，必须牢记一条重要安全原则：**绝对不要直接点击社交媒体、论坛评论区或来历不明网页中提供的 `shadowrocket://add/...`、`shadowrocket://config/...` 一键导入链接**。

此类深度链接可以直接在无提示预览的情况下向您的客户端写入恶意节点、篡改默认 DNS 服务器、甚至强行加载带有危险转发规则的远程配置。任何外部配置文件或节点添加操作，都应当先复制原始链接到纯文本备忘录中核实域名与参数归属，确认干净后再手动粘贴导入。

### 备份策略与不可降级限制应对

由于 Apple App Store 的严格签名机制，普通用户无法像 Android 那样随心所欲把已升级的新版客户端回退到旧版本。在更新软件或大改 `.conf` 规则前，建议定期做好双层备份：

- **节点与订阅离线归档**：将机场订阅地址与自建节点二维码保存在本地加密密码管理器中，不要仅依赖客户端内部缓存；
- **配置文件本地导出**：进入 Shadowrocket「配置」页面，左滑或点击当前使用的 `.conf` 文件选择导出，保存至系统「文件（Files）」App 中的「我的 iPhone」本地安全目录。虽然软件也支持 iCloud 同步，但如您同时在 iPad 或 Mac 上存放了不同的分流策略，建议区分命名，防止多设备同步互相覆盖或将重型桌面配置误推给低内存旧款 iPhone。

## 6. 故障排查矩阵、退出断网恢复与同平台替代对比

即使安装了正版 Shadowrocket，实际使用中仍可能受系统开关、网络环境或配置格式影响出现断流、闪退或分流失效。下表梳理了六类最高发的工程故障定位思路。

| 故障现象 | 最可能根因 | 快速排查与修复动作 | 延伸排查指南 |
|---|---|---|---|
| **导入订阅提示格式错误或超时** | 订阅链接本身被污染阻断、机场后台输出格式与选择项不匹配、或设备处于低数据模式 | 确认机场页面是否明确支持 Shadowrocket 或 Base64 格式；检查系统 Wi-Fi 详情页是否误勾「低数据模式」；尝试更换网络环境重试拉取。 | [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/) |
| **所有节点测速全部超时（Timeout）** | 设备系统时间偏差、节点协议版本过旧、或机场订阅已过期未同步 | 检查 iPhone「设置 -> 通用 -> 日期与时间」是否开启「自动设置」（VMess 等协议对时间误差极敏感）；打开应用内「更新订阅」确认节点未失效。 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| **状态栏 VPN 图标频繁闪退消失** | 加载过大的广告拦截规则集触发 `NEPacketTunnelProvider` 内存上限被 `Jetsam` 强杀，或存在其它 VPN 抢占 | 删减冗余的几十万行文本规则列表，仅保留精简基础分流；前往系统 VPN 设置确认未同时开启企业 VPN 或其它安全软件守护进程。 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| **Safari 打不开但第三方 App 正常** | 开通了 iCloud+ 并开启了系统「专用代理（Private Relay）」，与第三方分流隧道产生双跳封装冲突 | 前往 iPhone「设置 -> 个人 Apple ID -> iCloud -> 专用代理」，在使用 Shadowrocket 期间暂时关闭专用代理或仅对特定网络关闭。 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| **节点显示连通但特定 AI / 流媒体报地区不可用** | 分流规则遗漏了 App 关联的鉴权域名、旧连接 socket 缓存未清除、或节点本身出口 IP 受限 | 查看 Shadowrocket「日志 -> 最近请求」，确认该 App 所有关联域名是否全部命中 `PROXY`；上滑彻底关闭目标 App 后切换节点重开；若仍受限则属节点出口 IP 属性问题。 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| **关闭开关后全机突然彻底断网** | 系统残留了异常的手动 HTTP 代理或无效的静态 DNS（如 `127.0.0.1`），或按需连接规则立即重新拉起了隧道 | 先在客户端内关闭「按需连接」再关总开关；随后核对当前 Wi-Fi 详情页中「配置 DNS」为自动、「配置代理」为关闭，并开关一次飞行模式刷新网卡堆栈。 | [退出后断网恢复指南](/diagnostics/post-exit-network-recovery/) |

### 同平台可替代与进阶参考客户端

如果您的使用重心偏向桌面 Clash 配置无缝同步、深度脚本抓包，或者希望零软件预算选用开源方案，可以参考以下同平台替代工具（核心定位与对比亦可查看 [Shadowrocket、Stash 与 Surge 5 横向对比](/compare/shadowrocket-vs-stash-vs-surge/)）：

- [Stash](/software/stash/)：面向 iOS / iPadOS / tvOS 的 Clash 规则兼容客户端（内核：Stash 自研兼容 Clash 内核），适合桌面端使用 Clash Verge Rev 且需要直接复用 YAML 与 Override 覆写的苹果用户。
- [Quantumult X](/software/quantumult-x/)：iOS / iPadOS 规则与脚本客户端（内核：自研引擎），以细粒度 HTTP 请求重写、JavaScript 任务脚本和策略组交互见长。
- [Surge 5](/software/surge-ios/)：iOS / iPadOS 高级网络诊断与抓包工具箱（内核：Surge 引擎），提供专业级流量事件追踪与 Ponte 组网能力，采用内购买断或订阅授权。
- [SFI（sing-box for iOS）](/software/sing-box-ios/)：由 sing-box 官方维护的免费开源 Apple 客户端，原生支持 `sing-box JSON` 配置。
- [Karing](/software/karing/) / [Hiddify](/software/hiddify/) / [Clash Mi](/software/clash-mi/)：跨平台免费客户端矩阵，适合在 Windows、macOS、Android 与 iOS 间保持一致交互或免软件购置成本的用户。

## 7. 相关订阅服务兼容性与选购边界

在选购机场订阅服务配合 Shadowrocket 使用时，必须坚持“工具归工具、线路归线路”的独立核算原则：一次性付费购买正版 Shadowrocket 仅代表您拥有了软件使用权，软件开发者与 App Store 均不提供任何境外代理节点或带宽流量。

同时，并非所有标榜“全平台支持”的服务商都允许在 Shadowrocket 中直接导入通用订阅（部分服务商仅提供封闭式自研客户端登录，或仅对特定高阶套餐开放第三方订阅权限）。以下收录品牌在其公开资料中明确记载支持 Clash 或 Shadowrocket 订阅格式（具体套餐的在售状态、设备在线数限制及协议适配细节，请点击进入品牌档案或使用 [五层兼容性查询工具](/compatibility/) 逐项核对，本站不以品牌宣传替代逐版本实测）：

- [光速云](/brands/guangsuyun/)（第一主推）— 资料记载支持自研客户端及 Clash、Shadowrocket 订阅；资料列 IEPL、部分套餐 IPLC 与 VLESS 等线路及七档套餐结构，具体各档限制需以购买页实时条款核对。
- [快狸](/brands/kuaili/)（重点商业推荐）— 资料记载主推自研客户端；Clash 与 Shadowrocket 第三方订阅在资料中注明仅限一次性订阅，且当前清单无对应一次性价格表，选购前务必确认实际权限。
- [小明 Cloud](/brands/xiaoming-cloud/)（普通收录）— 资料记载明确提供 Clash 与 Shadowrocket 第三方订阅入口，线路资料含内网穿透专线及 VLESS 等。

如需进一步理清免费开源客户端与商业服务之间的费用边界，建议延伸阅读 [免费客户端与付费机场服务边界说明](/guides/free-client-vs-paid-service/)。

## 常见问题解答

### 购买小火箭后还需要购买机场吗？

是的，除非您自己拥有合规搭建的海外服务器节点，否则购买软件后仍需另行取得合法可用的网络订阅服务。App Store 支付的一次性软件买断费用全部归属工具开发者与苹果商店，不包含任何节点线路、服务器带宽或流量配额，软件购买与服务订阅是完全独立的两笔支出。

### Shadowrocket官方下载入口在哪里？

本次核对的唯一官方商店产品页为 [Shadowrocket App Store 官方入口](https://apps.apple.com/us/app/shadowrocket/id932747118)（美国区商店示例地址，其它非大陆地区商店请同样核对数字标识 `id932747118`）。安装前务必核对开发者名称与版本历史记录；由于软件未在中国大陆区上架，切勿通过第三方网盘下载所谓破解版 IPA 或使用来历不明的共享 Apple ID。

### Shadowrocket能使用所有机场套餐吗？

不能保证。是否可用取决于三重条件：首先，服务商及您所购的具体套餐档位必须允许导出第三方订阅（部分仅限自研 App 登录或按套餐分级限制）；其次，订阅格式必须匹配 Shadowrocket 支持的 Base64、Shadowrocket 订阅或可解析的 Clash 订阅；最后，节点采用的传输协议（如 VLESS Reality、Hysteria 2 等）需要与您设备上已安装的最新版软件内核相匹配。

### Clash 订阅导入小火箭后，为什么分流规则和电脑端不完全一致？

因为两者的配置语法与执行引擎并不相同。Shadowrocket 导入 Clash YAML 链接时，主要负责提取其中的节点服务器参数并转换为本地节点列表，而电脑端 Mihomo 客户端依赖的复杂 `proxy-providers`、`sub-rules` 或特定 JavaScript 覆写脚本无法原样映射到小火箭的 `.conf` 体系中。日常建议优先使用服务商提供的原生 Shadowrocket 订阅或 Base64 订阅，并搭配轻量本地 `.conf` 分流规则。

### 为什么绝不能使用网上免费或低价购买的「共享 Apple ID」下载小火箭？

在个人设备上登录陌生人控制的共享 Apple ID 存在极高的安全与财产风险。如果误将共享账号登录进系统「设置」顶部的 iCloud 账户，账号控制方可以立即通过「查找我的 iPhone」远程抹除您手机里的全部数据，甚至开启丢失模式将手机锁成无法激活的砖头并借此勒索；此外，个人照片与通讯录也可能被同步泄露，即便只登在商店中也会因账号频繁异地风控或改密导致后续无法更新应用。

### 使用过程中状态栏右上角的 VPN 图标突然消失怎么解决？

这通常是触发了 iOS 系统对网络扩展进程（`NEPacketTunnelProvider`）的内存保护强杀机制（`Jetsam`），或者手机里同时运行着其它抢占 VPN 通道的应用。请先检查配置文件中是否挂载了几十万行的超大型文本广告拦截规则并予以精简，随后前往 iPhone「设置 -> 通用 -> VPN 与设备管理」清理多余的冲突配置，并确认未在「低电量模式」下运行繁重的规则更新任务。

### 为什么已经开启 Shadowrocket 代理，某些流媒体或 AI 应用仍提示地区不可用？

出现这种症状通常有三类原因：第一，分流规则遗漏了该应用用于身份验证或风控校验的关联域名，导致部分认证请求意外走了 `DIRECT` 本地直连，可在应用内的「最近请求」日志中核对；第二，应用在切换节点前已建立了旧的后台长连接或存在系统 DNS 缓存，需上滑彻底关闭目标应用并开关一次飞行模式后再冷启动；第三，节点本身出口 IP 被目标服务风控，此时需更换节点而非反复修改客户端设置。

### 在 iPhone 上购买正版后，可以在自己的 iPad 或 Apple Silicon Mac 上安装吗？

在 iPad 上可以通用下载：只要您在 iPad 的 App Store 中登录同一个已完成购买的私人非大陆区 Apple ID，进入已购项目或直接搜索进入 `id932747118` 产品页即可免费下载适配 iPadOS 的版本。至于搭载 Apple Silicon（M 系列芯片）的 Mac，是否允许直接运行 iOS 兼容版以开发者在 Mac App Store 的实时上架策略为准；Intel 芯片旧款 Mac 则完全不支持，需另行选择原生 macOS 客户端。
