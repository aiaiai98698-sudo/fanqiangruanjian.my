---
title: "Stash下载与使用指南：Clash风格规则、策略组与覆写"
shortTitle: "Stash"
description: "了解Stash的官方入口、Clash风格规则、策略组与覆写、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "Stash"
operatingSystem: "iOS"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Stash客户端详解：Clash风格规则、策略组与覆写、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>Stash 是面向 iOS、iPadOS、tvOS（Apple TV）及部分 macOS 设备的闭源商业 Clash 规则兼容客户端，官方商店唯一产品入口为 App Store 页面（标识 <code>id1596063349</code>），具体最新版本、平台授权范围与地区售价均以官方 App Store 页面为准。其底层采用 Stash 自研兼容 Clash 内核，支持 Clash YAML 配置体系与 <code>Stash Override</code> 覆写机制，在资料中涵盖 Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC 与 WireGuard 协议。软件本身不包含任何网络节点或机场流量；同时需要明确，兼容 Clash 风格并不等于与上游开源 Mihomo 内核在所有扩展字段上 100% 完全等同。
</div>

<OfficialSourcePanel clientId="stash" />

## 1. 软件核心档案与技术规格

在 Apple 生态的代理客户端谱系中，Stash 填补了一个非常明确的空白：让习惯在 Windows、macOS 或 Linux 桌面端使用 Clash Verge Rev、FlClash 或 OpenClash 的用户，无需学习另一套全新的 INI 配置语法，就能直接在 iPhone、iPad 与 Apple TV 上沿用同一份 Clash 风格规则与策略组逻辑。下表总结了基于官方资料核验的核心规格。

| 参数项 | 核验记录与说明 |
|---|---|
| **软件名称与别名** | Stash（App Store 商店全称：Stash - Rule Based Proxy） |
| **软件分类** | iOS / iPadOS / tvOS Clash 规则兼容客户端 |
| **支持平台** | [iOS](/software/ios/) / iPadOS / tvOS / macOS（具体跨端授权与系统要求以商店页为准） |
| **CPU 架构** | ARM64 (Apple)（由 App Store 自动下发对应设备二进制包） |
| **系统要求** | iOS / iPadOS / tvOS / macOS（最低版本要求以官方 App Store 页面为准） |
| **底层内核** | Stash 自研兼容 Clash 内核（非直接照搬开源 Mihomo 二进制） |
| **协议覆盖（资料）** | Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC、WireGuard |
| **配置与订阅格式** | Clash YAML / Stash Override（`.stoverride`）；Clash 订阅 |
| **许可与费用** | 闭源商业软件（App Store 一次性付费，实际定价随商店国家或地区而异） |
| **官方核验版本** | 以官方 App Store 页面为准 |
| **最后核验日期** | 2026-12-14 |

### 多平台生态协同定位（iPhone、iPad、Apple TV 与 Mac）

与早期仅专注手机屏幕的工具相比，Stash 在苹果全生态上的界面统一性是其重要优势：

1. **iOS 与 iPadOS**：在 iPhone 上提供清晰的策略组卡片、实时连接延迟测速与流量监控视图；在 iPad 大屏分栏下可以直接编辑、预览覆写模块以及检索命中规则的实时日志。
2. **Apple TV（tvOS 17+ 原生代理）**：自 tvOS 17 起，苹果向客厅电视盒子开放了原生网络扩展接口，Stash 在 tvOS 上实现了高度成熟的客户端形态，解决了以往 Apple TV 必须依赖电脑开热点或改造家庭旁路由才能顺畅使用流媒体分流的痛点。
3. **Apple Silicon Mac 协同**：通过同一个私人非大陆区 Apple ID，您可以在商店核对当前版本是否包含 macOS 适用范围，实现跨设备配置同步；不过具体多端兼容性与购买授权边界，始终应以购买时 App Store 商品页的「支持设备」列表为准。

## 2. 正规获取、多设备商店授权与初始化流程

由于涉及商业授权与网络扩展权限，获取正版 Stash 必须严格通过苹果官方商店渠道，切勿在账户安全问题上心存侥幸。

### 正规购买与账号安全红线

