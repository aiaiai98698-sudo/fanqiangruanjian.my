---
title: "Hiddify下载与使用指南：跨平台多协议及配置导入"
shortTitle: "Hiddify"
description: "了解Hiddify的官方入口、跨平台多协议及配置导入、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "Hiddify"
operatingSystem: "Windows, macOS, Android, iOS, Linux"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Hiddify客户端详解：跨平台多协议及配置导入、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>Hiddify（Hiddify App）是面向 Windows、Android、iOS/iPadOS、macOS 与 Linux 五大操作系统的免费开源网络配置与连接管理客户端（GPL-3.0 协议，官方核验版本 <code>v5.9.15</code>，发布日期 <code>2026-11-19</code>），官方项目仓库为 <code>hiddify/hiddify-app</code>。项目资料以 <strong>sing-box</strong> 作为核心网络引擎并列出多种现代协议支持（涵盖 VLESS、VMess、Trojan、Shadowsocks、Hysteria 2、TUIC、SSH 与 WireGuard），原生兼容 <code>sing-box JSON</code>、<code>Clash YAML</code>、<code>URI 链接</code> 与 <code>Base64 订阅</code> 导入。本文系统梳理 Hiddify 的跨端部署要点、Clash YAML 自动转译边界、系统代理与 TUN 权限机制、SHA-256 验真命令及常见故障排查，并严格区分开源客户端工具本身与付费机场订阅服务的边界。
</div>

<OfficialSourcePanel clientId="hiddify" />

## 1. 软件核心档案与技术规格

在当前的跨平台多协议客户端阵营中，Hiddify 的核心工程价值在于「一套 Flutter 图形界面 + sing-box 通用内核」贯穿桌面与移动五大系统，并且能够在一个客户端内同时吸收 `sing-box JSON`、`Clash YAML` 与传统 `Base64 / URI` 节点订阅。对于不想在 Windows、macOS、Android 与 iOS 上分别学习多款完全不同客户端交互逻辑的用户，Hiddify 提供了较低的跨端迁移成本。以下规格均对照项目公开资料与官方 Releases 记录核验整理：

| 参数项 | 核验记录 | 工程选型提示 |
|---|---|---|
| **软件名称 / 别名** | Hiddify（Hiddify App） | 注意区分早期服务端管理面板 Hiddify Manager 与本客户端应用 Hiddify App |
| **软件分类** | 跨平台多协议客户端 | 仅提供本地网络管理界面与代理转发内核，不包含任何免费或付费节点 |
| **支持平台** | [Windows](/software/windows/) / [macOS](/software/macos/) / [Android](/software/android/) / [iOS](/software/ios/) / [Linux](/software/linux/) | 五大终端全覆盖；iOS 端分发状态需核对所在地区 App Store 实时页面 |
| **CPU 架构** | `x64` · `ARM64` · `arm64-v8a` | 桌面端与移动端须严格按处理器架构下载对应资产，不可混装 |
| **系统要求** | Windows / macOS / Linux / Android / iOS | 具体最低系统版本号与运行库要求以各平台当期发行说明为准 |
| **底层内核** | `sing-box`（资料亦提及多种协议栈能力） | 具体协议解析表现与传输参数边界取决于所安装发行版内置的核心版本 |
| **协议覆盖（资料）** | VLESS、VMess、Trojan、Shadowsocks、Hysteria 2、TUIC、SSH、WireGuard | 支持现代低延迟 QUIC 协议与常见 TLS 抗探测传输，细节以发行版为准 |
| **配置与订阅格式** | `sing-box JSON` / `Clash YAML` / `URI 链接` ｜ `sing-box 订阅` / `Clash 订阅` / `Base64 订阅` | 支持自动拉取多类订阅并在本地转换为统一的 `sing-box` 运行配置 |
| **许可与费用** | `GPL-3.0` 开源（免费开源） | 源码完全公开，不存在官方商业会员收费或付费解锁高级协议 |
| **官方核验版本** | `v5.9.15`（发布日期 `2026-11-19`） | 来源为 GitHub Releases 官方接口核验记录 |
| **最后核验日期** | `2026-12-14` | 下载与部署前仍建议跳转官方 Releases 核对最新补丁与资产清单 |

## 2. 安装前核对与基础使用步骤

