---
title: "Quantumult X下载与使用指南：规则、请求重写、脚本与DNS"
shortTitle: "Quantumult X"
description: "了解Quantumult X的官方入口、规则、请求重写、脚本与DNS、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "Quantumult X"
operatingSystem: "iOS"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Quantumult X客户端详解：规则、请求重写、脚本与DNS、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>Quantumult X（中文社区常简称圈X或圈 X）是面向 iOS 与 iPadOS（其他 Apple 设备兼容性以商店页为准）的闭源商业网络规则与脚本调试客户端，官方商店唯一产品入口为 App Store 页面（标识 <code>id1443988620</code>），具体当前版本号与售价以官方 App Store 页面为准。其底层采用自研引擎，使用专用的 <code>Quantumult X Conf</code> 配置语法与 <code>QX 订阅 / 节点列表</code>，在原生协议支持上重点涵盖 Shadowsocks、VMess、Trojan 以及依版本而定的 VLESS。软件本身是纯本地网络工具，不附带任何节点或机场流量；同时它并不直接原生通吃所有 Clash YAML 订阅，启用第三方脚本与 MitM 解密更须严格审慎审核。
</div>

<OfficialSourcePanel clientId="quantumult-x" />

## 1. 软件核心档案与技术规格

在 iOS 进阶网络工具阵营中，Quantumult X 长期以极高的界面美学、直观的策略组切换卡片、细粒度分流规则体系、HTTP 请求重写（Rewrite）与定时任务脚本（Task）而闻名。然而与直接拥抱 Clash YAML 生态的客户端不同，圈 X 拥有一套高度独立且严谨的配置语言与订阅边界。下表整理了经核验的核心技术档案。

| 参数项 | 核验记录与说明 |
|---|---|
| **软件名称与别名** | Quantumult X（常称圈X、圈 X、QX） |
| **软件分类** | iOS / iPadOS 高级规则与脚本客户端 |
| **支持平台** | [iOS](/software/ios/) / iPadOS（其它苹果设备支持状态以商店页实时信息为准） |
| **CPU 架构** | ARM64 (Apple)（由 App Store 按设备自动下发） |
| **系统要求** | iOS / iPadOS（最低系统版本以官方 App Store 页面为准） |
| **底层内核** | 自研引擎（独立协议解析与脚本运行时） |
| **协议覆盖（资料）** | Shadowsocks、VMess、Trojan、VLESS（具体传输参数支持依商店版本而定） |
| **配置与订阅格式** | Quantumult X Conf；QX 订阅 / 节点列表（`server_remote`） |
| **许可与费用** | 闭源商业软件（App Store 一次性买断付费，具体金额依商店国家或地区而异） |
| **官方核验版本** | 以官方 App Store 页面为准 |
| **最后核验日期** | 2026-12-14 |

### 为什么圈 X 与 Clash 系客户端不能混为一谈？

很多初次接触苹果代理工具的用户误以为“只要买了知名付费软件，任何机场给的链接都能直接扫进去用”，这在 Quantumult X 上极易碰壁：

1. **配置体系完全不同**：Clash / Mihomo 与 [Stash](/software/stash/) 围绕完整的 YAML 文件（节点、策略组、规则集全打包在一个配置里）运转；而 Quantumult X 采用分段式的 `.conf` 配置文件，将「服务器节点（`[server_remote]`）」、「分流规则（`[filter_remote]`）」、「重写（`[rewrite_remote]`）」解耦成相互独立的远程订阅模块，并由本地策略组（`[policy]`）重新编排引用。
2. **新协议演进节奏差异**：根据已核验资料，Quantumult X 引擎核心涵盖 Shadowsocks、VMess、Trojan 及依版本支持的 VLESS；而部分基于 QUIC 的极新传输协议（如 Hysteria 2 或 TUIC）是否受支持以及支持哪些参数，绝对不能套用 Mihomo 或 sing-box 的经验去盲目假定，务必核对当前 App Store 更新日志与机场节点实际协议清单。

