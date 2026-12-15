---
title: "Mac 翻墙软件与 macOS 代理客户端研究（Apple Silicon / Intel）"
shortTitle: "macOS 软件"
description: "梳理适用于 M1–M4 Apple Silicon 与 Intel 芯片 MacBook 的代理客户端，包括 Clash Verge Rev、Surge Mac、Stash、FlClash 与 sing-box for macOS，解析 DMG 安装与网络扩展权限。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Mac 翻墙软件与 macOS 代理客户端研究（Apple Silicon / Intel）

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>本专题共收录 <strong>11 款</strong>适配 macOS 平台的代理客户端（含跨平台工具与专属软件）。macOS 必须严格核对芯片架构：M 系列芯片下载 aarch64 / arm64 版（或通用 Universal 版），2020 年前旧款 Intel Mac 下载 x86_64 / x64 版。
</div>

macOS（MacBook Air / Pro、Mac mini、iMac、Mac Studio）用户面临与 Windows 截然不同的权限模型与安全机制：一方面需要应对 Apple Silicon（M1–M4）与 Intel 双架构切换及 Rosetta 转译开销，另一方面在安装开源 DMG 或启用增强模式（Enhanced Mode / TUN）时，会遇到 Gatekeeper 公证校验、Helper 提权服务以及 macOS「登录项与扩展 / 网络扩展」合规授权。本手册结合全站 11 款 macOS 已核验客户端档案，为您梳理从架构识别、签名验证到命令行网络恢复的完整操作规范。

## 1. macOS 平台适配客户端筛选器

您可以按底层代理内核（Mihomo、sing-box、Xray-core、Surge 引擎）、配置文件格式以及软件授权方式快速筛选适合当前 Mac 的客户端。

<SoftwareDirectory initialPlatform="macOS" />

## 2. macOS 11 款客户端详细档案汇总表

以下表格汇总了截至 `2026-12-14` 已核验的 11 款 macOS 客户端核心信息。对于通过官方独立网站或 Apple 分发渠道发布、未在 GitHub Releases 暴露固定版本号的产品（如 Surge Mac、SFM），版本与日期均严格标注「以官方页为准」。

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
| Surge Mac | Surge 引擎 | Surge Conf | 商业买断授权 | 以官方页为准 | 以官方页为准 | [查看详情](/software/surge-mac/) |
| SFM（sing-box for macOS） | sing-box | sing-box JSON | GPL-3.0 免费 | 以官方页为准 | 以官方页为准 | [查看详情](/software/sing-box-macos/) |
| v2rayA | Xray-core / v2ray-core | Xray JSON / URI 链接 | AGPL-3.0 免费开源 | v2.5.17 | 2026-12-03 | [查看详情](/software/v2raya/) |

## 3. Apple Silicon（M1–M4）与 Intel 芯片架构识别及 DMG/PKG 安装规范

macOS 历史上经历了向 Apple Silicon（ARM64 架构）的全面过渡。尽管 macOS 内置了 Rosetta 2 转译层，但代理客户端属于长期后台常驻并处理高频网络封包的系统软件——在 M 系列 Mac 上错误运行 `x86_64` 版客户端不仅会导致能耗增加、发热上升，还可能引发底层 Helper 提权工具与内核架构不匹配的问题。

<ArchitectureSelector />

### 在 macOS 终端一键核查芯片架构与系统版本

打开「启动台 / 聚焦搜索 -> 终端（Terminal.app）」，执行以下命令即可准确确认当前 Mac 的硬件指令集与系统版本：

```zsh
# 输出核心架构标识（Apple Silicon 返回 arm64，Intel Mac 返回 x86_64）
uname -m

# 查看完整处理器型号名称与 macOS 版本号
sysctl -n machdep.cpu.brand_string
sw_vers
```

根据输出结果的对应下载规则：
- **`arm64`**（M1 / M2 / M3 / M4 全系列 MacBook、Mac mini、Mac Studio）：在 GitHub Releases 中选择文件名带有 `aarch64.dmg`、`arm64.dmg`、`apple-silicon.dmg` 或 `universal.dmg`（通用二进制）的安装包。
- **`x86_64`**（2020 年及更早的 Intel 芯片 Mac）：选择文件名带有 `x64.dmg`、`x86_64.dmg`、`intel.dmg` 或 `universal.dmg` 的安装包。
- **注意最低系统版本限制**：例如 Clash Verge Rev 要求 **macOS 11（Big Sur）及以上**，而官方原生 Swift 应用 SFM（sing-box for macOS）要求 **macOS 13（Ventura）及以上**。老旧 Intel Mac 若停留在 macOS 10.15 Catalina，需先核对具体客户端发行说明再决定是否升级或更换方案。

### DMG 镜像标准安装步骤与二进制架构复核

下载 `.dmg` 后，双击挂载磁盘映像，将左侧的 `.app` 应用图标拖拽至右侧 `Applications`（应用程序）文件夹，随后点击访达侧边栏磁盘旁的「推出」按钮卸载 `.dmg` 镜像。切勿直接从只读的 `/Volumes/...` 挂载镜像内部双击运行客户端，否则不仅每次重启都需重新挂载，还会导致客户端无法正确写入 Helper 与自动更新组件。