开始安装 Hiddify 之前，请务必先确认三件事：第一，只通过上方官方来源面板进入 `hiddify/hiddify-app` 仓库或对应官方商店入口，切勿点击搜索引擎推广位上的第三方中文仿冒下载站；第二，核查本机是否有其他代理客户端（如 Clash Verge Rev、v2rayN、FlClash 或企业 VPN）仍在后台运行并占用本地端口；第三，提前向服务商确认订阅链接属于 `sing-box 订阅`、`Clash 订阅` 或 `Base64 订阅` 中的至少一种。

<GuideSteps
  title="Hiddify 核验安装与导入基础流程"
  platform="Windows / macOS / Android / iOS / Linux"
  :prerequisites="[
    '确认设备操作系统满足要求：Windows / macOS / Linux / Android / iOS',
    '仅通过上方官方来源入口获取安装文件或商店授权，不下载第三方修改版',
    '准备好合规的自建节点或机场订阅链接（支持 sing-box 订阅 / Clash 订阅 / Base64 订阅）'
  ]"
  :steps="[
    { heading: '核对架构与来源完整性', detail: '访问官方入口，对比自身 CPU 架构（x64/ARM64/arm64-v8a）；GitHub 开源项目建议对照官方 Releases SHA-256 校验值。' },
    { heading: '安装并检查冲突进程', detail: '安装完成后，确保本机没有同时运行其它占用 7890 / 10808 端口的代理软件或冲突 VPN。' },
    { heading: '导入订阅并核对格式', detail: '在配置/订阅管理栏粘贴对应格式订阅并拉取节点；若导入失败，优先核对本机系统时间与订阅格式是否匹配。' },
    { heading: '开启系统代理或 TUN 验证', detail: '先开启基础系统代理测试浏览器连通性；如命令行/桌面软件未走代理，再按需启用 TUN 虚拟网卡权限。' }
  ]"
  rollback="如需卸载或停止使用，请先在软件界面手动关闭「系统代理」与「TUN 模式」再完全退出程序；若退出后网页打不开，请参照退出后断网恢复指南清理系统代理残留。"
/>

### 导入订阅的两种规范入口

1. **从剪贴板或 URL 直接新增配置**：在 Hiddify 主界面点击「新建配置（New Profile）」或加号按钮，选择「从剪贴板添加」或手动粘贴完整的 `https://` 订阅链接，点击保存后客户端会自动发起拉取并解析节点与剩余流量信息（若服务端返回 `Subscription-Userinfo` 响应头，界面顶部也会同步显示已用流量与到期时间）。
2. **本地配置文件导入与地区预设核对**：如果您使用的是自建服务端生成的原生 `sing-box JSON` 配置文件，可选择「本地文件导入」。初次启用前，建议进入「设置 -> 配置选项（Config Options）」，检查「地区（Region）」分流预设（例如面向中文用户常见选择按区域分流策略，避免全部流量走全局代理导致国内网站变慢或触发风控）。

## 3. 优点、已知限制与商业边界说明

### 核心工程优势

- **全平台统一交互与低上手门槛**：基于 Flutter 构建的跨平台界面在 Windows、macOS、Linux、Android 与 iOS 上保持高度一致的开关逻辑、节点列表与设置结构。新手不必针对电脑和手机重新适应两套截然不同的专业术语，即可完成订阅导入与地区分流选择。
- **多协议栈与 sing-box 原生生态**：依托底层 `sing-box` 引擎，Hiddify 在单一工具内覆盖了 `VLESS`、`VMess`、`Trojan`、`Shadowsocks`、`Hysteria 2`、`TUIC`、`SSH` 与 `WireGuard` 等多代传输协议，既能对接传统老机场的 Base64 订阅，也能直接跑通新一代基于 QUIC 和 REALITY 的自建节点。
- **自动吞吐兼容多类订阅格式**：相比仅认 `Clash YAML` 的 Mihomo 系客户端或只偏重 `URI / JSON` 的传统客户端，Hiddify 可以同时直接读取 `sing-box JSON`、`Clash YAML` 与 `Base64 / URI` 订阅，有效降低了不同格式混用时的客户端切换频率。

### 已知限制与使用边界

- **核验范围与版本时效说明**：截至 `2026-12-14`，已完成官方仓库与稳定版 `v5.9.15`（发布于 `2026-11-19`）发行记录核查；各平台具体安装包的发布签名、商店地区可见性及可选功能开关，仍应以发布前官方入口实时页面为准。
- **纯本地工具属性**：第三方开源客户端不包含任何网络节点、服务器带宽或免费试用额度，必须配合合法自建节点或合规第三方订阅服务使用。
- **复杂 Clash YAML 转换存在语法上限**：虽然 Hiddify 支持导入 Clash 订阅，但其内部需要把 YAML 结构转译为 `sing-box` 模型，对于高度依赖 Mihomo 专属高阶字段或 JavaScript 覆写脚本的复杂配置，无法保证 100% 等效还原。