## 2. 正规购买条件、商店核验与基础配置流程

Quantumult X 同样未在中国大陆区 App Store 提供下载，获取正版客户端必须在安全隔离与防伪核验上严格把关。

### 商店购买与账户安全准则

1. **锁定官方产品 ID `id1443988620`**：在外区商店检索时，请直接通过 [Quantumult X 官方商店页](https://apps.apple.com/us/app/quantumult-x/id1443988620) 进入并核对数字标识 `id1443988620` 与开发者信息。谨防任何刻意模仿“圈 X”名称与图标的高价按周自动扣费山寨应用。
2. **坚决远离「共享 Apple ID」与破解 IPA**：无论网络教程把“免费共享已购账号”或“免越狱签好名的破解版 IPA”宣传得多么方便，都隐藏着致命安全隐患。如果将陌生共享账号误登录进 iPhone 系统顶部的 iCloud 入口，原账号持有者可以立即通过「查找我的 iPhone」远程抹除您的手机数据甚至开启丢失模式勒索赎金；此外，被多次转手或异地登录的共享账号随时会被苹果停用或改密，导致应用无法更新。第三方修改版 IPA 更可能在二进制包内植入窃取节点密钥、劫持剪贴板或监听 HTTPS 内容的恶意代码。
3. **独立个人账号与 iCloud 隔离操作**：请使用您本人长期掌握邮箱和手机号双重认证（2FA）的个人邮箱注册非大陆区 Apple ID（如美区、港区、日区或新加坡区），仅在 App Store 右上角头像处切换媒体与购买账户，始终保持手机「设置」顶部的个人 iCloud 主账号不动，并使用苹果官方认可渠道购买的电子礼品卡完成买断支付。

<GuideSteps
  title="Quantumult X 核验安装与导入基础流程"
  platform="iOS / iPadOS"
  :prerequisites="[
    '确认设备满足系统要求（以官方 App Store 页面为准），并使用个人注册的非大陆区 Apple ID',
    '确认官方产品 ID 为 id1443988620，不安装第三方破解 IPA 或登录共享 Apple ID',
    '确认机场支持「Quantumult X 订阅」或提供标准节点列表（切勿直接硬塞 Clash YAML）'
  ]"
  :steps="[
    { heading: '核对商店身份并下载正版应用', detail: '通过上方官方来源面板进入 App Store，核对 id1443988620 后一次性购买安装；检查系统内无其它冲突 VPN 处于自动重连状态。' },
    { heading: '配置节点订阅（server_remote）', detail: '打开右下角风车图标进入设置，在「节点 -> 引用（订阅）」中粘贴服务商提供的 QX 节点订阅 URL 并保存拉取，核对节点协议与列表是否解析成功。' },
    { heading: '编排分流规则与全局模式', detail: '在「分流 -> 引用」与「策略」中配置基础规则集并关联您的节点策略组；主页长按右下角图标切换至「规则分流」模式，避免长期全程代理。' },
    { heading: '授权系统 VPN 并校验日志', detail: '打开右上角总开关并允许系统添加 VPN 配置；访问常用国内外网站后进入「网络活动」页面，核查请求命中的策略组与延迟记录是否准确。' }
  ]"
  rollback="如需停用或解决突然断网，先关闭 Quantumult X 右上角总开关；若因开启「按需连接」自动重连，请前往系统「设置 -> 通用 -> VPN 与设备管理」中取消按需规则后再断开 VPN，并确认 Wi-Fi DNS 恢复为自动。"
/>

## 3. 架构特性、协议边界与配置体系全解

要真正驾驭 Quantumult X，必须先读懂它的 `.conf` 模块化架构以及底层协议边界。不同于把一切都写死在一个大文件里的做法，圈 X 允许把复杂的路由网络拆分成多个分工明确的区域。

### Quantumult X Conf 核心区块解剖