对于已经安装到应用程序目录的客户端，如果您怀疑此前误装了 Intel 转译版本，可以直接在终端利用 macOS 原生开发者工具 `lipo` 检查主程序与核心二进制实际包含的指令集切片：

```zsh
# 检查应用主程序及内置核心包含的 CPU 架构（理想输出应包含 arm64）
lipo -archs "/Applications/Clash Verge.app/Contents/MacOS/clash-verge"
file "/Applications/Clash Verge.app/Contents/MacOS/clash-verge"
```

在 Apple Silicon Mac 上，如果输出结果仅显示 `x86_64` 而不包含 `arm64`，则说明您安装的是纯 Intel 版本，正在通过 Rosetta 2 转译运行。此时建议备份当前配置与订阅链接，重新前往官方 Releases 下载 `aarch64` / `arm64` 或 `universal` 通用版覆盖安装。

另外需要提醒使用 Homebrew 的开发者：社区第三方维护的 Homebrew Cask 公式并非全部由代理软件原作者直接维护，部分公式在仓库迁移（如 FlClash 从旧仓库迁至 `concord-net/FlClash`、Mihomo Party 更名为 Clash Party）期间可能存在滞后或命名变更。通过 `brew` 安装前务必运行 `brew info --cask <名称>` 核实上游官网与下载 URL 是否与官方页面一致，或者直接从第 2 节提供的官方渠道下载 `.dmg`。

## 4. 主流 macOS 客户端深度选型（Clash Verge Rev、Surge Mac、FlClash、v2rayN、SFM、Hiddify）

macOS 用户的软件选择呈现出开源跨平台阵营与 Apple 原生生态阵营并行的格局，不同工具的设计哲学、系统集成度与适用边界差别非常明显：

| 客户端名称 | 底层架构与 UI 形态 | 核心特点与优势 | 适用人群与选型提醒 |
|---|---|---|---|
| **Clash Verge Rev** | Rust (Tauri) + WKWebView 原生渲染 | 依托系统自带 WKWebView，无需打包庞大 Chromium 内核；轻量低内存；支持 Mihomo 全套覆写、系统代理及服务模式 TUN | macOS 上最受欢迎的免费开源 Clash 方案；要求 macOS 11+ |
| **Surge Mac** | 原生 AppKit + 自研 Surge 引擎 | macOS 领域标杆级商业网络工具箱，具备抓包、MITM 解密、HTTP Rewrite、高级策略组、Wi-Fi 切换联动与网关模式（Ponte） | 适合专业开发者与重度 Apple 用户；**官方明确非 Mac App Store 分发**，需从 `nssurge.com` 官网获取，且与 iOS 版 Surge 5 授权相互独立 |
| **SFM（sing-box for macOS）** | 原生 SwiftUI + Network Extension | sing-box 官方维护的 Apple 原生应用，系统级 Packet Tunnel 集成度极高，资源消耗极低 | 适合使用标准 `sing-box JSON` 远程配置的用户；要求 macOS 13+，且 Apple 商店与独立版名称/渠道需以官方 Apple 文档为准 |
| **FlClash / Clash Party** | Flutter / Electron + Mihomo | FlClash 提供四端完全统一的操作逻辑；Clash Party（原 Mihomo Party）对 Mihomo 高级规则和内核调试支持最丰富 | 习惯在 Windows/Android 与 Mac 间无缝切换同一款开源 UI 的用户；Clash Party 已由 Mihomo Party 更名 |
| **Clash Nyanpasu / Clash Mi** | Tauri / Flutter + Mihomo / Clash Rust | Clash Nyanpasu 兼容 Mihomo 与 Clash Rust 双生态；Clash Mi 专注全平台轻量化 YAML 配置体验 | 偏好尝试新兴 Rust 内核或在五端使用轻量化 Clash 客户端的用户 |
| **v2rayN** | Avalonia (.NET) 多核心 | 支持 Xray-core / sing-box / Mihomo 三核心切换，兼顾桌面端批量延迟测速与复杂自定义路由 | 适合同时管理大量自建 `VLESS` / `REALITY` 节点或习惯 Windows 版 v2rayN 操作的用户 |
| **Hiddify / Karing** | Flutter + sing-box | 一键兼容 Clash YAML、sing-box 与 Base64 订阅，图形界面简洁；Karing 对多订阅合并路由优化突出 | 适合不想手动折腾配置转换或跨 iPhone/Mac 多设备同步订阅的新手 |
| **v2rayA** | Web UI + Xray-core / v2ray-core | 通过浏览器界面管理节点与透明/本地监听端口，无桌面常驻窗口干扰 | 适合将 Mac mini 作为家庭常开局域网网关或无显示器小主机远程访问 |

### 按使用场景的 macOS 精细化选型建议