1. **认准唯一商店身份 `id1596063349`**：中国大陆区 App Store 未上架 Stash。切换非大陆区商店搜索时，务必通过 [Stash 官方 App Store 页面](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) 确认产品编号为 `id1596063349`，核对开发者落款与版本更新日志，谨防名字相近、诱导按周订阅的高价山寨克隆软件。
2. **严禁使用来历不明的「共享 Apple ID」**：任何在社交平台公开免费领取或低价购买的成品共享账号都伴随巨大风险。若误将该账号登录到手机系统「设置 -> 顶部 iCloud」，原控制者可立刻借助「查找我的 iPhone」远程擦除手机数据或锁定激活锁进行勒索；即便仅在 App Store 中临时登录，共享账号也极易触发风控锁死或被改密，使您购买过的应用日后彻底无法获取协议更新。
3. **正确注册与账号隔离方法**：使用自己专属的常用电子邮箱注册一个新的非大陆区 Apple ID 并开启手机号双重认证（2FA）；日常在系统「设置」顶部的个人 iCloud 主账号保持不变，仅在 App Store 右上角头像处切换媒体与购买账户，通过官方直营渠道或大型正规平台购买的正版礼品卡充值余额完成购买。
4. **杜绝破解版 IPA 与企业证书侧载**：网络网盘流传的所谓“免费破解版 Stash IPA”不仅违反软件许可，更可能被重打包注入窃密代码，直接把您的机场订阅 Token 和 HTTPS 请求记录回传至未知服务器；同时企业签名随时会被苹果吊销，导致断网后连重新签名安装都无法进行。

<GuideSteps
  title="Stash 核验安装与导入基础流程"
  platform="iOS / iPadOS / tvOS"
  :prerequisites="[
    '确认设备操作系统版本满足要求（以官方 App Store 页面为准），并已登录本人掌控的非大陆区 Apple ID',
    '确认官方产品 ID 为 id1596063349，不下载任何破解版 IPA 或使用共享 Apple ID',
    '准备好合规的自建配置或机场提供的 Clash YAML 订阅链接'
  ]"
  :steps="[
    { heading: '完成正版安装并核对设备权限', detail: '通过上方官方入口进入 App Store 下载正版 Stash，确认本地没有其它代理软件开启冲突的 VPN 自动连接。' },
    { heading: '导入 Clash YAML 配置文件', detail: '在首页「配置文件」栏选择「从 URL 下载」或「扫描二维码」导入 Clash 订阅，等待解析节点与策略组。' },
    { heading: '按需挂载轻量化 Stash Override', detail: '如需补充自定义分流或精简庞大规则，再单独导入来自可信来源的 .stoverride 覆写文件并核对文本内容。' },
    { heading: '授权 VPN 描述文件并验证分流', detail: '点击主页启动开关，按系统提示授权添加 VPN 配置；进入「策略」与「连接」页验证常用国内外域名是否准确分流。' }
  ]"
  rollback="若出现断网或策略冲突，先在 Stash 主页关闭代理总开关；若开启了按需连接导致自动恢复，请先关闭按需连接选项再停止 VPN。必要时可在系统「设置 -> 通用 -> VPN 与设备管理」断开连接并恢复默认配置。"
/>

## 3. Stash 兼容内核与上游 Mihomo 差异深度解析

许多教程习惯把所有能导入 Clash YAML 的客户端都笼统称为“Clash 换壳”，这在实际排障时会造成严重误判。**Stash 的底层采用自研兼容 Clash 内核，而不是直接打包上游开源的 Mihomo（原 Clash.Meta）核心**。两者虽然共享相似的 YAML 配置心智模型，但在字段解析、扩展规则、网络栈实现和脚本接口上存在明确边界。

### Stash 内核与上游 Mihomo 核心差异对照表

