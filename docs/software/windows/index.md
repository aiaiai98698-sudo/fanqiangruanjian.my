---
title: "Windows 翻墙软件与电脑代理客户端大全（Win10 / Win11）"
shortTitle: "Windows 软件"
description: "整理适用于 Windows 10 与 Windows 11（x64 与 ARM64）的代理客户端，重点剖析 Clash Verge Rev、v2rayN、FlClash、Hiddify、Karing 的官方来源、系统代理与 TUN 服务模式条件。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Windows 翻墙软件与电脑代理客户端大全（Win10 / Win11）

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>本专题共收录 <strong>10 款</strong>适配 Windows 平台的代理客户端（含跨平台工具与专属软件）。Windows 桌面用户主要区分 x64（绝大多数 Intel/AMD 台式机与笔记本）以及 ARM64（高通 Snapdragon X 等 ARM 设备）。下载 .exe 安装包时切勿下错架构。
</div>

Windows 10 与 Windows 11 是中文桌面用户最常部署代理客户端的操作环境，同时也是安装包形态最多、系统组件依赖（如 WebView2、.NET 运行时、WinTUN 虚拟网卡驱动）及端口冲突最复杂的一类系统。本实战手册结合全站已核验的 10 款 Windows 客户端档案，系统梳理架构检测、主流客户端选型、SHA-256 哈希核验、Service Mode TUN 权限配置、Windows 防火墙最小化放行以及异常断网后的命令行回滚方法。

## 1. Windows 平台适配客户端筛选器

您可以直接利用下方筛选器，按底层核心（Mihomo、sing-box、Xray-core）、配置格式（Clash YAML、sing-box JSON、URI 链接）以及开源许可类型快速过滤当前适合您 Windows 电脑的工具。

<SoftwareDirectory initialPlatform="Windows" />

## 2. Windows 10 款客户端详细档案汇总表

以下表格汇总了截至 `2026-12-14` 已核验的 10 款 Windows 代理客户端静态版本与官方仓库信息。其中 9 款拥有明确的 GitHub Releases 核验版本号，1 款官网独立分发项目标注为「以官方页为准」。请点击右侧详情链接查看各软件的系统前置条件与历史更名提示。

| 客户端名称 | 底层内核 | 核心适用格式 | 收费与许可 | 官方核验版本 | 发布日期 | 档案链接 |
|---|---|---|---|---|---|---|
| Clash Verge Rev | Mihomo (Clash Meta) | Clash YAML / Mihomo YAML | GPL-3.0 免费开源 | v2.5.10 | 2026-11-03 | [查看详情](/software/clash-verge-rev/) |
| v2rayN | Xray-core / sing-box / Mihomo | Xray JSON / sing-box JSON / URI 链接 | GPL-3.0 免费开源 | 7.25.6 | 2026-10-11 | [查看详情](/software/v2rayn/) |
| FlClash | Mihomo (Clash Meta) | Clash YAML / Mihomo YAML | GPL-3.0 免费开源 | v0.9.5 | 2026-11-26 | [查看详情](/software/flclash/) |
| Clash Nyanpasu | Mihomo (Clash Meta) / Clash Rust | Clash YAML / Mihomo YAML | GPL-3.0 免费开源 | v2.0.1 | 2026-10-31 | [查看详情](/software/clash-nyanpasu/) |
| Hiddify | sing-box | sing-box JSON / Clash YAML / URI 链接 | GPL-3.0 免费开源 | v5.9.15 | 2026-11-19 | [查看详情](/software/hiddify/) |
| Karing | sing-box | sing-box JSON / Clash YAML / URI 链接 | GPL-3.0 免费 | v1.2.28.3100 | 2026-12-13 | [查看详情](/software/karing/) |
| Clash Mi | Mihomo (Clash Meta) | Clash YAML / Mihomo YAML | 开源免费 | v1.0.34.2003 | 2026-12-07 | [查看详情](/software/clash-mi/) |
| Mihomo Party（Clash Party） | Mihomo (Clash Meta) | Clash YAML / Mihomo YAML | GPL-3.0 免费开源 | v2.0.5 | 2026-11-20 | [查看详情](/software/clash-party/) |
| v2rayA | Xray-core / v2ray-core | Xray JSON / URI 链接 | AGPL-3.0 免费开源 | v2.5.17 | 2026-12-03 | [查看详情](/software/v2raya/) |
| sing-box for Desktop | sing-box | sing-box JSON | GPL-3.0 免费开源 | 以官方页为准 | 以官方页为准 | [查看详情](/software/sing-box-desktop/) |

## 3. Windows 硬件架构检测与安装包后缀识别（x64 vs ARM64）

在 GitHub Releases 页面下载 Windows 客户端时，经常会同时看到 `x64`、`amd64`、`x86_64`、`arm64`、`aarch64` 以及 `setup.exe`、`portable.zip` 等不同命名组合。如果给 x64 电脑下载了 ARM64 包，双击会直接报错无法运行；而如果给 Snapdragon X Elite / Plus 等 Windows on ARM 笔记本错误下载了 x64 包，虽然系统可能通过 Prism 模拟器勉强启动图形界面，但在安装底层内核或驱动级 WinTUN 虚拟网卡时极易失败。

<ArchitectureSelector />

### 一键检测本机 CPU 架构的 Windows 命令