- **追求轻量免费且机场提供 Clash YAML 订阅（最主流）**：优先选择 **Clash Verge Rev** 或 **FlClash**。两者在 M 系列 Mac 上内存与电量占用控制出色，菜单栏图标简洁，能够流畅对接 WebDAV 实现 Mac 与 Windows 之间的配置与覆写规则同步。如果您注重在日常工作时彻底释放内存，Clash Verge Rev 依托系统原生 WKWebView 渲染界面，关闭主窗口后仅保留极其轻量的核心与托盘进程，非常适合 8GB 或 16GB 统一内存的 MacBook Air 用户。
- **喜欢可视化操作 Mihomo 高级内核参数或体验多内核**：**Clash Party**（原 Mihomo Party）把 Mihomo 的地理数据库更新、Sniffer 域名嗅探、Fake-IP 过滤清单与全局脚本覆写全部整合进直观图形表单中，降低了手写 YAML 配置文件的出错率；而 **Clash Nyanpasu** 则适合同时关注 Mihomo 与 Clash Rust 双生态的技术爱好者。
- **重度网络调试、移动抓包与全自动环境感知**：如果您的日常工作涉及分析 iOS/Web 请求头、编写 HTTP 脚本改写、把一台常开的 Mac mini 设为家庭局域网出口网关（Ponte），或者需要根据公司/家庭不同 Wi-Fi SSID 自动切换策略组，**Surge Mac** 在 macOS 平台的综合完成度最高。需留意 Surge Mac 为商业买断授权且版本大更新有对应升级政策，购买前请仔细阅读官网授权条款。
- **偏好原生 Apple 设计语言与官方标准 sing-box 配置**：如果您使用自建的 `sing-box` 服务端或机场直接下发标准 `sing-box JSON` 远程配置，官方团队维护的 **SFM（sing-box for macOS）** 使用纯 SwiftUI 界面并深度对接 Apple Network Extension，几乎感受不到额外运行时开销。若您希望同时兼容 Clash YAML、sing-box 与 Base64 节点列表且免除手动转换步骤，**Hiddify**、**Karing** 与 **Clash Mi** 则能提供跨 Mac 与 iPhone 一致的使用体验。
- **自建大量 VLESS / REALITY 节点或习惯精细路由调试**：**v2rayN** 已全面适配 macOS（支持 Apple Silicon 与 Intel 架构），可以在同一客户端中自由切换 Xray-core、sing-box 与 Mihomo 核心，方便排查单个节点在不同核心下的传输兼容性；而 **v2rayA** 则适合放在家用无显示器 Mac mini 上通过浏览器面板远程托管。
- **M 系列 Mac 能否直接运行 iPad / iPhone 版的 Shadowrocket 或 Stash？**：部分 iOS 应用在开发者未主动屏蔽的前提下，理论上可在搭载 Apple Silicon 芯片的 Mac 上通过已购账号安装运行，但其交互界面、快捷键与系统代理写入机制并非专为桌面多窗口与命令行工作流设计，遇到 macOS 本地路由切换时兼容性也不如原生 Mac 客户端稳定。Mac 桌面主力仍建议选择表格中的原生 macOS 软件。

> **防坑提示（Mac App Store 同名山寨风险）**：Surge Mac 官方购买 FAQ 已明确声明其 Mac 客户端**不在 Mac App Store 上架**；同时，虽然部分 iOS 商业软件在特定地区商店提供了支持信息，但下载前务必核对开发者名称、产品唯一 ID 及官网声明，避免误购与官方毫无关系的仿冒付费软件。

## 5. Gatekeeper 单应用安全核验与 SHA-256 校验流程（绝不全局关闭 SIP 或 Gatekeeper）

绝大多数社区开源客户端（如 Clash Verge Rev、FlClash、v2rayN、Hiddify 等）由于开发者个人或开源团队未向苹果缴纳企业公证年费或未加入 Mac App Store 体系，在首次打开时会触发 macOS Gatekeeper 拦截弹窗——显示「无法打开，因为 Apple 无法检查其是否包含恶意软件」或「无法验证开发者」。

### 严禁执行的高危错误操作

请**绝对不要**为了图省事而照搬网上过时教程在终端运行 `sudo spctl --master-disable`（全局关闭 Gatekeeper）或进入恢复模式执行 `csrutil disable`（关闭 SIP 系统完整性保护）。一旦全局解除这些系统防线，任何网页误点的恶意 `.dmg` 或脚本都能在毫无拦截的情况下在后台静默运行。

### 合规且安全的单应用核验与放行流程

1. **第一步：终端核验安装包 SHA-256 哈希**：从官方 GitHub Releases 下载 `.dmg` 后，打开终端比对校验值，确认未被篡改：

```zsh
# 进入下载目录并计算 DMG 文件 SHA-256 校验和
cd ~/Downloads
shasum -a 256 ./Clash.Verge_2.5.10_aarch64.dmg

# 查看已拖入应用程序目录的 App 签名信息（检查是否为官方或 Ad-hoc 签名）
codesign -dv --verbose=4 "/Applications/Clash Verge.app"
```

2. **第二步：在「隐私与安全性」中单点放行该应用**：
   - 将应用拖入 `/Applications` 后，先正常双击尝试打开一次，系统会弹出拦截提示，此时点击「好 / 完成」（不要点移到废纸篓）。
   - 打开 macOS「系统设置 -> 隐私与安全性」，向下滚动至「安全性」区域，您会看到一条明确记录：「已阻止使用“Clash Verge.app”，因为来自身份不明的开发者」。
   - 点击旁边的 **「仍要打开」** 按钮，并输入您的 Mac 登录密码或使用 Touch ID 验证。在后续系统弹窗中再次确认打开，即可**仅针对这一款经过您 SHA-256 核验的软件**永久解除隔离属性，整个系统其他未知软件依然受 Gatekeeper 严格保护。