### 商业界限声明

第三方客户端软件与机场订阅服务在开发主体、收费归属与责任边界上完全独立。Hiddify 基于 `GPL-3.0` 协议免费开源，**软件免费开源不代表自带免费流量**；同样，任何商业机场官网的推广注册链接都只指向线路服务本身，绝不等同于 Hiddify 软件的官方下载渠道。凡是在搜索引擎看到「Hiddify 付费会员版」「Hiddify 官方节点充值站」等页面，均属混淆概念或仿冒欺诈。

## 4. 底层 sing-box 引擎与 Clash YAML 自动转换机制解析

要真正用好 Hiddify 并在遇到分流偏差时快速定位原因，必须先理清「图形外壳（GUI）」与「网络内核（sing-box）」的职责边界，以及 Hiddify 处理多种订阅格式时的内部转换逻辑。

### 为什么必须区分「软件界面（GUI）」与「网络内核」？

很多用户在机场新增 `VLESS REALITY` 或 `Hysteria 2` 节点后遇到报错，第一反应是不断重删重装软件。实际上：

- **Flutter GUI 壳层**：负责渲染主开关、节点分组延迟测速界面、配置文件存储、剪贴板读取、系统代理开关切换以及将用户界面勾选的选项（如是否启用 TUN、DNS 上游地址、规则预设）合成为最终配置文件。
- **sing-box 底层内核**：负责真正的 TLS/QUIC 加密握手、多路复用、路由规则匹配（如 `rule_set` / `geoip` / `geosite`）、内置 DNS 劫持与 Fake-IP 分配。如果某条新协议字段无法解析，通常是因为当前安装的客户端所打包的内核版本尚未跟进该字段，或配置转译层尚未适配该扩展参数。

### sing-box JSON 与 Clash YAML 自动转换的五大差异 quirks

虽然 Hiddify 在参数列表中同时支持 `sing-box JSON`、`Clash YAML` 与 `Base64 订阅`，但因为 `sing-box` 与 `Mihomo (Clash Meta)` 是两套设计哲学不同的内核（具体差异可延伸阅读 [Mihomo 与 sing-box 内核深度对比](/compare/mihomo-vs-sing-box/)），在 Hiddify 中直接导入 Clash YAML 时常会出现以下五类工程级差异：

1. **只提取通用节点与基础组，忽略 Mihomo 专属扩展**：如果机场下发的 Clash YAML 中包含复杂的 `sub-rules`（子规则）、`proxy-providers` 远程动态集嵌套、或者依赖桌面客户端（如 Clash Verge Rev）的 JavaScript 覆写脚本才能生效的过滤逻辑，Hiddify 的配置转译器通常无法完整映射这些脚本层加工结果，最终只会把基础 `proxies` 节点提取出来并套用 Hiddify 自身的内置路由模板。
2. **DNS 策略被客户端预设接管**：Clash YAML 原文件里自带的 `dns`、`nameserver-policy` 与 `fake-ip-filter` 字段，在 Hiddify 开启「系统默认分流配置」或自动重写配置时，往往会被 Hiddify 的图形设置界面（Settings -> DNS Options）重新生成覆盖，从而出现「同一条订阅在 Clash 系客户端走 DoH、在 Hiddify 里却命中了另一套 DNS 解析逻辑」的现象。
3. **规则集（Rule Set）格式差异**：传统 Clash 依赖文本行规则或 `.mrs` 二进制规则集，而现代 `sing-box` 原生体系已全面转向 `.srs` 二进制规则集（`rule_set`）。若直接把一份未经过标准格式适配的旧式纯 Clash 配置塞入通用解析器，部分冷门规则条目可能会被跳过或回落至默认出站策略。
4. **Hysteria 2 与 WireGuard 扩展字段兼容性**：部分机场在 Clash YAML 中使用较新的传输参数或非标准字段命名，转译为 `sing-box` JSON 结构时偶尔出现字段丢失（例如特定的 `obfs` 混淆参数或 `alpn` 数组格式差异）。遇到此类情况，**优先向服务商索取原生 `sing-box` 订阅链接或标准 `Base64` 节点订阅**，往往比强行拿复杂 Clash YAML 转译更稳定。
5. **严禁使用来历不明的在线订阅转换网站**：当手头订阅在 Hiddify 中导入报错时，**绝对不要将带有个人账号 Token 的真实订阅 URL 粘贴到搜索引擎找来的第三方在线订阅转换站点**。在线转换服务完全可以记录你的订阅 URL、消耗你的流量甚至追踪你的访问域名。需要排查格式结构时，请使用本站纯本地运行的 [本地配置结构检查器](/compatibility/) 核验脱敏片段，或直接在 Hiddify 内核配置选项中检查原始配置输出。