打开「开始菜单 -> 搜索 PowerShell 或终端（Terminal）」，执行以下任意一条命令即可准确识别处理器指令集与系统位数：

```powershell
# 方法一：使用 PowerShell 环境变量直接输出当前系统与处理器架构
$env:PROCESSOR_ARCHITECTURE
[System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture

# 方法二：使用传统 systeminfo 查看「系统类型」字段
systeminfo | findstr /B /C:"OS 名称" /C:"OS 版本" /C:"系统类型"

# 方法三：使用 wmic（部分 Win11 24H2 新机已移除 wmic，可改用 Get-CimInstance）
wmic cpu get Name,AddressWidth,Architecture
Get-CimInstance Win32_Processor | Select-Object Name, AddressWidth, Architecture
```

输出结果判定规则如下：
- 若显示 `AMD64`、`X64` 或 `x64-based PC`（`Architecture = 9`），对应下载包名中的 `x64` / `amd64` / `x86_64` 版本。绝大多数 Intel 酷睿 / 至强、AMD 锐龙台式机与笔记本均属此类。
- 若显示 `ARM64` 或 `ARM64-based PC`（`Architecture = 12`），对应下载包名中的 `arm64` / `aarch64` 版本。高通骁龙（Snapdragon X / 8cx）笔记本及 Apple Silicon Mac 上运行 Windows 11 ARM64 虚拟机属于此类。

### Windows 安装包常见后缀对照与选择建议

| 安装包文件名后缀特征 | 形态说明 | 适用场景与注意要点 |
|---|---|---|
| `*-x64-setup.exe` / `*-setup.exe` | 标准安装向导（NSIS / Inno Setup） | 适合主力机长期使用，自动创建桌面快捷方式与注册表卸载项；升级时通常可直接覆盖 |
| `*.msi` | Windows Installer 企业标准包 | 适合需要静默安装或规范系统目录权限管理的环境 |
| `*-win64-portable.zip` / `*-SelfContained.zip` | 绿色便携压缩包（解压即用） | 数据与配置通常保留在同目录 `portable` 或 `.config` 中，方便 U 盘随身携带；注意先解压到独立文件夹再运行，不要在压缩包预览窗口里直接双击 `.exe` |
| `v2rayN-windows-64-With-Core.zip` | 预置内核整合版（v2rayN 常见命名） | 自带 Xray-core / sing-box / Mihomo 核心二进制文件，新手免去单独下载核心的麻烦；纯净包则需联网拉取核心 |

## 4. 主流 Windows 客户端深度选型对比（Clash Verge Rev、v2rayN、FlClash、Clash Party、Hiddify、Karing）

Windows 下的 10 款客户端在界面技术栈、内存占用、内核调度方式和配置门槛上存在显著差异，您可以根据个人习惯和上游机场格式对照挑选：

| 客户端名称 | 界面技术栈 | 默认 / 支持核心 | 上手难度 | 核心优势 | 使用前的关键注意事项 |
|---|---|---|---|---|---|
| **Clash Verge Rev** | Tauri (Rust + WebView2) | Mihomo (Clash Meta) | 低（推荐通用） | 内存占用显著低于传统 Electron 应用；支持系统代理、服务模式 TUN、全局 JS/YAML 覆写脚本与 WebDAV 配置同步 | 精简版 Win10 需确保已安装 Microsoft Edge WebView2 运行时 |
| **v2rayN** | Avalonia / WPF (.NET) | Xray-core / sing-box / Mihomo | 中（极客灵活） | 老牌全能客户端，单软件可自由切换三大核心；支持批量真连接测速、自定义路由规则、分片与链式代理 | 新版 v2rayN 7.x 依赖 .NET 8 桌面运行时；界面信息密度较高，纯 Clash 用户可能觉得概念偏多 |
| **FlClash** | Flutter | Mihomo (Clash Meta) | 低 | 界面现代流畅，与 Android/macOS/Linux 端交互逻辑完全一致；对多设备统一操作体验友好 | 注意官方仓库已由原 `chen08209/FlClash` 迁移至 `concord-net/FlClash`，切勿从旧个人镜像站下载 |
| **Clash Party（原 Mihomo Party）** | Electron | Mihomo (Clash Meta) | 低 | 对 Mihomo 原生高级特性（如覆写、子规则、内核连接调试）暴露最直观，配置容错率高 | 已从 Mihomo Party 更名为 Clash Party；由于采用 Electron 框架，常驻内存相对 Tauri/Flutter 略高 |
| **Hiddify** | Flutter | sing-box | 极低（极简） | 自动兼容 sing-box JSON、Clash YAML 与 Base64 订阅；内置一键 TUN 与跨平台一致界面 | 内核强绑定 sing-box，部分高度定制化的 Clash 覆写脚本无法直接照搬生效 |
| **Karing** | Flutter | sing-box | 低 | 针对多机场多订阅合并管理、分流规则集（SRS）与低功耗路由做了深度打磨 | 免费但与纯 GPL 社区项目定位略有不同，建议严格从 `KaringX/karing` 官方仓库获取 |

### 选型决策建议（按用户画像）