3. **第三步：用 `spctl` 核查评估状态与公证差异（仅作只读核验）**：如果您希望了解某款官方独立软件（例如官网直装的商业应用或经过公证的发行版）是否通过了 Apple Notarization 公证，可在终端执行只读评估命令查看来源状态：

```zsh
# 仅评估单个应用的签名与公证状态（不会修改任何系统安全策略）
spctl -a -vv "/Applications/Clash Verge.app"
```

注意不要混淆「未通过苹果公证（Unnotarized）」与「包含恶意代码」：绝大多数 GPL-3.0 开源客户端因为项目维护者不愿绑定个人实名开发者证书，都会显示未公证，但这正是我们需要通过官方 GitHub Releases 核对 SHA-256 哈希值的意义所在。只要哈希值与官方页面完全一致且在系统设置中单点放行，即可在保留全盘安全防御的同时正常使用。

## 6. macOS 系统代理、增强模式（TUN / Network Extension）与 Helper 权限解析

macOS 下的流量接管体系同样分为「系统代理」与「TUN / 增强模式」两层，但在底层实现上引入了苹果独有的权限审批机制：

### 1. 系统代理（System Proxy）与本地旁路域配置

客户端通过调用 macOS 系统配置接口，自动在「系统设置 -> 网络 -> 当前 Wi-Fi / 以太网 -> 详细信息 -> 代理」中填写「网页代理（HTTP）」「安全网页代理（HTTPS）」与「SOCKS 代理」（典型本地端口如 `127.0.0.1:7897` 或 `127.0.0.1:10808`）。该模式不需要系统管理员 Root 密码授权，Safari、Chrome 以及支持系统代理的桌面软件均可立即生效。

如果您发现开启系统代理后访问公司内网域名、`*.local` 局域网设备或打印机管理页面出现异常，可以在客户端「系统代理绕过域」或通过 `networksetup` 检查系统代理忽略列表是否保留了 `127.0.0.1`、`localhost`、`*.local`、`169.254/16` 与常用内网私有 IP 段。

### 2. Helper 提权服务与 Network Extension（增强模式 / TUN）

如果您需要使用终端 `curl`、`git`、`brew`、`docker`、Python 包管理器或非代理感知类桌面 App 稳定访问境外服务，就需要启用客户端的 TUN / 增强模式：

- **开源桌面客户端路径（如 Clash Verge Rev / FlClash / Clash Party）**：在开启「TUN 模式 / 服务模式」时，系统会要求输入管理员密码安装一个受限的特权 Helper 后台组件（通常位于 `/Library/PrivilegedHelperTools/` 并通过 `launchd` 管理），用于创建 `utun` 虚拟网络接口及修改本地路由表。在 macOS Ventura / Sonoma / Sequoia 中，您需要在「系统设置 -> 通用 -> 登录项与扩展」中保持该后台服务处于允许状态。开启后可以在终端运行 `ifconfig | grep -A 3 utun` 确认虚拟隧道接口已处于 `UP,RUNNING` 状态。
- **苹果原生 Network Extension 路径（如 Surge Mac / SFM）**：利用苹果官方提供的 `NEPacketTunnelProvider` 网络扩展框架在系统级接管数据包。首次启用时，macOS 会弹窗引导您前往「系统设置 -> 网络 -> VPN 与过滤条件 / 网络扩展」点击允许。这种方式无需传统特权脚本去反复改写系统路由，休眠唤醒断网恢复往往更加平滑。
- **macOS DNS 接管机制核查（`scutil --dns`）**：在增强模式下，部分软件会创建虚拟 DNS 监听接管系统解析。如果您怀疑解析异常或想核实当前生效的 DNS 服务器地址，可在终端执行 `scutil --dns | head -n 45` 查看各接口优先级顺序，避免同时叠加多款修改系统 DNS 的工具（例如某些独立 DNS 加密客户端或公司 VPN）。
- **macOS Sequoia（15+）本地网络权限提醒**：升级到 macOS 15 及以上系统后，系统新增了精细的「本地网络（Local Network）」隐私开关。如果开启代理后发现无法连接局域网内其他设备的 Clash 控制台、NAS 或本地网关，请前往「系统设置 -> 隐私与安全性 -> 本地网络」，确认您的代理客户端开关处于开启状态。

## 7. macOS 终端、Homebrew 与开发工具链代理配置及端口冲突排查

对于在 Mac 上进行软件开发或科研的用户，除了开启 TUN 模式全局接管外，很多时候更推荐保持轻量化的「系统代理」，并在 `zsh` 终端按需启用临时代理环境变量（这样不会影响国内镜像或内网 SSH 连接）。

### 在 ~/.zshrc 中配置按需开关的终端代理快捷函数

假设您的代理客户端混合端口（HTTP/SOCKS5）为 `7897`（以实际客户端「设置 -> 端口」页面为准）：