下面是一段脱敏后的标准 `sing-box` 入站与路由核心结构示意，便于理解 Hiddify 底层内核最终执行的配置形态（示例已使用保留域名与占位密钥，仅作结构参考）：

```json
{
  "log": { "level": "info", "timestamp": true },
  "dns": {
    "servers": [
      { "tag": "dns_proxy", "address": "https://1.1.1.1/dns-query", "detour": "select" },
      { "tag": "dns_direct", "address": "223.5.5.5", "detour": "direct" }
    ],
    "rules": [
      { "rule_set": "geosite-cn", "server": "dns_direct" }
    ]
  },
  "inbounds": [
    { "type": "mixed", "tag": "mixed-in", "listen": "127.0.0.1", "listen_port": 12334 }
  ],
  "outbounds": [
    { "type": "selector", "tag": "select", "outbounds": ["auto", "direct"] },
    { "type": "direct", "tag": "direct" }
  ],
  "route": {
    "rules": [
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": "geosite-cn", "outbound": "direct" }
    ],
    "final": "select"
  }
}
```

## 5. 五大平台部署差异、系统代理与 TUN 实战指南

尽管 Hiddify 在界面上统一了操作入口，但 Windows、macOS、Linux、Android 与 iOS 五个操作系统对网络流量接管有着截然不同的安全模型与权限门槛。理解这些平台边界，是避免安装后「连上了却没代理」或「开启 TUN 导致断网」的关键。

### 跨平台权限模型与接管模式对照表

| 操作系统 | 默认推荐模式 | TUN / VPN 虚拟网卡机制 | 常见部署与权限注意要点 |
|---|---|---|---|
| **Windows** | 系统代理（日常网页） / TUN（终端与全局） | 创建 `WinTUN` 虚拟网卡接管 IP 数据包 | 开启 TUN 需要管理员权限或服务权限；保持 Windows Defender 防火墙开启并仅放行 Hiddify 主程序通信 |
| **macOS** | 系统代理 / TUN（`utun` 虚拟接口） | 通过网络系统扩展或提权拉起 `utun` 通道 | 首次打开开源 DMG 如遇 Gatekeeper 提示，需在「系统设置 -> 隐私与安全性」手动核准，**严禁关闭 SIP** |
| **Linux** | 系统代理 + 终端环境变量 / TUN | 依赖 `tun` 内核模块与 `CAP_NET_ADMIN` 能力或提权服务 | `.AppImage` 需配合 FUSE 运行，`.deb` / `.rpm` 注意桌面环境托盘图标与代理环境变量协同 |
| **Android** | 仅系统标准 VPN 隧道模式 | 调用 `android.net.VpnService` 全局接管流量 | 同一时间仅允许一个 VPN 应用激活；下载 APK 需核对 `arm64-v8a` 架构，建议关闭电池优化防后台杀进程 |
| **iOS / iPadOS** | 系统 `NEPacketTunnelProvider` 网络扩展 | 沙盒内存限制（`Jetsam` 通常约束在数十 MB 内） | 须通过正规 App Store 页面获取（随商店地区政策变化），避免同时加载超大型文本规则集导致扩展崩溃 |

### 桌面端实战：系统代理 vs TUN 虚拟网卡怎么选？

在 Windows、macOS 与 Linux 桌面环境下，Hiddify 在「设置 -> 常规与服务模式（Service Mode / Inbound）」中通常允许在「仅系统代理（System Proxy）」与「TUN 模式（VPN Mode）」之间切换：