| 技术维度 | Stash 自研兼容 Clash 内核 | 上游开源 Mihomo (Clash Meta) | 迁移配置时的实际影响 |
|---|---|---|---|
| **基础节点与策略组** | 完整兼容主流 `proxies` 与 `proxy-groups`（`select`、`url-test`、`fallback`、`load-balance`） | 原生支持上述全部基础策略组与动态健康检查 | 绝大部分机场下发的标准 Clash 节点和策略组均可正常导入并切换 |
| **高级路由与子规则** | 遵循 Stash 自有规则引擎优先级与 `Stash Override` 体系 | 支持专属扩展如 `sub-rules`（子规则）、部分实验性 `dialer-proxy` 高级串联与特定 sniff 字段 | 从桌面 [Clash Verge Rev](/software/clash-verge-rev/) 照搬重度魔改的 Mihomo 专属 YAML 时，部分前卫字段会被忽略或报解析提示 |
| **规则集与地理库** | 支持 `rule-providers`、常规 `GEOIP`/`GEOSITE` 及内部优化加载 | 支持 `.mrs` 二进制规则集与全量 `GeoSite.dat` | 移动端受限于 iOS 扩展内存上限，直接照搬桌面端超大规模 `rule-providers` 容易在 Stash 触发内存保护重启 |
| **覆写与扩展机制** | 采用专用的 `Stash Override`（`.stoverride`）与独立 HTTP-Rewrite / Tile 面板脚本能力 | 采用 JavaScript / YAML Merge 覆写脚本（如 Verge Script / Sub-Store 脚本） | 不能把桌面端 Clash Verge Rev 的 JS 覆写函数原封不动塞进 Stash 覆写入口 |
| **网络接管底层** | 深度集成苹果 `NEPacketTunnelProvider` 与原生 DNS/TCP/UDP 协议栈 | 通过跨平台 Go/gVisor TUN 栈与系统路由表接管桌面/Linux 流量 | Stash 在待机功耗、iOS 蜂窝切换平滑度与 Apple TV 集成度上明显贴合苹果系统底层 |

正因为上述差异，判断一份机场订阅能否在 Stash 稳定运行，不能只看页面上是否写了“支持 Clash”，而需要确认节点协议字段、规则集体积以及是否包含专属 Mihomo 扩展语法。若需要提前检验配置结构兼容性，可以先使用 [本地配置结构检查器](/compatibility/) 做脱敏自查。

### 苹果 Network Extension 内存上限与稳定性控制

与所有合法上架 App Store 的 iOS/tvOS 代理软件一样，Stash 的内核必须运行在系统隔离的 `NEPacketTunnelProvider` 扩展沙箱内。Apple 会对这个扩展进程强制执行严格的 RAM 占用红线（历史上在 iOS 设备上约为 **15MB 至 50MB** 左右波动）。一旦规则解析、日志缓存或流量并发峰值越线，系统 `Jetsam` 守护进程会立刻杀死隧道。

因此，在 Stash 中使用 Clash 配置时有两条核心工程守则：

1. **避免在手机上加载“大而全”的广告屏蔽规则库**：如果机场或第三方模板中附带了十几万行正则表达式或动辄数十 MB 的远程广告黑名单，在 16GB 内存的桌面电脑上毫无感觉，但在 iPhone 上极易在拉取或首次匹配时引发隧道闪退重启。
2. **定期清理不需要的调试抓包历史**：若您临时开启过 HTTP 流量捕获或详细数据包调试，排查完成后应及时关闭详细 Body 记录，防止后台内存持续堆积。

## 4. Clash YAML、Stash Override 覆写机制与规则调优

Stash 最受进阶用户欢迎的功能之一，就是其优雅的 **`Stash Override`（覆写）体系**。当您使用的机场托管配置每隔几小时就会自动更新一次时，如果直接手动修改原始 YAML 文件，下次更新订阅后您自己加的定制规则会被瞬间冲掉。而通过挂载 `.stoverride` 覆写文件，您可以在“保持上游机场节点列表自动更新”的同时，无损叠加自己的 DNS 优化、额外域名分流或全局规则微调。

### 安全可靠的 Stash Override 结构示例

下面是一份精简、安全的局部覆写语法演示，仅展示如何无损追加规则与调整 DNS（不包含任何外部不受信任脚本或真实密钥）：

```yaml
name: "精简分流与 DNS 保护覆写"
desc: "在不修改上游机场托管配置的前提下，补充局域网直连与特定域名规则"

dns:
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query

rules:
  # 优先保障局域网与保留网段直连不进隧道
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  # 若上游规则遗漏特定开发或 AI 域名，通过覆写前插规则精准接管
  - DOMAIN-SUFFIX,github.com,PROXY
  - DOMAIN-SUFFIX,openai.com,PROXY
```