```zsh
# 将以下函数追加到 ~/.zshrc 后执行 source ~/.zshrc 即可按需开关
proxy_on() {
  export http_proxy="http://127.0.0.1:7897"
  export https_proxy="http://127.0.0.1:7897"
  export all_proxy="socks5://127.0.0.1:7897"
  export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
  echo "终端代理已开启 (127.0.0.1:7897)"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy no_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY NO_PROXY
  echo "终端代理已关闭"
}
```

对于需要走 SOCKS5 代理连接海外 Git/SSH 仓库（例如 `ssh.github.com` 443 端口或海外测试服务器）的开发者，除了临时使用 `proxy_on` 供 HTTPS `git clone` 走代理外，也可以在 `~/.ssh/config` 中单独对特定 Host 配置 `ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p`，这样既能加速海外 SSH 连接，又完全不会影响国内私有 Git 仓库和内网跳板机的正常直连。

### Homebrew、Python 与 Docker / OrbStack 代理避坑

1. **Homebrew（`brew install` / `brew update`）**：只要在终端执行过 `proxy_on`，`brew` 底层调用的 `curl` 与 `git` 都会自动继承 `http_proxy` 与 `https_proxy` 环境变量，无需单独修改全局配置；但如果在脚本中使用了 `sudo` 提权操作，部分环境变量会被安全清理。
2. **Mac 版容器引擎（Docker Desktop / OrbStack）**：在 macOS 上运行容器与 Windows/Linux 不同，Docker 容器实际上运行在轻量级 Linux 虚拟机内部。OrbStack 默认会自动感知 macOS 宿主机的系统代理与本地网络流量，而传统 Docker Desktop for Mac 若未在「Settings -> Resources -> Proxies」中单独填写代理地址（或宿主机未开启「允许局域网连接」与 TUN 模式），容器内执行 `apt` 或 `docker pull` 往往会失败。建议优先开启 Docker Desktop 设置中的系统代理自动同步，或者直接启用客户端增强模式（TUN）。

### 端口占用检查与隔空播放（AirPlay）冲突避坑

当 macOS 客户端提示端口已被占用或内核启动失败时，可在终端运行 `lsof` 与 `scutil` 快速诊断当前网络栈监听状态：

```zsh
# 查看所有本地监听的代理常用端口（如 7890、7897、9090、10808）及所属进程
lsof -nP -iTCP -sTCP:LISTEN | grep -E "7890|7897|9090|10808|6152"

# 查看 macOS 当前系统级代理实际配置（核对是否被旧软件残留占用）
scutil --proxy
```

同时需要注意，macOS Monterey 及以上版本默认开启「隔空播放接收器（AirPlay Receiver）」，会占用本机 `5000` 与 `7000` 端口。虽然主流代理软件默认使用 `7890` / `7897` / `10808`，但如果您手动将控制器端口或混合端口设为 `7000`，就会立刻触发端口冲突报错，避开这些系统保留端口即可。

## 8. macOS 异常退出断网回滚与彻底卸载清理命令

如果 Mac 休眠唤醒后突然失去网络，或直接通过「强制退出（Force Quit）」关闭代理软件后浏览器全部打不开网页，通常是系统网络设置中的代理开关未能自动复位。执行以下命令行回滚步骤即可立刻恢复：

### 第一步：使用 networksetup 一键清除系统代理残留

```zsh
# 1. 列出当前 Mac 所有网络接口名称（常见为 "Wi-Fi"、"USB 10/100/1000 LAN"、"Thunderbolt Bridge"）
networksetup -listallnetworkservices

# 2. 对当前使用的网络接口（以 "Wi-Fi" 为例）关闭 HTTP、HTTPS、SOCKS 与自动代理（PAC）
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
networksetup -setautoproxystate "Wi-Fi" off

# 3. 刷新 macOS DNS 缓存并核查当前代理状态
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
scutil --proxy
```

如果您使用的是有线网口扩展坞，只需把命令中的 `"Wi-Fi"` 替换为上一步 `networksetup -listallnetworkservices` 输出的对应英文或中文服务名即可。

### 第二步：更换客户端前的干净卸载与服务清理

若您准备从某款客户端迁移至另一款软件，请务必按顺序操作：
1. 在原客户端内先手动关闭「系统代理」与「TUN / 增强模式」。
2. 若曾安装过服务模式或 Helper 提权组件，优先点击客户端内置的「卸载服务（Uninstall Service / Helper）」按钮。
3. 退出客户端主程序后，将 `/Applications/` 中对应的 `.app` 移入废纸篓，并检查 `~/Library/Application Support/` 目录内对应客户端的配置文件夹（建议先导出备份 YAML/JSON 订阅链接再清理，避免丢失自定义规则）。

### 第三步：macOS 高频异常症状快速对照表

在日常使用 MacBook 或 Mac mini 部署代理工具时，绝大多数报错都可以直接对照下表定位到具体系统权限或网络栈层级：