1. **日常网页浏览优先「系统代理」**：系统代理仅向操作系统注册本地 HTTP/SOCKS 监听端口，无需管理员权限、耗电极低、几乎不干扰局域网设备互联或企业专用内网拨号。Chrome、Edge、Firefox 等浏览器会自动遵守该设置。
2. **命令行工具与开发软件启用「TUN 模式」**：如果您发现在终端执行 `git clone`、`curl`、`npm`、`docker` 或运行某些忽略系统代理的桌面客户端时流量仍然直连超时，就需要开启 TUN 模式让 `sing-box` 在网络层接管全部 TCP/UDP 流量（或临时在当前终端会话导出 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量）。
3. **绝对安全底线**：无论在哪个桌面平台排查 TUN 无法启动的问题，**切勿为了图省事而关闭 Windows Defender 防火墙、在 macOS 终端禁用 SIP（系统完整性保护）或全局关闭 Gatekeeper**，也不要在网上搜索并直接运行来历不明的 `curl | sh` 修复脚本。

### 移动端实战（Android 与 iOS 专属注意）

- **Android 端架构匹配与后台保活**：现代安卓手机几乎全部为 `arm64-v8a`（64 位 ARM）架构。在 GitHub Releases 下载 APK 时，优先选择 `Hiddify-Android-arm64.apk` 或官方标注的对应架构包（若不确定才选 universal 通用包，但体积更大）。此外，在国产定制 ROM（如澎湃 OS、ColorOS、OriginOS、HarmonyOS）中，开启连接后应在系统电池设置中将 Hiddify 设为「无限制 / 允许后台高耗电」，防止锁屏几分钟后 `VpnService` 被系统休眠断流。
- **iOS 端生态与内存克制**：iOS 端由于苹果系统对 `NEPacketTunnelProvider` 内存占用施加了严格的 `Jetsam` 强杀阈值，且商店分发状态可能随地区合规政策调整，使用前应先通过官方入口核实当前地区 App Store 真实上架状态，切勿轻信第三方论坛提供的所谓“企业签名修改版 IPA”。如 iPhone 需要搭配本地极低内存占用的规则工具，也可同步对比 [Shadowrocket](/software/shadowrocket/) 或官方原生 [SFI](/software/sing-box-ios/)。

### 桌面端代理状态核查与退出断网自救命令

如果客户端异常退出或强制结束进程，系统可能残留 `127.0.0.1` 的本地代理设置，导致关闭 Hiddify 后浏览器无法访问任何国内网页。可通过以下原生终端命令核查进程监听与恢复直连状态：

```powershell
# Windows PowerShell：检查 Hiddify / sing-box 进程以及系统代理残留
Get-Process | Where-Object { $_.ProcessName -match "hiddify|sing-box" } | Select-Object ProcessName, Id, Path
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" |
  Select-Object ProxyEnable, ProxyServer
netsh winhttp show proxy

# 若确认程序已完全关闭但 ProxyEnable 仍为 1，可执行恢复直连命令：
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyEnable -Value 0
Remove-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyServer -ErrorAction SilentlyContinue
```

```zsh
# macOS (zsh)：核对活跃端口与 Wi-Fi 网卡代理状态，并在必要时复位关闭
lsof -nP -iTCP -sTCP:LISTEN | grep -Ei "hiddify|sing-box|12334|2334"
networksetup -getwebproxy "Wi-Fi"
networksetup -getsecurewebproxy "Wi-Fi"
networksetup -getsocksfirewallproxy "Wi-Fi"

# 如确认客户端已退出但代理仍残留开启，执行以下三条关闭命令（网卡名以实际为准）：
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
```

```bash
# Linux (bash)：检查代理进程监听与 GNOME 系统代理状态
ss -tlnp | grep -Ei "hiddify|sing-box|12334|2334"
gsettings get org.gnome.system.proxy mode
# 若 GNOME 仍停留在 manual 模式，切回 none 恢复直连：
# gsettings set org.gnome.system.proxy mode 'none'
```

## 6. 官方来源核验、架构对照与 SHA-256 校验方法

开源安全工具在互联网上极易遭到恶意仿冒。部分 SEO 垃圾站点会注册与 `hiddify` 高度相似的域名，伪装成「Hiddify 中文官方网站」，并在安装包中植入远控木马或静默替换配置文件劫持加密货币地址。下载 Hiddify 前，务必认准官方 GitHub 组织与仓库路径 [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app)，核验版 `v5.9.15`（发布于 `2026-11-19`）。更多通用验真原则可参阅 [开源软件官方来源核验手册](/guides/software-source-verification/)。

### 官方发行包命名与设备选型表

