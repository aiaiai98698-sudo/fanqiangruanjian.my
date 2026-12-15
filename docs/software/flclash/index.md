---
title: "FlClash下载与使用指南：跨平台规则管理与Clash配置"
shortTitle: "FlClash"
description: "了解FlClash的官方入口、跨平台规则管理与Clash配置、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "FlClash"
operatingSystem: "Windows, macOS, Android, Linux"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# FlClash客户端详解：跨平台规则管理与Clash配置、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>FlClash是面向Windows、Android、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台规则管理与Clash配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。原仓库chen08209/FlClash本次访问跳转至concord-net/FlClash；保留原地址供历史教程识别。项目基于ClashMeta。
</div>

<OfficialSourcePanel clientId="flclash" />

## 1. 软件核心档案与技术规格

FlClash 是一款基于 Flutter 构建界面、并直接集成 Mihomo（原 Clash Meta）网络内核的四平台代理客户端，在设计理念上强调「桌面端与 Android 手机端采用同一套 Material Design 3 交互逻辑与配置规范」。对于同时拥有笔记本电脑与安卓手机、希望减少多软件学习成本的用户而言，FlClash 能够直接复用同一份 Clash / Mihomo YAML 订阅。核验档案期间需要特别关注其仓库迁移情况：历史教程常见仓库路径 `chen08209/FlClash` 目前已跳转至 `concord-net/FlClash`，下载前务必核对发布主体归属。以下为核验规格明细：

| 参数项 | 核验记录 | 工程选型提示 |
|---|---|---|
| **软件名称 / 别名** | FlClash | 历史仓库 `chen08209/FlClash` 已迁移至 `concord-net/FlClash` |
| **软件分类** | 跨平台 Flutter 客户端 | 四端 UI 与配置操作高度一致，不包含 iOS / iPadOS 版本 |
| **支持平台** | [Windows](/software/windows/) / [macOS](/software/macos/) / [Android](/software/android/) / [Linux](/software/linux/) | 覆盖三大桌面系统与 Android 移动平台 |
| **CPU 架构** | `x64` · `ARM64` · `arm64-v8a` · `armeabi-v7a` | 桌面区分 `amd64/x64` 与 `arm64`；安卓区分 `arm64-v8a` 与 `armeabi-v7a` |
| **系统要求** | Windows 10+ / macOS / Linux / Android | 桌面端渲染依赖系统图形驱动；Android 建议 8.0 及以上获得稳定体验 |
| **底层内核** | Mihomo (Clash Meta) | 项目基于 ClashMeta 体系，采用原生接口与底层核心通信 |
| **协议覆盖（资料）** | Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC | 协议字段遵循 Mihomo YAML 规范，不原生支持非 Clash 专有脚本 |
| **配置与订阅格式** | Clash YAML / Mihomo YAML ｜ Clash / Mihomo 订阅 | 支持在线订阅拉取与本地 YAML 配置文件导入 |
| **许可与费用** | GPL-3.0 开源（免费开源） | 完全开源免费，不存在官方付费解锁功能或商业会员体系 |
| **官方核验版本** | `v0.9.5`（发布日期 `2026-11-26`） | 核验来源为官方 GitHub Releases 接口返回记录 |
| **最后核验日期** | `2026-12-14` | 安装前请以 `concord-net/FlClash` Releases 页实时版本为准 |

## 2. 安装前核对与基础使用步骤

由于 FlClash 横跨桌面与移动四端，不同设备的安装包格式、权限授信方式与后台保活策略差异较大。在首次部署前请先对照下方步骤确认环境，如需了解多端协同细节，可延伸查看 [FlClash 多平台统一部署指南](/guides/flclash-multiplatform/) 。

