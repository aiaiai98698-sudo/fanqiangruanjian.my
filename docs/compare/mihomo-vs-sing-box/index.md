---
title: "Mihomo 与 sing-box 内核对比：协议覆盖、配置结构与客户端生态"
shortTitle: "Mihomo vs sing-box"
description: "拆解两大主流开源网络内核在配置格式（YAML vs JSON）、跨平台统一性、OpenWrt 适配及客户端生态上的差异。"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Mihomo 与 sing-box 内核对比：协议覆盖、配置结构与客户端生态

<div class="ss-answer-box">
<strong>核心对比结论（Answer-First）：</strong><strong>Mihomo（原 Clash.Meta）</strong>与 <strong>sing-box</strong> 是目前开源代理领域最核心的两大底层网络内核（均非单一图形客户端软件，而是驱动各类桌面、移动与路由器界面背后的协议引擎）。<strong>Mihomo</strong> 原生沿用并扩展了 <code>Clash YAML / Mihomo YAML</code> 配置生态，与绝大多数商业机场直接下发的订阅链接天然零门槛契合，在 Clash Verge Rev、FlClash、OpenClash、Nikki 中居主导地位；<strong>sing-box</strong> 则由 SagerNet 团队从零设计，采用强校验的 <code>sing-box JSON</code> 结构与二进制规则集（<code>.srs</code>），同时官方亲自维护覆盖 Android/iOS/macOS/Desktop 的原生客户端体系（SFA/SFI/SFM），在 Hiddify、Karing、HomeProxy、PassWall2 中广泛应用。选型的本质不是「谁网速快」，而是<strong>「您依赖机场现成 YAML 生态，还是追求结构化 JSON 统一平台与多格式兼容转换能力」</strong>。
</div>

## 关键维度对照表

在具体对比界面好看与否之前，工程选型应当先看底层内核的边界能力。下表严格依据 `data/compatibility.json`、`data/clients.json` 与 `data/software-releases.json` 核验档案整理两大内核的核心指标：

| 对比维度 | Mihomo（原 Clash.Meta） | sing-box |
|---|---|---|
| **内核项目定位** | 由 Clash.Meta 开源分支延续演进的现代规则代理内核 | SagerNet 团队从零构建的通用跨平台网络代理平台 |
| **原生配置格式** | `Clash YAML`、`Mihomo YAML` | `sing-box JSON`（严格 Schema 校验） |
| **核验覆盖核心协议** | Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC、WireGuard、**AnyTLS** | VLESS、VMess、Trojan、Shadowsocks、Hysteria 2、TUIC、WireGuard、**SSH** |
| **二进制规则集趋势** | `.mrs`（Mihomo Rule Set）与传统 YAML / text 规则 | `.srs`（sing-box Rule Set）与标准地理/域名规则 |
| **桌面与移动端主流 GUI** | Clash Verge Rev (`v2.5.10`)、FlClash (`v0.9.5`)、Clash Nyanpasu (`v2.0.1`)、Clash Party (`v2.0.5`)、Clash Mi (`v1.0.34.2003`)、Clash Meta for Android (`v2.11.38`) | Hiddify (`v5.9.15`)、Karing (`v1.2.28.3100`)、官方 SFA / SFI / SFM / Desktop（版本以官方页为准）、NekoBox（`1.4.2`，原项目已归档） |
| **OpenWrt 路由器插件** | OpenClash (`v0.48.002`)、Nikki (`v1.27.0`) | PassWall2 (`26.12.1-1`)、HomeProxy（版本以官方仓库为准） |
| **机场原生订阅直出率** | 极高（绝大多数主流机场直接下发 Clash YAML） | 原生 `sing-box JSON` 下发比例正在提升，常由 Karing/Hiddify 内置转换器兼容 Clash 订阅 |
| **配置调试与二次加工** | 适合人工阅读、局部 Merge 与 JS 脚本覆写 | 适合程序自动化生成、API 下发与严格类型校验 |

需要强调：**内核决定协议解析、DNS 处理与路由转发能力，但不决定物理跨洋光缆带宽**。同一条优质机场节点，分别跑在 Mihomo 与 sing-box 下并不会出现「一个跑 50Mbps、另一个变 500Mbps」的玄学差距。

## 架构演进与设计哲学：Clash YAML 延续派 vs 现代统一 JSON 平台