| 操作系统 | 目标 CPU 架构 | 官方 Releases 常见文件特征 | 选型与安装安全要点 |
|---|---|---|---|
| **Windows** | `x64`（主流 64 位 PC） | `Hiddify-Windows-Setup-x64.exe` / 便携压缩包 | 普通用户优选官方安装版或校验后的便携包；切勿从第三方网盘下载「绿色汉化版」 |
| **Windows** | `ARM64`（骁龙等 ARM PC） | `Hiddify-Windows-Setup-arm64.exe`（视版本资产） | 仅用于 ARM64 原生 Windows 设备，避免与 x64 混用造成性能或 TUN 驱动异常 |
| **macOS** | `Apple Silicon` / `Intel`（`Universal`） | `Hiddify-MacOS.dmg`（或区分 `arm64`/`x64`） | 查看「关于本机」确认芯片架构；首次开启按系统「隐私与安全性」弹窗确认，勿用 `curl | sh` |
| **Linux** | `x86_64` / `ARM64` | `.AppImage` / `.deb` / `.rpm` | Debian/Ubuntu 优先使用 `sudo apt install ./文件名.deb` 安装以便正确处理依赖 |
| **Android** | `arm64-v8a` / `armeabi-v7a` / `x86_64` | `Hiddify-Android-arm64.apk` 或 `universal.apk` | 现代手机几乎均为 `arm64-v8a`；拒绝任何内置“免费永久节点”的修改版 APK |
| **iOS / iPadOS** | `ARM64 (Apple)` | 通过官方项目文档指引的 App Store 入口获取 | 仅使用个人掌控的 Apple ID 在官方商店下载，严禁使用共享账号或企业签 IPA |

### 本地 SHA-256 哈希指纹校验命令

从 GitHub Releases 下载安装包并保存官方公布的校验摘要后，强烈建议在本地终端运行以下命令核对完整 `SHA-256` 哈希值（请将示例文件名替换为 Releases 页实际下载的文件名）：

```powershell
# Windows PowerShell：计算下载安装包的 SHA-256 校验值
Get-FileHash -Path "$HOME\Downloads\Hiddify-Windows-Setup-x64.exe" -Algorithm SHA256
```

```zsh
# macOS (zsh)：验证 DMG 镜像的 SHA-256 指纹
shasum -a 256 ~/Downloads/Hiddify-MacOS.dmg
```

```bash
# Linux (bash)：验证 .deb 或 .AppImage 安装包的 SHA-256 哈希
sha256sum ~/Downloads/Hiddify-Debian-x64.deb
```

只有当本地输出的 64 位十六进制哈希字符串与官方 Releases 公布的值逐字符完全一致时，才可放心双击安装。如果此前您正在使用其他客户端（如 v2rayN 或 Clash Verge Rev）准备切换过来，请先参照 [备份、升级与卸载恢复指南](/guides/backup-upgrade-uninstall-recovery/) 关闭旧客户端的代理与服务模式后再启用 Hiddify。

## 7. 常见故障排查矩阵与同平台替代客户端

在实际跨平台部署 Hiddify 的过程中，绝大多数连不上网或导入失败问题都集中在订阅格式、系统时间偏差、DNS 路由模式以及并发端口抢占四个环节。您可以直接按以下故障排查矩阵定位根因：

| 故障现象 | 最可能根因 | 标准化排查与修复动作 | 关联排障档案 |
|---|---|---|---|
| **粘贴订阅链接后报错导入失败或超时** | 订阅链接被本地网络 DNS 污染阻断、订阅格式不被当前转译器识别、或电脑同时挂着失效旧代理 | 先确认本机直连网络能否打开常规网页；联系服务商获取原生 `sing-box` 或 `Base64` 订阅链接；切勿直接把链接丢进陌生在线转换站 | [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/) |
| **软件启动闪退、白屏或提示架构不兼容** | 误将 `x64` 与 `ARM64` 安装包混用、Linux 缺少 FUSE/图形依赖、或旧版配置目录损坏 | 对照硬件架构重新从官方 Releases 下载匹配版本并校验 SHA-256；备份并移走旧配置目录后冷启动测试 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| **节点导入成功但全部测速超时（Timeout）** | 设备系统时间误差过大、订阅流量已耗尽过期、或节点采用的新传输参数需要对应版本内核 | 立即在操作系统设置中开启「自动设置时间与时区」（VMess/TLS 握手对时间偏差极度敏感）；手动刷新订阅核对剩余流量 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| **浏览器可打开海外站点，但终端 CLI / 游戏不通** | 当前仅开启了「系统代理」，命令行或桌面客户端未读取系统代理设置 | 切换至「TUN 模式」（需确认具备管理员/服务权限），或仅在当前终端临时配置代理环境变量；确保无其他 VPN 并存 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| **开启代理后国内软件变慢或公司内网打不开** | 地区分流预设选成了「全局（All）」、或 Fake-IP 拦截了局域网私有域名与网银地址 | 在 Hiddify 配置选项中确认地区预设设置正确（避免全局模式），检查 `192.168.0.0/16` 与 `10.0.0.0/8` 等私网段是否直连 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| **退出 Hiddify 后电脑或手机完全无法上网** | 强制结束进程导致系统 HTTP/SOCKS 代理或虚拟路由未能正常复位 | 先重新打开软件关闭一次「系统代理」与「TUN」再规范退出；或运行前文第 5 节的 PowerShell / `networksetup` 命令清零代理 | [退出后断网恢复指南](/diagnostics/post-exit-network-recovery/) |

