---
title: "电脑与手机 VPN 选型研究：Windows / macOS / Android / iPhone 与浏览器代理区别"
shortTitle: "分平台 VPN 指南"
description: "梳理手机 VPN、电脑 VPN、浏览器扩展代理及企业远程访问 VPN 的系统权限、加密机制与连接限制。"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 电脑与手机 VPN 选型研究：桌面、移动端与浏览器代理区别

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>浏览器扩展代理仅控制单个浏览器的网页流量；手机端 VPN（Android/iOS）强制受限于系统单 VPN 槽位互斥机制；电脑端（Windows/macOS）在企业内网访问与全局接管下需特别注意多虚拟网卡路由冲突。
</div>

## 1. 四大终端平台的系统网络权限全景对照

同样一个 VPN 账号或同一个机场订阅链接，在 Windows 电脑、MacBook、Android 手机、iPhone 以及浏览器扩展中运行时的底层机制完全不同。这些差异并非软件开发者有意「偷工减料」，而是由不同操作系统的安全沙盒模型、内核驱动接口以及功耗策略决定的。

| 平台类别 | 系统级流量接管机制 | 权限与安装前置条件 | 并发与后台驻留约束 | 常见系统级故障根因 |
|---|---|---|---|---|
| **Windows 桌面端** | 注册表 WinINet 系统代理 / WinHTTP / Wintun L3 虚拟网卡 / TAP-Windows | 启用 TUN 模式通常需要管理员权限（UAC）或系统服务模式（Service Mode） | 允许同时安装多个虚拟网卡驱动，但同时启动会争抢 `0.0.0.0/1` 默认路由 | 退出异常未重置代理注册表导致系统断网；杀毒软件或企业终端管控拦截 Wintun 创建 |
| **macOS 桌面端** | `networksetup` 系统代理 / `utun` BSD 虚拟接口 / `NetworkExtension` | TUN 权限需输入管理员密码提权或通过系统设置授权系统扩展（System Extension） | 支持多软件并存，但同时开启企业 VPN 与个人 TUN 会覆盖 `utun` 路由表与 `/etc/resolv.conf` | `scutil --dns` 解析器被多个隧道篡改；Mac 休眠唤醒后 `utun` 句柄僵死 |
| **Android 移动端** | 系统 `VpnService` API（无 Root 下的唯一标准方案） | 首次启动弹窗请求「创建 VPN 连接」用户授权；部分机型需配合电池优化白名单 | **系统硬性单槽位互斥**：开启 B 应用的 VPN 会立即强制踢掉 A 应用的隧道 | 国产定制 ROM 锁屏后台杀进程导致断流；部分机型未开启常驻通知引发系统回收 |
| **iOS / iPadOS 移动端** | `NEPacketTunnelProvider`（Network Extension 沙盒子进程） | 通过 App Store 分发；首次连接触发系统级 VPN 描述文件授权（Face ID / 密码确认） | **单活跃槽位互斥 + 约 50MB 内存硬上限**：扩展进程内存超标会被系统 Jetsam 静默强杀 | 订阅包含超大冗余规则集导致 `NEPacketTunnelProvider` OOM 闪退断连 |
| **浏览器扩展代理** | 浏览器内部网络 API（如 `chrome.proxy`）与 PAC 脚本 | 在浏览器扩展商店安装并配置目标端口或商业账户 | 不创建虚拟网卡、不干扰系统其余软件；跨浏览器（Chrome vs Edge vs Firefox）互不生效 | 仅接管浏览器 HTTP/HTTPS 请求，忽略终端命令、桌面应用及部分 WebRTC UDP 探测 |

## 2. Windows 平台深度剖析：系统代理、Wintun 与 TAP-Windows 差异

在 Windows 10 与 Windows 11 系统中，商业 VPN 与开源代理软件主要采用三种截然不同的技术路线拦截本机流量，理解它们的差异可以直接解决绝大多数「浏览器能上、游戏/终端上不去」或「关掉软件后彻底断网」的问题。

### 2.1 WinINet 系统代理与 WinHTTP 的盲区

当你在 Clash Verge Rev、v2rayN 或 FlClash 中仅打开 **「系统代理（System Proxy）」** 开关时，软件会在本机回环地址（如 `127.0.0.1:7890` 或 `127.0.0.1:10808`）开启一个本地监听端口，并修改当前 Windows 用户的注册表项 `HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings` 中的 `ProxyEnable = 1` 与 `ProxyServer`。