- **刚购买机场订阅的新手（机场提供 Clash YAML 链接）**：首选 **Clash Verge Rev** 或 **FlClash**。导入订阅后先使用「系统代理」验证基础连通性，再按需安装 Service Mode 开启 TUN。两者的中文界面直观，且对服务商下发的 `subscription-userinfo` 剩余流量与到期时间展示最清晰。其中 Clash Verge Rev 的「配置文件 -> 覆写」模块支持在不改坏原订阅的前提下，全局统一追加自定义分流域名或剔除高倍率节点；FlClash 则凭借纯 Flutter 界面在多台 Windows 笔记本、台式机与手机之间保持高度一致的交互体验，迁移学习成本极低。
- **自建 VPS（VLESS + REALITY / Hysteria 2）或只有 Base64 链接的用户**：首选 **v2rayN**。直接通过剪贴板导入 `vless://` 等 URI 链接即可，还可同时对比节点在 Xray-core 与 sing-box 核心下的延迟表现，并对单条节点单独修改传输层伪装域名（SNI）或指纹参数。对于同时拥有几十条自建与机场混合节点的玩家，v2rayN 的分组管理、按延迟排序与单节点路由调试面板尤为高效。
- **需要在多机场间混用、且不想自己折腾 YAML 覆写的用户**：可尝试 **Hiddify** 或 **Karing**，二者对常见混合协议订阅的开箱解析容错度很高；其中 **Karing** 支持把多份机场节点与自建节点统一挂载到同一套规则集中调度，并提供直观的域名分流视图，适合拥有多个备用订阅的用户；**Clash Mi** 则适合偏好极简 Mihomo 规则风格、不依赖复杂脚本的轻量桌面用户。
- **需要深度调试 Mihomo 规则或尝试 Clash Rust 核心的进阶用户**：**Clash Party**（原 Mihomo Party）提供了极其完善的图形化覆写编辑器、内核参数面板与实时连接追踪器，几乎把 Mihomo 核心的高级 YAML 选项全部做成了可视化开关，免去了新手手写 YAML 缩进出错的烦恼；**Clash Nyanpasu** 则同时兼容 Mihomo 与 Clash Rust，适合关注新兴 Rust 内核生态并习惯精细化配置备份的用户。
- **Windows 电脑兼作局域网共享代理网关 / 纯原生 sing-box 实验环境**：**v2rayA** 通过本地浏览器 Web UI 管理，适合将一台旧 Windows 小主机长期作为局域网代理网关运行；而希望完全遵循官方 JSON Schema 规范、不经过第三方界面转译的用户，则可从官网获取 **sing-box for Desktop**，配合官方配置文档实现高度标准化的路由控制。

### Windows 客户端桌面性能与资源占用参考维度

虽然底层都是代理内核在转发数据，但不同桌面框架在 Windows 10/11 上的常驻资源开销差异明显。以 Electron 构建的桌面客户端（如 Clash Party）在打开主窗口时通常占用相对更高的内存，但好在可以开启「关闭窗口仅托盘驻留内核」以释放渲染进程；基于 Tauri 结合系统内置 WebView2 的客户端（如 Clash Verge Rev、Clash Nyanpasu）安装包体积最小、平时静默后台内存占用更轻；基于 Flutter 原生编译的客户端（如 FlClash、Hiddify、Karing、Clash Mi）界面渲染帧率流畅且不依赖系统 WebView2 版本；而基于 .NET 桌面框架的 v2rayN 则在批量渲染数千条节点列表与实时连接表格时拥有极高的响应速度。建议内存 8GB 及以下的轻薄本优先选择 Tauri、Flutter 或 .NET 类客户端，并在日常使用时关闭主窗口只保留右下角托盘图标运行。

## 5. 系统运行时依赖与安全核验（WebView2、.NET 运行时与 PowerShell SHA-256 校验）

Windows 代理客户端首次启动白屏、闪退或报错弹窗，绝大多数与本地运行时缺失、系统时钟偏差或文件损坏有关，与代理节点本身无关。

### 常见运行时缺失与系统时钟排查

1. **Microsoft Edge WebView2 运行时（针对 Clash Verge Rev / Clash Nyanpasu）**：Windows 11 已默认集成 WebView2，但部分精简版、LTSC 企业版或手动卸载过 Edge 组件的 Windows 10 在打开 Clash Verge Rev 时会出现空白窗口或启动报错。请前往微软官方 Edge WebView2 页面下载安装「常青引导程序（Evergreen Bootstrapper）」，安装后重启客户端即可恢复。部分双显卡笔记本若出现界面渲染撕裂或黑屏，可检查显卡驱动并确认未开启第三方全局注入工具（如某些屏幕录制/游戏帧数叠加工具会注入 WebView2 进程导致崩溃）。
2. **.NET Desktop Runtime（针对 v2rayN）**：v2rayN 非独立打包版本（Non-SelfContained）依赖对应版本的 `.NET Desktop Runtime x64 / ARM64`。若双击 `v2rayN.exe` 弹窗提示 `You must install .NET Desktop Runtime to run this application`，按照弹窗链接前往微软官网安装对应架构的桌面运行时即可，或改下官方 Self-Contained 整合包。
3. **Windows 系统时间同步校准（极易被忽视的连接失败诱因）**：VMess 协议对本地时间与服务端时间差有严格限制（通常容忍误差在 90 秒以内），同时 VLESS / Trojan / Hysteria 2 的 TLS 证书校验也高度依赖准确的系统日期。很多双系统电脑（Windows + Linux）切换后，或者主板 CMOS 电池耗尽导致系统时间偏差数小时，会出现「节点延迟正常或配置文件导入成功，但全部网页都无法握手」的怪现象。可在 Windows「设置 -> 时间和语言 -> 日期和时间」点击「立即同步」，或在管理员 PowerShell 中执行 `w32tm /resync` 强制对齐网络时间。