<GuideSteps
  title="FlClash 核验安装与导入基础流程"
  platform="Windows / macOS / Android / Linux"
  :prerequisites="[
    '确认设备操作系统满足要求：Windows 10+ / macOS / Linux / Android',
    '仅通过上方官方来源入口获取安装文件或商店授权，不下载第三方修改版',
    '准备好合规的自建节点或机场订阅链接（支持 Clash / Mihomo 订阅）'
  ]"
  :steps="[
    { heading: '核对架构与来源完整性', detail: '访问官方入口，对比自身 CPU 架构（x64/ARM64/arm64-v8a/armeabi-v7a）；GitHub 开源项目建议对照官方 Releases SHA-256 校验值。' },
    { heading: '安装并检查冲突进程', detail: '安装完成后，确保本机没有同时运行其它占用 7890 / 10808 端口的代理软件或冲突 VPN。' },
    { heading: '导入订阅并核对格式', detail: '在配置/订阅管理栏粘贴对应格式订阅并拉取节点；若导入失败，优先核对本机系统时间与订阅格式是否匹配。' },
    { heading: '开启系统代理或 TUN 验证', detail: '先开启基础系统代理测试浏览器连通性；如命令行/桌面软件未走代理，再按需启用 TUN 虚拟网卡权限。' }
  ]"
  rollback="如需卸载或停止使用，请先在软件界面手动关闭「系统代理」与「TUN 模式」再完全退出程序；若退出后网页打不开，请参照退出后断网恢复指南清理系统代理残留。"
/>

## 3. 优点、已知限制与商业边界说明

### 核心工程优势
- **四端一致的 Flutter 交互体验**：很多用户在电脑上习惯 Clash Verge Rev、在手机上又改用 Clash Meta for Android，需要重新适应两套菜单结构。FlClash 利用 Flutter 的跨平台自适应布局，在 Windows、macOS、Linux 桌面窗口与 Android 手机竖屏之间保持了极高的操作一致性，节点组切换、规则查看与连接监控的逻辑几乎无需重新学习。
- **基于 Mihomo 的规则与协议完整度**：FlClash 直接依托 Mihomo（Clash Meta）内核能力，支持 `Shadowsocks`、`VMess`、`VLESS`、`Trojan`、`Hysteria 2` 与 `TUIC` 等现代传输协议，兼容主流机场下发的标准 Clash / Mihomo YAML 订阅及 `RULE-SET` 外部规则集。
- **桌面端与移动端无缝同步的规则视图**：界面内置了直观的策略组延迟测速、分流规则命中调试（查看具体域名命中了 `DIRECT` 还是哪个代理组）以及简洁的流量/连接实时面板。

### 已知限制与使用边界
- **截止核验状态说明**：截至 `2026-12-14` 已核对项目由 `chen08209/FlClash` 跳转至 `concord-net/FlClash` 及稳定版 `v0.9.5` 发行状态；任何旧博客文章中残留的第三方网盘或未迁移镜像链接均不得视为可信来源。
- **尚未覆盖 Apple iOS 生态**：FlClash 目前仅适配 Windows、macOS、Linux 与 Android，不支持 iPhone 或 iPad。iOS 用户如需同内核系客户端，可评估 [Stash](/software/stash/) 或 [Clash Mi](/software/clash-mi/) 等对应平台软件。
- **桌面高阶 JavaScript 覆写能力相对克制**：与专注桌面重度定制的 Clash Verge Rev 或 Clash Nyanpasu 相比，FlClash 更侧重跨平台简洁易用与基础规则覆写，如果您重度依赖复杂的 JavaScript 脚本钩子动态改写节点数组，桌面端专用客户端会更顺手。

### 商业界限声明
FlClash 遵循 `GPL-3.0` 开源许可免费发布，软件本体不包含任何服务器节点、免费试用流量或付费高级账户。任何声称「FlClash 内部自带免费节点」「购买 FlClash 账号即可翻墙」的宣传均属于混淆概念或虚假营销；机场订阅服务须向合规服务商另行获取并核对其第三方订阅条款。

## 4. 底层架构、配置格式解剖与内核边界

FlClash 在技术架构上将 Flutter 前端渲染层与 Go 编写的 Mihomo（Clash Meta）核心层解耦：桌面端通过进程通信或原生动态库与核心交互，Android 端则将 Mihomo 核心编译为原生共享库（如 `.so`）并由 Android `VpnService` 托管数据通道，从而避免了早期套壳浏览器界面在低端手机上的高内存消耗。