这种模式无需管理员权限、对系统侵入极小，但存在两个天然盲区：
1. **不遵守系统代理的程序直接直连**：Git、Docker Desktop、Python `pip`、Node `npm`、部分游戏客户端以及 UWP 微软商店应用（受 AppContainer 本地回环隔离限制）默认不会自动读取 WinINet 注册表设置。
2. **非正常关机导致断网假象**：如果在未关闭「系统代理」开关的情况下电脑蓝屏、强行关机或任务管理器强杀代理进程，注册表里的 `ProxyEnable = 1` 会被保留，重启后所有浏览器都会尝试连接已不存在的 `127.0.0.1:7890` 端口，从而表现为「彻底断网」。

### 2.2 Wintun（TUN 模式）vs TAP-Windows 驱动

为了接管命令行、桌面应用和 UDP 流量，现代 Windows VPN（如 WireGuard、Proton VPN）和代理客户端（Clash Verge Rev、Hiddify、Mihomo Party 等开启 TUN 模式）普遍采用 **Wintun** 第三层虚拟网卡驱动。

- **为什么现代客户端放弃 TAP-Windows 转向 Wintun**：早年 OpenVPN 等工具依赖 `TAP-Windows` 驱动模拟二层以太网适配器，存在频繁的用户态/内核态数据包拷贝与较高 CPU 占用；而 WireGuard 团队开源的 **Wintun** 直接工作在三层 IP 层，利用环形缓冲区大幅降低了高吞吐下的延迟与内存拷贝开销。
- **Service Mode（系统服务模式）的工程意义**：在 Windows 上创建 Wintun 虚拟网卡与修改路由表属于高特权操作。以 Clash Verge Rev 为例，安装并启用「服务模式」后，会注册一个拥有 System 权限的后台系统服务专门负责拉起 Mihomo 内核与操作 Wintun 网卡，这样普通用户在日常开关 TUN 时就不必每次都面对 Windows UAC 提权弹窗。

### 2.3 双栈 IPv6 泄露与 Windows 防火墙交互隐患

在很多高校校园网或支持原生 IPv6 的家庭光猫网络中，经常会出现一个极具迷惑性的现象：用户明明在客户端开启了全球节点，却发现部分支持双栈解析的网站依然显示本地真实 IPv6 地址，或者国内网站直接卡死。这源于 Windows 默认优先尝试 IPv6 路由的特性：

1. **IPv6 直连旁路泄露**：如果您的机场节点仅支持 IPv4 出口，而代理端没有接管或拦截系统的 IPv6 路由与 AAAA DNS 解析，浏览器拿到目标网站的 IPv6 地址后会直接绕开代理客户端的 IPv4 隧道，通过本地光猫原路直连出去。
2. **规范解决方式与休眠唤醒排查**：切勿粗暴删除 Windows 系统底层协议栈。正确做法是在代理客户端的配置层（如 Mihomo 的 `dns.ipv6: false` 与 `tun.dns-hijack`）开启对 IPv6 解析的统一托管或回退；若使用支持 IPv6 的节点，则在客户端中显式启用双栈隧道接管。此外，Windows Defender 防火墙在初次安装便携版软件时往往会弹出「允许该程序通过防火墙」提示，务必勾选对应网络类型（专用网络），避免局域网共享或本地内核回环监听被拦截。对于开启「快速启动」或合盖休眠的 Windows 笔记本，有时唤醒后 Wintun 虚拟网卡适配器会出现短暂的「无 Internet 访问权限」状态标记，导致部分微软自带应用误判断网；遇到此类情况无需重启电脑，只需在代理软件里关闭并重新开启一次 TUN 模式，或者在网络适配器界面禁用再启用一次物理 Wi-Fi 即可恢复。
3. **系统更新与杀毒软件拦截 Wintun 驱动应对**：部分第三方国产安全卫士或严格的企业终端防护软件会把新版本的 `wintun.dll` 误报或静默隔离，导致代理客户端开启 TUN 模式时报错找不到虚拟网卡文件。遇到此类情况应先到安全软件隔离区核对文件路径并确认其来自官方校验通过的客户端安装包目录，或者暂时改用仅作用于浏览器的系统代理模式运行，切勿为运行代理软件而彻底卸载系统防病毒保护。若确认属于误报，可在验证安装包 SHA256 哈希完全无误后，仅将特定客户端主程序目录加入安全软件信任白名单，避免反复隔离触发断网。

以下是 Windows PowerShell 下只读排查虚拟网卡、WinHTTP 代理与路由接管状态的常用命令：

