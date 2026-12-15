---
title: "Clash Verge Rev下载与使用指南：Mihomo、Clash YAML、系统代理与TUN"
shortTitle: "Clash Verge Rev"
description: "了解Clash Verge Rev的官方入口、Mihomo、Clash YAML、系统代理与TUN、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "Clash Verge Rev"
operatingSystem: "Windows, macOS, Linux"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Clash Verge Rev客户端详解：Mihomo、Clash YAML、系统代理与TUN、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>Clash Verge Rev是面向Windows、macOS、Linux的网络配置与连接管理软件档案。本文重点研究Mihomo、Clash YAML、系统代理与TUN，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。桌面图形客户端，项目说明支持Windows、macOS与Linux；原资料记录Mihomo、规则及TUN。
</div>

<OfficialSourcePanel clientId="clash-verge-rev" />

## 1. 软件核心档案与技术规格

Clash Verge Rev 是继承自原 Clash Verge 生态的跨平台桌面图形客户端（GUI），当前在中文网络工具社区中主要承担桌面端 Mihomo（原 Clash Meta）内核的可视化调度角色。与早期依赖 Electron 打包的旧版 Clash for Windows 相比，Clash Verge Rev 基于 Rust 与 Tauri 框架构建桌面外壳，前端界面复用操作系统原生 WebView 渲染，核心代理转发则交由独立的 Mihomo 后台二进制进程或系统服务执行。以下档案参数均已对照项目官方仓库与发行记录完成核验：

| 参数项 | 核验记录 | 工程选型提示 |
|---|---|---|
| **软件名称 / 别名** | Clash Verge Rev | 英文全称 `clash-verge-rev`，注意区分其他分支与旧版 Clash Verge |
| **软件分类** | 桌面与跨平台桌面客户端 | 仅提供本地界面与内核管理，不包含任何代理节点 |
| **支持平台** | [Windows](/software/windows/) / [macOS](/software/macos/) / [Linux](/software/linux/) | 不提供 Android 与 iOS 版本，移动端需另选适配客户端 |
| **CPU 架构** | `x64` · `ARM64` · `x86_64` | Windows 与 Linux 区分 64 位与 ARM64；macOS 区分 Apple Silicon 与 Intel |
| **系统要求** | Windows 10+ / macOS 11+ / Linux | Windows 需 WebView2 运行时；Linux 需 WebKitGTK 与对应桌面依赖 |
| **底层内核** | Mihomo (Clash Meta) | 支持在设置中切换稳定版或 Alpha 内核分支（以官方发行版为准） |
| **协议覆盖（资料）** | Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC、WireGuard | 具体传输参数（如 REALITY、XTLS Vision）依赖内置 Mihomo 内核版本 |
| **配置与订阅格式** | Clash YAML / Mihomo YAML ｜ Clash / Mihomo 订阅 | 支持 YAML 合并（Merge）与 JavaScript 脚本覆写（Script） |
| **许可与费用** | GPL-3.0 开源（免费开源） | 源码公开于 GitHub，不存在官方付费激活码或官方会员制 |
| **官方核验版本** | `v2.5.10`（发布日期 `2026-11-03`） | 核验来源为官方 GitHub Releases 接口返回记录 |
| **最后核验日期** | `2026-12-14` | 实际下载前仍应以官方 Releases 页实时版本为准 |

## 2. 安装前核对与基础使用步骤

在正式部署 Clash Verge Rev 之前，请先确认设备系统满足最低要求，并严格区分「客户端安装包」与「机场订阅链接」的获取渠道。对于初次部署桌面代理环境的读者，可先遵循下方核验流程完成最小可用配置，如需查看分步骤图文说明，可延伸阅读 [Clash Verge Rev 新手安装与配置指南](/guides/clash-verge-rev-setup/) 。