### Clash / Mihomo YAML 配置解剖与 FlClash 适配要点
FlClash 解析标准的 Clash / Mihomo YAML 配置文件。由于同一份配置可能同时运行在桌面与手机端，编写或检查配置时需特别注意 `dns` 与 `tun` 相关字段在不同平台上的兼容表现：

```yaml
# 基础入站与模式设置（桌面端生效，Android 端由 VpnService 统一调度）
mixed-port: 7890
allow-lan: false
mode: rule                # 支持 rule（规则分流）/ global（全局）/ direct（直连）
log-level: info
ipv6: false               # 若本地运营商网络 IPv6 稳定性差，建议保持关闭避免回落超时

# DNS 配置：兼顾桌面端 TUN 与 Android VPN 隧道解析
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
  nameserver:
    - https://223.5.5.5/dns-query
    - https://120.53.53.53/dns-query
  fallback:
    - https://1.1.1.1/dns-query
    - https://8.8.8.8/dns-query

# 节点示例（Hysteria 2 与 VLESS 均为 Mihomo 原生支持协议）
proxies:
  - name: "示例-SG-Hysteria2"
    type: hysteria2
    server: sg.example.invalid
    port: 443
    password: "EXAMPLE_PASSWORD"
    sni: cdn.example.invalid
    skip-cert-verify: false

proxy-groups:
  - name: "Proxy"
    type: select
    proxies:
      - "Auto"
      - "示例-SG-Hysteria2"
  - name: "Auto"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    proxies:
      - "示例-SG-Hysteria2"

rules:
  - GEOIP,LAN,DIRECT,no-resolve
  - GEOIP,CN,DIRECT
  - MATCH,Proxy
```

### 规则模式（Rule / Global / Direct）与覆写边界
1. **避免直接导入 Base64 / V2Ray 链接文本**：FlClash 的设计核心是 Clash / Mihomo YAML，若将机场的 Base64 节点列表链接直接填入 FlClash 订阅框，会因为缺少 `proxies:` 根节点与策略组定义而导入失败。此时应向机场确认是否提供专门的 Clash 订阅链接。
2. **手机与电脑共用订阅的流量与 DNS 注意事项**：部分桌面版自定义 YAML 中将 `interval`（自动测速间隔）设为 `30` 秒或包含数十个外部远程 `rule-providers`，在桌面光纤环境下毫无压力，但放到 Android 蜂窝网络下会持续唤醒无线电基带导致耗电上升。建议对移动端适当拉长测速与订阅更新周期。

## 5. 各平台权限模型、系统代理与 TUN 模式实战

FlClash 横跨四大系统，理解每个操作系统对网络权限的限制，是解决「能连上但部分软件不走代理」或「手机后台切出去就断线」的关键。

| 平台 | 普通代理接入方式 | 全局/深层流量接管方式 | 关键权限与系统限制 |
|---|---|---|---|
| **Windows** | 系统代理（写入 `Internet Settings`） | 虚拟网卡（TUN 模式） | 开启 TUN 需管理员提权或安装配套虚拟网卡驱动，保留系统防火墙开启 |
| **macOS** | 系统代理（`networksetup`） | `utun` 虚拟网卡 | 首次运行从「隐私与安全性」放行，严禁关闭 SIP 或 Gatekeeper |
| **Linux** | GNOME/KDE 桌面代理或环境变量 | TUN 虚拟网卡 | 需要 `CAP_NET_ADMIN` 或提权服务，部分发行版需调整图形后端 |
| **Android** | 本地监听端口（需配合系统 VPN） | Android `VpnService` | 系统同时只允许一个 VPN 应用激活；必须关闭电池优化防后台杀进程 |