### 下载后强制执行的 PowerShell SHA-256 校验流程

在运行任何从 GitHub Releases 下载的 `.exe` 或 `.zip` 安装包前，强烈建议利用 Windows 原生 PowerShell 命令校验文件完整性，防止下载途中数据损坏或误下第三方篡改包：

```powershell
# 进入下载目录并计算安装包 SHA-256 哈希值
cd $env:USERPROFILE\Downloads
Get-FileHash -Path ".\Clash.Verge_2.5.10_x64-setup.exe" -Algorithm SHA256 | Format-List

# 若官方 Release 同时提供了 sha256sums.txt，可用 PowerShell 一行比对
(Get-FileHash ".\Clash.Verge_2.5.10_x64-setup.exe" -Algorithm SHA256).Hash -eq "此处粘贴官方发布的64位哈希值"
```

若返回 `True`（不区分大小写完全一致），说明文件与开发者签名构建产物完全吻合。对于 Windows SmartScreen 弹出「Windows 已保护你的电脑」提示，这通常是由于开源作者未购买昂贵的商业 EV 代码签名证书所致；**仅在您已确认下载域名为官方 GitHub 仓库且 SHA-256 校验完全一致的前提下**，方可点击「更多信息 -> 仍要运行」。切勿对来历不明的压缩包或第三方下载站文件盲目放行。

### 配置文件存储路径与升级前备份规范

Windows 客户端的配置文件与订阅缓存通常存放在当前用户的应用数据目录中（例如 `%APPDATA%\io.github.clash-verge-rev.clash-verge-rev` 或绿色版根目录的 `guiConfigs` 文件夹）。在跨大版本升级（如从旧版迁移至 Clash Verge Rev v2.5.10 或 v2rayN 7.x）前，建议先在软件内执行「导出备份」或复制整个配置目录至安全位置，并妥善保存原始订阅 URL，以防升级过程中配置字段变更导致节点列表丢失。

## 6. Windows 系统代理与 Service Mode TUN 虚拟网卡机制详解

在 Windows 平台上，代理软件接管流量主要依赖两种完全不同的技术路径——「系统代理（System Proxy）」与「TUN 虚拟网卡（通常需配合 Service Mode）」。理解二者的底层工作范围，能帮您彻底解决「浏览器能翻墙、终端或软件却打不开」的困惑。

| 对比维度 | 系统代理（System Proxy） | TUN 虚拟网卡模式（Service Mode / 增强模式） |
|---|---|---|
| 底层机制 | 修改注册表 `HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings` 中的 `ProxyEnable` 与 `ProxyServer`（如 `127.0.0.1:7897`） | 通过 WinTUN 驱动在系统创建三层虚拟网卡并接管默认路由与 DNS，将流量封装后送入代理内核 |
| 权限要求 | 普通标准用户权限即可随时开关 | 必须以管理员权限运行客户端，或一次性以管理员权限安装「服务模式（Service Mode）」后台服务 |
| 生效应用范围 | Chrome、Edge、Firefox（需设为使用系统代理）、部分支持读取系统代理的桌面软件 | 几乎全部 TCP/UDP 流量，包含 PowerShell、Git、Python `pip`、Node `npm`、游戏客户端及 UWP 应用 |
| 潜在副作用 | 非正常强退（如断电、任务管理器杀进程）可能导致系统代理开关残留，表现为国内网站全部无法打开 | 若本地规则或 DNS 劫持配置错误，可能与企业 VPN（如 Cisco AnyConnect、GlobalProtect）、WSL2 虚拟交换机或游戏加速器产生路由抢占 |

### 为什么优先推荐「系统代理为主、按需开 TUN」？

对于 80% 仅用浏览器查资料、看流媒体与使用常见桌面聊天软件的用户而言，开启「系统代理」已完全足够，且资源消耗最低、对企业办公 VPN 与局域网 NAS 访问干扰最小。只有当您在命令行调用 `curl`、拉取 GitHub 大仓库、运行不读系统代理的 AI 桌面端或进行 UDP 游戏加速时，才建议启用 TUN 模式。

### 浏览器内置安全 DNS（DoH）与系统代理绕过列表优化

在实际排障中，不少用户发现开启了系统代理或 TUN 模式，但部分规则依然没有按预期分流，常见原因往往出现在浏览器层和系统旁路列表：
1. **浏览器安全 DNS（DNS over HTTPS）干扰 Fake-IP**：Chrome 和 Edge 默认可能开启「使用安全 DNS」，此时浏览器会绕过操作系统标准 53 端口 DNS 查询直接向远端 DoH 服务器解析域名，导致依赖 Fake-IP 拦截域名的 TUN 规则无法拿到真实域名信息。若开启 TUN 模式遇到分流失效，建议在浏览器隐私设置中关闭自带 DoH，将域名解析统一交由代理内核接管。
2. **检查 Windows `ProxyOverride` 绕过规则**：开启系统代理时，客户端会自动向注册表写入 `ProxyOverride`（例如 `localhost;127.*;10.*;172.16.*;192.168.*;<local>`），确保访问本地路由器后台 `192.168.1.1`、公司内网服务或开发测试地址 `localhost` 时不经代理转发。如果发现开启系统代理后打不开本地 NAS 或路由器管理页面，应检查客户端内的「系统代理绕过域/IP」设置是否被清空或格式写错。
3. **TUN 协议栈（gVisor vs System / Mixed）选择**：在 Clash Verge Rev、FlClash 与 sing-box 客户端中，TUN 网络栈通常提供 `system`、`gvisor` 与 `mixed` 三种选项。在 Windows 10/11 配合 WinTUN 驱动时，`mixed`（TCP 走高性能 `system` 栈、UDP 走 `gvisor` 栈）往往兼顾吞吐性能与游戏/视频通话兼容性；如果遇到特定 Windows 网卡驱动与 `system` 栈蓝屏或丢包，切换为 `gvisor` 栈通常能立刻恢复稳定。