| 配置区块标签 | 对应 UI 菜单 | 核心工程职责 | 日常维护安全提示 |
|---|---|---|---|
| **`[general]`** | 配置文件 -> 常规 | 控制全局过滤、UDP 白名单/黑名单、静态旁路（`excluded_routes`）、测速 URL 与图标主题 | 务必保留局域网私有 IP 段在旁路/直连逻辑中，避免内网设备访问异常 |
| **`[dns]`** | 设置 -> DNS | 定义直连 DNS 上游、DoH/DoT 加密解析器及特定域名静态映射（`server=`） | 慎重调整 `no-system` 参数；DNS 配置出错会直接导致无法域名解析或国内 CDN 漂移 |
| **`[policy]`** | 策略 | 定义策略组类型（手动 `static`、自动测速 `url-latency-benchmark`、故障转移 `available`、Wi-Fi 切换 `ssid`） | 尽量减少同时参与高频测速的 `url-latency-benchmark` 组数量，以免耗电或触发机场限流 |
| **`[server_remote]`** | 节点 -> 引用（订阅） | 挂载远程节点订阅 URL（即机场提供的 QX 节点列表链接） | 严禁将真实订阅链接填入来源不明的在线转换器；注意开启节点过滤避免无效信息节点入组 |
| **`[filter_remote]`** | 分流 -> 引用 | 挂载按域名/IP 划分的分流规则清单（`HOST-SUFFIX`、`GEOIP`、`FINAL`） | 切勿盲目叠加数十万行巨型远程分流表，以免触发 iOS 扩展内存上限崩溃 |
| **`[rewrite_remote]`** | 重写 -> 引用 | 挂载远程 HTTP 请求/响应重写规则，常见于 URL 重定向、去广告或响应修改 | 仅引入经自己逐行审查确认的可信极简规则，绝大多数重写必须搭配 MitM 才生效 |
| **`[task_local]`** | 工具 -> 脚本 / 定时任务 | 运行按 Cron 表达式定时触发的本地 JavaScript 脚本（如接口状态查询） | 严禁随意订阅网上的未知定时任务脚本，防止包含敏感请求或后台异常外联 |
| **`[mitm]`** | 设置 -> MitM | 管理本地生成的自签名根证书及需要进行 HTTPS 解密的主机名列表（`hostname`） | 日常纯科学上网用户**应当保持完全关闭**；绝对禁止导入他人分享的带私钥证书 |

### 协议覆盖边界与传输参数核对

在导入任何机场订阅或自建节点之前，需要对照 Quantumult X 的实际协议能力逐项排除不兼容风险：

1. **Shadowsocks**：完整支持主流 AEAD 加密套件（`aes-256-gcm`、`aes-128-gcm`、`chacha20-ietf-poly1305`），支持常见的 `obfs` 或 `v2ray-plugin` 传输配置；对于部分极新扩展如 SS-2022 密钥体系，需核对您设备上商店版本的具体更新说明。
2. **VMess / Trojan**：支持标准 TLS、WebSocket、HTTP/2 等常规传输承载。注意 VMess 对手机系统时钟极度敏感，如果手动修改过系统时间导致与标准 UTC 时间偏差超过 90 秒，握手会直接报超时。
3. **VLESS（依版本支持）**：早期历史版本的圈 X 并未提供 VLESS 支持，后续特定商店版本陆续加入了适配。如果您在机场后台勾选了 VLESS（尤其是搭配 Reality 指纹或 Vision 流控的节点），导入前务必核查当前商店版 Quantumult X 的协议说明与节点实际参数字段是否全部被识别，如果机场同时提供了 Trojan 或 Shadowsocks 备选节点且更稳妥，可优先对比测试。
4. **Hysteria 2 / TUIC 等 QUIC 系新协议**：目前许多新锐机场开始主打 Hysteria 2 或 TUIC，如果您的套餐全部节点均基于此类协议而当前版本的圈 X 尚未覆盖或参数不匹配，建议切换至明确记录支持的 [Shadowrocket](/software/shadowrocket/)、[Stash](/software/stash/) 或 [Karing](/software/karing/)，切勿强行用非官方第三方脚本试图“魔改接入”。