在编写或导入任何覆写（`.stoverride`）文件时，请注意以下三条实操边界：

1. **严格核对策略组名称一致性**：示例中的 `PROXY` 必须与您主配置文件中实际存在的策略组名称完全一致（例如部分机场将总策略组命名为 `节点选择` 或 `Proxy`）。如果名称对不上，Stash 会报错或导致规则失效。
2. **切勿盲目导入陌生人的“全功能去广告覆写”**：很多网盘或频道分享的 `.stoverride` 文件里不仅包含大量规则，还可能内嵌从第三方未知域名加载的 JavaScript `script` 字段及 `mitm` 主机名清单。如果未经阅读就开启了脚本与 MitM 权限，恶意脚本可以拦截并读取对应域名的请求头甚至敏感会话凭据。导入任何他人覆写前，必须先以纯文本打开确认其中不包含可疑 `http` / `script` / `mitm` 注入。
3. **规则排序的“先精确、后兜底”原则**：在 Clash 体系中，规则是自上而下顺序匹配的。`Stash Override` 追加的 `rules` 往往会插在主配置规则顶部（或按指定位置合并），因此务必确保局域网私有 IP 段（带 `no-resolve` 参数）以及国内关键直连域名位于 `MATCH`（或 `FINAL`）兜底规则之前。

### QUIC（UDP 443）丢包优化

在国内外运营商网络对 UDP 大包实施限速（QoS）的场景下，视频 App 或浏览器尝试连接目标站点的 HTTP/3（UDP 443）时常会出现十秒以上的转圈卡顿。在 Stash 的规则集中，可以通过精简规则拒绝目标为 UDP 443 的非代理业务流量（例如 `AND,((PROTOCOL,UDP),(DST-PORT,443)),REJECT`），迫使上层应用平稳回退到稳定的 TCP 443 TLS 通道；但需要注意，如果您的节点本身采用基于 UDP 的 Hysteria 2 或 TUIC 协议，节点外层发包由内核底层直出，切勿在物理网卡路由器侧误封节点服务器自身的 UDP 端口。

## 5. DNS 模式、Apple TV (tvOS) 客厅部署与家庭旁路由避坑

在移动设备与客厅大屏电视上部署 Stash 时，DNS 解析机制与局域网拓扑协同往往决定了最终的日常流畅度。

### Fake-IP 模式 vs Redir-Host 模式选择

Stash 默认广泛配合 Clash 生态标准的 **Fake-IP** 架构（通常分配 `198.18.0.0/15` 保留网段作为虚拟映射池）工作，同时也支持传统的真实 IP 解析（Redir-Host）模式：

- **Fake-IP 模式（多数用户日常首选）**：当手机或 Apple TV 请求一个海外域名时，Stash 引擎无需等待远端服务器耗时返回 DNS 结果，而是瞬间向系统返回一个 `198.18.x.x` 假地址并记下域名映射；当应用紧接着向该假 IP 发起连接时，Stash 再直接把原始域名交由节点服务器远端解析。这种方式首包延迟极低，且从根源上消除了国内本地 DNS 污染，分流命中精度极高。需要注意的副作用是，如果您在手机上使用 `ping` 或网络调试工具测试域名，看到的 IP 会是 `198.18.x.x` 虚拟地址，切勿将其误判为真实节点故障。
- **Redir-Host 模式**：适用于需要局部内网软件获取真实公网 IP，或者某些特殊企业内网客户端会检测 `198.18.0.0/15` 虚拟段并拒绝连接的场景。该模式下需重点配置 `fallback` 加密 DNS 与完善的 `fake-ip-filter` / 国内域名白名单，防止海外域名解析出现抢答污染。

### Apple TV（tvOS 17+）无键盘高速部署与遥控技巧

在 tvOS 上使用 Stash 时，用 Apple TV 遥控器逐个字母输入长达上百字符的机场订阅链接非常痛苦。您可以利用 Stash 提供的局域网协同能力优雅部署：