### 解决 Windows UWP 应用（如 Microsoft Store）走系统代理失败

如果您不想开启全系统 TUN，但又希望某款 Windows Store UWP 应用能正常使用本地代理，可在管理员 PowerShell 中按微软官方工具检查或添加 Loopback 本地环回豁免：

```powershell
# 查看当前已豁免本地环回的应用列表
CheckNetIsolation LoopbackExempt -s
```

主流代理客户端（如 Clash Verge Rev、v2rayN）通常已在界面「UWP 工具 / 回环豁免」菜单中内置了图形化勾选器，勾选对应应用保存即可，无需手动折腾底层 SID。

## 7. Windows Defender 与防火墙最小化放行（绝不关闭系统防护）

很多网上的粗暴教程会要求用户在遇到内核无法启动或 TUN 无网络时「彻底关闭 Windows Defender 实时保护」或「关闭 Windows 防火墙」，这是非常危险且毫无必要的做法。代理内核被拦截，通常是因为未经过商业代码签名的 `mihomo.exe`、`xray.exe` 或 `sing-box.exe` 被防火墙默认阻止了入站/出站规则，或安全中心误报了某些加壳二进制文件。

### 正确的最小化放行策略

1. **先校验后放行文件夹（仅限已验证官方二进制）**：在完成 GitHub 官方源核验与 SHA-256 比对后，如果您确认是 Windows 安全中心误报删除了核心子程序（例如 `v2rayN` 目录下的 `xray.exe`），不要关闭整个实时保护，而是在「Windows 安全中心 -> 病毒和威胁防护 -> 管理设置 -> 排除项」中，仅添加该客户端安装目录（如 `C:\Tools\v2rayN\`）或具体可执行文件进程作为单点排除。
2. **在 Windows 防火墙中仅放行特定内核程序**：当首次启动内核或开启「允许局域网连接」时，Windows 防火墙会弹出安全警报，此时只需根据当前网络环境（家庭/办公室可勾选专用网络，公共 Wi-Fi 慎勾公用网络）点击允许。如错过了弹窗，可通过管理员 PowerShell 精准检查并放行，而不是关闭防火墙：

```powershell
# 查询当前正在监听本地代理端口的进程 PID 与名称（例如排查 7897 / 10808 端口占用）
netstat -ano | findstr "7897"
Get-NetTCPConnection -LocalPort 7897 -ErrorAction SilentlyContinue | Format-Table LocalAddress,LocalPort,State,OwningProcess

# 根据 PID 反查进程名
Get-Process -Id <替换为上一步查到的PID>

# 排查 Windows Hyper-V / WSL2 / Docker 导致的本地端口保留区间冲突
netsh interface ipv4 show excludedportrange protocol=tcp
```

> **工程避坑提示**：开启了 Hyper-V、Docker Desktop 或 WSL2 的 Windows 11 电脑，系统会在每次重启后动态保留若干段 TCP 高位端口（例如 `7800–7900` 或 `10800–10900`）。如果您发现代理软件报错 `bind: An attempt was made to access a socket in a way forbidden by its access permissions`（权限禁止访问套接字），往往不是管理员权限不够，而是您设置的本地监听端口落在了系统 `excludedportrange` 保留段内！只需在客户端设置中将混合端口从 `7890` / `7897` 改为未被占用的其他端口（如 `27890` 或 `31080`）即可彻底解决。

### Windows 网络配置文件（公用 vs 专用）对局域网代理的影响

当您希望在同一局域网内让手机、平板或游戏主机通过这台 Windows 电脑共享代理（即在客户端内开启「允许局域网连接 / Allow LAN」）时，经常出现「电脑本机能上网，同 Wi-Fi 下的手机填写电脑 IP 和端口却完全连不上」的问题。这十有八九是因为 Windows 10/11 将当前 Wi-Fi 识别为了「公用网络（Public）」，而 Windows Defender 防火墙在公用网络配置文件下默认屏蔽了所有入站连接。

排查与解决步骤：
1. 打开「Windows 设置 -> 网络和 Internet -> 当前连接的 Wi-Fi 或以太网属性」，检查网络配置文件类型；在可信的家庭或个人办公室 Wi-Fi 下，可将其切换为「专用网络（Private）」。
2. 在 PowerShell 查询是否存在针对该客户端的 `Block` 阻止规则，必要时仅针对专用网络配置文件放行特定代理端口：

```powershell
# 查看防火墙中与常见代理客户端相关的现有规则
Get-NetFirewallRule | Where-Object { $_.DisplayName -match "clash|verge|v2ray|mihomo|sing|flclash|hiddify" } | Format-Table DisplayName, Enabled, Action, Profile
```

若发现某条规则的 `Action` 为 `Block`（通常是初次弹窗时误点了「取消」导致系统自动生成了拒绝规则），可在「高级安全 Windows Defender 防火墙 -> 入站规则」中将该条规则由阻止改为允许（仅限专用网络），或删除该阻止规则后重启客户端重新触发授权弹窗。

## 8. Windows 代理异常退出断网回滚与卸载清理步骤

如果电脑在开启代理的状态下突然蓝屏、休眠唤醒失败，或者您直接从任务管理器强制结束了客户端，最典型的后遗症是：**软件明明已经关掉了，但 Edge / Chrome 依然打不开任何网页（提示 `ERR_PROXY_CONNECTION_FAILED`）**。此时按以下三步即可在 30 秒内无损恢复网络连接：

### 第一步：清空系统代理与 WinHTTP 残留

打开 PowerShell（若涉及重置 WinHTTP 建议以管理员身份运行），依次执行：

```powershell
# 1. 关闭当前用户的 Windows 系统代理开关（注册表直改，立即生效）
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyEnable -Value 0