<GuideSteps
  title="Clash Verge Rev 核验安装与导入基础流程"
  platform="Windows / macOS / Linux"
  :prerequisites="[
    '确认设备操作系统满足要求：Windows 10+ / macOS 11+ / Linux',
    '仅通过上方官方来源入口获取安装文件或商店授权，不下载第三方修改版',
    '准备好合规的自建节点或机场订阅链接（支持 Clash / Mihomo 订阅）'
  ]"
  :steps="[
    { heading: '核对架构与来源完整性', detail: '访问官方入口，对比自身 CPU 架构（x64/ARM64/x86_64）；GitHub 开源项目建议对照官方 Releases SHA-256 校验值。' },
    { heading: '安装并检查冲突进程', detail: '安装完成后，确保本机没有同时运行其它占用 7890 / 10808 端口的代理软件或冲突 VPN。' },
    { heading: '导入订阅并核对格式', detail: '在配置/订阅管理栏粘贴对应格式订阅并拉取节点；若导入失败，优先核对本机系统时间与订阅格式是否匹配。' },
    { heading: '开启系统代理或 TUN 验证', detail: '先开启基础系统代理测试浏览器连通性；如命令行/桌面软件未走代理，再按需启用 TUN 虚拟网卡权限。' }
  ]"
  rollback="如需卸载或停止使用，请先在软件界面手动关闭「系统代理」与「TUN 模式」再完全退出程序；若退出后网页打不开，请参照退出后断网恢复指南清理系统代理残留。"
/>

## 3. 优点、已知限制与商业边界说明

### 核心工程优势
- **现代桌面资源占用控制**：依托 Tauri 与系统原生 WebView，日常驻留后台时的界面渲染内存开销通常低于早期 Electron 架构客户端，同时保留了完整的桌面托盘快捷菜单、流量统计图表、实时连接监控与内核日志过滤面板。
- **强大的配置合并与脚本覆写能力**：针对部分机场下发的 Clash YAML 规则过旧、DNS 配置缺失或缺少自定义分流项的问题，Clash Verge Rev 原生提供「全局扩展配置（Merge）」与「全局扩展脚本（Script）」机制。用户无需每次更新订阅后手工修改原文件，即可自动注入统一的 `dns` 段、新增 `rule-providers` 规则集或过滤特定倍率节点。
- **独立服务模式（Service Mode）支持**：在 Windows 与 macOS 上提供可选的后台服务安装机制，启用后可在不每次弹出管理员 UAC 密码框的情况下安全接管虚拟网卡与 TUN 路由，兼顾日常开关便利性与系统最小权限原则。

### 已知限制与使用边界
- **截止核验状态说明**：截至 `2026-12-14` 已完成官方仓库与稳定版 `v2.5.10` 发布记录核对，安装前仍须自行对照 Releases 页面确认对应系统的资产文件名与校验摘要；本站不提供任何安装包镜像或网盘分流。
- **仅限桌面端且依赖系统 WebView**：Clash Verge Rev 没有移动端版本；在精简版 Windows 系统或缺少 `WebView2Loader` 的旧环境中可能出现打开白屏或无法启动；在部分 Linux Wayland 桌面环境下也可能需要调整 `WEBKIT_DISABLE_COMPOSITING_MODE=1` 等环境变量以消除渲染闪烁。
- **无内置节点与订阅转换风险**：客户端本身不含任何代理服务器。若服务商仅提供 Base64 或 sing-box 订阅而未提供 Clash YAML 入口，切勿将真实订阅链接粘贴到来源不明的第三方在线转换网站，以免订阅令牌与节点地址遭记录。

### 商业界限声明
第三方客户端软件与机场订阅服务在法律主体、技术维护与收费模式上完全相互独立。Clash Verge Rev 基于 `GPL-3.0` 协议免费开源，任何以「Clash Verge Rev 官网 VIP 会员」「付费激活版」名义收取软件授权费的网页均属仿冒；同样，机场官网提供的推广注册入口仅代表网络线路服务本身，并不等同于 Clash Verge Rev 的软件官方下载页。

## 4. 底层架构、配置格式解剖与内核边界