### Android 平台 VpnService、分应用代理与后台保活
在 Android 上，普通应用无法像桌面端那样直接修改操作系统 HTTP 全局代理让所有 App 生效，FlClash 必须申请系统 `VpnService` 权限：
- **单 VPN 互斥原则**：启动 FlClash 连接前，务必确认手机上没有同时开启其他加速器、全局广告拦截 VPN（如部分基于本地 VPN 的去广告工具）或企业 SSL VPN，否则 Android 系统会直接掐断前一个隧道。
- **分应用代理（绕过/仅代理）**：如果遇到国内银行 App、政务软件或本地网盘因检测到 VPN 状态或海外出口而触发风控，可在 FlClash Android 设置中启用访问控制（黑白名单），将上述应用排除出代理隧道。
- **系统电池优化设置**：在 MIUI、HyperOS、ColorOS、OriginOS 或 HarmonyOS 上，务必在应用信息中将 FlClash 的耗电保护设为「无限制 / 允许后台高耗电」，并在最近任务卡片中锁定，防止锁屏数分钟后核心进程被系统回收。

### 桌面三端（Windows / macOS / Linux）系统代理与排障命令
在桌面端使用 FlClash 时，建议日常网页浏览优先开启「系统代理」，仅在命令行、Docker 或游戏不读取系统代理时才开启「TUN 模式」。若异常强退导致桌面断网或需要核查本机状态，可使用以下只读排查与恢复命令：

```powershell
# Windows (PowerShell)：检查系统代理开关与代理地址是否残留
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" | Select-Object ProxyEnable, ProxyServer

# 如确认 FlClash 已彻底退出但浏览器仍断网，清理代理状态
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyEnable -Value 0
Remove-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyServer -ErrorAction SilentlyContinue
```

```zsh
# macOS (zsh)：查看并按需复位 Wi-Fi 系统代理状态
networksetup -getwebproxy "Wi-Fi"
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
```

```bash
# Linux (bash)：检查本地代理端口监听进程（默认常为 7890）
ss -tlnp | grep -E "7890|FlClash|mihomo"
```

## 6. 官方来源校验、SHA-256 验真与版本迁移指南

由于 FlClash 经历过仓库迁移（原 `chen08209/FlClash` 跳转至 `concord-net/FlClash`），网络上留存着大量早期教程链接与第三方搬运站。核验官方来源时，请务必确认浏览器地址栏最终落点为 `https://github.com/concord-net/FlClash` ，并对照硬件架构挑选正确的发行文件。

### 跨平台架构识别与安装包选型

| 目标平台 | 如何确认本机架构 | 对应官方安装包关键词 | 常见误选风险 |
|---|---|---|---|
| **Windows** | 设置 → 系统 → 系统信息（64 位处理器 vs ARM64） | `windows-amd64` / `windows-arm64` | 普通 Intel/AMD 电脑误下 `arm64` 无法运行 |
| **macOS** | 左上角苹果图标 → 关于本机（Apple Silicon vs Intel） | `macos-arm64.dmg` / `macos-amd64.dmg` | M 芯片误装 `amd64` 会引发转译损耗 |
| **Linux** | 终端执行 `uname -m`（`x86_64` 对应 `amd64`） | `.deb` / `.AppImage` / `.rpm` | ARM 开发板与桌面 PC 架构不可混用 |
| **Android** | 连接电脑执行 `adb shell getprop ro.product.cpu.abi` | `arm64-v8a.apk` / `armeabi-v7a.apk` | 现代 64 位安卓手机应优先选 `arm64-v8a`，体积更小且性能最佳 |

### 安装前完整性校验命令
无论是桌面安装镜像还是准备传入手机的 `.apk` 文件，强烈建议先在电脑上对照官方 Releases 校验值完成 `SHA-256` 比对；若已配置 Android SDK 平台工具，还可以进一步查验 APK 签名证书一致性：

```powershell
# Windows (PowerShell)：核对安装包或待传手机 APK 的 SHA-256
Get-FileHash -Path "$env:USERPROFILE\Downloads\FlClash-0.9.5-windows-amd64-setup.exe" -Algorithm SHA256
```

```zsh
# macOS (zsh)：核对 macOS dmg 或 Android apk 的 SHA-256
shasum -a 256 ~/Downloads/FlClash-0.9.5-macos-arm64.dmg
shasum -a 256 ~/Downloads/FlClash-0.9.5-android-arm64-v8a.apk
```