# 2. 如需彻底清空代理服务器地址字符串（可选）
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyServer -Value ""

# 3. 重置 WinHTTP 全局代理并刷新本地 DNS 缓存
netsh winhttp reset proxy
ipconfig /flushdns
```

同时打开「Windows 设置 -> 网络和 Internet -> 代理」，确认「使用代理服务器」与「使用设置脚本（PAC）」均处于关闭状态。

### 第二步：排查并停止残留的 Service Mode 后台服务或虚拟网卡

若您之前在 Clash Verge Rev、FlClash 或 Clash Party 中开启过「服务模式（Service Mode）」并计划更换软件或彻底卸载，卸载主程序前务必先在客户端界面内点击「卸载服务（Uninstall Service）」；若主程序已被删除，可在管理员 PowerShell 中检查并清理残留服务：

```powershell
# 查看是否仍有 clash / mihomo / sing-box 相关系统服务在运行
Get-Service | Where-Object { $_.Name -match "clash|verge|mihomo|flclash|hiddify|sing" }

# 如确认残留服务需要停止并移除（请将 <ServiceName> 替换为实际服务名）
Stop-Service -Name "<ServiceName>" -Force
sc.exe delete "<ServiceName>"
```

### 第三步：Windows 常见异常症状快速对照表

在执行上述清理与回滚步骤时，如果您希望先定位问题到底出在代理软件、系统网卡还是上游节点，可以对照下表直接判断排查方向：

| Windows 典型故障现象 | 最可能的本地原因 | 推荐最快解决操作 |
|---|---|---|
| 打开客户端后界面纯白或直接闪退 | 精简版 Win10 缺失 WebView2 或未装 .NET 桌面运行时 | 补装微软官网对应架构运行时，或核查安装目录日志输出 |
| 导入订阅成功、测速正常，但网页全部 TLS 报错 | 电脑系统日期时间与网络标准时间偏差过大，或启用了过严的杀软 HTTPS 扫描 | 校准 Windows 系统时间（`w32tm /resync`），关闭杀毒软件多余的加密流量劫持 |
| 开启 TUN 模式后全部国内网站也变慢或打不开 | DNS 劫持与局域网或公司内网网段冲突，或同时开了两款 VPN 软件 | 先关闭第三方 VPN / 加速器，检查规则模式是否为「规则」而非「全局」 |
| 客户端弹出「端口被占用 / 权限禁止访问套接字」 | 双开代理软件冲突，或端口落入 Hyper-V / WSL2 保留端口区间 | 执行 `netstat -ano` 与 `show excludedportrange` 排查并改用 `27890` 等高位端口 |
| 彻底退出或卸载客户端后，浏览器仍提示代理连接失败 | 异常退出导致注册表 `ProxyEnable` 残留为开启状态 | 在 Windows 代理设置关闭开关，或执行 PowerShell 注册表回滚与 `ipconfig /flushdns` |

### Windows 代理异常后网络完全无法连接的快速确认顺序

如果遇到紧急办公断网而您暂时不方便逐行排查，记住一个最简的 3 步急救顺序即可：第一，确认已完全退出所有代理客户端主进程并关闭托盘；第二，直接打开 Windows「设置 -> 网络和 Internet -> 代理」，确保自动检测以外的「使用设置脚本」和「使用代理服务器」两个开关均已拨到关闭；第三，若仍打不开网页，打开命令行运行 `netsh winhttp reset proxy` 与 `ipconfig /flushdns`。按此顺序操作可在 30 秒内剥离绝大多数软件残留的代理接管状态，恢复宽带原本的直连上网能力。

更多与安装失败、订阅导入报错或卸载残留相关的系统级排障细节，可前往 [Windows 及全平台故障诊断中心](/diagnostics/) 与 [退出软件后断网恢复指南](/diagnostics/post-exit-network-recovery/) 查阅完整对照表。

## 9. Windows 进阶协作场景：WSL2、企业 VPN 共存与旧版客户端迁移清单

在真实工程办公与多设备家庭环境中，Windows 电脑往往不仅仅运行单个代理软件，还会同时承载 WSL2 Linux 子系统、公司组网 VPN 或多台移动端共享需求。掌握以下协作边界可以大幅减少网络冲突。

### 1. WSL2（Ubuntu 子系统）如何稳定复用 Windows 宿主机的代理

对于在 Windows 11 上运行 WSL2 进行开发的用户，若仅开启了宿主机「系统代理」，WSL2 内部执行 `apt`、`curl` 或 `git` 默认无法直连宿主机的 `127.0.0.1` 端口（在传统 NAT 网络模式下，`127.0.0.1` 指向 WSL2 自身而非 Windows 主机）。推荐采用两种标准化方案之一：
- **方案 A（推荐，Windows 11 22H2+ 适用）**：在 `%USERPROFILE%\.wslconfig` 文件的 `[wsl2]` 段配置 `networkingMode=mirrored`（镜像网络模式）并重启 WSL（`wsl --shutdown`）。开启镜像网络后，WSL2 与宿主机共享环回地址，直接走宿主机的 TUN 模式或 `http://127.0.0.1:7897` 即可无缝连通。
- **方案 B（传统 NAT 模式）**：在 Windows 代理客户端内打开「允许局域网连接（Allow LAN）」，在 WSL2 内部通过宿主机网关 IP（`ip route show | grep -i default | awk '{ print $3}'`）或 DNS 服务器地址导出 `HTTP_PROXY` 环境变量，同时确认 Windows 防火墙允许来自 `vEthernet (WSL)` 虚拟交换机的入站访问。