```powershell
# 1. 查看系统当前 WinINet 代理注册表状态（确认是否残留 127.0.0.1 代理）
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" | Select-Object ProxyEnable, ProxyServer, AutoConfigURL

# 2. 查看底层 WinHTTP 代理配置（部分系统更新与服务依赖此项）
netsh winhttp show proxy

# 3. 列出当前所有活跃物理网卡与 Wintun / VPN 虚拟网卡
Get-NetAdapter | Where-Object { $_.Status -eq "Up" } | Format-Table Name, InterfaceDescription, ifIndex, LinkSpeed

# 4. 查看当前默认路由（0.0.0.0/0 与 0.0.0.0/1 劫持段）指向哪个网卡接口
Get-NetRoute -AddressFamily IPv4 -DestinationPrefix "0.0.0.0/*" | Sort-Object RouteMetric | Format-Table DestinationPrefix, NextHop, InterfaceIndex, RouteMetric

# 5. 查看所有活跃网卡分配的 DNS 服务器地址
Get-DnsClientServerAddress -AddressFamily IPv4 | Where-Object { $_.ServerAddresses.Count -gt 0 }
```

## 3. macOS 平台深度剖析：`networksetup`、`utun` 与 NetworkExtension

苹果 macOS 拥有基于 BSD 的优雅网络栈，但自 macOS 10.15 Catalina 及后续 Apple Silicon 时代以来，苹果逐步收紧了第三方内核扩展（KEXT），并把商业 VPN 与独立代理工具引导向两套差异明显的实现框架。

### 3.1 `networksetup` 系统代理 vs `utun` 虚拟接口

在 macOS 上，开源代理客户端（如 Clash Verge Rev、FlClash、v2rayN、Clash Nyanpasu、SFM）同样区分「系统代理」与「TUN 模式」：

1. **系统代理（`networksetup`）**：客户端通过调用系统工具 `networksetup` 修改当前活跃网络服务（通常是 `Wi-Fi` 或 `USB 10/100/1000 LAN`）的 Web 代理（HTTP）、安全 Web 代理（HTTPS）与 SOCKS 代理。Safari、Chrome 与系统框架会遵循该设置，但 Terminal 中的 `curl`、`brew`、`git` 默认忽略。
2. **TUN 模式（`utun` 接口）**：内核向 macOS 内核申请创建一个点对点三层隧道接口（常见命名为 `utun3`、`utun4` 等），并把默认路由（或 `198.18.0.0/16` Fake-IP 网段）指向该 `utun` 接口。macOS 原生内核对 `utun` 的创建通常需要 root 提权（即首次开启 TUN 时要求输入开机密码授予核心二进制文件 `setuid` 或安装提权辅助守护进程）。

### 3.2 `NetworkExtension`（App Store 沙盒客户端的合规路径）

从 Mac App Store 分发的软件（例如 Surge Mac 特定分发版、SFM 或商业 VPN App Store 版）受限于 App Sandbox 沙盒机制，无法随意申请 root `setuid` 权限来直接操控 BSD `utun`。它们必须向苹果申请 **Network Extension Entitlement**，通过 `NEPacketTunnelProvider` 系统扩展创建受系统托管的 `utun` 隧道。

这种方案的优势是与 macOS「系统设置 → 网络 → VPN」深度集成、休眠唤醒恢复更优雅、无需暴力修改底层可执行文件权限；但代价是受制于 App Store 审核与系统扩展授权弹窗（用户需在「隐私与安全性」中点击允许系统扩展加载）。

### 3.3 macOS 休眠唤醒假死、多用户环境与多网络接口切换

不少 MacBook 用户合上笔记本盖子带到公司重新打开后，经常遇到代理软件显示已连接但 Safari 一直卡在进度条前十分之一不动的问题。这在工程上通常由两类 macOS 网络状态变化触发：

1. **休眠前旧 `utun` 路由未随物理网卡重建**：MacBook 从家庭 Wi-Fi 切换到办公室热点或手机个人热点时，物理出口网卡网关与 MTU（最大传输单元）发生变化，但早先建立的内核加密会话和 QUIC UDP 连接仍留在挂起状态。此时只需点击客户端的「重启内核」或重新开关一次 TUN，即可强制重建 `utun` 路由绑定。
2. **多用户账户快速切换导致的端口冲突**：如果一台 Mac 上同时登录了工作用户与个人用户两个 macOS 系统账户，且都在后台自启了 Clash Verge Rev，两个账户各自的内核进程都会尝试监听同一个 `127.0.0.1:7890` 回环端口，后登录的账户会因端口被占用而直接启动核心失败。在同一台共享 Mac 上务必只在一个主用户下启用客户端，或为第二个系统账户分配完全不同的混合端口（如 `17890`）与控制端口（`19090`）。
3. **macOS 分域 DNS 解析与本地服务共存**：macOS 通过 `/etc/resolver/` 目录及 `scutil --dns` 原生支持按域名后缀把不同 DNS 请求发往不同解析服务器。这意味着如果公司配置了规范的 Split-Tunneling 企业 VPN（例如只接管公司内网域名后缀解析），而您的个人代理软件使用了覆盖全局的 TUN 模式与 `fake-ip`，就会破坏这种优雅的按域分发；日常使用中了解自己的活跃路由出口，是区分「软件失效」和「双隧道打架」的关键第一步。

