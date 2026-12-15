---
title: "Shadowrocket、Stash 与 Surge 5 怎么选？iPhone 苹果代理软件横向对比"
shortTitle: "Shadowrocket vs Stash vs Surge"
description: "详细对比 iOS 端三大付费商业客户端在价格结构、规则语法兼容性、MitM 调试与 Apple TV 支持上的差异。"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Shadowrocket、Stash 与 Surge 5 怎么选？iPhone 苹果代理软件横向对比

<div class="ss-answer-box">
<strong>核心对比结论（Answer-First）：</strong>在 iOS / iPadOS 生态中，这三款均属于闭源商业软件（版本号均随 App Store 所在地区商店页实时更新，以官方页为准），但分工极其明确：<strong>Shadowrocket（小火箭）</strong>采用 App Store 一次性买断且入手门槛最低，原生通吃 <code>URI / Base64</code> 与部分 Clash 订阅，适合 80% 追求稳定省钱连通的日常用户；<strong>Stash</strong> 同为一次性买断（中等价位），原生围绕 <code>Clash YAML</code> 与 <code>Stash Override</code> 构建并跨 iOS / iPadOS / tvOS / macOS，适合桌面端使用 Clash Verge Rev 且想无缝复用 YAML 规则的苹果全家桶用户；<strong>Surge 5</strong> 则定位专业级网络调试与路由工具箱（免费下载 + 高阶买断/订阅内购），提供深度的 <code>Surge Conf</code> 托管配置、MitM 抓包与网关模式，适合 iOS 开发者与重度网络工程玩家。
</div>

## 关键维度对照表

与 Windows/Android 上百花齐放的免费开源客户端不同，苹果 iOS 生态受限于 App Store 审核规则、开发者签名成本以及 `NetworkExtension` 沙盒机制，长期由几款成熟商业软件主导。下表严格依据 `data/clients.json` 与 `data/software-releases.json` 核验档案整理三者核心差异：