### 2. 企业办公 VPN（AnyConnect / WireGuard / Tailscale）与代理共存原则

许多上班族同时开启企业远程办公 VPN 与个人代理客户端的 TUN 模式，结果导致双方都在争夺系统默认路由（`0.0.0.0/0`），出现公司内网打不开或个人流量全断的情况。工程上最稳妥的隔离策略是：
- **工作时段首选「系统代理模式」而非 TUN**：保持公司 VPN 独占底层虚拟网卡路由，个人浏览器需要查外部资料时仅通过系统代理端口转发，并在代理绕过列表中加入公司内网域名后缀与内网网段（如 `10.0.0.0/8`、`172.16.0.0/12`）。
- **必须使用 TUN 时的路由排除**：在 Mihomo（Clash Verge Rev / Clash Party）或 sing-box 配置中，将公司内网 IP 段以及 Tailscale/ZeroTier 常用的 `100.64.0.0/10` 网段写入 TUN 的 `route-exclude-address` 排除列表，同时把公司内网私有域名加入直连规则与 `fake-ip-filter`，确保私有流量不进入代理虚拟网卡。

### 3. 从旧版 Clash for Windows 或 v2rayN 6.x 迁移到现代客户端检查清单

如果您正在把老旧停更客户端升级替换为 Clash Verge Rev、FlClash 或 v2rayN 7.x，建议严格按以下四步执行，避免历史配置冲突：
1. **完整导出配置资产**：记录服务商原始订阅地址、手动添加的自定义规则以及覆写脚本内容；不要指望直接复制旧版软件整个 `User Data` 目录就能在新软件无报错运行。
2. **先卸载旧服务再退出旧软件**：若旧版 Clash for Windows 曾安装过 `Clash Core Service`，务必先在旧软件界面内点击卸载服务并关闭「开机自启」与「系统代理」，然后再完全退出并卸载旧软件。
3. **清理残留进程并核验端口空闲**：运行 `Get-Service` 与 `netstat -ano` 确认旧版核心端口（如 `7890`、`9090`）已彻底释放。
4. **验证新客户端基础连通后再开启自启**：在新客户端导入订阅并确认直连/代理分流均正常后，再按需打开「开机自启」或安装新的 Service Mode。

### 4. Windows 开机自启权限与双栈（IPv4/IPv6）连通性注意要点

在 Windows 11 上配置代理客户端开机自动启动时，如果同时启用了需要管理员权限的 TUN 模式，单纯依靠 Windows 启动文件夹快捷方式往往会被用户账户控制（UAC）静默拦截，导致开机后图标未正常出现在右下角托盘。最规范的处理方式是：在客户端内提前一次性完成 Service Mode 系统服务的注册，然后以普通用户权限开机自启主界面（或开启「静默启动」），由已获授权的系统后台服务接管虚拟网卡创建，既不用每次开机点击 UAC 弹窗，也能保证开机即连。

另外，国内宽带环境目前普遍分配了 IPv6 地址，但部分机场节点或本地防火墙对 IPv6 转发支持并不完善。如果您的 Windows 电脑在开启系统代理或 TUN 模式后出现「部分支持双栈的海外网站加载极慢、先卡顿十秒才打开」或者 IPv6 流量绕过代理直接暴露本地地址的情况，可以在客户端内核设置中检查 `IPv6` 开关状态：若上游服务商节点明确不支持 IPv6 出站，建议在代理内核配置文件中保持关闭 IPv6 代理转发，避免系统优先尝试不可达的 `AAAA` 解析结果而拖慢整体响应速度。

### 5. 利用 Windows 电脑为游戏主机（Switch / PS5）共享局域网代理

对于不方便折腾软路由的宿舍或租房用户，利用一台装有 Clash Verge Rev 或 v2rayN 的 Windows 笔记本就能临时为 Nintendo Switch、PS5 或手机分流商店下载流量。标准操作流程如下：首先将当前 Windows Wi-Fi 配置文件设为「专用网络（Private）」以免防火墙阻断入站；其次在客户端设置中打开「允许局域网连接（Allow LAN）」并记下本机内网 IP（通过 `ipconfig` 查询，如 `192.168.1.50`）与混合端口（如 `7897`）；最后在游戏主机的网络设置中手动开启 HTTP 代理，填入该内网 IP 与端口即可。需要注意的是，HTTP 代理主要加速商店下载与网页登录，如需联机对战加速（大量 UDP NAT 穿透），仍需在支持 TUN 透明转发的网关或路由器侧处理。