在 macOS 终端中，可以使用以下命令只读核对当前系统代理、活跃 `utun` 接口与 DNS 分发树：

```bash
# 1. 查看 Wi-Fi 当前的 HTTP / HTTPS / SOCKS 代理是否已开启或残留
networksetup -getwebproxy "Wi-Fi"
networksetup -getsecurewebproxy "Wi-Fi"
networksetup -getsocksfirewallproxy "Wi-Fi"

# 2. 查看当前系统中存在的所有 utun 虚拟隧道接口及 IP 分配
ifconfig | grep -A 3 "^utun"

# 3. 检查 macOS 系统多域解析器配置（比查看 /etc/resolv.conf 准确得多）
scutil --dns | head -n 45

# 4. 检查默认路由与 198.18.0.0/16（Clash/Mihomo Fake-IP 网段）路由归属
netstat -rn -f inet | grep -E "default|0/1|128.0|198.18"
```

## 4. Android 移动端：`VpnService` 互斥与后台保活机制

在未获取 Root 权限的标准商业 Android 手机上，无论是 Proton VPN、Mullvad VPN，还是 v2rayNG、FlClash、Clash Meta for Android、Hiddify、Karing、NekoBox，全都必须走 Android SDK 提供的唯一标准接口——**`android.net.VpnService`**。

### 4.1 单一 VPN 槽位互斥原则

Android 操作系统为了防止多个应用同时劫持全机网络流量造成死循环，在系统层面强制执行 **「同一时刻只能有一个活跃的 `VpnService` 实例」**。当您已经开启了个人代理客户端（如 v2rayNG），此时又去打开公司移动办公 VPN（如 Cisco AnyConnect 或企业微信/飞书内置安全隧道），系统会直接撤销前一个应用的 VPN 授权并断开个人代理连接。

### 4.2 分应用代理（Per-App Split Tunneling）的正确用法

由于手机端几乎所有操作都在虚拟网卡隧道内进行（不存在 Windows 那种宽松的独立系统代理概念），为了避免国内高流量应用（如淘宝、抖音、微信视频、国内网盘）白白经过海外节点或遭遇本地风控，善用 Android 客户端自带的 **「分应用代理（黑白名单）」** 非常关键：

- **白名单模式（仅选中允许走代理的 App）**：最稳妥的省流省心方案。只勾选浏览器、GitHub、AI 工具客户端、YouTube 与流媒体应用，其余所有国产金融、银行、外卖、社交应用天然彻底直连，零延迟且绝不触发异常登录告警。
- **黑名单模式（默认全走，仅排除特定国内 App）**：适合懒人或新装大量海外工具时使用，通过排除银行、视频、网盘等高频大流量国内应用来保障体验。

### 4.3 国产定制 ROM 锁屏断连排查（合规设置思路）

Android 碎片化最让用户头疼的问题是「屏幕熄灭十分钟后，图标还在但网页打不开了」。这通常不是节点坏了，而是手机厂商的省电调度机制（如后台限制、睡眠冻结、唤醒锁清理）把正在后台转发数据包的代理应用进程挂起或杀死了。安全合法的改善方法仅需在系统设置中完成三步标准操作：

1. **在系统「电池优化 / 省电策略」中，将该代理应用设为「无限制 / 允许后台高耗电运行」**，并关闭系统可能自动启用的「长期不用自动休眠应用」或「智能省电深度冻结」。
2. **在系统「最近任务视图」中下拉锁定该应用卡片**，防止一键清理后台内存时连带结束 `VpnService` 宿主进程，同时尽量避免安装各类激进的第三方手机内存加速清理管家。
3. **切勿屏蔽该代理应用的「前台服务常驻通知」**（Android 系统规定常驻通知栏图标是 `VpnService` 保持高优先级不被系统回收的官方契约；如果强行在系统通知管理里关闭通知渠道，系统反而会认为应用失去前台交互资格而加速回收）。
4. **注意 Android 多用户与「工作资料（Work Profile）」隔离现象**：部分开启了公司企业微信工作空间或手机系统双开空间（分身模式）的安卓手机，其工作资料与主空间拥有独立的网络用户隔离视图，主空间开启的个人 VPN 并不一定会默认接管工作分身里的应用，排查时需确认目标软件究竟运行在哪个用户空间内。

若需通过电脑用 ADB（仅读取状态，不修改系统安全设置）检查当前 Android 设备上究竟是哪个应用占用了 VPN 槽位，可执行：