| 对比维度 | Shadowrocket（小火箭） | Stash | Surge 5（iOS） |
|---|---|---|---|
| **官方商店入口** | [App Store (id932747118)](https://apps.apple.com/us/app/shadowrocket/id932747118) | [App Store (id1596063349)](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) | [App Store (id1442620678)](https://apps.apple.com/us/app/surge-5/id1442620678) |
| **当前版本状态** | 以官方页为准（随商店地区更新） | 以官方页为准（随商店地区更新） | 以官方页为准（随商店地区更新） |
| **软件授权与许可** | 闭源商业软件 | 闭源商业软件 | 闭源商业软件 |
| **定价与付费模型** | App Store 一次性付费（价格门槛最低，依地区而异） | App Store 一次性付费（中等价位，依地区而异） | 免费下载 + 应用内买断/订阅授权（高阶定位，按地区核对） |
| **底层代理引擎** | 自研引擎 | Stash 自研兼容 Clash 内核 | Surge 引擎 |
| **Apple 平台覆盖** | iOS / iPadOS（部分 Apple Silicon Mac 兼容） | iOS / iPadOS / **tvOS / macOS**（以商店为准） | iOS / iPadOS（Mac 版为官网独立分发的 Surge Mac） |
| **原生配置格式** | `Shadowrocket Conf`、`URI 链接` | `Clash YAML`、`Stash Override` | `Surge Conf` |
| **主流订阅接入能力** | `Base64 / Shadowrocket 订阅`、`Clash 订阅` | `Clash 订阅` | `Surge 托管配置` |
| **核验记录协议范围** | Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC、WireGuard | Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC、WireGuard | Shadowsocks、VMess、Trojan、Hysteria 2、TUIC、WireGuard（具体按版本核对） |
| **核心工程长板** | 轻量省电、协议全、导入形式最灵活、小内存容错强 | 原生 Clash YAML 策略组、覆写机制与 Apple TV 联动 | 专业级 HTTP/HTTPS 抓包（MitM）、脚本重写、详细网络诊断 |
| **最适配人群** | 仅求稳连的绝大多数 iPhone/iPad 用户 | 桌面用 Mihomo/Clash 系、希望手机直接沿用 YAML 规则的用户 | iOS/后端开发者、抓包调试需求者及网络极客 |

在选购前请务必牢记一条基本边界：**App Store 支付的软件费只是工具授权费，三款客户端均不附带任何节点或机场服务**；没有合法可用的自建服务器或合规机场订阅时，买了 App 也无法直接联网加速。

## 付费结构、跨设备授权与 Apple 生态分发边界

三款软件的定价模型和跨端授权策略完全不同，买错很容易造成重复支出或生态割裂。

### 1. 商店地区分布与一次性买断逻辑

由于合规上架政策原因，这三款应用通常不在中国大陆区 App Store 检索展示，需使用对应可用地区的自有 Apple 账号前往官方商店页核对实时价格并购买：
- **Shadowrocket 与 Stash**：均采用 App Store 标准的**一次性买断制**（价格因各区汇率与定价档位而异）。一旦使用您自己的自有 Apple ID 购买完成，只要账号不变，后续在您的 iPhone 与 iPad 上重新下载或换新机恢复购买通常无需再次付费。
- **Surge 5 与 Surge Mac 的独立授权边界**：Surge 5 在 App Store 属于「免费下载本体 + 应用内购买（买断或功能订阅）」。需要特别注意的是：**不要把 iOS 版的 Surge 5 授权与 macOS 版的 Surge Mac 混为一谈**。依据 Surge 官方文档及本站核验记录，**Surge Mac 并非通过 Mac App Store 分发**，而是从 [Surge Mac 官方发布说明页](https://nssurge.com/support/mac/release-notes/) 下载独立安装包并采用官网商业买断授权；购买 iOS 版并不自动等于拥有 Mac 版授权，两者的授权条款需以官网实时说明为准。

### 2. 账号合规与 Apple ID 安全红线

部分新手为了省下十几元至几十元的买断费用，会在社交平台或购物网站寻找陌生人提供的「共享 Apple ID」用来下载小火箭或 Stash。**从系统安全与个人资产保护角度，这是极度危险的操作**：
- 绝对不要在手机「设置」顶部的 **iCloud 主账户**中登录陌生人的共享 Apple ID，否则对方一旦触发远程锁定或「查找我的 iPhone」抹除指令，您的设备可能直接变砖或遭遇隐私照片/通讯录同步泄露；
- 更不要安装来源不明的第三方描述文件、企业签名包或所谓「破解版 IPA」，这类修改包极易被植入恶意劫持流量或窃取剪贴板凭证的后门。正规做法始终是注册并长期维护属于自己的可用地区 Apple ID，自行绑定合规支付方式完成官方商店购买。

## 配置格式、YAML 兼容度与协议支持深挖

如果您的机场同时提供了多种订阅地址，或者您自己手搓服务器配置文件，三款软件对配置语法的解析差异将直接决定「导入后能不能直接跑起来」。

### Shadowrocket：万金油式 URI 与 Conf 兼容

Shadowrocket 是三者中对**输入格式包容度最宽**的软件：
1. **URI 单节点与 Base64 订阅**：无论是单条 `ss://`、`vmess://`、`vless://`、`trojan://`、`hy2://` 分享链接，还是机场下发的标准 Base64 节点列表，Shadowrocket 都能直接扫码或粘贴导入。
2. **Shadowrocket Conf 规则体系**：通过 `.conf`（类 INI 分段结构）控制 `[General]`、`[Rule]`、`[Host]`、`[URL Rewrite]` 与 `[MITM]`。内置分流模块简洁高效，对主流机场的专属 Shadowrocket 订阅模板兼容度极高。
3. **Clash 订阅导入支持**：Shadowrocket 同样支持导入常见的 Clash 订阅链接，但其底层是**将其节点和基础规则转换成小火箭自身的运行逻辑**，对于极其复杂的 Mihomo 专属高阶语法（如深度嵌套 `sub-rules`、复杂 JS 覆写）并不等同于原生 Clash 客户端。

### Stash：专为 Clash YAML 生态而生的 Apple 客户端

Stash 的核心卖点就是让习惯了桌面端 **Clash Verge Rev / Mihomo Party / OpenClash** 的用户，在 iPhone 和 Apple TV 上不用再重新学一套 `.conf` 语法：
1. **Clash YAML 原生友好**：直接导入标准 Clash 订阅后，策略组图标、自动测速（`url-test`）、故障转移（`fallback`）与 `rule-providers` 的概念和桌面端高度统一。
2. **Stash Override（覆写机制）**：功能思路类似于 Clash Verge Rev 的 Merge 扩展配置，允许在不修改机场远端订阅的前提下，用本地 `.stoverride` 文件动态追加规则、覆写 DNS 或注入 HTTP 重写脚本。
3. **关键严谨边界（必须区分）**：正如 `clients.json` 中 Stash 档案所提示——**Stash 支持 Clash 风格配置，并不代表它与开源 Mihomo（Clash Meta）内核 100% 完全等价**。Stash 采用自研兼容内核，面对某些非常前沿或偏门的 Mihomo 私有字段时，具体协议字段与覆写能力仍需按当前 Stash 官方文档逐项核对。

### Surge 5：严谨的托管配置（Managed Profile）与协议边界

Surge 5 的 `.conf` 语法实际上是整个苹果生态多段式代理配置文件的「鼻祖级标杆」（Shadowrocket 与 Quantumult X 的早期规则语法均受其深刻影响）：
1. **托管配置（Managed Config）优先**：Surge 5 并非用来随便扫描一条裸 `vmess://` 二维码就开跑的工具，它需要完整的 `.conf` 配置文件（包含 `[General]`、`[Proxy]`、`[Proxy Group]`、`[Rule]` 等完整段落）。如果机场后台直接提供了「一键导入 Surge 托管配置」入口，体验会极其丝滑；如果机场只提供 Base64 或 Clash 订阅，Surge 用户就必须自己编写配置骨架或使用符合安全的本地转换方案。
2. **协议核对不可盲目推定**：根据目前核验档案，Surge 5 / Surge Mac 已覆盖 `Shadowsocks`、`VMess`、`Trojan`、`Hysteria 2`、`TUIC`、`WireGuard` 等协议；但如果您使用的是纯 **VLESS（尤其是 VLESS-Reality）** 节点，在选购 Surge 之前务必前往 Surge 官方当前发布说明核对目标协议的实时支持状态，切勿未核实就直接假定其全协议通吃。

以下对比一段脱敏后的规则语法结构差异（仅作语法认知对照，不可直接照搬生产）：

```ini
# Surge Conf / Shadowrocket Conf 典型分段规则片段示意
[General]
loglevel = notify
dns-server = 223.5.5.5, 119.29.29.29

[Rule]
DOMAIN-SUFFIX,apple.com,DIRECT
DOMAIN-KEYWORD,openai,ProxyGroup
IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
FINAL,ProxyGroup
```

```yaml
# Stash (Clash YAML) 及 Stash Override 典型规则结构示意
rules:
  - DOMAIN-SUFFIX,apple.com,DIRECT
  - DOMAIN-KEYWORD,openai,ProxyGroup
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - MATCH,ProxyGroup
```

## Apple iOS NetworkExtension、内存限制与后台稳定性对比

在 iPhone 上用代理软件，最令人抓狂的体验不是「测速慢」，而是「**锁屏十分钟后再亮屏，发现 VPN 图标还在但网页彻底卡死，或者微信/Safari 突然转圈半天**」。这背后与苹果 iOS 操作系统的底层沙盒限制直接相关。

### iOS `NEPacketTunnelProvider` 内存天花板

在 Android 上，代理客户端进程可以相对宽松地申请上百兆内存加载超大型 `geosite` / `geoip` 数据库；但在 iOS 上，所有网络代理客户端真正负责接管流量的都是系统拉起的 **NetworkExtension（`NEPacketTunnelProvider`）后台扩展进程**。苹果对该扩展进程施加了极度严苛的内存配额限制（通常仅有几十 MB 级别的活跃上限）：
- 一旦配置文件里塞入了数万条冗长的正则规则（`URL-REGEX`）或未经裁剪的巨型外部规则集（`rule-providers`），扩展进程的内存水位在峰值并发请求时一旦触顶，iOS 系统会毫不留情地将其 **Jetsam（内存溢出强杀）**。
- 表现出来的症状就是：网络突然短暂中断 2–5 秒，或系统 VPN 开关自动断开重连。

### 三款客户端在沙盒限制下的工程应对差异

1. **Shadowrocket（极简低开销引擎）**：
   - 自研核心代码高度精简，对超长规则表的内存优化做得非常成熟；即使在较老款的 iPhone 或接入包含大量域名规则的常见机场配置时，日常内存占用通常也能维持在安全水线之内，极少无故被系统杀后台。
   - 提供直观的「按需连接（On Demand）」规则，可根据 Wi-Fi SSID 或蜂窝网络状态自动开关，大幅减少无效保活功耗。
2. **Stash（现代 Clash 引擎的移动端裁剪平衡）**：
   - 由于 `Clash YAML` 与 `Mihomo` 生态的远程规则集（`RULE-SET`）往往体量庞大，Stash 在 iOS 端对规则索引结构与 GeoIP/GeoSite 内存映射做了专门优化，并提供「仪表盘磁贴（Tiles）」直观监控当前策略组延迟与流量，无需长期停留在主界面即可通过控制中心或小组件掌握状态。
   - 不过若用户自行往 Stash 导入了数个几十 MB 的全量广告拦截超大型规则列表，在低内存 iOS 设备上依然需要有节制地精简规则集，防止扩展进程超限。
3. **Surge 5（精细连接生命周期管理与硬件级调优）**：
   - Surge 引擎在连接池复用、DNS 并发控制与 TCP/UDP 超时回收方面以工程严谨著称。遇到 Wi-Fi 与 5G 蜂窝网络切换（Network Transition）时，能迅速清理失效半开连接，避免切换基站后长连接假死。
   - 配合系统级的网关与代理接管特性，长时间待机后的掉线率控制处于行业第一梯队。

## Apple TV (tvOS)、iPadOS 与 macOS 跨端联动体验

如果您不仅有一台 iPhone，家里还有 iPad、Apple TV 4K 机顶盒或者 Mac 电脑，三款软件的跨设备能力差距会立即放大：

1. **Apple TV（tvOS）支持度**：
   - 自 tvOS 17 起，苹果向第三方代理应用开放了 `NEPacketTunnelProvider` 原生接口，Apple TV 终于可以不依赖旁路由直接在电视盒子上运行代理软件。
   - **Stash** 在 App Store 商店档案与核验记录中已明确覆盖 `tvOS` 与 `macOS`，配合 iCloud 或统一托管订阅，可以在手机端扫码/授权把配置同步给客厅的 Apple TV 4K，非常方便。
   - **Shadowrocket** 与 **Surge** 在 Apple TV 上的可用形态与跨端同步能力需以各自当前地区 App Store 页面及官方更新日志为准（注：对于未直接购买 tvOS 端或想带全家游戏机/旧电视盒子上网的用户，**Surge Mac / Surge 5 局域网代理共享 / Ponte** 或在路由器部署 [OpenClash / Nikki](/software/openwrt/) 也是经典替代思路）。
2. **macOS 桌面复用成本**：
   - **Shadowrocket** 虽可在搭载 Apple Silicon（M 系列芯片）的 Mac 上作为 iPad 兼容 App 运行，但交互逻辑仍是触屏风格，通常不如原生桌面客户端（如 [Clash Verge Rev](/software/clash-verge-rev/)）顺手。
   - **Stash** 提供专门适配的 macOS 形态（具体购买与版本条件以对应地区商店页说明为准），能够与 iPhone 保持完全一致的 YAML 规则体。
   - **Surge Mac** 则是独立定价的旗舰桌面网络工具箱，支持全局虚拟网卡接管（Enhanced Mode）、本地网关接管与极其强大的远程仪表盘功能，定位与售价均明显高于常规开源免费桌面客户端。

## 抓包调试（MitM）、脚本重写与开发者工作流

对于普通用户，买代理软件只看「能不能打开网页、流媒体卡不卡」；但对移动端开发工程师、测试人员或高级玩家来说，**HTTPS 抓包（MitM）与请求/响应修改**才是核心生产力。

| 高级调试能力 | Shadowrocket | Stash | Surge 5 |
|---|---|---|---|
| **HTTP/HTTPS 抓包面板** | 支持基础流量日志记录与 HTTPS 解密开关 | 支持流量请求查看、规则匹配追踪与 HTTPS 解密 | **行业标杆级抓包引擎**（完整请求头、响应体、耗时瀑布流、WebSocket 解析） |
| **Header / URL 重写与脚本** | 支持常规 URL Rewrite 与基础 JavaScript 脚本 | 支持 Rewrite 与 Clash 风格 Override 脚本生态 | **极完善模块（Module）与 JS 脚本引擎**（含定时任务、本地调试日志） |
| **DNS 与握手耗时诊断** | 显示基础节点延迟（TCP/HTTPS 测速） | 支持策略组测速、按规则展示命中节点 | 可逐条拆解 DNS 解析耗时、TCP 握手耗时、TLS 握手耗时与首包时间 |
| **非系统代理环境调试** | 配合系统 VPN 接管全机 App 流量 | 配合系统 VPN 接管全机 App 流量 | 支持 Wi-Fi 代理分享给局域网其它手机抓包、支持 Ponte 穿透内网 |

### 启用 MitM 与安装 CA 根证书的安全红线

三款软件都支持配置 HTTPS 解密（MitM，中间人解密），但这必须在设备「设置 -> 通用 -> 关于本机 -> 证书信任设置」中手动信任由软件本机生成的根证书。请务必遵守两条安全纪律：
1. **根证书必须仅在本机生成、仅在本机使用**：绝对不要导入任何陌生博主或来历不明论坛提供的现成 `.p12` / `.cer` 证书，否则对方可无声解密您手机上的所有 HTTPS 银行、社交与密码请求；
2. **非必要不长期全局开启 MitM 解密**：日常不需要调试或运行特定模块时，建议只针对明确需要的主机名启用 MitM，避免与银行、政企、支付类 App 的证书锁定（SSL Pinning）机制冲突导致闪退或风控拒绝。

## 机场订阅接入避坑与 iOS 故障排查实操

在苹果端购买安装完成并导入机场订阅后，最常遇到以下四类问题，按顺序排查即可快速定位：

1. **导入订阅时提示失败或节点数为 0**：
   - **检查机场是否真开放了第三方订阅**：参考 [兼容查询工作台](/compatibility/)，部分机场（如 `隐形人`、`灵猫网络`、`SOGO云`、`闪跃`、`全球云`）明确采用专属客户端且不提供第三方订阅链接；若误购此类机场，Shadowrocket、Stash、Surge 5 均无法导入。
   - **检查订阅格式与软件对应关系**：给 Surge 5 导入了纯 Base64 链接、或给 Stash 导入了纯 v2rayN Base64 订阅（未经过 Clash YAML 模板渲染）都会报错。请回到机场后台点击对应的「复制 Surge 订阅」或「复制 Clash 订阅」入口。
2. **iOS 只能激活一个 VPN 通道的冲突**：
   - 无论您同时安装了 Shadowrocket、Stash、Surge 5 还是开源跨端工具（如 `SFI`、`Streisand`），iOS 系统同一时间只允许开启一个系统 VPN 配置。如果发现开关刚打开又自动弹回关闭，请检查系统「设置 -> VPN」里是否还有公司内网 VPN、某款广告拦截器或另一款代理软件处于激活或「按需连接」抢占状态。
3. **连接后微信/国内 App 正常，但境外网站全部超时**：
   - 首先核对 iOS 系统「日期与时间」是否开启「自动设置」（系统时间误差超过 60–90 秒会导致 VMess 与 TLS 握手大面积失败）；
   - 其次确认机场套餐流量是否耗尽或到达设备并发上限；
   - 若正在同时使用 Apple Silicon Mac 排查本地网络，可用以下命令检查 macOS 本机是否残留了其它代理工具的手动配置冲突：

```bash
# macOS (zsh)：核对当前系统时间（UTC）并检查网络接口是否残留冲突代理
date -u
networksetup -getwebproxy "Wi-Fi"
networksetup -getsecurewebproxy "Wi-Fi"
```

4. **Surge / Stash 规则命中了直连（DIRECT）却想走代理**：
   - 利用软件自带的「最近请求（Recent Requests）」或「连接日志」搜索目标域名，查看它究竟命中了哪一条规则（例如某些泛域名关键词误杀）以及对应的 DNS 解析结果是否被运营商返回了错误 IP。切勿在不看日志的情况下盲目切到「全局代理（Global）」模式了事——全局模式会把国内支付、网银与微信流量全部绕道海外服务器，既浪费套餐流量又导致国内 App 卡顿甚至风控。

## 分场景选型决策矩阵

| 您的具体需求与设备组合 | 推荐首选 | 备选方案 | 核心决策理由 |
|---|---|---|---|
| **第一台 iPhone 首次购买，预算敏感、只求日常稳用** | **Shadowrocket** | Streisand（免费内购需核对版本协议） | 一次性买断成本最低，兼容 Base64/URI/Clash 几乎所有常见格式，省电且上手快 |
| **电脑用 Clash Verge Rev / OpenClash，想让手机与 Apple TV 共用规则** | **Stash** | Shadowrocket（可基础导入 Clash） | 原生 Clash YAML + Stash Override 体系，支持 iOS/iPadOS/tvOS/macOS，规则无需重写 |
| **iOS/全栈工程师，需要完整 HTTP 抓包、JS 脚本重写与耗时分析** | **Surge 5** | Quantumult X（偏轻量脚本重写） | 顶级的 MitM 调试台、网络分层诊断与模块化配置体系，生产力价值远超差价 |
| **同时持有自建 VLESS + Reality 节点与机场订阅** | **Shadowrocket** 或 **Stash** | SFI（sing-box 官方 iOS 端） | 前两者在核验记录中均明确支持 VLESS；若用 Surge 请先以官方最新文档核实目标协议支持 |
| **仅在家里用，不想给每台 iPhone 都单独买客户端** | **OpenWrt 软路由（Nikki / HomeProxy）** | Surge Mac 网关模式 | 在家庭主路由/旁路由一次部署后，全屋苹果设备连接 Wi-Fi 即可无感使用（外出仍建议配小火箭） |

## 实操交互工具延伸

如果您想把 iOS 端备选（如 Quantumult X、SFI、Streisand、Potatso、Karing、Clash Mi）也纳入同一张对比表，可使用 [28 款代理软件横向参数对照工具](/compare/software/)；若需确认某家机场是否提供 Surge / Clash / Shadowrocket 专属订阅模板，请前往 [五层兼容性查询工具](/compatibility/)。延伸阅读：[Shadowrocket 客户端全档案](/software/shadowrocket/)、[Stash 客户端全档案](/software/stash/)、[Surge 5 客户端全档案](/software/surge-ios/)、[Shadowrocket 新手安装配置教程](/guides/shadowrocket-setup/) 与 [苹果 iOS 端软件专题汇总](/software/ios/)。

## 常见问题解答

### 换用另一款代理客户端后需要重新购买机场套餐吗？
不需要。只要您的机场支持通用第三方订阅（且您自己保留了有效订阅链接），在符合套餐同时在线设备数上限的前提下，即可在 Shadowrocket、Stash 与 Surge 5 之间免费切换或导出导入配置。唯一需要注意的是，部分机场可能只默认下发 Clash 或 Base64 订阅，导入 Surge 5 时需核对机场是否提供对应的 Surge 托管配置入口。

### 买了 iOS 版的 Shadowrocket、Stash 或 Surge 5，还需要另外花钱买节点吗？
需要。这三款软件本质上都是「本地网络协议解析与分流工具」，不包含任何服务器节点或跨境带宽流量。App Store 支付给软件开发者的费用仅用于解锁客户端软件授权；您必须自行搭建合规服务器，或另行购买支持对应订阅格式的第三方服务。

### 为什么不能用网上找的「共享 Apple ID」下载小火箭或 Stash？
使用陌生人的共享 Apple ID 存在重大设备安全与隐私风险。如果误将该账号登录进手机「设置」主 iCloud，对方可远程触发查找锁机或同步窃取照片、备忘录等个人数据；即便仅登录 App Store，也常因账号风控频繁验证导致软件无法正常更新。强烈建议注册并使用完全属于您自己的合规地区 Apple ID 购买。

### Stash 兼容 Clash YAML，是否意味着我在桌面端 Clash Verge Rev 写的 JS 脚本能直接搬过去？
不能直接等同。Stash 使用自研兼容 Clash 内核，对标准 Clash YAML 节点、策略组及主流规则集兼容度很高，但 Clash Verge Rev 桌面端特有的 JavaScript 全局覆写脚本与部分前沿 Mihomo 私有字段并不能保证 100% 逐字平移。在 Stash 中进行本地二次加工应遵循 Stash Override 的规范语法。

### 购买了 Surge 5（iOS 版）后，能在 MacBook 上免费激活 Surge Mac 吗？
不能假定自动互通。根据 Surge 官方发行说明与核验档案，Surge Mac 并不通过 Mac App Store 分发，而是采用官网独立授权的商业买断制；iOS 端的应用内购授权与 Mac 端授权属于独立产品体系，具体跨设备优惠或绑定条款请以 Surge 官方网站实时购买说明为准。

### 为什么 iPhone 挂着 Stash 或 Shadowrocket 锁屏一段时间后，偶尔会感觉网络卡顿？
除了当地移动基站切换与机场节点自身波动外，最常见的本地原因是配置文件里的规则集或分流正则过于臃肿，触发了 iOS 系统对 `NEPacketTunnelProvider` 网络扩展进程的内存上限保护（导致后台隧道进程被系统强杀重建）。建议精简不必要的超大型去广告规则列表，保持配置文件轻量化。

### 我已经在桌面端用 Clash Verge Rev，手机端买 Shadowrocket 还是 Stash 更合适？
如果您经常在手机端直接复用与桌面完全一致的 Clash 策略组结构、或者同时有 Apple TV（tvOS）需求，**Stash** 的规则心智迁移成本几乎为零；如果您只在手机上做常规连通、很少在手机端折腾复杂策略组，且机场同时提供了通用订阅或 Clash 订阅，性价比更高的 **Shadowrocket** 也完全足够日常主力使用。

### 我在国区 App Store 搜不到 Shadowrocket、Stash 和 Surge 5 怎么办？
由于地区商店合规分发政策差异，这三款应用目前通常仅在非中国大陆区的 App Store 商店上架。您需要自行注册并切换至对应可用地区的个人 Apple ID（如美区、港区或日区等），通过对应官方商店链接核实开发者身份与当前定价后下载安装，切勿通过第三方网页安装未签名或来源不明的安装包。
