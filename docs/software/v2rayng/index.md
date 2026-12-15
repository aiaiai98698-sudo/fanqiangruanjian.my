---
title: "v2rayNG下载与使用指南：Android节点管理、Xray与v2fly"
shortTitle: "v2rayNG"
description: "了解v2rayNG的官方入口、Android节点管理、Xray与v2fly、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "v2rayNG"
operatingSystem: "Android"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# v2rayNG客户端详解：Android节点管理、Xray与v2fly、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>v2rayNG是面向Android的网络配置与连接管理软件档案。本文重点研究Android节点管理、Xray与v2fly，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为Android客户端，支持Xray及v2fly核心；不要与桌面v2rayN混同。
</div>

<OfficialSourcePanel clientId="v2rayng" />

## 1. 软件核心档案与技术规格

v2rayNG 是由开发者 `2dust` 维护的开源 Android 原生代理客户端，在移动生态中长期承担 Xray-core（及兼容 v2fly 节点体系）标准载体的角色。需要从一开始明确区分：v2rayNG 是纯 Android 原生应用，界面交互、Android `VpnService` 隧道接管机制以及安装包格式都与面向 Windows / macOS / Linux 的桌面客户端 [v2rayN](/software/v2rayn/) 完全不同，两者仅在分享链接（URI）与 Base64 订阅协议层保持互通。以下档案参数均已对照项目官方仓库完成核验：

| 参数项 | 核验记录 | 工程选型提示 |
|---|---|---|
| **软件名称 / 别名** | v2rayNG | Android 专用客户端，切勿与桌面版 `v2rayN` 安装包混淆 |
| **软件分类** | Android 通用代理客户端 | 轻量原生界面，不绑定 Clash YAML 策略组语法 |
| **支持平台** | [Android](/software/android/) | 仅支持 Android 手机、平板、电视盒子及兼容安卓设备 |
| **CPU 架构** | `arm64-v8a` · `armeabi-v7a` · `x86_64` | 现代 64 位手机选 `arm64-v8a`；模拟器或安卓平板电脑可能用 `x86_64` |
| **系统要求** | Android 5.0+ | 老旧机型需关注 TLS 根证书更新与电池后台限制 |
| **底层内核** | Xray-core | 项目公开说明面向 Xray 及 v2fly 核心生态，支持自定义配置导入 |
| **协议覆盖（资料）** | VLESS、VMess、Trojan、Shadowsocks、Hysteria 2、WireGuard | 对 `VLESS + REALITY + XTLS Vision` 拥有原生一等兼容能力 |
| **配置与订阅格式** | Xray JSON / URI 链接 ｜ Base64 / V2Ray 订阅 | 原生不支持直接导入 Clash YAML 文件，须区分格式边界 |
| **许可与费用** | GPL-3.0 开源（免费开源） | 官方源码与 APK 发布于 GitHub（及部分官方收录商店页），无收费会员 |
| **官方核验版本** | `2.3.15`（发布日期 `2026-11-01`） | 核验来源为官方 GitHub Releases 接口返回记录 |
| **最后核验日期** | `2026-12-14` | 实际下载前请以 `2dust/v2rayNG` Releases 页实时版本为准 |

## 2. 安装前核对与基础使用步骤

在手机端安装开源 APK 文件时，最关键的安全红线是核对 GitHub 发布者账号与文件完整性，避免通过搜索广告下载被植入恶意广告 SDK 的「高仿中文汉化版」。由于 Android 无法像电脑浏览器那样自由查看系统级环境变量，导入订阅前也应先确认格式与手机时间同步状态。