## 常见问题解答

### Windows 平台上哪款代理客户端最合适新手？
并不存在唯一的「绝对最佳软件」。如果您购买的机场提供 Clash YAML 订阅，推荐优先选择基于 Mihomo 内核的 **Clash Verge Rev** 或 **FlClash**；如果您使用自建 `VLESS + REALITY` 节点或传统 Base64 订阅，推荐功能最全面的 **v2rayN**；若希望免去格式区分、跨平台极简导入，可选择 **Hiddify** 或 **Karing**。

### 安装 Windows 客户端时遇到架构不兼容提示怎么办？
请先在 PowerShell 中运行 `$env:PROCESSOR_ARCHITECTURE` 确认当前设备的 CPU 指令集（`AMD64` 对应 `x64`，`ARM64` 对应 `arm64`），返回官方 GitHub Releases 重新下载文件名后缀完全一致的发行包；切勿从第三方聚合下载站随意下载未标明构建信息的压缩包。

### 打开 Clash Verge Rev 时窗口一片空白或闪退怎么处理？
最常见原因是 Windows 10 精简版/LTSC 缺少 Microsoft Edge WebView2 运行时，或显卡硬件加速在部分旧核显驱动上渲染异常。请先前往微软官方渠道下载安装 Evergreen WebView2 运行时并重启客户端；如仍白屏，可在安装目录排查配置与日志或使用 [安装与启动失败排查指南](/diagnostics/install-and-launch-failures/)。

### 为什么我把软件彻底关掉后，Windows 电脑就彻底上不了网了？
这是典型的「系统代理未正常关闭残留」症状。软件非正常退出时，Windows 注册表中的 `ProxyEnable` 仍然为 `1` 并指向已经关闭的本地端口（如 `127.0.0.1:7897`），导致所有浏览器请求都被发往不存在的端口。在「Windows 设置 -> 网络和 Internet -> 代理」手动关闭开关，或在 PowerShell 执行上文第 8 节的 `Set-ItemProperty` 与 `ipconfig /flushdns` 即可立刻恢复。

### 开启系统代理后，为什么 Git、PowerShell 或 Docker 还是连不上境外仓库？
Windows 系统代理主要供浏览器和调用 WinINET 的图形程序读取，命令行终端（PowerShell、CMD）、Git、Python `pip` 与 Docker 默认不会自动走系统代理。您既可以在客户端以管理员/服务模式开启 **TUN 虚拟网卡**接管全局终端流量，也可以在 PowerShell 临时导出 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量指向客户端本地混合端口。

### Windows 客户端提示端口被占用或「权限禁止访问套接字」是什么原因？
这通常有两种可能：一是您同时打开了两个代理客户端（例如 v2rayN 与 Clash Verge Rev 同时监听 `10808` 或 `7890`）；二是电脑开启了 Hyper-V / WSL2 / Docker Desktop，系统随机保留了对应 TCP 端口段。运行 `netstat -ano` 与 `netsh interface ipv4 show excludedportrange protocol=tcp` 即可定位，随后在客户端设置中将本地监听端口修改为 `20000–40000` 之间的空闲端口即可。

### 启用 Windows 客户端的 TUN 模式必须关闭 Windows Defender 防火墙吗？
绝对不需要，也不建议关闭系统防火墙或杀毒实时防护。如果开启 TUN 后所有网站都超时，只需检查客户端内核进程是否被防火墙规则阻断、确认 DNS 模式（如开启 Fake-IP 或调整系统 DNS），以及排查是否与其他企业 VPN 或游戏加速器虚拟网卡发生路由冲突。

### 以前一直用的 Clash for Windows 和 Clash Verge Rev 有什么区别？
原版 Clash for Windows（CFW）早已停止维护，所内置的原版 Clash 内核不支持 `VLESS`、`Hysteria 2`、`TUIC` 等现代协议且存在已知安全历史隐患。Clash Verge Rev 是基于开源 **Mihomo（原 Clash.Meta）** 内核与 Rust Tauri 框架持续维护的现代替代客户端，兼容绝大多数原 Clash YAML 订阅并补齐了新协议与长期安全更新。

### Windows 绿色便携版（.zip）和安装版（setup.exe）该选哪一种？
功能与底层代理能力完全一致。如果您希望软件数据集中存放在非系统盘（如 `D:\Apps\`）且方便备份迁移，优先选择官方提供的便携压缩包（注意务必先完整解压再启动）；如果您习惯自动更新、开机自启和规范卸载管理，选择标准 `setup.exe` 安装包更省心。

### Windows 电脑开启代理后，为什么部分海外网站先卡顿十秒才慢慢打开？
这通常与双栈 IPv6 探测超时或浏览器安全 DNS（DoH）抢先解析有关。当上游节点仅支持 IPv4 出站而本地网络尝试优先建立 IPv6 连接时，连接必须等待超时回退。建议核查客户端内的 IPv6 内核开关是否与服务商节点能力匹配，同时在浏览器隐私设置中关闭重复的安全 DNS 选项。