### NEPacketTunnelProvider 沙箱内存限制

和所有 iOS 合规代理客户端一样，Quantumult X 依托苹果 `NEPacketTunnelProvider` 网络扩展在后台过滤和转发全机流量。Apple 为该扩展进程设置了大约 **15MB 至 50MB** 的严格物理内存天花板。圈 X 玩家最容易踩的坑是“把网上一整套大而全的几万行分流规则 + 数十个巨型去广告重写库 + 几十个 JS 定时脚本”一股脑塞进配置里——一旦扩展内存冲破红线，系统内核 `Jetsam` 会瞬间杀掉隧道进程，导致网络突然中断并弹出系统重新拉起提示。保持 `[filter_remote]` 与 `[rewrite_remote]` 轻量化，是保证圈 X 长期不掉线的核心秘诀。

## 4. 策略组、分流规则、DNS 与资源解析器（Resource Parser）

Quantumult X 的精髓在于将节点、策略与规则分离后进行精细化流量调度。下面结合安全合规的配置片段，解析这四大核心模块的工作逻辑。

### 策略组（Policy）与规则（Filter）协同语法示例

以下是安全可读的本地配置结构片段，演示了如何编排自动策略与基础分流（不含任何真实节点密码或未知外链脚本）：

```ini
[policy]
# 手动切换总策略组，关联远程节点订阅 tag
static=Proxy, direct, img-url=https://example.invalid/proxy.png
# 自动测速优选组（按指定间隔测试延迟）
url-latency-benchmark=AutoBest, server-tag-regex=.*, check-interval=600, tolerance=30
# 根据当前连接的 Wi-Fi SSID 自动切换策略（如家中已有软路由则走 direct）
ssid=HomeSwitch, default=Proxy, "Home-WiFi-5G"=direct

[filter_local]
# 局域网与私有地址强制直连
IP-CIDR, 192.168.0.0/16, direct
IP-CIDR, 10.0.0.0/8, direct
IP-CIDR, 172.16.0.0/12, direct
# 指定开发域名走 Proxy 策略组
HOST-SUFFIX, github.com, Proxy
HOST-SUFFIX, openai.com, Proxy
# 中国大陆 IP 直连（依赖本地 GeoIP 数据库）
GEOIP, CN, direct
# 兜底策略
FINAL, Proxy
```

在配置策略组与规则时，有三个工程细节非常值得留意：

1. **善用 `ssid` 策略组规避家庭软路由冲突**：如果您家里路由器部署了 [OpenClash](/software/openclash/) 或 [PassWall2](/software/passwall2/) 全屋代理，在手机圈 X 中可以专门建立一个 `ssid` 类型策略组，设定连入家庭 Wi-Fi 名称时自动切换为 `direct`（直连），或者直接配置「设置 -> 按需连接」在家庭 Wi-Fi 下自动断开本地 VPN，彻底避免手机与软路由“双重代理套娃”引起的断流。
2. **理解 `HOST-SUFFIX` 与 `USER-AGENT` 匹配区别**：圈 X 支持基于域名后缀（`HOST-SUFFIX`）、域名关键词（`HOST-KEYWORD`）、IP 段（`IP-CIDR`）以及应用标识（`USER-AGENT`）进行分流。但需要注意，越来越多现代 iOS App 出于隐私与兼容考虑不再发送特征明显的 `User-Agent`，因此分流规则应当以准确的域名规则为核心，`User-Agent` 仅作为辅助。
3. **规则匹配次序决定一切**：在 `[filter_local]` 与 `[filter_remote]` 中，本地规则与引用规则按照预设顺序自上而下依次判定，一旦命中第一条匹配规则即停止向下查找。务必将精确的特定域名、局域网网段放在上方，而把 `GEOIP, CN, direct` 与 `FINAL` 放在最后。

### DNS 配置与防污染机制