<GuideSteps
  title="v2rayNG 核验安装与导入基础流程"
  platform="Android"
  :prerequisites="[
    '确认设备操作系统满足要求：Android 5.0+',
    '仅通过上方官方来源入口获取安装文件或商店授权，不下载第三方修改版',
    '准备好合规的自建节点或机场订阅链接（支持 Base64 / V2Ray 订阅）'
  ]"
  :steps="[
    { heading: '核对架构与来源完整性', detail: '访问官方入口，对比自身 CPU 架构（arm64-v8a/armeabi-v7a/x86_64）；GitHub 开源项目建议对照官方 Releases SHA-256 校验值。' },
    { heading: '安装并检查冲突进程', detail: '安装完成后，确保本机没有同时运行其它占用 7890 / 10808 端口的代理软件或冲突 VPN。' },
    { heading: '导入订阅并核对格式', detail: '在配置/订阅管理栏粘贴对应格式订阅并拉取节点；若导入失败，优先核对本机系统时间与订阅格式是否匹配。' },
    { heading: '开启系统代理或 TUN 验证', detail: '先开启基础系统代理测试浏览器连通性；如命令行/桌面软件未走代理，再按需启用 TUN 虚拟网卡权限。' }
  ]"
  rollback="如需卸载或停止使用，请先在软件界面手动关闭「系统代理」与「TUN 模式」再完全退出程序；若退出后网页打不开，请参照退出后断网恢复指南清理系统代理残留。"
/>

## 3. 优点、已知限制与商业边界说明

### 核心工程优势
- **原生低占用与极简结构**：采用原生 Android 开发框架直接封装 `Xray-core`，没有额外跨平台前端引擎的包体与内存负担，在 4GB–6GB 内存的中低端或老旧 Android 设备上依然能够长时间稳定驻留后台。
- **对 VLESS REALITY 与标准 URI 链接的高度兼容**：无论是扫描自建服务器生成的二维码、从剪贴板导入单条 `vless://` / `vmess://` / `trojan://` / `ss://` 链接，还是拉取标准 Base64 订阅，v2rayNG 都能完整保留 `flow`、`fingerprint`、`publicKey`、`shortId` 等细节参数。
- **精细的 Android 分应用代理与本地路由规则**：支持按应用白名单/黑名单分流（例如仅代理浏览器与海外工具，放行国内支付与社交 App），同时支持导入自定义 `geosite.dat` / `geoip.dat` 与自定义 Xray JSON 路由规则。

### 已知限制与使用边界
- **截止核验状态说明**：截至 `2026-12-14` 已完成官方仓库与稳定版 `2.3.15` 发布记录核对，安装前需自行核对 APK 架构后缀；本站不提供任何本地 APK 镜像或破解版本。
- **原生不支持 Clash YAML 订阅格式**：v2rayNG 并非 Clash 系客户端。如果机场只提供 Clash YAML 订阅而未提供 V2Ray / Base64 订阅链接，直接把 Clash 链接粘贴进 v2rayNG 会无法解析出任何节点。
- **单内核架构与复杂策略组局限**：与支持多策略组自动测速切换（`url-test` / `fallback`）的 Clash / sing-box 客户端相比，v2rayNG 更偏向「手动选定当前活动节点 + 静态分流路由」模式，虽然内置真连接批量测速，但不支持按域名分组走不同出口地区的复杂 YAML 策略树。

### 商业界限声明
v2rayNG 是基于 `GPL-3.0` 协议开源的免费网络客户端工具，自身不包含任何免费或付费境外服务器节点。市场上任何标榜「v2rayNG 内置高速会员版」「v2rayNG 官方充值通道」的 APK 安装包均属于恶意篡改或诈骗渠道；合规网络订阅须由用户向独立服务商获取或自行搭建。

## 4. 底层架构、配置格式解剖与内核边界

从工程实现上看，v2rayNG 在 Android 沙盒内主要依赖三层组件协作：最上层是 Kotlin/Java 编写的节点管理与订阅解析 UI；中间层通过 Android 系统授信的 `VpnService` 创建虚拟 `tun0` 接口，并由轻量级隧道组件（如 `hev-socks5-tunnel` / `tun2socks`）把全机 IP 数据包转交为本地 SOCKS5 流量；最底层则是 `Xray-core` 核心进程，负责规则路由判断（直连 / 拦截 / 代理）与加密协议握手。

### 支持的配置与 URI 链接格式解剖
v2rayNG 接收三类标准输入形态，了解其格式边界有助于快速识别订阅为什么导入失败：