理解 Clash Verge Rev 的运行机制，核心在于拆解「GUI 控制层」与「Mihomo 内核层」的职责分工。图形界面负责管理本地配置目录（包含 `verge.yaml`、`profiles.yaml` 与订阅缓存文件）、监听系统快捷键、操作操作系统代理开关，并通过本地 RESTful External Controller API（通常绑定在 `127.0.0.1` 的随机或指定管理端口，默认代理监听常为 `7897` 或配置中的 `mixed-port`）向 Mihomo 内核下发节点切换、延迟测速与配置重载指令。

### Clash / Mihomo YAML 配置文件结构解剖
Clash Verge Rev 接收并解析标准的 Clash YAML 与 Mihomo 扩展 YAML。一份结构完整且适合桌面端长期使用的配置文件，通常由基础入站端口、DNS 解析栈、代理节点列表、策略组与分流规则五大部分构成：

```yaml
# 1. 入站端口与基础运行参数
mixed-port: 7897          # 同时兼容 HTTP 与 SOCKS5 的混合入站端口
allow-lan: false          # 仅限本机回环访问；如需局域网其他设备共享可改为 true
mode: rule                # 运行模式：rule（规则分流）/ global（全局）/ direct（直连）
log-level: info           # 排障时可临时改为 debug 查看详细握手与规则命中日志
unified-delay: true       # 启用统一延迟计算，减少握手阶段造成的测速虚高

# 2. 域名嗅探与 TUN 栈（配合 Mihomo 内核）
sniffer:
  enable: true
  parse-pure-ip: true
  sniff:
    TLS:
      ports: [443, 8443]
    HTTP:
      ports: [80, 8080-8880]

# 3. 内置 DNS 解析与 Fake-IP 配置
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip  # 也可按需切换为 redir-host，具体视局域网与开发需求而定
  fake-ip-range: 198.18.0.1/16
  nameserver:
    - https://223.5.5.5/dns-query
    - https://1.12.12.12/dns-query
  fallback:
    - https://1.1.1.1/dns-query
    - https://8.8.8.8/dns-query

# 4. 代理节点（支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC 等）
proxies:
  - name: "示例-HK-VLESS-Vision"
    type: vless
    server: example-hk.domain.invalid
    port: 443
    uuid: 00000000-0000-0000-0000-000000000000
    network: tcp
    tls: true
    udp: true
    flow: xtls-rprx-vision
    servername: cdn.example.invalid
    client-fingerprint: chrome

# 5. 策略组与规则集引用
proxy-groups:
  - name: "节点选择"
    type: select
    proxies:
      - "自动测速"
      - "示例-HK-VLESS-Vision"
  - name: "自动测速"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50
    proxies:
      - "示例-HK-VLESS-Vision"

rules:
  - GEOIP,LAN,DIRECT,no-resolve
  - GEOIP,CN,DIRECT
  - MATCH,节点选择
```

### 为什么新增协议节点会导入成功却无法握手？
很多用户发现机场更新订阅后，节点名称已经出现在 Clash Verge Rev 列表中，但测速始终显示超时或报错 `unsupported protocol` / `unknown flow`。这类现象往往源于「前端界面版本」与「内置内核能力」错配：订阅拉取只校验基础 YAML 缩进语法，而 `VLESS REALITY`、`Hysteria 2` 端口跳跃（`ports` 字段）或 `AnyTLS` 等新特性依赖特定版本以上的 Mihomo 内核支持。遇到此类情况，应在软件「设置 → 内核」界面核对当前使用的 Mihomo 版本，必要时升级整包客户端或对照 [三大主流内核架构差异指南](/guides/clash-mihomo-singbox-architecture/) 核实字段写法。

### Merge 合并与 Script 脚本的工程边界
当服务商下发的原始配置缺少 `fake-ip-filter`（导致国内网银、局域网主机或校园网认证页解析异常）时，建议在 Clash Verge Rev 中使用「全局扩展配置」追加过滤列表，而非直接编辑订阅原文。需要特别注意的是，一旦开启全局 Script 脚本覆写，任何 JavaScript 语法错误（如 `config.dns` 为空时直接读取子属性）都会导致内核生成最终运行时配置失败，此时应在日志栏切换查看「Profile 预处理日志」定位脚本行号。