| macOS 典型故障现象 | 最可能的系统原因 | 推荐最快解决操作 |
|---|---|---|
| 打开从 GitHub 下载的客户端提示无法验证开发者 | 开源软件未做商业公证触发了 Gatekeeper 拦截 | 核对 SHA-256 一致后，在「系统设置 -> 隐私与安全性」点击单点「仍要打开」 |
| 开启增强模式 / TUN 后提示安装 Helper 失败或无权限 | 登录项与后台扩展被禁用，或运行在只读 DMG 挂载卷内 | 确保已将 `.app` 拖入 `/Applications`，并在「通用 -> 登录项与扩展」允许后台运行 |
| Safari 无法打开网页但终端 `ping` 或其他设备正常 | 开启了 iCloud 专用代理或「限制 IP 地址跟踪」引发流量冲突 | 在当前 Wi-Fi 详细信息中关闭「限制 IP 地址跟踪」，或停用系统级 iCloud 专用代理 |
| 退出客户端后全部浏览器提示未连接互联网 / 代理拒绝 | 客户端非正常结束导致 `networksetup` 系统代理状态残留 | 运行第 8 节 `networksetup` 关闭 HTTP/HTTPS/SOCKS 代理并执行 `scutil --proxy` 核验 |
| 升级 macOS 15+ 后打不开局域网路由器或 NAS 控制台 | 新版系统收紧了「本地网络」权限未授权给代理客户端 | 在「系统设置 -> 隐私与安全性 -> 本地网络」中打开对应客户端的权限开关 |

### 第三步：macOS 突发断网的 30 秒急救与恢复优先级

当您正在参加线上会议或急需下载国内材料，却突然遭遇断网且代理客户端已经卡死时，建议按以下固定优先级快速恢复正常联网：第一，在「活动监视器」或点击程序坞右键强制退出异常客户端；第二，在系统「网络 -> Wi-Fi 详细信息 -> 代理」中关闭网页代理、安全网页代理与 SOCKS 代理全部开关（或者直接在终端粘贴执行上文的四条 `networksetup` 关闭命令）；第三，如果之前开启过增强模式且感觉路由仍未还原，打开「系统设置 -> 网络 -> VPN 与过滤条件」，将代理客户端对应的网络扩展暂时切换为「未连接」状态并开关一次电脑 Wi-Fi，即可在半分钟内无损恢复原本直连网络。

若需进一步排查连接超时、证书报错或订阅更新异常，请访问 [网络软件故障诊断中心](/diagnostics/) 与 [安装及启动失败排查](/diagnostics/install-and-launch-failures/)。

## 9. macOS 进阶场景：iCloud 专用代理冲突、休眠唤醒与多端配置协同

在日常长期使用 MacBook 的过程中，有三个苹果生态特有的系统交互问题最容易导致「昨天还能用、今天突然失效或变慢」，提前了解原理可以避免反复重装软件：

### 1. Apple iCloud 专用代理（Private Relay）与「限制 IP 地址跟踪」

如果您订阅了 iCloud+ 并在 macOS「系统设置 -> Apple 账户 -> iCloud -> 专用代理」中开启了该功能，或者在「Wi-Fi 详细信息」里开启了「限制 IP 地址跟踪」，Safari 与系统部分隐私流量会被 Apple 自带的双跳加密中继接管。在开启代理软件（尤其是 Surge Mac、SFM 或 Clash Verge Rev 增强模式）时，两者同时接管加密域名与连接极易造成 Safari 网页打不开、规则分流完全失效或延迟大幅飙升。

排查原则十分简单：在需要运行专业代理客户端的 Mac 上，建议在「网络 -> Wi-Fi 详细信息」中关闭当前网络的「限制 IP 地址跟踪」，或停用 iCloud 专用代理，由您可控的本地代理客户端统一承担规则分流与隐私保护职责。

### 2. MacBook 合盖休眠唤醒（DarkWake）后的断网自恢复

很多用户反映 MacBook 晚上合盖休眠、第二天早上掀开屏幕后，代理软件图标明明还亮着，但所有网页都要转圈半分钟才通甚至直接报错。这通常是因为 macOS 休眠期间 Wi-Fi 网卡进入低功耗或断开状态，原有的长连接套接字（Socket）与虚拟网卡路由尚未及时重建，而部分服务商节点又对半开连接做了超时清理。

解决优化方法：
- **避免使用老旧的持久连接核心配置**：保持 Clash Verge Rev、FlClash 或 SFM 更新至当前已核验稳定版，现代 Mihomo 与 sing-box 内核已优化了网络接口变更监听（Interface Change Event），并在唤醒后更快刷新连接池。
- **善用配置热重载与多 Wi-Fi 策略**：如果您经常在办公室 Wi-Fi（可能需要直连公司内网或关闭代理）与家庭 Wi-Fi 间移动，Surge Mac 原生支持基于 SSID 自动切换配置文件（Profile），而 Clash Verge Rev / Clash Party 用户则可在切换网络环境后手动切换一次「直连 / 规则」模式或点击内核重载以快速清空旧连接池。

### 3. 避免将运行中的客户端配置目录直接同步到 iCloud Drive

部分用户习惯把 Clash / sing-box 的本地运行配置目录直接软链接到 iCloud Drive 文件夹中实现跨 Mac 同步。这种做法存在隐藏风险：代理内核运行期间会频繁读写日志、缓存数据库（`cache.db` / `Country.mmdb`）和运行时状态锁文件，iCloud 后台同步冲突极易产生 `conflicted copy` 副本文件，导致配置解析报错甚至卡死客户端。**正确的跨设备同步方案**是在软件设置内使用 **WebDAV** 仅同步用户订阅清单、覆写脚本与偏好设置，或者定期手动导出静态配置文件备份。