```bash
# 查看当前活跃的网络连接与 VPN 宿主包名
adb shell dumpsys connectivity | grep -i -E "vpn|NetworkAgentInfo"
```

## 5. iOS / iPadOS 移动端：`NEPacketTunnelProvider` 内存红线与商店合规

iPhone 与 iPad 的网络架构是消费级设备中隔离最严格的。所有 iOS 代理工具（Shadowrocket、Stash、Quantumult X、Surge 5、SFI、Streisand、Hiddify、Karing 等）都由两部分组成：主界面 App（负责编辑配置与展示统计）和独立运行在后台的系统扩展进程 **`NEPacketTunnelProvider`**（真正负责接管系统 IP 包并加解密转发）。

### 5.1 为什么 iPhone 订阅节点一多或规则太大就「自动断开」？

这是 iOS 开发者与重度用户最常碰到的技术瓶颈——**Network Extension 的内存硬限制（Memory Limit）**。

苹果为了防止后台网络扩展长期吞噬系统内存影响通话与拍照，早期对 `NEPacketTunnelProvider` 进程施加了低至 15MB 的内存上限，即便在现代 iOS 设备上通常也严格控制在 **50MB 左右**。一旦您的配置文件同时开启了以下特性，极易瞬间突破 50MB 触发系统 Jetsam 强杀（表现为右上角 VPN 图标突然消失，打开 App 发现重新断开）：

- 加载了动辄数十万条的超大第三方去广告或全量域名分流规则集（`rule-providers`）；
- 同时启用了复杂的全量 GeoSite / GeoIP 数据库且未开启延迟按需加载（`geodata-loader: memconservative`）；
- 开启了针对大量高并发图片/视频流的 MitM HTTPS 解密调试与重写脚本。

因此，在 iPhone 上使用 Stash、Shadowrocket 或 SFI 时，**精简规则集、关闭不需要的复杂脚本与全量流量日志录制**，往往比更换机场节点更能显著提升长期挂机稳定性。同时建议合理利用 iOS 系统原生的 **按需连接（Connect On Demand）** 规则：例如设定「仅在连接蜂窝移动网络或未知公共 Wi-Fi 时自动拉起隧道，回到家里已经部署了 OpenWrt 软路由的专属 Wi-Fi SSID 时自动断开手机本地扩展」，这样既避免了手机端和家里软路由出现双重代理叠加降速，又能大幅节省 iPhone 电池续航。

### 5.2 App Store 地区合规与账号安全红线

iOS 无法像 Android 一样直接侧载官方 APK（非企业自用或合规测试环境不建议接触陌生签名分发）。在苹果生态获取代理客户端时，**务必坚持一条不可逾越的安全红线：绝不在设备的「设置 → iCloud」中登录任何陌生人提供的所谓「共享免费美区 Apple ID」**。他人一旦在网页端激活「丢失模式」，您的整部 iPhone 将被远程锁定。正确的做法是自行注册规范的海外区个人 Apple ID，并在 App Store 中独立购买正版软件授权（如 Shadowrocket、Stash 等）；如果仅仅是在多台个人苹果设备间切换下载已购软件，也只应在「App Store 右上角头像商店账户」局部登录自己的个人外区账号，切勿动摇系统主界面的 iCloud 同步账户。

## 6. 企业 SSL VPN 共存与 Split-Tunneling 路由冲突实战

混合办公时代，大量工程师和白领需要在同一台电脑上同时处理「访问公司内网 OA / GitLab / 内网数据库」与「查阅海外技术文档 / 使用海外 AI 工具」。将企业 SSL VPN（如 Cisco AnyConnect、Palo Alto GlobalProtect、FortiClient、Sangfor EasyConnect、WireGuard 内网组网）与个人代理软件混用，是最容易导致整机断网的高危场景。

### 6.1 路由抢占与 DNS 覆盖的三大冲突点

1. **默认路由抢占（`0.0.0.0/1` + `128.0.0.0/1`）**：不少企业 SSL VPN 为了安全审计，开启了「全局隧道（Full Tunnel）」策略，一旦拨号成功即向操作系统注入覆盖所有公网 IP 的路由表项并强制禁用本地代理或抢占高优先级 Metric。如果此时个人代理也开启了 TUN 模式，两个虚拟网卡将争夺默认网关，导致数据包发往错误隧道并全部丢弃。
2. **内网域名 DNS 解析丢失**：企业内网域名（例如 `*.corp.internal`、`oa.company.local`）只能由公司内网 DNS 服务器解析。如果您在个人代理端开启了 **Fake-IP 模式**，所有域名查询都会被个人内核截获并返回 `198.18.x.x` 假地址，导致公司内部服务彻底无法解析。
3. **`198.18.0.0/16` 或内网保留段冲突**：部分跨国企业的虚拟化测试网段恰好使用了 `198.18.0.0/16`（基准测试保留地址段）或 `10.0.0.0/8`，与 Clash/Mihomo 默认的 Fake-IP 地址池完全撞车。