### 同平台可替代与对照客户端

如果在使用 Hiddify 的过程中发现您需要更极致的桌面 JavaScript 脚本覆写能力、或者偏向原生轻量化单核心工具，可以横向对比以下同平台可替代客户端：

- [Clash Verge Rev](/software/clash-verge-rev/)：桌面与跨平台桌面客户端（内核：`Mihomo (Clash Meta)`，支持 Windows / macOS / Linux），在 Merge 合并、JS 覆写与桌面 Service Mode 上深度领先。
- [v2rayN](/software/v2rayn/)：桌面通用代理客户端（内核：`Xray-core` / `sing-box` / `Mihomo`，支持 Windows / macOS / Linux），支持手动切换多种底层核心与精细节点管理。
- [FlClash](/software/flclash/)：跨平台 Flutter 客户端（内核：`Mihomo (Clash Meta)`，支持 Windows / macOS / Android / Linux），适合偏好纯 Clash YAML 生态且需要桌面与安卓统一体验的用户。
- [Clash Nyanpasu](/software/clash-nyanpasu/)：跨平台桌面增强客户端（内核：`Mihomo (Clash Meta)` / `Clash Rust`，支持 Windows / macOS / Linux）。
- [Karing](/software/karing/)：同样基于 `sing-box` 内核的跨平台路由规则客户端（覆盖 Windows / macOS / Android / iOS / Linux），在多订阅合并与自定义路由规则方面提供另一种交互选择。

## 8. 相关订阅服务兼容性与选购边界

在为 Hiddify 搭配商业订阅服务时，请再次核对核心原则：客户端开源免费，只负责本地配置解析与流量转发；而稳定的跨境线路带宽需要自行搭建合规服务器或向服务商单独购买订阅。此外，并非所有机场都允许导出通用订阅（部分纯自研客户端品牌并不开放外部导入），选购前务必通过 [五层兼容性查询工具](/compatibility/) 核实具体套餐条款。

以下收录品牌在其公开资料中记载支持 Clash 或 Shadowrocket 等标准第三方订阅格式（注意：具体套餐实际兼容性、当前在售状态及设备在线数限制请点击品牌档案核对，**本站不以同类或历史文字记载自动等同于全部 Hiddify 版本已实测**）：

- [光速云](/brands/guangsuyun/)（第一主推）— 资料记载支持自研客户端及 Clash、Shadowrocket 订阅；具体系统及各档套餐限制需购前核对。
- [快狸](/brands/kuaili/)（重点商业推荐）— 资料记载主推自研客户端；Clash 与 Shadowrocket 第三方订阅在资料中注明仅限一次性订阅，且当前清单无对应一次性价格表。
- [小明 Cloud](/brands/xiaoming-cloud/)（普通收录）— 资料记载明确提供 Clash、Shadowrocket 第三方订阅支持，具体协议适配与在售状态以实盘核对为准。

## 常见问题解答