Quantumult X 的 `[dns]` 模块允许极其细致的加密解析控制。常见安全调优建议包括：

- **保留可靠的国内加密或常规 DNS 处理直连解析**：例如在 `[dns]` 中明确为直连解析设定国内 DoH 或运营商 DNS（如 `server=223.5.5.5`、`server=119.29.29.29`），避免国内视频、网购和银行 App 被意外解析到海外 CDN 节点导致加载缓慢。
- **使用 `doh-server` 防止本地运营商劫持**：如果需要在本地侧保护特定 DNS 查询不被明文篡改，可合理配置加密 DoH 上游；同时在 `[general]` 中核对 `excluded_routes` 是否排除了内网段，确保局域网私有设备（如 NAS `.local` 域名或路由器后台域名）正常寻址。
- **避免重复叠加系统级 DNS 冲突**：当手机同时开启了 iCloud+ 的「专用代理（Private Relay）」时，Safari 的 DNS 与流量会尝试走苹果两跳中继，极易与圈 X 的接管逻辑打架。若遇到“微信、推特正常，唯独 Safari 网页打不开”，请优先检查并暂关系统设置里的 iCloud 专用代理。

### 资源解析器（Resource Parser）的正确用法与隐私陷阱

因为很多机场后台只提供通用的 Clash YAML、Base64 或 V2Ray 链接，却没有专门维护 Quantumult X 专用节点格式，圈 X 社区衍生出了 **`resource_parser`（资源解析器）** 机制——通过一段本地运行的 JavaScript 解析脚本，在订阅更新瞬间将外部格式实时转换成圈 X 能识别的节点与规则格式。

**请务必高度警惕以下两类高危误区**：

1. **绝不把真实订阅链接输入陌生在线转换网页**：无论网页宣称支持“一键转圈 X 订阅”多么方便，只要服务端经过了第三方网站服务器，您的机场订阅 Token 就已经明文暴露给建站者，极易导致流量被盗刷或隐私泄漏。
2. **慎用来历不明的远程 `resource_parser` 脚本**：即便在圈 X 本地运行解析器，也应优先选用开源仓库公开透明、代码可逐行审计且在本地离线运行的轻量解析脚本，或者直接在服务商后台获取原生支持的格式。如果您手头仅拿到了一份未知格式配置，可以先借助本站 [本地配置结构检查器](/compatibility/) 检验脱敏结构，再判断是否需要更换更匹配的客户端。

## 5. HTTP 请求重写（Rewrite）、Task 脚本与 MitM 绝对安全守则

除了基础科学上网与分流外，Quantumult X 之所以吸引大批高阶玩家，很大程度上源自它的 `[rewrite_local]`、`[task_local]` 与 `[mitm]` 调试能力。然而，**这也是整个 iOS 代理软件生态中最容易引发安全事故与金融 App 异常的功能区**，必须建立严格的工程安全意识。

### 什么是 HTTP 请求重写与脚本？

- **URL 重定向与拦截（`reject` / `302`）**：无需解密 HTTPS 载荷，仅基于请求 URL 进行 302 重定向、返回空响应（`reject-200` / `reject-img`）或直接拒绝连接（`reject`）。这种轻量操作对隐私和安全性影响较小。
- **请求头/响应体修改与 JS 脚本（`script-request-header` / `script-response-body`）**：允许通过 JavaScript 读取、篡改 HTTP 请求的 Cookie、Authorization 令牌或服务端返回的 JSON 数据体。**注意：对于绝大多数 HTTPS 加密网站，这类读写内容的操作必须开启 MitM（中间人解密）才能看到明文内容！**

### MitM（HTTPS 中间人解密）四大绝对安全铁律

一旦您在 Quantumult X 中生成并信任了自签名 CA 根证书、又开启了 MitM 总开关，就意味着圈 X 引擎拥有了在本地解密指定域名 HTTPS 加密通信的能力。请务必严守以下四条红线：