### 6.2 安全共存与冲突规避方案

在确保严格遵守所在企业 IT 安全规范与设备合规政策的前提下，技术上降低冲突的标准姿势如下：

- **黄金法则：企业 VPN 运行期间，严禁在个人代理端开启 TUN 模式**。如确有合规双通道需求且企业允许本地软件共存，个人端应仅开启「系统代理」或「本地端口模式」，并在浏览器中按域名做局部规则映射，绝对不要让个人端去抢三层虚拟网卡路由。
- **在代理端配置完整内网跳过列表（Bypass）**：将公司内网域名后缀（如 `*.corp.example`）和内网 CIDR 网段（`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`）全部显式列入代理端的 `skip-proxy` 与 `fake-ip-filter` 中。
- **一键冲突回滚步骤**：一旦发现连上公司 VPN 后打不开内网、或者断开公司 VPN 后全网瘫痪，请立即按顺序执行：断开企业 VPN 客户端 → 彻底退出个人代理客户端（退出前先取消勾选「系统代理」与「TUN 模式」）→ 在系统网络设置中关闭/重建残留的代理勾选 → 刷新系统 DNS 缓存（Windows 执行 `ipconfig /flushdns`，macOS 执行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`）→ 重新只连接单一方通道确认恢复。

## 7. 浏览器 SOCKS5 / HTTP 扩展代理的真实边界与隐私盲区

许多用户习惯在 Chrome 或 Edge 浏览器里安装 Proxy SwitchyOmega（或同类轻量规则切换插件），认为「只在浏览器里开代理既省资源又不影响微信和国内软件」。这一思路本身很实用，但您必须清醒认识浏览器扩展的三项固有局限与安全隐患：

1. **它本身不是加密引擎**：SwitchyOmega 等纯调度插件不会对数据做任何加密，也不自带服务器；它只是告诉浏览器「把符合规则的网页请求转发到本机 `127.0.0.1:7890`」。如果本机对应的代理客户端未运行，浏览器会直接报错 `ERR_PROXY_CONNECTION_FAILED`。
2. **WebRTC 内网与真实出口 IP 暴露风险**：浏览器的某些网页视频通话或检测脚本会通过 WebRTC（UDP STUN 协议）尝试绕过 HTTP/SOCKS5 代理设置，直接从本机真实网卡发出探测包。如果您的代理客户端仅监听 TCP HTTP 端口而未启用系统的 TUN 隧道或浏览器 WebRTC 策略收紧，部分网站仍可通过 WebRTC 探测到您的本地内网 IP 甚至真实公网出口。
3. **慎用商业未知来源的「一键翻墙浏览器扩展」**：与桌面客户端不同，浏览器扩展往往会申请 `读取和更改您在所有访问网站上的所有数据`（`<all_urls>`）这一极高权限。一旦安装恶意免费 VPN 扩展，您的 Cookie、网页表单密码、后台管理会话 Token 都可能被扩展后台脚本直接读取。**凡是涉及网页账号登录与资产操作的浏览器，只安装开源可审计的本地端口切换器，切勿安装来路不明的免费代理扩展。**

## 8. 公共 Wi-Fi 威胁模型与本地 DNS 泄露自检

差旅场景下连接机场、酒店、咖啡厅的开放式或弱密码公共 Wi-Fi，是个人设备面临中间人攻击（MITM）最高发的环境。即便很多网站已经部署了 HTTPS，攻击者在同一局域网内依然可以实施三类经典攻击：

1. **Evil Twin（伪造同名 Wi-Fi 热点）与 DHCP 投毒**：攻击者架设同名热点诱导手机/笔记本自动接入，并通过伪造 DHCP 响应将恶意网关与恶意 DNS 服务器地址推送给您的设备。
2. **ARP 欺骗与明文降级探测**：截取局域网流量并观察您正在访问哪些域名（即便 HTTPS 加密了路径和内容，传统 TLS 握手中未加密的 SNI 字段与明文 UDP 53 DNS 查询依然暴露了您正在访问的站点域名）。
3. **DNS 泄露（DNS Leak）**：如果 VPN 或代理隧道只接管了 TCP 数据流，而操作系统依然向本地路由器或运营商推送的 UDP 53 DNS 服务器发起域名解析，您的全部访问清单依然留在本地网络日志中。

**如何在公共 Wi-Fi 下做最低限度的自检（纯本地只读校验）**：
- 连接商业 VPN 或代理客户端（建议公共 Wi-Fi 下在桌面端开启 **TUN 模式** 而非仅开浏览器系统代理，确保整机所有后台更新与软件都走加密隧道）；
- 确认代理内核开启了加密 DNS（如 DoH `https://dns.google/dns-query` 或 `https://1.1.1.1/dns-query`）或代理端远端解析（`fake-ip` / `remote dns`）；
- 打开终端执行前文中的 `scutil --dns`（macOS）或 `Get-DnsClientServerAddress`（Windows），观察是否还有本地酒店网关（如 `192.168.x.1`）直接承担外网解析职责；同时使用 `curl -s https://api.ipify.org` 核对实际出口 IP 是否与所选服务器地区一致。