1. **标准单节点分享 URI（最常见）**：
   - `vless://`：明文 URL 参数结构，通过 `?encryption=none&security=reality&sni=...&fp=chrome&pbk=...&sid=...&flow=xtls-rprx-vision` 传递完整传输特性。
   - `vmess://`：传统格式将一段包含 `add`、`port`、`id`、`aid`、`net`、`type`、`tls` 的 JSON 字符串进行 Base64 编码后附于协议头之后。
   - `trojan://`、`ss://`、`hysteria2://`、`wireguard://`：均采用各自标准 URI 编码，v2rayNG 可直接从剪贴板批量识别导入。
2. **Base64 / V2Ray 订阅文本**：服务端在 HTTPS 接口返回一段由 Base64 编码的多行文本，解码后每一行对应一条上述标准 URI。如果浏览器直接访问订阅地址返回的是以 `proxies:` 开头的 YAML 文本，则说明该链接属于 Clash 订阅而非 v2rayNG 订阅。
3. **自定义完整 Xray JSON 配置**：对于需要配置链式代理（`dialerProxy` / `sockopt`）、多出站分流或特殊 DNS 转发的进阶用户，v2rayNG 允许「导入自定义配置 JSON」，以下为一个合法最小参考结构：

```json
{
  "log": {
    "loglevel": "warning"
  },
  "dns": {
    "servers": [
      "https+local://223.5.5.5/dns-query",
      "1.1.1.1"
    ]
  },
  "inbounds": [
    {
      "tag": "socks",
      "port": 10808,
      "listen": "127.0.0.1",
      "protocol": "socks",
      "settings": {
        "auth": "noauth",
        "udp": true
      },
      "sniffing": {
        "enabled": true,
        "destOverride": ["http", "tls", "quic"]
      }
    }
  ],
  "outbounds": [
    {
      "tag": "proxy",
      "protocol": "vless",
      "settings": {
        "vnext": [
          {
            "address": "node.example.invalid",
            "port": 443,
            "users": [
              {
                "id": "00000000-0000-0000-0000-000000000000",
                "encryption": "none",
                "flow": "xtls-rprx-vision"
              }
            ]
          }
        ]
      },
      "streamSettings": {
        "network": "tcp",
        "security": "reality",
        "realitySettings": {
          "serverName": "cdn.example.invalid",
          "fingerprint": "chrome",
          "publicKey": "EXAMPLE_PUBLIC_KEY_PLACEHOLDER",
          "shortId": "abcd1234"
        }
      }
    },
    {
      "tag": "direct",
      "protocol": "freedom"
    }
  ],
  "routing": {
    "domainStrategy": "IPIfNonMatch",
    "rules": [
      {
        "type": "field",
        "ip": ["geoip:private", "geoip:cn"],
        "outboundTag": "direct"
      },
      {
        "type": "field",
        "domain": ["geosite:cn"],
        "outboundTag": "direct"
      }
    ]
  }
}
```

### 为什么新增 `Hysteria 2` 或特殊传输节点有时无法在老版本生效？
虽然资料核验显示 v2rayNG 当前版本（`2.3.15`）底层已围绕 Xray-core 支持 `VLESS`、`VMess`、`Trojan`、`Shadowsocks`、`Hysteria 2` 与 `WireGuard`，但如果手机长期停留在两年前的旧版 APK，其内置核心与 URI 解析器可能无法识别新增字段（如 `Hysteria 2` 的端口跳跃范围参数或新版 `REALITY` 参数）。遇到部分新节点导入后测速无响应，优先核对当前版本号并升级至官方最新稳定版。

## 5. Android 权限模型、VpnService 与后台保活实战

与桌面系统可以分别选择「系统代理」或「TUN」不同，Android 系统的网络沙盒决定了代理软件主要通过两种工作模式运行：标准的「VPN 模式（默认推荐）」以及仅监听本地 `10808` 端口的「仅代理模式（Proxy-Only）」。

### Android `VpnService` 独占机制与常见冲突
1. **单隧道互斥限制**：Android 操作系统在同一时刻只允许**一个**应用持有 `VpnService` 激活状态。如果您手机里同时运行了广告拦截 VPN、企业内网 VPN 或另一款代理客户端，点击连接 v2rayNG 时系统会强行断开前者；若手机开启了系统级「始终开启的 VPN（Always-on VPN）」并锁定了其他应用，v2rayNG 甚至无法建立连接。
2. **仅代理模式的适用场景**：如果只是把当前手机当成局域网代理网关（在「设置 → 允许来自局域网的连接」开启后供同一 Wi-Fi 下的游戏主机或电脑使用），或仅配合个别支持自定义 SOCKS5 地址的浏览器使用，可在 v2rayNG 设置中切换至「仅代理模式」，此时不会占用系统 VPN 图标。