### Hiddify 官方下载入口在哪里？会自带免费节点吗？
本次核对的官方开源项目与发行页为 [https://github.com/hiddify/hiddify-app](https://github.com/hiddify/hiddify-app)（核验版本 `v5.9.15`，发布于 `2026-11-19`）。您应根据自己的操作系统、CPU 架构与官方 Releases 资产列表选择下载并核验 `SHA-256` 校验值；本站不提供未经核实的第三方网盘或镜像分流。同时需要明确：Hiddify 是纯本地开源工具，软件本身不自带任何免费节点或机场流量。

### 自动选择节点功能是否保证每次都能连上最快的线路？
不保证。客户端内置的「自动选择（URL Test）」逻辑高度依赖当前设置的测速探测 URL、测试瞬间本地网络抖动以及节点服务器的瞬时负载。单次低延迟测速结果并不等同于晚高峰大流量下载或流媒体播放的长期体验，实际使用中建议结合手动测速与地区分组选择稳定性更好的节点。

### Hiddify 能直接使用所有机场的套餐和订阅链接吗？
不能保证。能否顺利接入取决于三重条件：第一，您选购的机场与具体套餐档位必须开放通用第三方订阅（纯自研登录制机场无法导入）；第二，服务商提供的订阅格式必须属于 Hiddify 支持的 `sing-box`、`Clash` 或 `Base64` 订阅；第三，当服务商提供复杂 Clash YAML 时，部分高阶脚本或专属字段在转译为底层 `sing-box` 配置时可能无法 100% 等效还原，遇到此类情况应保留未知状态并优先向服务商确认原生兼容格式。

### Hiddify 底层使用的是 sing-box 还是 Xray？导入 Clash YAML 会有问题吗？
根据项目公开资料与核心档案，Hiddify 当前以 `sing-box` 作为底层核心引擎（项目历史资料亦列出多种协议及 Xray 相关协议族支持能力，具体以所装发行版为准）。当您导入标准 `Clash YAML` 订阅时，Hiddify 会自动提取节点与基础策略并转译为 `sing-box` 配置运行；对于普通节点列表与基础分流通常开箱即用，但如果原 YAML 依赖复杂的 Mihomo 专属语法或 JS 覆写脚本，则建议优先向机场索取原生 `sing-box` 订阅，或在桌面端改用原生 Mihomo 内核的 [Clash Verge Rev](/software/clash-verge-rev/)。

### 为什么安装好 Hiddify 并开启开关后，浏览器能翻墙但终端命令行和部分软件不走代理？
这是「系统代理模式」与「TUN 虚拟网卡模式」的工作层级差异所致。默认开启的系统代理只作用于遵守操作系统代理设置的应用（如主流浏览器），而命令行工具（`git`、`curl`、`npm`）和不少桌面程序会直接绕过系统代理直连互联网。解决方式是在 Hiddify 设置中启用「TUN 模式」（桌面端需配合相应系统权限或服务权限），或者仅在当前命令行会话中临时配置本地代理环境变量。

### 在 Windows 或 macOS 上下载开源版 Hiddify 遇到安全拦截，可以直接关闭防火墙或 SIP 吗？
**绝对不可以。** 任何时候都不要为了运行某款代理客户端而关闭 Windows Defender 防火墙、禁用 macOS 的 SIP（系统完整性保护）或全局关闭 Gatekeeper，更不要执行来源不明的 `curl | sh` 终端命令。遇到拦截时，请先对照官方 GitHub Releases 核对文件 `SHA-256` 哈希确认安装包未被篡改，然后仅通过操作系统规范的「隐私与安全性 -> 仍要打开」或防火墙白名单放行已校验的官方程序即可。

### 手机端（Android 和 iOS）使用 Hiddify 需要注意哪些特殊限制？
Android 端下载 APK 前需核对手机 CPU 架构（主流设备为 `arm64-v8a`），连接后建议在电池设置中取消后台限制以免锁屏断流，并注意系统同一时间只能运行一个 `VpnService` 应用；iOS 端则需关注官方当前商店入口在您所用 Apple ID 地区的实时上架状态，切勿使用网传「共享 Apple ID」或「企业签名修改版 IPA」，并注意不要加载过于臃肿的超大规则库以免触发 iOS 网络扩展内存上限被系统强杀。

### 从旧版客户端升级或迁移到 Hiddify 时，如何安全清理环境避免断网？
切勿同时运行两款代理客户端（例如边开着 v2rayN 或 Clash Verge Rev 边启动 Hiddify），否则必然引发本地端口抢占和路由表冲突。规范步骤是：先将旧软件内的「系统代理」与「TUN 模式」开关全部关闭并彻底退出后台服务，核对本地直连网页恢复正常后，再安装并启动经哈希校验的 Hiddify 导入订阅链接。若不小心直接强杀旧软件导致断网，可参照前文第 5 节的 `netsh`、`Set-ItemProperty` 或 `networksetup` 命令清理残留系统代理。