### 4. Surge Mac、Clash Verge Rev 与 Stash 跨苹果设备配置互通边界

很多同时拥有 MacBook 与 iPhone 的用户希望一套配置文件在手机和电脑之间完全通用。实际落地时必须区分底层生态的互通界限：
- **Clash YAML 体系（Clash Verge Rev / FlClash / Stash）**：如果您在 Mac 上使用 Clash Verge Rev 或 FlClash，在 iPhone 上搭配 Stash，三者可以直接共用同一份服务商下发的 Clash YAML 订阅链接；但需留意，Clash Verge Rev 本地的 JavaScript 覆写脚本与 Stash 的 Override 语法并不完全相同，跨端高级规则改写需要按各自客户端规范分别维护。
- **sing-box 体系（SFM / SFI / Hiddify / Karing）**：这是目前苹果全平台互通程度最高的免费生态之一。使用官方 SFM（macOS）与 SFI（iOS）时，同一份标准 `sing-box JSON` 配置可直接在 iCloud 或手动导出后无缝加载；而 Hiddify 与 Karing 则进一步支持在桌面与移动端以相同方式解析 Clash YAML 与 Base64 订阅。
- **Surge 体系（Surge Mac / Surge 5 iOS）**：两者同源自同一开发团队的 Surge 引擎，`.conf` 托管配置与模块（Module）语法高度一致且可通过官方同步机制衔接，但需要再次确认两者授权在官网与 App Store 各自独立购买。

### 5. macOS 局域网隔空投送（AirDrop）与 IPv6 双栈注意要点

部分 Mac 用户反馈在开启增强模式（TUN）或修改全局路由后，发现隔空投送（AirDrop）、通用控制（Universal Control）或局域网 Bonjour 打印机发现变慢。原因在于苹果设备间的近场发现高度依赖 `*.local` 多播 mDNS（`224.0.0.251`）与链路本地 IPv6（`fe80::/10`）地址通信。如果代理内核的虚拟网卡配置错误地将组播地址或链路本地段也劫持进了代理隧道，就会直接打断 AirDrop 握手。确保配置中未覆盖系统多播路由、在 `skip-proxy` 或 `route-exclude-address` 中保留 `169.254.0.0/16` 与 `fe80::/10`，即可在正常科学上网的同时保证苹果生态近场联动顺畅无阻。

### 6. 公司受管 Mac（MDM）权限限制与系统跨版本升级迁移清单

如果您使用的是公司配发的受移动设备管理（MDM）策略控制的 MacBook，安装代理软件时可能遇到三类受限情况：系统设置中的「网络扩展」或「登录项与扩展」开关呈灰色锁定状态、公司安全策略禁止安装第三方内核或 Helper 组件，或者公司自带的零信任客户端（如 Cloudflare WARP 企业版、Zscaler、Cisco）已经接管了全局网络扩展接口。在这种受管工作机上，切勿尝试强行绕过 MDM 安全控制，可先核实是否被允许以非特权用户运行仅本地监听的「系统代理」或浏览器隔离模式，并与公司 IT 规范保持一致。

当您的个人 Mac 准备从旧版本升级至最新 macOS（例如从 Ventura / Sonoma 升级到 Sequoia 或更高版本），或者从旧款 Intel MacBook 换机迁移至全新 Apple Silicon（M3 / M4）机型时，请务必注意「迁移助理」存在的一个隐蔽陷阱：**使用苹果迁移助理将旧 Intel Mac 的全部应用程序原封不动搬迁到 M 系列新机后，旧的 `x86_64` 版代理客户端与特权 Helper 也会一并被搬过去**。换机后的正确做法是先卸载旧架构应用并清理 `/Library/PrivilegedHelperTools/` 内的残留组件，再从官方 GitHub Releases 或官网全新下载 `arm64` / `Universal` 原生版本并重新导入订阅备份，这样才能彻底发挥 Apple Silicon 的低功耗优势并避免底层扩展报错。

## 常见问题解答

### macOS 平台上哪款代理客户端最合适新手？
并不存在唯一的「绝对最佳软件」。如果您购买的机场提供 Clash YAML 订阅，免费开源用户首选 **Clash Verge Rev** 或 **FlClash**；如果您使用自建 `VLESS + REALITY` 或 Base64 节点列表，可选择 **v2rayN** 或 **Hiddify**；如果您预算充足且追求原生级系统网络调试体验，可到官网核对 **Surge Mac**。

### Apple Silicon（M1–M4）Mac 下载了 Intel x86_64 版本的软件会怎样？
即使安装了 Rosetta 2 可以强行打开部分 Intel 版客户端，但转译运行会带来额外的内存与电量消耗，且在安装特权 Helper 或驱动级 TUN 组件时容易出现架构错配故障。请先在终端运行 `uname -m`，确认为 `arm64` 后下载标注 `aarch64`、`arm64` 或 `Universal` 的正式安装包。

### 首次打开开源 DMG 软件时，macOS 提示「已损坏，无法打开」或「无法验证开发者」怎么办？
首先确保该安装包来自官方 GitHub Releases 并已通过 `shasum -a 256` 校验一致。针对「无法验证开发者」提示，前往「系统设置 -> 隐私与安全性」点击该应用对应的「仍要打开」即可单点放行。切勿在终端全局关闭 Gatekeeper 或关闭 SIP。