### 国产定制 ROM 后台保活与网络关键开关
在小米（MIUI / HyperOS）、OPPO（ColorOS）、vivo（OriginOS）、华为（HarmonyOS）等深度定制安卓系统上，出现「刚连上能用，息屏五分钟后断网」几乎全部源于系统省电策略回收了后台 VPN 服务。建议按以下清单核对：

| 系统设置项 | 推荐配置策略 | 工程原因说明 |
|---|---|---|
| **电池与省电策略** | 设为「无限制 / 允许后台高耗电 / 允许自启动」 | 防止 Doze 休眠机制冻结 `Xray-core` 进程导致心跳断开 |
| **多任务最近列表** | 下拉或点击菜单「锁定（加锁）」v2rayNG 卡片 | 避免一键清理内存时连带终止 `VpnService` 隧道 |
| **分应用代理（Per-App Proxy）** | 开启分应用代理，将国内银行、政务、本地出行 App 设为绕过 | 避免本地应用因经由代理或检测 VPN 接口引发风控弹窗 |
| **分片与嗅探（Sniffing）** | 保持「开启流量探测（Sniffing）」默认启用 | 让直连域名规则能够根据 TLS SNI 准确分流，避免纯 IP 误走代理 |
| **Android 私人 DNS（DoT）** | 若遇 DNS 解析卡顿或内网不通，先设为「自动」或「关闭」排查 | 部分系统级私人 DNS 会绕过或干扰 VPN 隧道内部 DNS 接管逻辑 |

## 6. 官方来源校验、SHA-256 验真与版本迁移指南

Android 用户由于经常直接在手机浏览器下载 APK，更容易跳过校验步骤，从而误装仿冒包。建议先在电脑上从 `github.com/2dust/v2rayNG` 下载官方 APK 并核验 `SHA-256` 摘要与 APK 签名，再传入手机安装；若直接在手机下载，也应使用支持显示文件哈希的本地文件管理器对照核对。

### APK 安装包 ABI 架构对照表

| 官方 APK 文件名特征 | 目标 CPU 架构 | 适用设备说明 |
|---|---|---|
| `v2rayNG_*_arm64-v8a.apk` | 64 位 ARM (`arm64-v8a`) | 近八年绝大多数主流 Android 手机与平板首选，安装包体积适中 |
| `v2rayNG_*_armeabi-v7a.apk` | 32 位 ARM (`armeabi-v7a`) | 仅用于极老旧的 32 位安卓手机或老款电视盒子 |
| `v2rayNG_*_x86_64.apk` | 64 位 x86 (`x86_64`) | 用于 PC 上的 Android 模拟器或 x86 架构安卓平板/ChromeOS |
| `v2rayNG_*_universal.apk` | 全架构通用包 | 同时打包多套 `.so` 核心库，文件体积较大，仅在完全无法确认架构时选用 |

### 本地哈希与 APK 签名校验命令
如果您在桌面电脑上辅助下载并准备通过 USB 线或局域网传输安装到手机，可使用以下标准命令验证文件完整性与设备 ABI 架构：

```powershell
# Windows (PowerShell)：校验下载的 v2rayNG APK 文件 SHA-256
Get-FileHash -Path "$env:USERPROFILE\Downloads\v2rayNG_2.3.15_arm64-v8a.apk" -Algorithm SHA256
```

```zsh
# macOS (zsh)：校验 APK 文件哈希（如已安装 Android SDK，可进一步用 apksigner 核验证书）
shasum -a 256 ~/Downloads/v2rayNG_2.3.15_arm64-v8a.apk
```

```bash
# 通过 ADB 查询手机真实 CPU 架构并核对 SHA-256（Linux / macOS 通用）
adb shell getprop ro.product.cpu.abi
sha256sum ~/Downloads/v2rayNG_2.3.15_arm64-v8a.apk
```