## 5. 各平台权限模型、系统代理与 TUN 模式实战

在桌面操作系统上，「开启系统代理」与「开启 TUN 模式」对应完全不同的网络栈接管层级。深入理解两者的权限要求与冲突边界，可参考 [系统代理与 TUN 模式深度对比指南](/guides/clash-verge-rev-system-proxy-tun/)。

| 维度对比 | 系统代理（System Proxy） | TUN 虚拟网卡模式（TUN Mode） |
|---|---|---|
| **网络工作层级** | 应用层（HTTP / SOCKS5 代理协议） | 网络层 / 传输层（虚拟网卡接管 IP 数据包） |
| **系统权限要求** | 普通用户权限即可写入代理地址 | Windows 需管理员/服务模式；macOS/Linux 需提权授权 |
| **典型生效范围** | Chrome、Edge、Firefox 及读取系统代理的软件 | 终端命令行、Git、Docker、游戏客户端及无视系统代理的桌面应用 |
| **异常退出风险** | 崩溃后可能遗留系统代理配置导致浏览器断网 | 残留虚拟路由表通常随进程退出释放，但异常卡死需停用服务 |
| **建议启用策略** | 日常网页浏览优先开启，资源消耗最低 | 仅在命令行、海外游戏或无代理设置客户端不走流量时开启 |

### Windows 平台权限与服务模式（Service Mode）
在 Windows 10 / 11 上开启系统代理，Clash Verge Rev 会修改当前用户的 `Internet Settings` 注册表键值（`ProxyEnable` 与 `ProxyServer=127.0.0.1:7897`）。若需要启用 TUN 模式，内核必须创建 `WinTUN` 虚拟网卡并修改系统路由表：
1. 推荐在「设置 → 服务模式」中安装并启动官方随附的 `Clash Verge Service` 系统服务，避免每次以「管理员身份运行」主程序导致拖放文件、全局热键或环境变量继承异常。
2. 首次启动内核或开启 TUN 时，Windows Defender 防火墙会弹出网络访问确认框，请保持系统防火墙开启并仅勾选允许专用/公用网络中的 `mihomo` 进程通信；**切勿为了省事而全局关闭 Windows Defender 或第三方安全软件防火墙**。
3. 若软件异常崩溃导致浏览器无法打开任何网页，可用 PowerShell 快速检查并清理系统代理残留：

```powershell
# 查看当前用户系统代理状态
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" | Select-Object ProxyEnable, ProxyServer, AutoConfigURL

# 如确认客户端已彻底退出但仍残留 127.0.0.1 代理，可执行以下两条命令恢复直连
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyEnable -Value 0
Remove-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyServer -ErrorAction SilentlyContinue
```

### macOS 平台权限与 Gatekeeper 安全合规
macOS 上系统代理通过 `networksetup` 写入当前活跃网络服务（如 `Wi-Fi` 或 `USB 10/100/1000 LAN`），而 TUN 模式会创建 `utun` 虚拟网卡。
- 安装开源 DMG 后若提示「无法验证开发者」，请前往「系统设置 → 隐私与安全性」点击「仍要打开」或核对官方签名说明，**严禁执行全局关闭 SIP（System Integrity Protection）或永久禁用 Gatekeeper 的危险操作**。
- 开启 TUN 模式后，如果终端仍未走代理或出现本地服务访问异常，可通过以下命令排查当前网络代理状态与虚拟网卡路由：

```zsh
# 查看 Wi-Fi 接口当前 HTTP / SOCKS 系统代理配置
networksetup -getwebproxy "Wi-Fi"
networksetup -getsocksfirewallproxy "Wi-Fi"

# 如客户端异常退出导致网页打不开，手动关闭 Wi-Fi 系统代理开关
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
```