### 为什么在 Mac App Store 里搜不到官方推荐的 Surge Mac 或 Clash Verge Rev？
Clash Verge Rev 等开源客户端仅通过 GitHub Releases 免费分发；而商业软件 Surge Mac 在其官方 FAQ 中明确说明**不通过 Mac App Store 分发**，仅在官方网站 `nssurge.com` 提供下载与授权。切勿在 Mac App Store 购买名称或图标相似的山寨软件。

### 已经买过 iOS 版的 Surge 5，能在 Mac 上免费使用 Surge Mac 吗？
不能直接通用。Surge 5（iOS）与 Surge Mac 属于不同平台与不同授权体系的独立产品（分别通过 App Store 与开发者官网授权），需要分别核对官方授权说明。对于希望免费跨端同步配置的用户，可考虑 Clash Verge Rev、FlClash、Hiddify 或 SFM / SFI 组合。

### 开启 macOS 客户端的增强模式（TUN）时为什么一直提示输入开机密码？
创建虚拟网络接口（`utun`）以及接管全局系统路由与 DNS 属于高权限系统操作。无论是开源客户端安装 Privileged Helper 后台服务，还是商业软件注册 Apple Network Extension，首次授权时都必须经过本机管理员密码或 Touch ID 确认，这是 macOS 正常的安全合规边界。

### 为什么在 Mac 终端执行 git clone 或 brew update 时代理不起作用？
绝大多数桌面软件在默认状态下只开启了「系统代理」，而 macOS 终端命令行默认不会自动读取系统 HTTP 代理。您可以通过上文第 7 节的 `proxy_on` 函数在终端设置临时 `http_proxy` / `https_proxy` / `all_proxy` 变量，或在代理客户端内开启增强模式（TUN）接管全局流量。

### 代理软件崩溃或强制退出后，Mac 上的 Safari 和 Chrome 全都断网了怎么恢复？
这是因为系统网络设置里的代理端口开关依然停留在开启状态，而本地监听进程已经关闭。最快捷的恢复方法是在「系统设置 -> 网络 -> 当前网络 -> 详细信息 -> 代理」中关闭所有代理开关，或者直接打开终端运行上文第 8 节的 `networksetup` 清理命令与 `scutil --proxy` 确认复位。

### 升级到新版 macOS 后，客户端突然连不上本地管理面板或局域网设备怎么办？
从 macOS Sequoia（15）开始，苹果收紧了应用访问局域网（Local Network）的权限。请打开「系统设置 -> 隐私与安全性 -> 本地网络」，检查您使用的代理客户端权限开关是否被默认关闭，将其重新开启后重启软件即可。

### 开启增强模式后，MacBook 的 AirDrop 隔空投送或接力功能受到影响怎么排查？
AirDrop 与通用控制依赖苹果底层的蓝牙低功耗发现及局域网直连通道。排查时请确认代理规则处于「规则分流」而非把私有内网也强行转发的全局配置，检查客户端绕过域是否包含 `*.local` 与 `fe80::/10` 链路本地网段，并确保未在系统防火墙中误拦截 `mDNSResponder`。

### 在 Apple Silicon Mac 上，SFM（sing-box for macOS）和 Clash Verge Rev 该选哪一款？
两者定位不同：如果您使用的机场提供标准 Clash YAML 订阅并需要图形化节点测速、全局覆写脚本和直观策略组面板，首选 **Clash Verge Rev**；如果您自建或订阅了标准 `sing-box JSON` 远程配置，且追求最原生的 Apple SwiftUI 界面与系统级 Network Extension 低功耗表现，可前往官方文档核对并选用 **SFM**。

### macOS 代理客户端的菜单栏图标太多挤占刘海屏区域怎么办？
在配备刘海屏的 MacBook Pro 或 MacBook Air 上，菜单栏空间紧凑时可以将客户端设置为仅显示简洁状态点或隐藏实时网速数字，或者在安装完稳定规则后只保留单款核心工具常驻，避免同时运行多款网络监控和代理状态栏应用。

### macOS 上可以使用终端命令行直接测试当前订阅节点是否真正连通吗？
可以。保持客户端正常运行后，在终端执行 `curl -x http://127.0.0.1:7897 -I https://www.gstatic.com/generate_204`（将 `7897` 替换为客户端实际监听端口）。如果返回 `HTTP/2 204` 状态码，说明本地代理核心与远端节点链路完全畅通，此时若浏览器仍打不开网页，问题通常集中在浏览器自身扩展冲突或 DNS 缓存。

### 如何在换新 Mac 前完整导出并迁移已调试好的代理客户端配置？
换机前不要直接用系统迁移助理把旧 Intel 架构软件搬到 Apple Silicon 新机，而是先在原客户端界面内导出规则覆写、个人自定义策略文件与原始订阅链接，或备份软件配置目录下的 YAML/JSON 文本；在新 Mac 重新从官方渠道安装对应芯片架构的客户端后再逐项导入，既能避免架构错配又能顺便清理陈旧缓存。