要理解为什么如今社区会分化出 Mihomo 和 sing-box 两大阵营，需要看清楚它们各自解决了什么历史问题。

### Mihomo：继承庞大用户资产的兼容演进路线

早期的 Clash 内核奠定了「一份 YAML 走天下」的行业事实标准：国内几乎所有中高端机场后台都开发了成熟的 Clash 订阅模板生成器，用户也积累了海量的策略组图标、分流规则列表与自动化覆写脚本。当原生 Clash 生态出现维护断层后，**Mihomo（Clash.Meta）** 扛起了继续演进的大旗：
1. **向后兼容老习惯，向前补齐新协议**：在不破坏既有 `proxies` / `proxy-groups` / `rules` 骨架的前提下，把原版长期缺失的 `VLESS`、`Reality`、`Hysteria 2`、`TUIC`、`WireGuard` 与 `AnyTLS` 等现代传输协议全部引入内核。
2. **高度聚焦客户端封装生态**：Mihomo 团队专注于把二进制内核做到极致的协议兼容性与规则匹配性能，再交由 Clash Verge Rev、FlClash、Clash Party、OpenClash、Nikki 等十余个独立图形前端去适配 Windows、Mac、Android 与路由器界面。
3. **代偿包袱**：为了照顾海量存量机场不规范的 YAML 模板，Mihomo 在配置解析器上必须保持极强的容错与兼容，配置语法中存在部分历史演进留下的字段习惯。

### sing-box：没有历史包袱的现代模块化全栈平台