### 与桌面端 v2rayN 互通及跨客户端迁移
1. **从桌面端 v2rayN 导入节点到 v2rayNG**：两款工具完美兼容相同的分享 URI 协议。对于自建节点，在桌面端 v2rayN 中生成节点二维码，直接用手机端 v2rayNG 右上角「+ → 扫描二维码」即可秒级导入；对于机场套餐，直接将机场的 Base64 / V2Ray 订阅链接填入 v2rayNG「订阅分组设置」中更新即可。
2. **从 Clash Meta for Android 或 NekoBox 迁移**：如果此前在安卓上使用的是 Clash 系软件，迁移至 v2rayNG 时**不能**直接导入 `.yaml` 文件。您必须登录机场官网用户面板，查找并复制标注为「V2Ray / Base64 / 通用订阅」的专属链接；若服务商面板仅提供 Clash 链接，请先联系客服确认，或改用支持 Clash YAML 的安卓客户端，切勿将订阅令牌上传至陌生的公共在线转换网页。

## 7. 故障排查矩阵、替代客户端与订阅服务兼容性

### 高频故障排查矩阵

| 故障现象 | 最常见根因 | 优先排查路径与定位方法 | 对应专篇排障指引 |
|---|---|---|---|
| 点击更新订阅无反应或提示解析失败 | 手机开着旧 VPN 拦截请求，或误填了 Clash YAML 订阅地址 | 断开当前连接后重试；用手机浏览器打开订阅确认返回内容是否为 Base64 字符 | [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/) |
| 节点真连接测试全显示 `-1` 或超时 | 手机系统时间未自动同步导致偏差超过 60 秒，或套餐耗尽 | 打开手机设置开启「自动确定日期和时间」；核对订阅到期与流量余量 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| 连上后所有国内 App 无法联网或加载极慢 | 路由设置误选为「全局」，或 `geosite.dat` / `geoip.dat` 规则缺失 | 在「设置 → 路由设置」核对是否开启绕过局域网及大陆地址，并更新规则库 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| 某些网页打不开但 IP 能通（疑似 DNS 污染） | 开启了与隧道冲突的系统「私人 DNS（DoT）」或路由 DNS 异常 | 在手机网络设置中暂时关闭「私人 DNS」，在 v2rayNG 中开启标准远程 DNS | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| APK 安装提示「应用未安装」或「签名冲突」 | 旧包来自非官方渠道（签名不一致），或下载了不匹配的 ABI 架构 | 备份订阅链接后先彻底卸载旧非官方包，核对 `arm64-v8a` 后重装官方包 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |

### 同平台可替代/参考客户端
如果您的机场仅提供 Clash YAML 订阅，或需要基于 `sing-box` 的多订阅聚合与规则管理，可对比以下 Android 同平台工具：
- [FlClash](/software/flclash/)：基于 Flutter 与 `Mihomo` 的四平台客户端，原生支持 Clash YAML，与桌面端界面完全统一。
- [Clash Meta for Android](/software/clash-meta-for-android/)：MetaCubeX 出品的 Android 原生 `Mihomo` 客户端，面向纯 Clash YAML 规则配置用户。
- [Hiddify](/software/hiddify/)：基于 `sing-box` 的五平台客户端，同时原生支持 `sing-box`、Clash 与 Base64 三种订阅格式。
- [Karing](/software/karing/)：基于 `sing-box` 的跨平台路由规则客户端，适合同时管理多条不同格式订阅的用户。

### 相关订阅服务兼容性参考
v2rayNG 在订阅生态中属于典型的「Base64 / V2Ray 订阅 & Xray JSON」专用客户端。需要特别提醒读者注意两大兼容性边界：
1. **Clash 专属订阅不等于 V2Ray 订阅**：部分机场品牌在宣传页仅注明支持「Clash、Shadowrocket」或明确只提供 Clash YAML 订阅链接，这类服务若未在后台额外开放 `V2Ray / Base64` 订阅接口，则无法直接导入 v2rayNG。
2. **封闭自研客户端品牌边界**：根据公开资料核查，部分采用专属封闭客户端的机场（如资料记载不提供第三方订阅链接的隐形人、灵猫网络、闪跃、全球云、SOGO 云等）也无法导入任何第三方开源客户端。