```bash
# Linux / Android ADB 辅助核验设备 CPU ABI 架构与安装包摘要
sha256sum ~/Downloads/FlClash-0.9.5-linux-amd64.deb
adb shell getprop ro.product.cpu.abi
```

### 从旧版仓库、Clash Meta for Android 或桌面 Clash 迁移
1. **旧版 `chen08209` 时期安装包升级**：在覆盖安装 `concord-net/FlClash` 新版本之前，务必先完整备份当前导入的订阅链接列表与本地自建规则配置；若遇 Android 签名变更导致无法直接覆盖升级，先导出备份、卸载旧包后再装新版，切勿下载第三方二次重签名安装包。
2. **从 Clash Verge Rev 或 Clash Meta for Android 迁入**：由于同属 Mihomo 生态，原始机场 Clash YAML 订阅链接可直接通用。但各自客户端专属的「界面偏好设置」与桌面端 JavaScript 扩展脚本不会自动互通，迁移时仅需复用订阅地址或标准 YAML 配置文件即可。

## 7. 故障排查矩阵、替代客户端与订阅服务兼容性

### 高频故障排查矩阵

| 故障现象 | 最常见根因 | 优先排查路径与定位方法 | 对应专篇排障指引 |
|---|---|---|---|
| 点击历史教程里的下载链接报错或找不到页面 | 仍在使用未更新的第三方镜像或失效直链 | 前往本文顶部官方核验入口 `concord-net/FlClash` Releases 页核对最新资产 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| Android 端无法安装 `.apk` 提示「解析软件包时出现问题」 | 手机芯片架构与 APK 不匹配，或文件下载不完整 | 对照 `arm64-v8a` / `armeabi-v7a` 重新下载并核对 SHA-256 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| 订阅更新失败或提示配置文件无有效节点 | 机场返回的是 Base64 / V2Ray 格式而非 Clash YAML | 联系服务商获取 Clash 订阅地址，勿用陌生在线转换站 | [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/) |
| Android 锁屏一段时间后断网或节点全部超时 | 系统省电策略杀死了后台进程，或同时开启了其他 VPN | 将 FlClash 设为电池「不受限制」并关闭其他 VPN 类应用 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| 桌面端开启代理后部分软件打不开或 DNS 异常 | Fake-IP 网段冲突、系统时间偏差或未清理旧版代理残留 | 校准系统时间，检查 `fake-ip-filter` 配置并刷新本地 DNS 缓存 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |

### 同平台可替代/参考客户端
如果您发现当前平台需求超出 FlClash 的功能侧重（例如需要 iOS 支持、深度桌面脚本或原生 Xray/sing-box 多核心），可对照评估以下客户端：
- [Clash Verge Rev](/software/clash-verge-rev/)：专注 Windows / macOS / Linux 三大桌面端的 Tauri 客户端，具备强大的 Merge 与 JavaScript 覆写能力。
- [v2rayN](/software/v2rayn/)：跨三大桌面平台的多核心代理客户端，支持在 `Xray-core`、`sing-box` 与 `Mihomo` 之间切换。
- [Clash Nyanpasu](/software/clash-nyanpasu/)：桌面增强型客户端，支持 `Mihomo` 与 `Clash Rust` 双核心演进。
- [Hiddify](/software/hiddify/)：基于 `sing-box` 的全平台客户端，额外覆盖 iOS / iPadOS 并同时支持 `sing-box`、Clash 与 Base64 订阅。

### 相关订阅服务兼容性参考
FlClash 仅兼容标准 `Clash / Mihomo YAML` 订阅或自建 YAML 配置。如果服务商采用封闭专属客户端且不提供第三方订阅链接（如资料记载仅支持专属客户端登录、无订阅链接的隐形人、灵猫网络、闪跃、全球云、SOGO 云等），则无法使用 FlClash 导入节点。以下收录品牌在公开资料中记载涉及 Clash 订阅格式（具体套餐限制与实际可用性仍需点击档案核对，本站不以品牌记录推定全部套餐已实测）：