与 Mihomo 不同，**sing-box** 从诞生第一天起就明确放弃了对旧版 V2Ray / Clash 历史杂乱配置的直接捆绑兼容，目标是打造一个「从服务端到客户端、从 Linux 网关到 iPhone 沙盒完全统一」的通用网络引擎：
1. **多入站 / 多出站对称架构**：在 sing-box 里，不仅客户端出站协议齐全，它自身还可以同时作为服务端、透明代理网关、DNS 服务器、Tailscale/WireGuard 组网端点来运行，架构极其规整。
2. **官方主导 Apple 与 Android 原生客户端**：除了第三方开发者基于 `libbox` 构建的 Hiddify、Karing，sing-box 官方团队自己还维护了面向 Apple 生态的 `SFI`（iOS）、`SFM`（macOS）、`SFT`（tvOS）以及面向 Android/Desktop 的 `SFA` / `sing-box for Desktop`（官方客户端目录：[sing-box.sagernet.org/clients/](https://sing-box.sagernet.org/clients/)），在 Apple 严苛的 `NetworkExtension` 内存沙盒环境下有着极深的原生调优经验。
3. **统一二进制规则集 `.srs`**：面对老式 `geosite.dat` 加载内存占用高的问题，sing-box 推动了轻量级编译规则集格式（与 Mihomo 推动 `.mrs` 异曲同工），大幅降低手机端与低内存嵌入式路由器上的规则加载开销。

## 协议栈覆盖与传输特性差异

在日常连接主流机场节点（`Shadowsocks`、`VMess`、`VLESS`、`Trojan`、`Hysteria 2`、`TUIC`、`WireGuard`）时，两大内核的重合度已超过 90%。但在前沿特性与边缘场景上，双方仍有各自独有的差异点：

| 协议与传输特性 | Mihomo 表现与定位 | sing-box 表现与定位 |
|---|---|---|
| **VLESS + XTLS Vision + Reality** | 完整支持，广泛应用于机场与自建场景；需核对对应 GUI 所打包的 Mihomo 核心版本 | 完整支持，配合 uTLS 指纹模拟，原生 JSON 字段清晰严谨 |
| **Hysteria 2 / TUIC（QUIC UDP 协议族）** | 完整支持，支持多端口跳跃（Port Hopping）等常见扩展特性 | 完整支持，内置多路复用与拥塞控制实现规范 |
| **AnyTLS** | 核验兼容矩阵中明确记录支持，适合部分特定新兴服务端部署 | 按官方最新发行版文档核对，早期主流兼容记录以 Mihomo 生态为先 |
| **SSH 隧道代理出站** | 通常不作为主流核心标准出站推广 | 核验矩阵明确支持原生 `SSH` 出站，方便运维人员直接把跳板机纳管进全局分流 |
| **链式代理与落地嵌套** | 通过 `dialer-proxy` 字段在 YAML 节点间实现多跳链式转发，配置非常直观 | 通过出站 `detour` 字段实现任意多级出站套娃，逻辑同样严谨清晰 |
| **多机场并发故障转移** | 通过 `proxy-providers` + `fallback` / `url-test` 策略组实现 | 通过 `outbounds` 中的 `urltest` / `selector` 组配合订阅转换工具实现 |

此外，在客户端「同时支持多核心」的特殊工具（如桌面端 `v2rayN`）中，若遇到某一条特定 `VLESS` 或传输参数在一个内核上报错，往往是因为两个内核对某项可选字段（如默认值、ALPN 或传输层分片参数）的严格度不同，不能直接把故障简单归咎于网络被阻断。

## 配置文件结构对比：YAML 与 JSON Schema 的工程利弊

对于需要自己编写或修改配置的进阶玩家、运维人员与机场技术团队而言，**YAML vs JSON** 的差异远不止「要不要写大括号」那么简单。

### 1. Mihomo YAML：人类可读性与局部覆写极友好

YAML 利用缩进表达层级，支持 `#` 注释，配合 `YAML Anchors`（锚点与引用 `&` / `*`）以及 Clash Verge Rev 的 Merge / JS Script，人类手写与日常微调非常高效。但 YAML 的经典陷阱也尽人皆知：**缩进多一个或少一个空格、或者不小心按出一个 Tab 制表符，整个文件就会解析报错**。

### 2. sing-box JSON：机器强校验与防错边界更严密

JSON 虽然不支持标准注释且括号繁多，手工从零手敲几十个节点颇为痛苦，但它的优势是**结构极其确定、不存在缩进歧义，且能通过 JSON Schema 在启动前零误差校验**。如果由机场后台程序或客户端界面（如 Karing / Hiddify / HomeProxy）自动生成下发，JSON 的解析出错率远低于人工拼接的字符串模板。

以下展示同一套最小化代理与分流骨架在两种内核下的真实写法对比（全部服务器与密钥字段均已脱敏占位，仅供语法结构对照）：

```yaml
# Mihomo YAML 最小分流配置骨架示意
mixed-port: 7890
mode: rule
dns:
  enable: true
  enhanced-mode: fake-ip
  nameserver:
    - https://dns.alidns.com/dns-query

proxies:
  - name: "Node-A"
    type: trojan
    server: example.invalid
    port: 443
    password: PLACEHOLDER_PASSWORD
    sni: example.invalid

proxy-groups:
  - name: "Proxy"
    type: select
    proxies:
      - Node-A
      - DIRECT

rules:
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - GEOIP,CN,DIRECT
  - MATCH,Proxy
```

```json
// sing-box JSON 对应最小分流配置骨架示意（现代 1.11+ / 1.12+ 需按具体版本规则集字段核对）
{
  "dns": {
    "servers": [
      { "tag": "dns_direct", "address": "223.5.5.5", "detour": "direct" }
    ]
  },
  "inbounds": [
    { "type": "mixed", "tag": "mixed-in", "listen": "127.0.0.1", "listen_port": 7890 }
  ],
  "outbounds": [
    { "type": "selector", "tag": "Proxy", "outbounds": ["Node-A", "direct"] },
    {
      "type": "trojan",
      "tag": "Node-A",
      "server": "example.invalid",
      "server_port": 443,
      "password": "PLACEHOLDER_PASSWORD",
      "tls": { "enabled": true, "server_name": "example.invalid" }
    },
    { "type": "direct", "tag": "direct" }
  ],
  "route": {
    "rules": [
      { "ip_is_private": true, "outbound": "direct" }
    ],
    "final": "Proxy"
  }
}
```

### 规则集（Rule-Set）的演进痛点

需要注意 sing-box 在近期版本迭代中对旧版 `geoip` / `geosite` 内嵌字段及实验性特性做了较大清理（转向全面使用标准 `rule_set` 远程/本地 `.srs` 规则集）。因此，在网络上直接复制两三年前的旧 sing-box JSON 模板时，极易遇到字段已废弃（Deprecated）导致核心拒绝启动的情况——**务必使用 `sing-box check` 命令校验与当前内核版本匹配的语法**。

## 全平台客户端生态版图（桌面、移动与官方图形端）

很多初学者容易混淆「内核」与「客户端」。实际上，无论 Mihomo 还是 sing-box，市面上都有多款不同定位的图形壳层可供挑选：

### Mihomo（Clash Meta）阵营代表客户端

1. **Clash Verge Rev（`v2.5.10`）**：Windows / macOS / Linux 桌面全功能标杆，Tauri 架构，强项是 Service Mode 与 JS/Merge 覆写。
2. **FlClash（`v0.9.5`）**：基于 Flutter 覆盖 Windows / macOS / Linux / Android，跨四端体验统一（原仓库已跳转至 `concord-net/FlClash`）。
3. **Clash Party（原 Mihomo Party，`v2.0.5`）** 与 **Clash Nyanpasu（`v2.0.1`）**：同为桌面端活跃开源增强分支（其中 Clash Nyanpasu 亦记录涉及 Clash Rust 探索），适合对比界面交互偏好；需注意原 `Mihomo Party` 已更名为 `Clash Party`，查阅旧教程时切勿误判为停更。
4. **Clash Mi（`v1.0.34.2003`）**：KaringX 出品的全平台轻量化 Mihomo 客户端，涵盖 Windows / macOS / Linux / Android / iOS。
5. **Clash Meta for Android（CMFA，`v2.11.38`）**：MetaCubeX 官方维护的 Android 原生规则客户端，包名 `com.github.metacubex.clash.meta`，勿与早期停更或同名混淆包混用。

### sing-box 阵营代表客户端

1. **Hiddify（`v5.9.15`）** 与 **Karing（`v1.2.28.3100`）**：目前跨五大系统（Windows / macOS / Linux / Android / iOS）人气极高的现代多协议客户端。正如 `compatibility.json` 所记录，它们底层采用 sing-box，但**内置了配置转换器以直接兼容机场下发的 Clash YAML 订阅与 Base64 订阅**，大幅降低了普通用户跨入 sing-box 生态的门槛。
2. **官方原生家族（SFA / SFI / SFM / Desktop）**：由 sing-box 官方项目方维护（版本号以官网与商店页为准），直接加载原生 `sing-box JSON` 或远程 sing-box 配置，适合极客玩家与不希望依赖第三方非官方转换逻辑的用户。注意 Apple 商店中官方应用名称与分发渠道可能存在变化，务必从官方 Apple 文档入口核实身份。
3. **NekoBox for Android（`1.4.2`，历史归档警示）**：早期极受欢迎的 Android sing-box 客户端，但根据本站档案核验，**原项目 `MatsuriDayo/NekoBoxForAndroid` 已于 `2026-11-21` 归档，且原资料记录其同名 Google Play 版本存在被第三方控制的警告**。当前新部署 Android sing-box 客户端时，**不宜再将已归档的 NekoBox 原项目列为首选**，建议转向活跃维护的 Karing、Hiddify 或官方 SFA。

## OpenWrt 软路由生态深度对比：OpenClash / Nikki vs HomeProxy / PassWall2

在家庭软路由与企业旁路由（OpenWrt / ImmortalWrt）部署领域，Mihomo 与 sing-box 的竞争尤为激烈，因为路由器 CPU 与闪存空间比电脑紧缺得多，同时还要直面 Linux 防火墙（`nftables` / `firewall4` vs 传统 `iptables` / `fw3`）的兼容门槛。

| OpenWrt 插件 | 底层核心 | 核验版本参考 | 固件与架构硬性门槛（核实要点） | 典型特点 |
|---|---|---|---|---|
| **OpenClash** | Mihomo (Clash Meta) | `v0.48.002` | OpenWrt LuCI（`x86_64`、`aarch64`、`mips`、`armv7`） | 功能最全面、老牌社区教程极多，兼容 Clash YAML 全家桶 |
| **Nikki** | Mihomo (Clash Meta) | `v1.27.0` | **明确要求 OpenWrt >= 24.10、Linux 内核 >= 5.13、firewall4 (`nftables`)** | 架构轻巧现代、面向新代 firewall4 透明代理设计，**不可直接承诺兼容 23.05 及更老固件** |
| **HomeProxy** | sing-box | 以官方仓库为准 | 定位 **ImmortalWrt / OpenWrt 23.05+（`firewall4`）**，明确 `ARM64` / `AMD64` 等架构 | 代码融入现代 LuCI，原生调用 sing-box 与 `.srs` 规则，**不可误以为适配全部老旧硬路由** |
| **PassWall2** | **sing-box + Xray-core** | `26.12.1-1` | OpenWrt LuCI（`x86_64`、`aarch64`、`mips`、`armv7`） | 沿袭节点列表与访问控制分流习惯，适合 Base64 订阅与多核心混用 |

部署路由器插件前，务必先通过 SSH 登录路由器执行以下命令核查固件分支、Linux 内核版本与防火墙架构，切勿盲目强装造成路由断网变砖：

```sh
# OpenWrt / ImmortalWrt 固件与架构前置核查命令
uname -a
ubus call system board
which fw4 fw3 nft iptables
df -h /overlay
```

如果 `ubus call system board` 显示您的固件仍在旧版 22.03/23.05，那么直接刷入明确要求 OpenWrt 24.10+ 的新版 Nikki 就会触发依赖错误；如果 `/overlay` 剩余空间只有几 MB，塞入数十 MB 的全量内核与 GeoIP 数据库同样会直接爆盘失败。更多路由器部署细节可参考 [OpenWrt 客户端固件前置条件指南](/guides/openwrt-client-requirements/)。

## 跨内核配置迁移、校验命令与常见坑点

如果您是自行托管配置文件或自己维护机场后端/私人服务器配置的高级用户，把配置在 Mihomo 与 sing-box 之间迁移时，建议养成「先本地校验语法，再加载重启服务」的工程习惯：

```bash
# Mihomo 命令行配置语法与规则合法性预校验
./mihomo -t -f /path/to/config.yaml

# sing-box 命令行配置 Schema 严格预校验
sing-box check -c /path/to/config.json
```

迁移过程中的四类高频故障如下：
1. **用 Hiddify / Karing 导入 Clash YAML 却出现个别节点报错**：虽然它们内置了 Clash 转换器，但转换器并非 100% 等同于原生 Mihomo 解析器。遇到极少数复杂 `dialer-proxy` 或特殊协议扩展字段转换失败时，应回到机场确认是否提供原生 `sing-box` 订阅或换用 Clash Mi / FlClash。
2. **Fake-IP 网段冲突导致 Docker 或局域网服务异常**：两款内核都支持 Fake-IP（默认常用 `198.18.0.0/16`）加速 DNS 响应。若企业内网或特定虚拟化网段恰巧占用了同一保留网段，需在对应配置内调整 `fake-ip-range` 并跳过内网域名。
3. **把第三方在线转换当成日常必经步骤**：如前所述，把付费订阅地址交给陌生在线转换网页存在密钥泄露隐患。若您常用 sing-box 原生客户端（如 SFA / SFI / HomeProxy），优先检查机场后台本身是否已经支持原生 `sing-box` 格式下发。

## 分场景选型决策矩阵

| 使用人群与核心诉求 | 推荐内核阵营 | 代表落地客户端组合 | 决策理由 |
|---|---|---|---|
| **购买主流机场订阅，追求桌面与软路由最省心直出** | **Mihomo** | 桌面 Clash Verge Rev + 手机 FlClash/Stash + 路由 OpenClash/Nikki | 机场 100% 优先保障 Clash YAML 订阅质量，几乎无需折腾转换 |
| **希望桌面与 iOS/Android 共用一套开源极简方案，兼容多种订阅** | **sing-box** | Hiddify 或 Karing 全平台覆盖 | 一款软件覆盖 Windows/Mac/Linux/Android/iOS，内置兼容 Clash 与 Base64 订阅 |
| **自建多协议节点（VLESS/Reality + Hysteria 2 + SSH）** | **sing-box**（或按需用 v2rayN 切核） | 官方 SFA/SFI/SFM 或 v2rayN（`sing-box` 模式） | 配置 Schema 严谨、支持 SSH 出站及完整多入站路由编排 |
| **新刷 ImmortalWrt / OpenWrt 24.10+ 现代化软路由** | **双强并立（看订阅格式）** | Clash 订阅选 **Nikki**；sing-box/Base64 选 **HomeProxy** 或 **PassWall2** | 两者均紧跟现代 `firewall4` (`nftables`)，彻底摆脱旧版 iptables 冗余链性能损耗 |
| **重度规则研发、需要 JavaScript 动态清洗机场节点** | **Mihomo** | Clash Verge Rev / Clash Party | JS 覆写、Merge 与可视化策略组生态目前最为成熟 |

## 实操交互工具延伸

如果您想逐项对照基于 Mihomo 与 sing-box 开发的 28 款图形客户端参数，可使用 [28 款代理软件横向参数对照工具](/compare/software/)；若需核对特定机场究竟开放了 Clash YAML 还是 sing-box 订阅入口，请使用 [五层兼容性查询工具](/compatibility/)。延伸阅读：[Clash、Mihomo 与 sing-box 架构全景解析](/guides/clash-mihomo-singbox-architecture/)、[Hiddify 档案](/software/hiddify/)、[Karing 档案](/software/karing/)、[Nikki 档案](/software/nikki/) 与 [HomeProxy 档案](/software/homeproxy/)。

## 常见问题解答

### 换用另一款代理客户端后需要重新购买机场套餐吗？
不需要。只要您的机场支持通用第三方订阅（且您自己保留了有效订阅链接），在符合套餐同时在线设备数上限的前提下，即可在不同内核的客户端之间免费切换或导出导入配置。若机场仅下发 Clash YAML 而您想试用 sing-box 生态客户端，可优先选用内置兼容转换器的 Karing 或 Hiddify。

### Mihomo 和 sing-box 哪个网速更快、延迟更低？
两者在纯协议转发性能上均为 Go 语言编写的现代高性能引擎，日常家用千兆宽带以内不会因为更换内核而产生可观的物理带宽差距。决定实际网速和晚高峰延迟的核心因素依然是您的本地宽带运营商、机场所购跨境线路质量（如 IEPL/IPLC 负载情况）以及节点物理距离。

### Mihomo 和之前的 Clash.Meta 是同一个项目吗？
是的，Mihomo 是原 Clash.Meta 开源项目更名延续后的现行官方名称。早期教程里提到的 `Clash.Meta` 内核与配置文件字段，在当代版本中均对应 Mihomo 生态（如 Clash Verge Rev、FlClash、Clash Meta for Android、OpenClash 与 Nikki 等）。

### 为什么 sing-box 的配置文件比 Clash YAML 看起来复杂很多？
因为 Clash YAML 的常见机场订阅把基础默认参数（如入站端口、DNS 默认行为、规则语法简写）高度封装了，而 `sing-box JSON` 遵循严谨显式的模块化 Schema（必须明确声明 `inbounds`、`outbounds`、`dns` 与 `route` 结构）。普通用户无需手工编写 JSON，直接使用支持机场订阅导入的 Karing、Hiddify 或 HomeProxy 图形界面即可。

### 我在 OpenWrt 上装了 Nikki 或 HomeProxy，为什么还是打不开国外网页？
OpenWrt 透明代理能否正常工作不仅取决于插件本身，还高度依赖固件版本、防火墙类型（`firewall4 / nftables` vs 旧版 `fw3`）、核心二进制文件是否对应路由器 CPU 架构（`x86_64` vs `aarch64` vs `armv7`）以及系统 DNS 劫持端口是否冲突。比如新版 Nikki 明确要求 OpenWrt 24.10 及以上与 Linux 内核 5.13 以上，不能直接照搬旧固件教程强装。

### 原来很出名的 NekoBox for Android 现在还推荐下载安装吗？
不建议作为新用户首选。经本站核验，原仓库 `MatsuriDayo/NekoBoxForAndroid`（版本 `1.4.2`）已于 `2026-11-21` 正式归档停止活跃维护，且历史资料明确记录了同名 Google Play 商店版本存在被第三方控制的风险警告。当前安卓端使用 sing-box 生态建议优先选择活跃维护的 Karing、Hiddify 或官方 SFA。

### Clash Mi 和 Karing 都是 KaringX 发布的，它们分别用了哪个内核？
它们是两款定位不同的独立软件：`Karing`（核验版本 `v1.2.28.3100`）底层采用 **sing-box** 内核，支持在同一个工具内兼容并转换 Clash 与 sing-box 规则；而 `Clash Mi`（核验版本 `v1.0.34.2003`）底层直接采用 **Mihomo（Clash Meta）** 内核，主打全平台轻量化原生 YAML 配置体验。

### 在同一个电脑上用 v2rayN 切换 Mihomo 和 sing-box 核心，为什么有些节点会失效？
不同内核在具体实现版本、TLS 指纹库、Flow 流控参数以及配置文件字段校验严格度上存在细微差别。在 `v2rayN` 这类多核心调度器中，换用另一内核后如果某条节点无法连接，应先查看软件底部的核心报错日志，核对节点协议与传输参数是否被目标核心当前版本完整支持。