## 9. 局域网代理共享（`allow-lan`）与家庭多设备协同规范

很多用户家里没有单独部署 OpenWrt 软路由，但希望让客厅的电视盒子、Nintendo Switch / PlayStation 游戏机或同一无线局域网内的另一台测试手机临时借用电脑的代理网络。此时可以使用桌面客户端（Clash Verge Rev、v2rayN、FlClash、Surge Mac 等）的 **「允许局域网连接（Allow LAN）」** 功能。

### 9.1 局域网共享的正确配置与边界限制

1. **工作原理**：开启「允许局域网连接」后，客户端内核不再仅仅监听本机回环地址 `127.0.0.1:7890`，而是把监听地址扩展到 `0.0.0.0:7890`（或指定局域网网卡 IP，如 `192.168.1.100:7890`）。同一路由器下的其他设备只需在 Wi-Fi 设置的「HTTP 代理 → 手动」中填入主机局域网 IP 与端口，即可共享加密隧道。
2. **仅限 HTTP/SOCKS 代理协议的局限性**：通过局域网代理端口共享出去的通道，同样只支持遵守 HTTP 或 SOCKS5 代理设置的应用与系统组件。对于游戏主机（Switch/PS5）商店下载更新和联机验证通常有效，但部分不遵守 HTTP 代理的游戏联机 UDP 流量仍可能直接直连，此时需要改用软路由或支持网关接管的虚拟热点转发。
3. **公共场所绝对禁止开启 `allow-lan`**：**这是极易被忽视的严重安全隐患！** 如果您在酒店、咖啡厅或高校教学楼的公共 Wi-Fi 下忘记关闭「允许局域网连接」且未设置鉴权密码，同一无线网络下的任何陌生人只要扫描您的内网端口，就能直接把您的电脑当成免费跳板代理服务器！不但您的机场流量瞬间被他人盗用，对方发起的恶意请求还会关联到您的机场账号与本地设备。因此，仅在受信任的家庭私密路由器下按需开启 `allow-lan`，离开家庭网络前务必关闭，或在 `authentication` 字段中设置强口令鉴权。

### 9.2 跨平台软件迁移与本地网络一键恢复习惯

无论您使用哪一类终端平台，养成「修改网络状态前先留退路」的工程习惯能节省大量排错时间：
- 在 Windows 或 macOS 上准备更换新的代理客户端时，**千万不要两款软件同时开着系统代理或 TUN 直接安装覆盖**。标准步骤是：在旧客户端里显式关闭「系统代理」与「TUN 模式」开关 → 完全退出旧软件（Windows 托盘右键退出，macOS 按 `Cmd + Q`）→ 再启动新软件。
- 如果在手机端从 A 应用切换到 B 应用，由于单槽位互斥机制，建议先在 A 应用内点击「断开连接」，等待状态栏 VPN 图标彻底消失 2 秒后再开启 B 应用，可有效减少系统 `VpnService` 或 `NEPacketTunnelProvider` 状态机卡死导致的新连接无网现象。

## 常见问题解答

### 浏览器里装一个代理插件就能直接翻墙吗？
这取决于插件类型。如果插件仅仅是本地代理规则切换器（例如 SwitchyOmega 思路的扩展），它本身不包含节点也不提供加密通道，必须配合本机正在运行的 Clash Verge Rev、v2rayN 或其他代理内核的本地端口（如 `127.0.0.1:7890`）才能工作；只有自带远端服务器账号的商业 VPN 官方浏览器扩展（如 Windscribe 浏览器扩展）才能独立连接远端节点，但即便如此它也依然只接管这一个浏览器的网页流量。

### 为什么手机上不能同时开启「公司办公 VPN」和「个人代理软件」？
因为 Android 的 `VpnService` 与 iOS 的 `NEPacketTunnelProvider` 都在操作系统内核层面强制实行「单活跃 VPN 槽位互斥机制」。同一时间操作系统只允许一个应用控制全局虚拟隧道接口；后开启的 VPN 会立即接管系统隧道槽位并踢掉前一个应用的连接，这是系统安全架构限制而非软件缺陷。