- [光速云](/brands/guangsuyun/)（第一主推）— 资料记载：自研客户端及 Clash、Shadowrocket；具体系统及套餐限制需核对。
- [快狸](/brands/kuaili/)（重点商业推荐）— 资料记载：自研客户端；Clash 与 Shadowrocket 仅限一次性订阅，当前无对应一次性价格表。
- [小明 Cloud](/brands/xiaoming-cloud/)（普通收录）— 资料记载：资料列 Clash、Shadowrocket 第三方订阅。

如需核查具体订阅链接类型或协议版本边界，可使用 [五层兼容性查询工具](/compatibility/) 逐项核对。

## 常见问题解答

### 旧版下载链接是否需要更新？
需要。根据核验记录，原仓库 `chen08209/FlClash` 在访问时会跳转至 `concord-net/FlClash`。下载前应检查项目迁移后的发布页地址、发布者身份与安装包哈希摘要；历史旧仓库的自动跳转并不意味着网络上任意镜像站点或同名安装包都安全可信。

### FlClash 官方下载入口在哪里？
本次核对的项目官方页面为 [FlClash GitHub 仓库](https://github.com/concord-net/FlClash) 。应根据实际设备系统（Windows、macOS、Linux 或 Android）、CPU 架构及发行包形态选择对应官方资产，安装前核实发布者与文件 `SHA-256` 校验值；本站不提供未经核实的镜像下载。

### FlClash 能使用所有机场套餐吗？
不能保证。需要同时核对三项条件：机场是否面向您购买的套餐开放第三方 Clash / Mihomo 订阅、下发配置中使用的节点协议（如 `VLESS`、`Hysteria 2`、`TUIC`）是否与当前版本内置内核兼容、以及套餐是否有设备数或专属客户端限制；仅有品牌宣传记录时应保留未确认状态。

### 为什么同一份 Clash 订阅在电脑上能用，导入手机端 FlClash 却报错或卡顿？
最常见的原因有两点：一是电脑端订阅里包含了依赖特定桌面系统路径或高级覆写的非标准字段；二是订阅内挂接了大量远程规则集或过短的测速间隔，导致手机内存与基带负载骤增。建议检查配置文件是否符合标准 Mihomo YAML 规范，并关闭不必要的超频测速。

### Android 手机上安装 FlClash 应该选 `arm64-v8a` 还是 `armeabi-v7a`？
近几年发布的绝大部分主流 Android 手机与平板均采用 64 位 ARM 处理器，应优先选择 `arm64-v8a` 版本，避免兼容性损耗与内存限制；仅少数极老旧的 32 位低端机型或特定老旧车机才需要 `armeabi-v7a`。如果不确定，可通过 `adb shell getprop ro.product.cpu.abi` 查询确认。

### 手机开启 FlClash 后国内 App（如网银、微信或外卖软件）变慢甚至打不开怎么办？
请先检查右上角或主面板的代理模式是否为「规则（Rule）」而非「全局（Global）」。如果确认处于规则模式仍异常，可能是 Fake-IP DNS 缓存干扰了特定国内应用的连通性检测，可在 Android 设置的「分应用代理」中将网银或本地服务类应用加入绕过列表。

### FlClash 和 Clash Meta for Android、Clash Verge Rev 该怎么选？
如果您希望桌面电脑（Windows / macOS / Linux）与 Android 手机使用完全相同的操作界面与逻辑，FlClash 是非常顺手的选择；如果您仅使用桌面端且重度依赖 JavaScript 扩展脚本和复杂覆写，可侧重评估 [Clash Verge Rev](/software/clash-verge-rev/) ；若仅需纯 Android 原生界面，则可对比 [Clash Meta for Android](/software/clash-meta-for-android/) 。

### FlClash 有没有 iPhone / iPad 版本？
没有。截至本次核验日期（`2026-12-14`），FlClash 官方支持范围仅包含 Windows、macOS、Linux 与 Android 四个平台，不包含 iOS / iPadOS。苹果移动设备用户请前往 [iOS 代理客户端专题](/software/ios/) 查看通过官方 App Store 分发的原生替代方案，切勿下载第三方签名来历不明的假冒应用。