1. 确保您的 iPhone 与 Apple TV 连接在同一个家庭 Wi-Fi 局域网下，且已经在 Apple TV 的 App Store（登录同一购买账号）下载打开了 Stash；
2. 在电视端 Stash 进入配置同步或「从另一台设备同步 / 局域网导入」界面，屏幕上会显示局域网临时配对地址或二维码；
3. 使用手机端 Stash 扫描电视屏幕二维码，或在同一局域网浏览器打开电视端提供的本地推送网页，将提前复制好的 Clash 订阅 URL 直接一键推送到电视端即可；
4. 日常在电视上只需利用 Stash 简洁的 Tile 磁贴切换流媒体地区策略组（例如香港、台湾、日本、新加坡、美国），无需频繁折腾底层文本配置。

### 家庭 OpenWrt 旁路由与 On-Demand 避坑

如果您的家庭无线路由器已经运行了 [OpenClash](/software/openclash/) 或 [Nikki](/software/nikki/) 作为全屋透明代理网关，请务必在 iPhone 与 iPad 的 Stash 中配置 **On-Demand（按需连接）排除规则**：

- 将家庭 Wi-Fi 的 SSID 名称加入 Stash 按需连接的「断开（Disconnect）」条件中；
- 原因在于，如果家中软路由已经启用了 Fake-IP 透明代理，手机上的 Stash 也同时开启了 Fake-IP，手机向路由器发送 `198.18.x.x` 或已经封装过的数据包会触发**双重代理地址冲突**，导致回到家连上 Wi-Fi 反而全机断网。配置好按需断开后，手机回家自动交由软路由接管，出门切回 5G 自动拉起 Stash，体验彻底无缝。

## 6. 故障排查矩阵、安全边界与同平台替代对比

面对配置文件解析报错、隧道异常断开或部分应用提示地区受限，可以对照下表按层级排查。

| 故障现象 | 常见工程根因 | 排查与解决步骤 | 参考排查指南 |
|---|---|---|---|
| **导入 Clash 订阅报 YAML 语法或字段错误** | 机场提供的并非标准 Clash YAML（如误拿 Base64 / V2RayN 链接），或订阅中包含不兼容的冷门 Mihomo 专属语法 | 确认机场后台复制的是明确标注 Clash 的订阅；用 [本地配置结构检查器](/compatibility/) 检验脱敏文本；联系服务商确认是否提供标准 Clash 输出。 | [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/) |
| **开启后几分钟 VPN 图标消失或频繁断线** | 订阅或覆写内含数十万行正则/超大 `rule-providers`，导致 `NEPacketTunnelProvider` 超出系统内存上限被 `Jetsam` 强杀 | 精简冗余的大体积外部广告拦截规则集；停用不必要的远程脚本与全量流量捕获，重启 Stash 观察稳定性。 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| **Apple TV 或 iPhone 局域网推送导入失败** | 手机与电视不在同一网段（如一个连 5G 访客网络、一个连主网），或路由器开启了「AP 隔离」 | 确认两台设备接入同一主路由局域网子网；关闭无线路由器的客户端隔离（AP Isolation）设置；确保系统未拦截 Stash 的「本地网络」访问权限。 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| **切换节点或回家后网页打不开（Fake-IP 残留）** | 浏览器或 App 缓存了旧代理会话下的 `198.18.x.x` 虚拟 IP，或与家中软路由形成双层代理 | 回到家有软路由环境时先断开手机端 Stash；彻底上滑划掉浏览器或目标 App 重新冷启动，或开关一次系统飞行模式清空 DNS 缓存。 | [退出后断网恢复指南](/diagnostics/post-exit-network-recovery/) |
| **Safari 提示无法连接但其它海外 App 正常** | 系统开启了 iCloud+ 的「专用代理（Private Relay）」，在底层与 Stash 规则隧道发生封装路由冲突 | 前往系统「设置 -> 个人 Apple ID -> iCloud -> 专用代理」，使用代理软件时暂关系统专用代理后再刷新页面测试。 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| **开启 MitM 后银行、支付或证券 App 报错断网** | 金融类 App 强制校验服务器证书指纹（SSL Pinning），无法通过本地自签名代理根证书校验 | 除非专门进行安全开发调试，否则日常上网完全无需开启 MitM；如需调试务必将金融与支付域名排除在 MitM 主机名之外，不用时彻底关闭总开关。 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |

### MitM（HTTPS 中间人解密）与不可降级备份安全准则

1. **普通用户无需开启 MitM**：域名分流、SNI 规则识别与节点路由全部在 TLS 握手外层进行，不需要安装任何自签名 CA 根证书。只有当您自行编写且需要调试 HTTP 请求头/响应体重写时，才可在本地即时生成专属于当前设备的 CA 证书，且**严禁导入陌生人提供的带私钥根证书**。
2. **升级前本地配置备份**：受限于 App Store 签名机制，iOS 与 tvOS 应用升级后无法回退旧版本。修改复杂覆写前，务必将关键 `.yaml` 主配置和自己维护的 `.stoverride` 文件导出到系统「文件（Files）」App 本地目录妥善保存，订阅链接本身也应在密码管理器中离线留档。

### 同平台可替代与参考客户端

如果您在评估 Stash 之外的其它苹果生态方案，可结合自身技术偏好做对比（详细横评参见 [Shadowrocket、Stash 与 Surge 5 横向对比](/compare/shadowrocket-vs-stash-vs-surge/)）：

- [Shadowrocket](/software/shadowrocket/)：iOS / iPadOS 轻量代理工具（内核：自研引擎），安装包更小、兼容 Base64/URI 极佳，适合追求极简上手和低预算买断的用户。
- [Quantumult X](/software/quantumult-x/)：iOS / iPadOS 规则与脚本客户端（内核：自研引擎），采用专属 `.conf` 格式，侧重 HTTP 重写、Task 脚本与策略组交互。
- [Surge 5](/software/surge-ios/)：iOS / iPadOS 高级网络调试工具箱（内核：Surge 引擎），具备顶级抓包时间线、事件追踪与 Ponte 组网能力，采用内购订阅或买断授权。
- [Clash Mi](/software/clash-mi/)：全平台轻量化 Mihomo 客户端（内核：Mihomo (Clash Meta)），免费开源，适合希望免费体验原生 Mihomo 内核的跨平台用户。
- [Karing](/software/karing/) / [Hiddify](/software/hiddify/)：基于 sing-box 内核的免费开源跨平台客户端，内置转换器支持多格式混合订阅导入。

## 7. 相关订阅服务兼容性与选购边界

使用 Stash 之前必须明确软件与服务之间的商业界限：App Store 一次性付费仅购买 Stash 客户端软件授权，并不提供任何线路服务器或流量套餐。如果服务商不提供第三方通用订阅（例如只支持封闭自研客户端扫码登录），或者套餐明确限制仅允许某些特定格式导入，购买软件后依然无法使用该服务。

以下收录品牌在其资料中明确记载提供 Clash 订阅格式（具体套餐实际版本兼容度、同时在线设备数上限及价格条款，请点击品牌档案核对并借助 [五层兼容性查询工具](/compatibility/) 验证，本站不以名录记载等同于全版本已实测）：

- [光速云](/brands/guangsuyun/)（第一主推）— 资料记载：自研客户端及 Clash、Shadowrocket 订阅；资料列 IEPL、部分套餐 IPLC 及 VLESS 等线路，具体套餐限制需在购买前核对。
- [快狸](/brands/kuaili/)（重点商业推荐）— 资料记载：自研客户端；资料明确标注 Clash 与 Shadowrocket 仅限一次性订阅，且当前清单无对应一次性价格表，选购需谨慎核实。
- [小明 Cloud](/brands/xiaoming-cloud/)（普通收录）— 资料记载：资料明确列示支持 Clash 与 Shadowrocket 第三方订阅，线路资料记载含内网穿透专线与 VLESS。

若希望全面了解开源免费客户端与商业机场服务的权益差异，可继续阅读 [免费客户端与付费机场服务边界说明](/guides/free-client-vs-paid-service/)。

## 常见问题解答

### Stash支持Clash配置是否代表完全兼容Mihomo？