### Linux 平台桌面代理与内核提权
Linux 发行版桌面环境碎片化较强（GNOME、KDE、无头环境或平铺窗口管理器）。Clash Verge Rev 提供 `.deb`、`.rpm` 与 `.AppImage` 等多种包格式：
- 在 GNOME 桌面下开启系统代理会同步更新 `gsettings` 中的 `org.gnome.system.proxy` 键值；若使用终端工具（如 `curl`、`git`、`apt`），仍需显式设置 `http_proxy` / `https_proxy` 环境变量，或启用 TUN 模式配合 Service / `setcap` 权限接管流量。
- 若希望以非 root 身份运行 Mihomo 内核并开启 TUN，可在确认二进制路径后排查能力位或服务状态（具体路径以 `.deb` 安装目录 `/usr/bin/verge-mihomo` 为准）：

```bash
# 查看 Clash Verge Rev 相关进程与本地 7897 端口监听状态
ss -tlnp | grep -E "7897|mihomo|clash-verge"

# 查看 GNOME 系统代理是否已正确关闭（排障恢复时使用）
gsettings get org.gnome.system.proxy mode
```

## 6. 官方来源校验、SHA-256 验真与版本迁移指南

由于原版 Clash 生态停更后出现了大量搜索引擎仿冒下载站，部分伪造页面会捆绑木马或篡改配置劫持流量。下载 Clash Verge Rev 安装包时，必须核对 GitHub 组织名与仓库路径 `clash-verge-rev/clash-verge-rev`，并按照系统架构挑选资产文件。更多防仿冒细节可查阅 [开源软件官方来源核验手册](/guides/software-source-verification/) 。

### 安装包命名与架构对照表

| 操作系统 | 目标硬件架构 | 常见官方安装包命名特征 | 选型与运行注意事项 |
|---|---|---|---|
| Windows | 64 位标准 PC (`x64`) | `Clash.Verge_*_x64-setup.exe` 或 `portable` 压缩包 | 普通用户选 `-setup.exe`；便携版注意数据目录写权限 |
| Windows | ARM64 笔记本 (`ARM64`) | `Clash.Verge_*_arm64-setup.exe` | 仅用于骁龙等 ARM 架构 Windows 设备，切勿与 x64 混装 |
| macOS | Apple Silicon (`M1/M2/M3/M4`) | `Clash.Verge_*_aarch64.dmg` | 切勿误下 `x64.dmg` 通过 Rosetta 转译，影响 TUN 与性能 |
| macOS | Intel 芯片 (`x86_64`) | `Clash.Verge_*_x64.dmg` | 仅用于老款 Intel Mac，需确保系统为 macOS 11 及以上 |
| Linux | Debian / Ubuntu (`amd64` / `arm64`) | `Clash.Verge_*_amd64.deb` / `arm64.deb` | 使用 `sudo apt install ./xxx.deb` 自动解决 WebKitGTK 依赖 |
| Linux | 通用便携包 | `Clash.Verge_*_amd64.AppImage` | 需赋予可执行权限并确认系统具备 FUSE 运行支持 |

### SHA-256 哈希值本地校验命令
下载完成后，请打开官方 Releases 页面中附带的 `.sha256` 摘要或校验文本，在本地终端执行校验命令，确保每一个字符完全一致后再双击安装（切勿使用任何来历不明的 `curl | sh` 一键安装脚本）：

```powershell
# Windows (PowerShell)：将文件名替换为实际下载的安装包名称
Get-FileHash -Path "$env:USERPROFILE\Downloads\Clash.Verge_2.5.10_x64-setup.exe" -Algorithm SHA256
```

```zsh
# macOS (zsh)：核对输出的 64 位十六进制字符串与官方发布页是否一致
shasum -a 256 ~/Downloads/Clash.Verge_2.5.10_aarch64.dmg
```

```bash
# Linux (bash)：校验 .deb 或 .AppImage 安装包完整性
sha256sum ~/Downloads/Clash.Verge_2.5.10_amd64.deb
```