1. **如果您的目的只是正常访问海外网站、AI 工具或流媒体分流，完全不需要开启 MitM，也无需在系统里安装并信任任何 CA 证书！** 常规代理和域名分流全都在 TLS 外层完成，关闭 MitM 不仅绝对安全，还能显著省电并降低扩展内存占用。
2. **永远不要导入任何人分享的现成 CA 证书与私钥（P12 文件）**：如果一台设备安装了别人生成的带私钥根证书，只要处于同一网络或受该证书签发者控制，您的加密通信就存在被伪造信任的严重隐患。如确因自身开发调试需要使用 MitM，必须在您自己手机上的 Quantumult X 内部点击「生成新的 CA 证书」，并严格保管好该设备专属私钥，绝不导出发给任何人。
3. **只对经过您本人逐行代码审查的域名开启 `hostname`**：切忌使用网上的无脑懒人配置把 `*` 通配符或海量泛域名塞进 `[mitm]` 的 `hostname` 列表中，更不能在未读懂源码的情况下加载陌生第三方的 `script-response-body` 脚本，否则恶意脚本可以直接读取您在相应网站登录时的账号密码与 Session Cookie。
4. **金融、银行、证券与政务 App 的 SSL Pinning 强制排斥**：主流银行、支付与证券客户端都在代码里写死了服务端证书公钥指纹校验（SSL Pinning）。一旦您的 `[mitm]` 列表误伤了这些域名（或者启用了过于宽泛的匹配），银行 App 会直接判定当前处于中间人网络劫持环境而强行断网报错，甚至触发账户安全风控冻结。务必保持金融域名远离 MitM，调试完毕后立刻关闭 MitM 总开关并在系统「关于本机 -> 证书信任设置」中撤销信任。

## 6. 故障排查矩阵、配置备份与同平台替代对比

面对导入失败、策略不生效或特殊应用断网等常见状况，可以依据下表快速定位原因。

| 故障现象 | 常见工程根因 | 快速排查与修复方法 | 对应排查中心指南 |
|---|---|---|---|
| **粘贴机场链接后节点列表为空或报错** | 机场提供的是 Clash YAML 或 Base64 节点列表，未提供原生 QX 格式且未正确配置匹配解析方式 | 前往机场面板确认是否独立提供了 Quantumult X 专用订阅；切勿将 Clash 链接直接放入 `server_remote`；或用 [五层兼容性查询工具](/compatibility/) 核对格式。 | [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/) |
| **VLESS Reality 或 Hysteria 2 节点无法连接或提示不支持** | 当前版本引擎尚未完整覆盖特定极新传输协议或扩展参数字段 | 核对 App Store 商店当前版本号及官方更新日志对具体协议的支持清单；若协议确实不兼容，切换机场内其它稳定协议节点（如 Trojan / Shadowsocks）或更换支持该协议的客户端。 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| **开启代理后运行几分钟自动闪退断开** | `[filter_remote]` 与 `[rewrite_remote]` 挂载了超大规模规则或死循环 JS 脚本，突破 `NEPacketTunnelProvider` 内存红线触发 `Jetsam` 强杀 | 关闭不常用的巨型重写与多余定时任务，精简远程分流表至轻量必备集，保留充足扩展内存余量。 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| **开启 MitM 后某些购物、银行或企业 App 无法打开** | 触发了目标应用的 SSL Pinning 证书固定保护，或拦截规则误伤了关键鉴权接口 | 立即在圈 X 中关闭「MitM」总开关（或在 `hostname` 中移除相关域名并加 `-` 号排除），随后完全重启目标 App 验证。 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| **连接家庭 Wi-Fi 后策略没有自动切成直连** | 系统未授予 Quantumult X「定位权限（获取 Wi-Fi SSID 所需）」或 `ssid` 策略名称拼写不匹配 | iOS 获取当前 Wi-Fi 名称需要定位权限（仅使用应用期间）与精准网络状态；检查策略组内 Wi-Fi 名称是否严格区分大小写与空格。 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| **停止代理后全机网页无法打开** | 系统内其它 VPN 描述文件冲突、按需连接反复拉起，或系统 Wi-Fi 手动残留了错误 DNS 地址 | 前往系统「设置 -> 通用 -> VPN 与设备管理」确认关闭按需连接并断开 VPN；进入 Wi-Fi 详情确认 DNS 设为自动，开关飞行模式清理系统缓存。 | [退出后断网恢复指南](/diagnostics/post-exit-network-recovery/) |