在选购或续费任何机场套餐前，请先确认后台是否提供明确的「V2Ray / Base64」订阅地址，或通过 [五层兼容性查询工具](/compatibility/) 对协议、订阅格式与套餐权限进行交叉核验。

## 常见问题解答

### v2rayNG 和 v2rayN 有什么区别？
两者虽然同属开发者 `2dust` 维护且图标风格相近，但属于完全不同的独立软件实体：v2rayNG 专用于 Android 移动系统，通过系统 `VpnService` 接管流量并原生搭载 `Xray-core`；[v2rayN](/software/v2rayn/) 则是面向 Windows、macOS 与 Linux 的桌面客户端，支持 `Xray-core`、`sing-box` 与 `Mihomo` 多核心调度。两者的安装程序、运行核心配置与界面不能互换，仅分享链接（URI）与 Base64 订阅可以互通。

### v2rayNG 官方下载入口在哪里？
本次核对的项目官方主页为 [v2rayNG GitHub 仓库](https://github.com/2dust/v2rayNG) 。下载前应根据手机处理器架构（绝大多数现代设备为 `arm64-v8a`）选择对应的 APK 资产，并通过 `SHA-256` 校验文件完整性；切勿在搜索引擎下载来源不明的「修改加速版」。

### v2rayNG 能使用所有机场套餐吗？
不能保证。能否正常使用取决于机场是否对您购买的套餐开放 `Base64 / V2Ray` 第三方订阅链接，以及节点使用的协议（如 `VLESS`、`VMess`、`Trojan`、`Shadowsocks`、`Hysteria 2`、`WireGuard`）是否与当前版本内置核心一致。仅提供专属客户端或仅下发 Clash YAML 的服务通常无法直接导入。

### 为什么把机场的 Clash 订阅链接粘贴到 v2rayNG 会提示导入失败或没有节点？
因为 Clash 订阅返回的是 YAML 格式的策略组配置文件，而 v2rayNG 原生解析的是 Base64 编码的节点 URI 列表或 Xray JSON。如果机场后台有「复制 V2Ray 订阅」按钮，请复制专用链接；如果机场确实只提供 Clash 订阅，建议直接改用 [FlClash](/software/flclash/) 或 [Hiddify](/software/hiddify/) ，不要把真实订阅发给陌生网页转换工具。

### 手机连接 v2rayNG 后，国内微信、支付宝或网银变慢甚至打不开怎么办？
首先请检查「设置 → 路由设置 → 预定义规则」是否选择为「绕过局域网及大陆地址（Bypass LAN and mainland）」，切勿长期误选为「全局」。如果已经开启分流仍有部分国内 App 异常，可在「分应用代理」中开启跳过模式，将这些国内应用加入排除名单即可直接走本地直连网络。

### 为什么 v2rayNG 锁屏过一会儿就会自己断开，或者状态栏 VPN 钥匙图标消失？
这通常是手机厂商系统的后台电池省电机制强制冻结或清理了代理进程所致。请在手机系统的「应用管理 → v2rayNG」中将电池/省电策略改为「无限制」，开启允许后台运行与自启动权限，并在最近任务界面将该应用卡片下拉加锁。

### v2rayNG 真连接测速和普通的「测试延迟（Tcping）」有什么区别？
`Tcping` 只测试手机到节点服务器端口建立 TCP 握手的时间，无法检测 TLS 证书、UUID 密码是否正确或服务端是否真正能访问外部网站；而「真连接测速（Real Delay）」会实际通过该节点向检测地址发起一次轻量 HTTP 请求。排障时如果 Tcping 有数值但真连接返回 `-1`，通常说明时间偏差、UUID 错误或节点上游已失效。

### 为什么我手机里安装了 v2rayNG，一打开就会把手机上另一个广告拦截软件挤掉线？
因为 Android 系统规定同一时间只能有一个应用持有系统级 `VpnService` 虚拟隧道权限。基于本地 VPN 原理工作的广告拦截工具、部分校园网加速器或企业安全客户端会与 v2rayNG 互相抢占唯一的 VPN 通道。使用时需要关闭其他 VPN 类应用，或者在必要时借助分流规则替代独立本地拦截软件。