### 从旧版 Clash 客户端迁移的正确步骤
如果您此前使用的是已停更的 Clash for Windows、旧版 Clash Verge，或准备从 Clash Party / FlClash 迁移至 Clash Verge Rev：
1. **先备份再清理旧服务**：旧版客户端若曾安装过 `Clash Core Service` 或 `WinTUN` 驱动，务必先在旧软件内关闭「System Proxy」与「Service Mode / TUN」，再通过系统卸载程序移除旧服务，避免两个不同版本的内核服务同时抢占端口与虚拟网卡。具体可参照 [备份、升级与卸载恢复指南](/guides/backup-upgrade-uninstall-recovery/) 。
2. **仅迁移订阅与纯规则覆写，不直接覆盖内核目录**：建议在 Clash Verge Rev 中重新导入机场原始订阅链接，将旧版中自定义的 `rules` 或 `dns` 片段整理为干净的 Merge YAML 粘贴导入，不要把旧版 `config.yaml` 与二进制缓存整目录硬拷贝覆盖，以免因字段版本差异导致内核启动报错。

## 7. 故障排查矩阵、替代客户端与订阅服务兼容性

### 高频故障排查矩阵

| 故障现象 | 最常见根因 | 优先排查路径与定位方法 | 对应专篇排障指引 |
|---|---|---|---|
| 启动白屏或一闪而退 | Windows 缺少 WebView2 运行时，或 Linux Wayland 合成渲染兼容问题 | 在 Windows 安装微软官方 Evergreen WebView2；查看软件数据目录下 `logs` 启动日志 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| 导入订阅提示 YAML 格式错误 | 机场返回的是 Base64 / sing-box 订阅，或网页防火墙拦截返回了 HTML 验证页 | 在本地检查订阅原文前几行是否包含 `proxies:`；勿将链接发往陌生转换站 | [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/) |
| 节点全部超时但网页本身正常 | 本地系统时钟偏差超过 60 秒导致 TLS / VMess 校验失败，或套餐已到期 | 同步操作系统网络时间；切换单一节点确认是否为特定线路波动 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| 浏览器正常但 Git / 终端不通 | 仅开启了系统代理，命令行工具未继承环境变量且未开启 TUN | 为终端配置当前会话的 `http_proxy` 变量，或安装服务模式并开启 TUN | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| 退出软件后全网无法打开网页 | 进程被任务管理器强杀，系统代理 `127.0.0.1:7897` 未自动还原 | 重新打开并正常点击关闭系统代理，或使用上文 PowerShell / `networksetup` 命令清理 | [退出后断网恢复指南](/diagnostics/post-exit-network-recovery/) |

### 同平台可替代/参考客户端
如果您的设备在特定桌面环境或工作流中遇到兼容瓶颈，可对比以下同平台主流工具：
- [v2rayN](/software/v2rayn/)：桌面通用代理客户端（内核支持 `Xray-core` / `sing-box` / `Mihomo`，适合习惯 URI 与 Base64 节点列表管理的用户）。
- [FlClash](/software/flclash/)：跨平台 Flutter 客户端（内核 `Mihomo`，覆盖桌面与 Android，适合追求桌面端与安卓端一致体验的用户）。
- [Clash Nyanpasu](/software/clash-nyanpasu/)：跨平台桌面增强客户端（支持 `Mihomo` 与 `Clash Rust` 内核，侧重桌面配置管理与多内核切换）。
- [Hiddify](/software/hiddify/)：跨平台多协议客户端（内核 `sing-box`，原生兼容 `sing-box`、Clash 与 Base64 订阅，覆盖五大平台）。

### 相关订阅服务兼容性参考
使用 Clash Verge Rev 前，请务必区分「客户端免费开源」与「订阅服务兼容权限」。并非所有机场套餐都开放 Clash YAML 第三方订阅，部分采用自研封闭客户端的品牌（如资料记载仅支持专属客户端登录而不提供订阅链接的隐形人、灵猫网络、闪跃、全球云、SOGO 云等）无法将节点导入 Clash Verge Rev。以下收录品牌在其公开资料中记载涉及 Clash 订阅格式（具体套餐实际兼容性与可用性请点击查看品牌档案并二次核对，本站不将其自动等同为全部版本已实测）：