### 配置文件本地备份与不可降级提示

因为 Apple App Store 不支持普通用户自行把应用降级回到旧版本，建议在每次大幅修改 `[filter_local]`、`[policy]` 或更新应用大版本前做好备份：

- 进入 Quantumult X 右下角配置页，点击「备份/恢复」或导出完整的 `.conf` 配置文件，将其保存在系统「文件（Files）」App 的「我的 iPhone」本地安全目录中（若开启 iCloud 同步，务必明确多设备间的配置文件不要互相踩踏）；
- 同步将您的原生节点订阅链接、个人自建节点信息安全备份在离线密码管理器内，避免配置文件损坏后无法重新拉取。

### 同平台可替代与进阶参考客户端

如果您希望在 iOS 上体验更完整的 Clash YAML 原生生态、更极简的轻量协议兼容性，或零软件花费的开源方案，可参考以下同平台客户端：

- [Shadowrocket](/software/shadowrocket/)：iOS / iPadOS 轻量代理工具（内核：自研引擎），支持协议极全（涵盖 Hysteria 2、TUIC、VLESS Reality），Base64/URI 导入上手简单。
- [Stash](/software/stash/)：iOS / iPadOS / tvOS Clash 规则兼容客户端（内核：Stash 自研兼容 Clash 内核），直接承接 Clash YAML 与 `Stash Override` 覆写生态，并支持 Apple TV 原生运行。
- [Surge 5](/software/surge-ios/)：iOS / iPadOS 高级网络调试工具箱（内核：Surge 引擎），专注工程级网络时间线抓包、实时诊断与 Ponte 组网（内购买断/订阅授权）。
- [Clash Mi](/software/clash-mi/) / [Karing](/software/karing/) / [Hiddify](/software/hiddify/)：跨平台免费方案，适合希望零预算覆盖多设备及直接使用 Mihomo / sing-box 内核的用户。

## 7. 相关订阅服务兼容性与订阅核验指南

选择机场或网络服务配合 Quantumult X 使用时，必须明确两项独立原则：第一，App Store 购买的软件授权不包含任何机场线路或流量；第二，**并非所有“支持 Clash”或“支持小火箭”的机场都默认直接提供原生 `Quantumult X` 节点订阅**。

部分服务商仅提供通用 Base64 订阅或专属自研客户端登录（此时若机场不输出 `QX 订阅 / 节点列表`，您要么依赖本地脱敏资源解析器做格式转换，要么需确认套餐协议在圈 X 中是否全面支持）。建议在购买前使用本站 [五层兼容性查询工具](/compatibility/) 逐层核验品牌是否提供第三方订阅、具体套餐权限以及节点协议（Shadowsocks / VMess / Trojan / VLESS）的实际匹配度；若希望进一步理清商业客户端与机场套餐的收费界限，可参阅 [免费客户端与付费机场服务边界说明](/guides/free-client-vs-paid-service/)。

## 常见问题解答

### Quantumult X能直接使用所有Clash订阅吗？

不能保证直接通用。Quantumult X 采用专用的分段 `.conf` 配置与 `QX 订阅 / 节点列表` 体系，而不是像 Stash 或 Clash Verge Rev 那样直接解析完整的 Clash YAML 文件。部分情况下虽可通过社区编写的本地资源解析器（Resource Parser）把部分机场节点转换导入，但复杂的 Clash 策略组、覆写脚本与特定扩展协议仍无法 100% 自动等价转换；切勿将真实订阅 URL 填入来历不明的在线转换网站以防凭证泄露。