不能如此直接推断。Stash 采用的是自研兼容 Clash 内核，而非直接内置上游开源的 Mihomo（Clash.Meta）二进制代码。两者在常规节点协议、标准 `proxy-groups` 与主流分流规则上兼容性良好，但在部分较新的 Mihomo 专属语法（如 `sub-rules` 嵌套、部分实验性拨号链字段）以及 JavaScript 覆写脚本接口上存在差异，迁移复杂配置前应核对各自文档并精简无关字段。

### Stash官方下载入口在哪里？

本次核对的唯一官方商店入口为 [Stash 官方 App Store 页面](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)（请认准数字产品编号 `id1596063349`）。由于中国大陆区商店未上架该软件，您需要准备本人注册并开启双重认证的非大陆区 Apple ID 登录后购买下载；本站不提供任何第三方安装包或未经核实的镜像渠道。

### Stash能使用所有机场套餐吗？

不能保证。是否可用需要同时满足三项前置条件：第一，机场服务商必须面向您购买的套餐开放第三方 Clash 订阅链接（不少自研客户端机场完全不提供订阅 URL）；第二，订阅输出的内容格式符合 Stash 支持的 Clash YAML 标准；第三，订阅节点所采用的加密协议与参数（如 VLESS Reality 或 Hysteria 2 特定扩展字段）能够被您当前安装的 Stash 商店版本正确解析。

### 什么是 Stash Override 覆写？和直接修改主配置有什么区别？

`Stash Override`（扩展名为 `.stoverride`）是一种非破坏性的增量配置补丁机制。在机场托管配置设置定时自动更新的情况下，直接手改主配置 YAML 会在下次拉取订阅时被完全覆盖丢失；而挂载 Override 文件后，Stash 会在每次加载主配置时自动把您指定的 DNS 参数、额外 `rules` 分流条目或规则调整动态叠加进去，既保留了上游节点的实时同步，又长期维持个人定制规则不丢失。

### Apple TV 安装 Stash 后，怎么用电视遥控器快速导入长订阅链接？

完全不需要用遥控器在电视屏幕键盘上逐个字符输入长网址。您可以先在 iPhone 或 iPad 上安装正版 Stash 并确认与 Apple TV 处于同一局域网 Wi-Fi 下；随后在电视端打开 Stash 进入局域网同步或远程配置导入界面，利用手机端 Stash 扫码或通过同局域网浏览器打开电视端提示的本地地址，几秒钟即可把完整的 Clash 订阅链接或配置推送到 Apple TV 上。

### 为什么桌面端运行很顺畅的 Clash 配置，导入 iPhone 版 Stash 后却经常断流或闪退？

核心原因在于 iOS 的系统内存管控机制。苹果对所有代理应用底层的 `NEPacketTunnelProvider` 网络扩展施加了极严苛的内存红线（通常约在 15MB 至 50MB 区间），一旦峰值越界就会触发 `Jetsam` 强杀导致状态栏 VPN 图标消失。桌面端动辄包含几万行正则规则或超大 `rule-providers` 的配置文件直接导入移动端极易撑爆扩展内存，建议在手机端使用精简版分流规则并关闭不必要的大体积广告拦截列表。

### 日常使用在 Stash 和 Shadowrocket 之间应该如何选择？

如果您电脑端或家里软路由主力使用 Clash Verge Rev、FlClash、Nikki 或 OpenClash，希望手机、iPad 与 Apple TV 无缝复用同一套 Clash YAML 策略组、Fake-IP 逻辑及覆写习惯，选择 **Stash** 会明显更顺手；如果您只用几台苹果移动设备、主要需求是轻量省电地导入 Base64 / URI 订阅以及低成本快速连通，[Shadowrocket](/software/shadowrocket/) 往往内存更省、入门门槛更低。

### 使用 Stash 时开启 MitM（HTTPS 解密）需要注意哪些安全风险？

日常常规访问外网、看视频或按域名分流完全不需要开启 MitM 或安装任何描述文件根证书。只有当您确需使用 HTTP 重写或个人调试脚本时才需开启，且务必遵守三条底线：仅在本地即时生成设备专属随机 CA 证书，绝不导入他人分享的带私钥证书；绝不盲目开启来源不明的第三方覆写脚本；务必将银行、支付、证券及高敏感隐私域名保留在排除清单外，避免触发 SSL Pinning 报错或产生敏感会话泄露风险。