- [光速云](/brands/guangsuyun/)（第一主推）— 资料记载：自研客户端及 Clash、Shadowrocket；具体系统及套餐限制需在购买前核对套餐说明。
- [快狸](/brands/kuaili/)（重点商业推荐）— 资料记载：自研客户端；Clash 与 Shadowrocket 仅限一次性订阅，且当前无对应一次性价格表。
- [小明 Cloud](/brands/xiaoming-cloud/)（普通收录）— 资料记载：资料列 Clash、Shadowrocket 第三方订阅。

如需核查特定订阅格式或节点协议是否受支持，可前往 [五层兼容性查询工具](/compatibility/) 逐层验证。

## 常见问题解答

### 开启系统代理是否就等于开启 TUN？
不是。系统代理只在应用层写入 HTTP / SOCKS5 代理地址，依赖软件主动读取操作系统代理设置；TUN 则通过虚拟网卡在网络层接管数据包，能够覆盖终端、游戏与多数不遵循系统代理的程序，但需要更高的系统服务或管理员权限。日常浏览网页优先开启系统代理即可，按需再启用 TUN。

### Clash Verge Rev 官方下载入口在哪里？
本次核对的项目官方页面为 [Clash Verge Rev GitHub 仓库](https://github.com/clash-verge-rev/clash-verge-rev) 。下载前应根据自身操作系统、CPU 架构（`x64`、`ARM64` 或 `aarch64`）与发行包类型选择对应资产，并通过本地 `SHA-256` 命令比对校验摘要；本站不托管安装包，也不建议通过非官方镜像下载。

### Clash Verge Rev 能使用所有机场套餐吗？
不能保证。能否正常使用取决于三个独立条件：机场是否向当前套餐开放 Clash / Mihomo 第三方订阅链接、订阅返回的协议字段是否符合当前 Mihomo 内核规范、以及本机系统时间与网络端口是否无冲突。仅有品牌口头宣传或早期教程记录时，应以实际套餐参数核验为准。

### Clash Verge Rev 内置的内核安全吗？为什么有稳定版和 Alpha 内核选项？
Clash Verge Rev 的桌面外壳与内置 Mihomo 内核均来自公开开源仓库。设置中提供的正式版内核适合绝大多数日常场景，稳定性更高；Alpha 测试版内核往往包含最新试验性协议补丁，但也可能引入配置解析变动或内存波动，普通用户不建议随意切换至测试分支。

### 为什么关闭 Clash Verge Rev 后浏览器仍然打不开网页？
这是因为进程被异常终止（如系统强制关机或直接结束进程），导致操作系统注册表或网络配置中仍保留着 `127.0.0.1:7897` 的系统代理指向。恢复方法非常简单：重新启动软件开启再手动关闭一次「系统代理」开关后正常退出，或按照本文第 5 节中的 PowerShell / `networksetup` 命令一键清除残留代理设置。

### 可以在一台电脑上同时运行 Clash Verge Rev 和 v2rayN 或游戏加速器吗？
不建议同时启用代理或 TUN 模式。多个代理软件同时写入系统代理会导致后者覆盖前者，而同时开启两个 TUN 虚拟网卡或与网游加速器共用底层驱动，极易引发路由环路、DNS 解析失败与整机断网。切换客户端测试前，请先彻底关闭并退出另一个工具。

### 为什么导入机场订阅后看不到节点，或者提示 YAML 解析失败？
常见原因有三类：第一，复制订阅链接时附带了前后空格或全角字符；第二，机场下发的是 Base64 节点列表或 sing-box JSON 而非 Clash YAML；第三，因本机旧代理未关闭导致拉取订阅请求超时或被网络拦截页替换为 HTML。建议关闭系统代理后在浏览器中确认订阅链接可正常返回 YAML 文本，再重新导入。

### 电脑升级系统或重装 Clash Verge Rev 前如何备份配置？
在软件界面打开「设置 → 配置目录」或导出本地配置与扩展脚本备份（包含自建的 Merge YAML 与 Script 覆写文件），避免仅依赖在线订阅链接。如果旧版曾安装过系统服务（Service Mode），升级大版本或彻底卸载前建议先在服务管理面板点击卸载服务，再安装新版本以防驱动版本不一致。