### Quantumult X官方下载入口在哪里？

本次核对的唯一官方商店入口为 [Quantumult X 官方 App Store 页面](https://apps.apple.com/us/app/quantumult-x/id1443988620)（请认准数字标识 `id1443988620`）。该应用未在中国大陆区 App Store 上架，需要您使用本人自主注册并掌控双重认证的非大陆区 Apple ID 购买下载；本站不提供未经核实的第三方网盘安装包或共享账号。

### Quantumult X能使用所有机场套餐吗？

不能保证。实际能否正常使用取决于三重独立条件：第一，机场及您所购套餐是否开放第三方订阅（部分仅允许自研 App 扫码登录）；第二，机场是否提供了 Quantumult X 兼容的节点列表或可被安全解析的节点协议格式；第三，节点所采用的传输协议（如部分最新版本的 VLESS 变体或 QUIC 系协议）是否与您当前安装的圈 X 版本内核能力相符。

### 圈 X 是否支持 VLESS、Hysteria 2 和 TUIC 等新协议？

依据已核验资料，Quantumult X 重点覆盖 Shadowsocks、VMess、Trojan 以及依具体商店版本而定的 VLESS 协议。对于机场近来普遍新增的 Hysteria 2、TUIC 或特定 VLESS Reality 参数，不能直接套用开源 Mihomo 或 sing-box 客户端的经验去假定全面支持，购买节点前请务必核实当前 App Store 版本的实时更新说明；如果您的主力套餐全部采用此类协议，可优先评估 Shadowrocket、Stash 或 Karing。

### 普通日常上网需要开启 MitM（HTTPS 解密）和安装信任证书吗？

完全不需要。普通的科学上网、访问海外 AI 工具、看流媒体以及基于域名的 `HOST-SUFFIX` 分流，全部在 TLS 握手外层完成，根本不需要解密 HTTPS 流量内容。只有当您自行调试 HTTP 请求头/响应体修改或特定重写规则时，才需要临时在本地生成设备专属 CA 证书开启 MitM，且绝对不能导入任何陌生人分享的带私钥根证书。

### 加载他人分享的 JS 重写脚本或远程解析器有什么安全隐患？

高度危险。如果您在开启了 MitM 解密的前提下加载了未经代码审计的第三方 JavaScript 重写脚本，该脚本可以读取、篡改并向未知外部服务器回传您在对应 `hostname` 域名下的 Cookie、授权令牌乃至表单内容。此外，把机场订阅链接交给未知在线解析器或远程未知解析服务也会直接暴露您的账号凭据。任何脚本与规则在导入前，都应先确认来源开源透明并逐行审核。

### 为什么回到家连上 Wi-Fi 后，ssid 策略组没有按预期自动切换到直连？

常见原因有两个：首先，在 iOS 13 及以上系统，App 只有获得「定位权限（使用 App 期间）」并结合无线网络授权才能读取当前连接的 Wi-Fi SSID 名称，如果安装时拒绝了定位权限，圈 X 无法识别家里 Wi-Fi 名称；其次，检查 `[policy]` 中填写的 Wi-Fi 名称是否与路由器实际广播的名称完全一致（包括大小写与连字符）。如果您家里部署了软路由，也可以直接配合「按需连接」在家庭 Wi-Fi 下自动断开本地 VPN。

### Quantumult X 与 Stash、Shadowrocket 核心差异是什么？

三者均属于 iOS 端的一次性买断付费工具，但定位截然不同：**Shadowrocket（小火箭）** 极度轻量、协议极其全面（含 Hysteria 2/TUIC/VLESS）、上手门槛最低；**Stash** 专为兼容桌面端 Clash YAML 与 `Stash Override` 覆写设计，且覆盖 Apple TV 原生使用；而 **Quantumult X** 拥有独立的 `.conf` 分段架构、细粒度策略卡片、强大的 HTTP 重写与定时 Task 脚本生态，更适合喜欢手工编排规则、策略与接口重写的 iOS 进阶用户。