### Windows 电脑开启 TUN 模式为什么一定要安装或授权「服务模式」？
在 Windows 系统中，创建 Wintun 虚拟网卡以及修改系统级 IPv4/IPv6 默认路由表需要管理员（Administrator / SYSTEM）特权。如果以普通非管理员用户权限直接运行代理软件，内核无法创建虚拟网卡从而报错。启用「服务模式（Service Mode）」后，由一个合法安装的系统服务在后台代为处理网卡创建与路由维护，既保证日常开关体验顺滑，又避免了频繁手动右键「以管理员身份运行」。

### 为什么苹果 iPhone 连着 Shadowrocket 或 Stash 锁屏一会就自动断开了？
高频原因有两个：第一是 iOS 的 `NEPacketTunnelProvider` 网络扩展进程受到系统严格的内存上限约束（约 50MB 左右），如果加载了过于庞大的第三方分流规则、广告拦截列表或开启了高负载 MitM 脚本，后台扩展一旦内存超标就会被系统静默强杀；第二是部分机场节点本身存在空闲超时断流策略，或手机在 Wi-Fi 与 5G 蜂窝网络切换瞬间导致原 TCP/QUIC 连接失效。

### 为什么 MacBook 退出代理客户端后，Safari 和终端忽然全都上不了网了？
通常是因为客户端在异常退出前未能正常将 macOS 的 `networksetup` 系统代理重置回 `Off`，或者终端环境变量里残留了 `export https_proxy=http://127.0.0.1:7890`。您可打开「系统设置 → 网络 → 当前 Wi-Fi → 详细信息 → 代理」，手动关闭网页代理、安全网页代理与 SOCKS 代理开关，或运行 `networksetup -setwebproxystate "Wi-Fi" off` 立即恢复。

### 开启代理客户端的「系统代理」与开启「TUN 模式」，哪个更安全？
如果是为了在咖啡厅、机场或酒店等公共 Wi-Fi 下防范中间人嗅探与局域网劫持，**TUN 模式（或商业 VPN 的全系统隧道）安全性远高于单纯的系统代理**。因为系统代理只对尊重操作系统代理设置的浏览器和少数应用有效，其余桌面软件的后台静默联网、明文 UDP 请求与 DNS 查询仍可能裸露在公共 Wi-Fi 局域网中。

### 公司电脑装了安全管控软件，能用个人 VPN 或代理客户端吗？
绝对不建议在受企业 IT 管控的工作电脑上私自安装个人 VPN 或代理软件。一方面企业终端安全软件（EDR/DLP）往往会直接拦截未授权的 Wintun/`utun` 驱动或加密隧道行为并触发安全告警；另一方面个人代理与企业内网 SSL VPN 共存极易导致路由损坏与工作断网。请严格遵守所在机构的信息安全规范，区分工作设备与个人设备。

### 怎么判断自己的电脑是不是发生了 DNS 泄露？
最直观的工程验证方式是在开启代理后，同时核对两件事：第一，确认客户端配置文件已启用远端 DNS 解析或安全 DoH，且 `scutil --dns`（macOS）或网卡 DNS 设置没有在走本地未知 ISP 地址处理境外域名；第二，使用主流 DNS Leak 在线检测工具进行多次迭代查询，如果结果列表中出现了您当前所在城市本地宽带运营商（电信/联通/移动）的 DNS 服务器 IP，说明存在 DNS 泄露，需要检查 TUN 与 DNS 接管配置。

### Windows 电脑开启「允许局域网连接」后，手机填了电脑 IP 却依然无法连接怎么办？
九成以上的失败原因在于 **Windows Defender 防火墙拦截了来自局域网的入站 TCP 7890 端口请求**，或电脑连接 Wi-Fi 时网络配置文件被设为了「公用网络（Public）」而非「专用网络（Private）」。解决步骤为：在 Windows 网络设置中将家庭 Wi-Fi 切换为「专用网络」，并在防火墙入站规则中确认代理客户端主程序与核心二进制文件（如 `verge-mihomo.exe`）均已被允许通过专用网络通信，同时确认电脑局域网 IP 未发生 DHCP 变动。

### 为什么手机开启省电模式或升级系统后，安卓代理软件在后台总是被秒杀？
因为手机操作系统更新后往往会重置电池优化策略，把非系统预装应用重新纳入「智能后台限制」或「睡眠深度冻结」名单。每次大版本升级系统后，建议回到「设置 → 应用管理 → 目标代理软件 → 耗电管理」重新核对是否保持「允许后台完全运行」，并在最近任务界面重新锁定应用卡片。
