---
title: "Clash Verge Rev 系统代理与 TUN 模式有什么区别？如何安全开启"
shortTitle: "系统代理与 TUN 区别"
description: "深入对比代理客户端中的「系统代理模式」与「TUN 虚拟网卡模式」工作层级、命令行/AI IDE 接管效果与 Windows/macOS 服务权限条件。"
schemaType: TechArticle
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Clash Verge Rev 系统代理与 TUN 模式有什么区别？如何安全开启

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>在 Clash Verge Rev 等桌面客户端中，「系统代理」仅在操作系统偏好设置写入本地 HTTP/SOCKS 地址（如 <code>127.0.0.1:7897</code>），无需管理员权限，浏览器会主动遵循但命令行、Docker 与部分桌面端 AI 工具会直接绕过；「TUN 模式」则在系统网络层创建虚拟网卡（Windows 下基于 Wintun，macOS 下基于 <code>utun</code>），强制接管三层 IP 与 UDP 流量，可让终端与开发工具全面走代理。Windows 开启 TUN 应合规安装「服务模式（Service Mode）」，macOS 按系统提示授权网络扩展权限即可，绝不应关闭系统防火墙或禁用 SIP。
</div>

<GuideSteps
  title="系统代理与 TUN 区别标准操作步骤"
  platform="Windows / macOS"
  :prerequisites="[
    '确认本地设备操作系统版本与 CPU 架构符合官方说明',
    '所有安装包均已通过官方渠道核对来源',
    '已提前记录好当前可用网络恢复方式与原有配置备份'
  ]"
  :steps='[{"heading":"理解「系统代理」适用范围","detail":"系统代理仅改写操作系统 HTTP/HTTPS/SOCKS 代理注册表或偏好设置，Chrome/Edge/Safari 会遵守，但部分命令行终端、游戏、Docker 或特定桌面端软件会直接忽略。"},{"heading":"何时必须切换为「TUN 模式」","detail":"当发现浏览器能访问目标站点但终端 git/curl、Cursor/Codex 客户端或海外桌面软件超时，说明需要通过 TUN 虚拟网卡在三层网络接口接管流量。"},{"heading":"以合规方式安装服务模式权限","detail":"Windows 用户在设置中先点击「服务模式（Service Mode）」右侧管理按钮授权安装系统服务，再打开 TUN 开关；macOS 用户按提示允许网络扩展权限即可，无需关闭系统安全防护。"},{"heading":"核对 DNS Fake-IP 防止本机解析回环","detail":"开启 TUN 时确保客户端已接管 DNS（常见为 Fake-IP 模式）；若同时开启公司内网 VPN，请先关闭其中一方避免虚拟路由表冲突。"}]'
  rollback="若开启 TUN 后出现局域网打印机或内网网站无法访问，先关闭 TUN 开关回到普通系统代理即可立即恢复原状。"
/>

## 核心机制拆解：应用层系统代理（L4/L7）vs 网络层虚拟网卡（L3 TUN）

很多用户在使用代理软件时都有过同样的困惑：明明主界面显示节点延迟正常，也已经打开了开关，为什么浏览器打开海外网站秒开，但终端运行 `git pull`、`npm install` 或打开 Cursor 登录界面却一直卡死超时？这背后的本质区别，在于操作系统网络协议栈中 **接管层级的完全不同**。理解这两者各自在计算机网络模型中的位置，您就能立刻判断遇到问题时该调哪一个开关。

### 系统代理模式（System Proxy）的工作原理

开启「系统代理」时，Clash Verge Rev 并没有在操作系统网卡层拦截底层数据包，它仅仅是在本机启动一个监听 `127.0.0.1:7897` 的混合端口（同时支持 HTTP/HTTPS 与 SOCKS5 协议），随后调用操作系统公开的配置接口写入代理地址：
- **在 Windows 上**：修改当前用户的注册表项 `HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings`，将其中的 `ProxyEnable` 置为 `1`，将 `ProxyServer` 写入 `127.0.0.1:7897`，同时维护一份 `ProxyOverride` 绕过列表（如 `localhost;127.*;10.*;192.168.*`）。
- **在 macOS 上**：修改当前处于激活状态的网络服务接口（如 `Wi-Fi` 或 `USB LAN`）里的网页代理（HTTP）、安全网页代理（HTTPS）与 SOCKS 代理偏好设置。

这种模式的本质是 **「在公告栏贴告示」而非「在路口设卡口」**：操作系统把代理地址公布在系统参数里，**主动去读告示的应用**（例如 Chrome、Edge、Safari 以及遵循系统设置的常规 Electron 客户端）会把自己的请求乖乖打包发给 `127.0.0.1:7897`；而 **根本不读系统代理设置的应用**（包括绝大多数命令行工具、Go/Rust/C++ 编译出的后台服务、大型游戏引擎、容器守护进程）会直接忽略这个公告，照常从电脑物理网卡直连发出请求，结果自然是连接超时或被重置。

### TUN 虚拟网卡模式（TUN Mode）的工作原理

TUN（Network Tunnel）工作在 OSI 网络参考模型的 **第三层（IP 网络层）**。开启 TUN 模式后，Mihomo 内核会在操作系统内核网络栈中虚拟出一张真正存在的网络适配器（Windows 下由 WireGuard 团队开源的高性能 `Wintun` 驱动创建名为 `Meta` 或 `Clash` 的虚拟网卡；macOS 与 Linux 下则通过系统内核创建 `utun` 隧道设备），同时改写系统路由表，把非局域网直连网段的默认流量全部引流至该虚拟网卡。

这种模式的本质是 **「直接在主干道设立安检站」**：无论应用程序愿不愿意遵守系统代理设定，只要它通过操作系统 Socket 发出 TCP 或 UDP 数据包，这些 IP 报文都会由内核先行送入 TUN 虚拟网卡。Mihomo 引擎在用户态接过数据包，结合内部 DNS 映射表还原目标域名或 IP，匹配 `Rule` 分流规则后再做决策：命中直连的流量交还给本地物理网卡直出，命中代理的流量则加密封装后转发至海外服务器。

| 对比维度 | 系统代理模式（System Proxy） | TUN 虚拟网卡模式（TUN Mode） |
|---|---|---|
| 工作协议层级 | 应用层 / 会话层（HTTP / SOCKS5 代理协议） | 网络层（OSI L3 虚拟网卡拦截全部 IP 数据包） |
| 是否需要高权限 | 否，普通标准账户权限即可写入用户态代理设定 | 是（Windows 需安装服务模式；macOS 需密码/扩展授权） |
| 接管范围 | 仅限主动读取系统代理变量的浏览器和常规桌面软件 | 几乎接管全系统所有进程的 TCP 与 UDP 流量（除明确绕过的网段） |
| 对 UDP / ICMP 支持 | HTTP 代理完全不支持 UDP；SOCKS5 需应用专门配置支持 | 原生全面接管 UDP（适合语音频道、WebRTC、部分联机服务）与 DNS 查询 |
| DNS 泄露防护能力 | 依赖应用自身是否将域名交给远端解析（部分程序先在本地解析） | 强制接管系统 `53` 端口 UDP/TCP DNS 查询，配合 Fake-IP 杜绝泄露 |
| 性能与电量开销 | 极低，仅代理命中的浏览器连接 | 略高于系统代理（需处理内核态与用户态数据包转发及虚拟网卡驱动） |
| 与企业 VPN / 加速器共存 | 较容易共存（可手动控制只代理部分应用） | 极易冲突，同一时间通常只允许一个三层 VPN 接管默认路由 |

### 了解 TUN 网络协议栈（Stack）：`mixed` vs `system` vs `gvisor`

在 Clash Verge Rev 的「TUN 设置」高级项中，常能看到一个名为 **堆栈（Stack）** 的选项，可切换 `mixed`、`system` 或 `gvisor`。很多进阶用户不明白这三者的取舍：
- **`gvisor`（纯用户态协议栈）**：由用户态 Go 网络栈独立处理所有 TCP/UDP 报文组装，与宿主机系统内核隔离度最高，不依赖系统复杂的 TCP 状态机，在复杂容器或严格防火墙环境下兼容性最稳，但极致高并发吞吐下的 CPU 占用略高。
- **`system`（系统内核协议栈）**：直接借用宿主操作系统自身的 TCP/IP 协议栈，千兆以上高带宽跑满时 CPU 占用最低、内存最省，但在某些 Windows 精简环境或特定安全软件拦截下偶尔容易发生连接卡死或半开连接堆积。
- **`mixed`（混合模式，现代 Mihomo 默认推荐）**：结合两家之长，TCP 走高效稳定的 `system` 栈而 UDP 走兼容度高的 `gvisor` 栈。日常 99% 的用户保持默认的 `mixed` 或 `gvisor` 即可，若在千兆光纤环境下载大文件发现 CPU 占用偏高，可尝试切换为 `system` 对比稳定性。

## 为什么浏览器能翻墙，但 Git / npm / pip / Docker / Cursor CLI 却超时？

在实际工程开发与日常使用中，不同软件对待系统代理的态度高度分化。下表详细汇总了高频开发工具、AI 编程环境与日常客户端在两种模式下的真实表现，帮助您一眼判断什么时候无需折腾 TUN、什么时候必须切换为 TUN 模式。

| 软件 / 命令行工具 | 仅开「系统代理」时的默认表现 | 开启「TUN 模式」后的表现 | 补充说明与备选方案 |
|---|---|---|---|
| Chrome / Edge / Safari / Firefox | 正常走代理（Firefox 需确认设置中勾选「使用系统代理设置」） | 正常走代理 | 若浏览器装有 SwitchyOmega 等插件且选了「直连」，插件会覆盖系统代理设置 |
| `git`（HTTPS 克隆/推送） | **大概率忽略系统代理超时**（除非手动配置 `git config --global http.proxy`） | 自动接管成功 | 注意 `git@github.com`（SSH 22 端口协议）完全不看 HTTP 系统代理，开 TUN 后可通 |
| `curl` / `wget` / PowerShell `Invoke-WebRequest` | Linux/macOS `curl` **不读图形界面系统代理**（只读终端环境变量）；PowerShell 仅部分读 IE 设置 | 全部自动接管成功 | 不开 TUN 时，可在终端临时 `export https_proxy=http://127.0.0.1:7897` |
| `npm` / `pnpm` / `yarn` / `bun` | 默认不读取 macOS/Windows 图形代理设置（除非显式设置 `npm config set proxy`） | 自动接管成功 | 长期在国内镜像源与海外源切换时，用 TUN + Rule 规则比反复改 `.npmrc` 更省心 |
| `pip` / `uv` / `conda` / `cargo` / `go get` | `pip` 在部分 Windows 版本读注册表，但在 macOS/Linux 及 `uv`/`cargo` 下常直接超时 | 全部自动接管成功 | 尤其是 Rust `cargo` 与 Go 模块拉取，TUN 模式下最稳定 |
| Docker Desktop（拉取海外镜像） | Windows/macOS Docker Desktop 需单独在 Dashboard 的 Proxies 填入代理地址，否则**超时** | 多数可接管（但 Linux 原生 Docker 网桥需注意 DNS 与 `route-exclude-address`） | 如遇容器内访问异常，应在 Mihomo DNS 中避免冲突网段 |
| WSL2（Windows Linux 子系统） | 默认 NAT 模式下 WSL2 内部无法直接连宿主机的 `127.0.0.1` | 配合 `auto-route` 通常可直接接管（开启 `mirrored` 镜像网络更顺畅） | 若 WSL2 仅开系统代理需连接宿主机代理端口，应同时打开「Allow LAN」 |
| Cursor / Claude Code / Codex CLI / Antigravity | GUI 界面部分走系统代理，但内嵌终端、Agent 工具调用与 CLI 进程**经常忽略系统代理报超时** | 全面接管成功 | AI IDE 常同时发起 HTTP/2、WebSocket 与子进程 CLI 请求，开发场景强烈推荐 TUN |
| Telegram Desktop / Discord / Steam | Telegram 需手动填代理；Discord 更新器经常**卡在 Checking for updates**；Steam 商店常白屏 | 直接顺畅连接更新 | Discord 游戏语音依赖 UDP 转发，仅靠 HTTP 系统代理往往无法进入语音频道 |

### 不开 TUN 时的轻量替代方案：仅在当前终端注入代理环境变量

如果您在受控公司电脑上没有管理员权限无法安装服务模式，或者因为必须挂着企业内网拨号软件而不便开启全局 TUN，可以直接在当前命令行窗口临时注入代理环境变量（关闭终端窗口即自动失效，对系统其它应用零污染）：

```powershell
# Windows PowerShell：仅对当前终端会话生效的临时代理设置（端口以客户端实际为准）
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
$env:ALL_PROXY="socks5://127.0.0.1:7897"

# 验证当前命令行出口连通性
curl.exe -I https://www.google.com
```

```zsh
# macOS / Linux zsh：仅在当前终端标签页注入代理变量
export http_proxy="http://127.0.0.1:7897"
export https_proxy="http://127.0.0.1:7897"
export all_proxy="socks5://127.0.0.1:7897"

# 取消当前终端代理变量（恢复直连）
unset http_proxy https_proxy all_proxy
```

对于 `git` 使用 SSH 协议（`git@github.com:...`）遇到 22 端口被阻断、又不方便开 TUN 的极简场景，甚至可以在 `~/.ssh/config` 中为 `github.com` 单独指定 `Hostname ssh.github.com`、`Port 443`，并配合系统内自带的 `connect` 或 `nc` 走 `127.0.0.1:7897` 完成穿透，完全无需全局虚拟网卡。

### 开发者进阶：长期不动用 TUN 时，如何定点配置工具代理？

在实际研发团队中，部分企业内网终端严禁员工安装自定义虚拟网卡驱动，或者您所在的电脑必须长期挂着公司安全客户端，无法使用全局 TUN。此时，只要 Clash Verge Rev 的「系统代理」或后台混合端口 `127.0.0.1:7897` 处于运行状态，您可以按需为常用工具做定点代理设置（记住：**如果平时也会关闭客户端，则建议配合简单开关函数按需启用，不要把死端口长期写死在配置里**）：

1. **Git 仅针对 GitHub 走代理（不影响公司内网 GitLab）**：使用 `git config --global http.https://github.com.proxy http://127.0.0.1:7897` 定向放行 GitHub 域名，这样推送公司内网私有仓库时完全不受任何代理干扰，既不用来回改设置，也不用开 TUN。若之后停用代理客户端，执行 `git config --global --unset http.https://github.com.proxy` 即可秒级恢复。
2. **Docker Desktop 拉取海外镜像**：在 Windows 或 macOS 的 Docker Desktop 设置面板中进入 `Resources -> Proxies`，开启手动代理配置并将 HTTP/HTTPS 填入 `http://host.docker.internal:7897`（若在宿主机直接填写 `http://127.0.0.1:7897` 且配置好绕过公司内网域名），即可在不开启全系统 TUN 网卡的前提下顺畅拉取海外镜像，同时避免容器内部网络被 Fake-IP 干扰。
3. **VS Code / Cursor 桌面应用代理设置**：在编辑器设置搜索 `http.proxy`，按需填入 `http://127.0.0.1:7897` 并保持 `Http: Proxy Support` 为 `override` 或 `on`。不过需要说明的是，如果您同时依赖编辑器内部唤起的 AI Agent 子进程、第三方 CLI 工具以及各种 MCP Server，单独配置编辑器代理仍可能遗漏子进程，因此拥有本机管理权限的个人开发者仍应优先选择官方服务模式配合 TUN，维护心智负担最低。

## Windows 平台安全开启 TUN：Service Mode（服务模式）标准授权与排错

许多 Windows 新手看到 Clash Verge Rev 里的「TUN 模式」开关是灰色的，或者拨开后不到一秒钟就自动弹回关闭状态，日志页报错 `start tun failed` 或 `Access is denied`。这是因为 Windows 安全模型严格禁止普通标准权限的用户进程私自加载 `Wintun` 网卡驱动和改写操作系统级路由表。

部分低质量网络教程会引导用户「每次右键以管理员身份运行 Clash Verge」或者「直接彻底关闭 Windows Defender 防火墙」。**这两种做法都违背最小权限安全原则**：长期以管理员高权限运行内嵌浏览器渲染内核（WebView2）的桌面应用，一旦遭遇网页渲染漏洞会放大整机风险；而关闭系统防火墙更会让整台电脑暴露在局域网或公网恶意扫描之下。Clash Verge Rev 提供的官方标准合规解法是安装 **服务模式（Service Mode）**。

### 标准授权与开启步骤

1. **先关闭代理开关并安装系统服务**：打开 Clash Verge Rev，先确保主页的「系统代理」与「TUN 模式」均处于关闭状态。进入左侧「**设置（Settings）**」，找到「**Clash 设置 -> 服务模式（Service Mode）**」一栏，点击右侧的管理按钮（通常为盾牌或齿轮图标）。
2. **通过 Windows UAC 授权安装**：在弹出的服务管理面板中点击「**安装（Install）**」，此时 Windows 会弹出标准的「用户账户控制（UAC）」提权确认框，核对发布程序来源无误后点击「是」授权。安装成功后，服务状态指示灯会亮起绿色（显示运行中 / Active）。
3. **重启核心并启用 TUN**：根据界面提示重启一次客户端（或重载 Mihomo 内核），随后返回主页或设置页打开「**TUN 模式**」。完成授权后，以后每次开机普通用户权限启动主程序即可顺畅使用 TUN，再也不需要每次手动点击 UAC 弹窗。

### 验证 Windows 服务与虚拟网卡状态的只读命令

如果您遇到安装服务后 TUN 依然报错或无法联网，可以先用以下 PowerShell 只读命令检查服务和虚拟网卡状态，根据具体报错状态针对性处理：

```powershell
# 1. 检查 Clash Verge 服务是否处于 Running 状态
Get-Service | Where-Object { $_.Name -match "clash|verge|mihomo" } | Format-Table Name, Status, StartType

# 2. 检查开启 TUN 后系统中是否成功生成 Meta / Wintun 虚拟网卡
Get-NetAdapter | Where-Object { $_.InterfaceDescription -match "Wintun|Meta|Clash" -or $_.Name -match "Meta|Clash" } | Format-Table Name, InterfaceDescription, Status, LinkSpeed
```

若服务显示已安装（Installed）但始终无法正常拉起虚拟网卡，请点击服务管理弹窗里的「**卸载（Uninstall）**」，等待三秒后再重新点击「**安装（Install）**」，通常即可解决大版本覆盖升级后服务二进制路径错位导致的启动异常。同时在部分第三方杀毒软件（如个别国产安全卫士）拦截驱动创建时，只需针对已校验过 SHA-256 的官方程序添加单条信任放行，绝不可卸载或全局关闭全部系统防护。

## macOS 平台安全开启 TUN：网络扩展权限、utun 接口与授权边界

macOS 与 Windows 的底层网络栈设计不同，它基于 Darwin/BSD 内核原生提供了 `utun` 虚拟隧道设备，因此 Clash Verge Rev 在 macOS 下并不需要安装第三方内核驱动，但在首次启用 TUN 时同样需要管理员密码授权核心进程改写路由表与系统 DNS 解析配置。

### macOS 合规开启流程

1. **确保软件位于标准「应用程序」目录**：务必把 `Clash Verge.app` 拖入 `/Applications` 后再运行，切勿直接从只读 `.dmg` 镜像或下载目录临时启动，否则系统无法为其正确签发与持久化辅助服务权限。
2. **安装或授权核心辅助服务**：进入 Clash Verge Rev「设置 -> 服务模式（如当前版本提供独立服务管理项）」按提示输入一次开机密码完成授权注册；或直接点击开启「TUN 模式」开关，在系统弹出的权限验证框中输入 macOS 管理员密码完成单次内核提权。
3. **检查后台登录项与扩展许可**：打开 macOS「系统设置 -> 通用 -> 登录项与扩展」，确认允许 Clash Verge Rev 关联的后台运行项。**绝对不要执行诸如 `csrutil disable`（关闭系统完整性保护 SIP）或全局禁用 Gatekeeper 的危险操作**，任何正规开源客户端均无需关闭 SIP 即可建立 `utun` 隧道。

### 检查 macOS `utun` 接口与当前 DNS 接管情况

在「终端」中执行以下只读命令，即可一眼确认 TUN 是否已经在系统层真正建立起了虚拟隧道网卡以及接管了 DNS 解析器：

```zsh
# 查看活跃的 utun 隧道接口及其分配的虚拟内网 IP（常见为 198.18.0.1）
ifconfig | grep -A 3 "utun"

# 查看 macOS 当前系统 DNS 解析列表（开启 TUN 后常见接管地址如 198.18.0.2 或 127.0.0.1）
scutil --dns | head -n 35
```

## DNS 深度解析：Fake-IP（198.18.0.0/16）与 Redir-Host 行为对比

开启 TUN 模式后，除了路由拦截，最核心也最容易产生疑问的组件就是 **DNS 解析引擎**。在 Mihomo 内核中，主要存在 **Fake-IP** 与 **Redir-Host** 两种解析模式。很多新手发现开启 TUN 后在命令行里 `ping google.com` 返回了一个奇怪的 `198.18.0.x` 地址，误以为电脑遭到黑客 DNS 劫持，其实这正是 Fake-IP 机制在高速运作。

### 两种 DNS 模式的工作流对比

- **Fake-IP（现代客户端 TUN 默认首选）**：当浏览器或命令行请求解析 `api.openai.com` 时，Mihomo 内置 DNS 根本不等待远端服务器返回真实海外 IP，而是在微秒级瞬间从 IANA 专用于基准测试的保留网段 `198.18.0.0/16`（如 `198.18.0.15`）里分配一个虚假 IP 应答给应用程序，并在内存映射表记下「`198.18.0.15` 对应 `api.openai.com`」。当应用程序向这个假 IP 发送数据包并进入 TUN 网卡后，Mihomo 反查出原始域名，判断命中代理规则，便直接把**原始域名**交给境外节点去远端解析并建连。
  - **优势**：本地零 DNS 等待延迟；彻底规避国内运营商对海外域名的 DNS 抢答污染；绝对杜绝在本地明文查询敏感域名导致的 DNS 泄露。
  - **局限**：部分本地工具或容器网络需要看到真实的公网 IP，且在软件异常崩溃退出时若操作系统短暂缓存着 `198.18.0.x` 结果，会导致网页短暂打不开直至缓存过期。
- **Redir-Host**：当应用程序请求解析域名时，Mihomo 先实际向配置好的上游可信 DNS（如国内 DoH 与境外加密 DNS 分流查询）发起解析拿到真实 IP，再根据该真实 IP 所属地理位置（GeoIP CN）或域名规则决定直连还是转发。
  - **优势**：`nslookup` 和 `ping` 看到的都是真实公网 IP，对企业内网多级域名、SSH 堡垒机、复杂 Docker 容器网桥或部分强制校验真实 IP 的金融安全控件兼容性极好。
  - **局限**：如果上游可信 DNS 响应波动，会导致首包连接出现感知延迟，且规则配置欠佳时更容易引入 DNS 泄露隐患。

### 必须加入 Fake-IP 排除名单（`fake-ip-filter`）的场景

如果您启用了 Fake-IP，以下几类域名一旦拿到 `198.18.0.x` 假地址往往会引发莫名其妙的联网故障，务必确认您的配置文件或全局扩展配置中包含以下排除项：
1. **操作系统联网状态探测域名**：Windows 用来决定任务栏右下角显示「已连接」还是「无 Internet 访问小地球」的 `dns.msftncsi.com` 与 `*.msftconnecttest.com`，以及 Apple 设备的 `captive.apple.com`。如果它们拿到假 IP 且响应慢，Windows 会误判整机断网进而导致微软商店或 Office 登录提示离线。
2. **微信 / QQ 本地快速登录与局域网发现**：例如 `localhost.ptlogin2.qq.com`、`*.lan`、`*.local`、以及标准 NTP 时间同步域名 `ntp.*.com`。
3. **企业内网域名与私有后缀**：如公司内部代码仓库或 OA 后缀 `*.corp.internal`，否则内部域名无法走公司私有 DNS 服务器解析出真实的局域网 IP。

您可以在 Clash Verge Rev 的「设置 -> Clash 设置 -> DNS 设置」中直接核对增强模式与 Fake-IP 过滤列表，或通过 Merge 覆写稳妥追加。

### 自我检验：如何判断当前是否真正发生了 DNS 泄漏？

很多关注隐私安全的用户在开启系统代理或 TUN 模式后，希望亲自验证国内运营商 DNS 是否还偷看了自己访问的海外域名。理解验证逻辑其实很简单：首先，在仅开启普通「系统代理」时，如果某个本地应用（例如命令行工具或某些桌面软件）在把连接发往 `127.0.0.1:7897` 之前自己先向系统默认 DNS 发起了域名解析请求，或者使用不支持远端域名解析的 SOCKS4 协议，就属于本地解析；而在开启「TUN 模式」配合 Mihomo 规则 DNS（或 Fake-IP）时，所有 `53` 端口查询均被内核拦截处理，海外域名由远端节点解析，国内域名则由本地指定的加密 DoH/国内 DNS 解析。要验证配置是否生效，最直观可靠的方法不是轻信陌生测速网站的广告结论，而是直接打开 Clash Verge Rev 的「连接（Connections）」实时监控面板——观察海外域名请求在列表中的网络链路显示：如果它显示的是目标 **完整域名**（如 `www.google.com:443`）而非裸露的 **IP 地址**，就说明域名解析完全交由代理内核与远端处理，没有在客户端外泄。

## 局域网设备、打印机、NAS 与内网服务的绕过（Bypass）规则实战

开启 TUN 模式后最常见的一个真实困扰是：「一打开 TUN，终端和海外 AI 工具全都飞快了，但家里 `192.168.1.100` 的群晖 NAS、局域网共享打印机、或者公司 `10.20.x.x` 内网系统瞬间全部失联」。

产生这一现象的根因通常有两个：第一，部分机场下发的订阅配置没有在 `tun` 字段中声明跳过私有保留 IP 网段，导致 TUN 网卡连发往内网 IP 的数据包也一并拦住；第二，某些订阅未在 `rules` 最顶部放置局域网直连规则，或者规则中带有域名解析触发了远端查询。

### 在全局扩展配置（Merge）中安全添加局域网与 Docker 绕过

在 Clash Verge Rev 的「**订阅 -> 全局扩展配置（Merge）**」中，强烈建议同时配置 **路由表排除（`route-exclude-address`）** 与 **高优先级直连规则（`prepend-rules`）** 双保险：

```yaml
# Clash Verge Rev 全局扩展配置（Merge）片段：保护局域网设备、Docker 网桥与内网服务不被 TUN 劫持
tun:
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 100.64.0.0/10
    - fc00::/7

prepend-rules:
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - DOMAIN-SUFFIX,local,DIRECT
  - DOMAIN-SUFFIX,lan,DIRECT
```

以上网段中，除了经典的 `192.168.0.0/16`、`10.0.0.0/8` 与包含 Docker 默认网桥在内的 `172.16.0.0/12` 之外，还顺带覆盖了 Tailscale 等工具使用的 `100.64.0.0/10` 网段。配置保存后重载订阅，即可在保持终端 TUN 翻墙的同时丝滑访问家中 NAS、打印机及公司私有网段。

### 按进程名称精细放行或强制代理（`PROCESS-NAME` 实用技巧）

在 TUN 模式下，Mihomo 能够精确识别每一个发起请求的本地进程文件名。如果您发现某款国产网游、大型下载器（如迅雷、百度网盘）或视频会议软件（如腾讯会议、Zoom）在 TUN 下因为域名杂乱导致偶发走错代理节点，可以在 Merge 的 `prepend-rules` 顶部追加按进程放行直连规则：

```yaml
# 按本地进程名称直接放行（Windows 需带 .exe 后缀，macOS 写精确二进制进程名）
prepend-rules:
  - PROCESS-NAME,baidunetdisk.exe,DIRECT
  - PROCESS-NAME,WeChat.exe,DIRECT
  - PROCESS-NAME,Zoom.exe,DIRECT
```

这样一来，无论这些软件访问什么冷门 CDN 域名，在流量刚离开进程瞬间就会被直接判定为 `DIRECT` 从物理网卡直连发出，彻底免去消耗高倍率海外流量或游戏掉帧的烦恼。

## 与公司 VPN（AnyConnect / WireGuard / Tailscale）及游戏加速器的共存边界

在实际办公与休闲切换中，许多电脑上同时安装着 **Clash Verge Rev**、公司内网拨号软件（如 Cisco AnyConnect、FortiClient、GlobalProtect、OpenVPN、WireGuard）以及网游加速器。**请牢记一条铁律：任何两个会创建三层虚拟网卡（TUN/TAP）的工具，都不应在同一时刻同时开启接管默认路由。**

### 为什么同时开启会彻底断网？

因为操作系统的默认路由（`0.0.0.0/0`）以及系统主 DNS 服务器地址在同一瞬间只能归属一个最高优先级的虚拟网卡。当公司 VPN 与 Clash TUN 同时强行写入冲突的默认路由时，数据包会出现「被 A 网卡截走转发给 B 网卡，B 网卡又试图经由 A 网卡送出」的死锁循环（Routing Loop），或者公司内网专用 DNS 瞬间被 Fake-IP 替换，结果就是内外网全面瘫痪。

### 合规且稳定的共存工作流

1. **远程办公与公司内网并行场景（最稳妥解法）**：当您需要拨号连接 Cisco AnyConnect 或 GlobalProtect 访问公司内部 OA 与私有 Git 服务器时，**请务必提前关闭 Clash Verge Rev 的「TUN 模式」**。若此时工作依然需要查阅海外开源文档，可在确认符合贵司 IT 安全合规政策的前提下，仅开启轻量级的「系统代理（System Proxy）」，并将公司内网域名全部补充进系统代理绕过名单与 `DIRECT` 规则中，避免动用底层虚拟路由表。
2. **大型联机游戏场景**：准备启动需要挂载专业网游加速器的游戏时，先在 Clash Verge Rev 界面依次关闭「TUN 模式」与「系统代理」并彻底退出客户端，防止游戏反作弊驱动或 NAT 端口穿透机制因为路由多跳变差或被判定异常。
3. **Tailscale 异地组网共存场景**：Tailscale 默认只接管 `100.64.0.0/10` 内部组网段（除非您主动将其作为出口 Exit Node 使用）。只要您在 Clash Verge Rev 的 `tun.route-exclude-address` 中排除了 `100.64.0.0/10`，并在 `fake-ip-filter` 中加入了 `*.ts.net`，两者通常能够平稳并行。

## 模式切换对照决策与异常一键回退方案

为了方便在日常复杂使用环境中迅速做选择，下表汇总了最典型的四种场景应该选用哪种接管模式，以及遇到异常时如何安全回退：

| 使用场景 | 推荐接管方式 | 理由与注意事项 |
|---|---|---|
| 日常浏览网页、看 YouTube/Netflix、网页版 ChatGPT | 仅开启 **系统代理** + **规则模式** | 零权限风险、省电、不干扰网游加速器和局域网打印机 |
| 终端运行 `git` / `npm` / `pip` / `docker` / Cursor / Claude Code | 关闭其它 VPN 后开启 **TUN 模式** + **规则模式** | 彻底解决命令行和 AI 工具子进程不读系统代理的问题 |
| 挂着公司内网 VPN 远程办公 | 关闭 **TUN 模式**（视企业安全政策决定是否开系统代理） | 防止三层虚拟网卡路由打架导致公司内网掉线 |
| 仅需要验证某一两个 CLI 命令是否连通 | 不开 TUN，直接在当前终端窗口 `export https_proxy=...` | 用完即销毁环境变量，零系统改动成本 |

### 开启 TUN 后突然无法上网的一键回退顺序

如果打开 TUN 开关后发现全网打不开，请严格按以下 4 步从低影响向高影响依次回退：
1. 在 Clash Verge Rev 主页 **先关闭「TUN 模式」开关**，等待 2 秒让内核注销虚拟网卡并还原默认路由，观察浏览器切回「系统代理」或直连是否立刻恢复。
2. 若仍无法访问，继续关闭「系统代理」开关，随后从托盘右键彻底退出 Clash Verge Rev。
3. 检查网络适配器设置确认没有残余的 `198.18.0.2` 或 `127.0.0.1` 手动 DNS 留在网卡属性上；Windows 可运行 `ipconfig /flushdns`，macOS 可运行 `sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder` 清理残留 Fake-IP 缓存。
4. 如软件崩溃导致网络彻底锁死，请直接参照 [备份升级与卸载恢复完整教程](/guides/backup-upgrade-uninstall-recovery/) 中的全平台命令一键恢复。

### 笔记本合盖休眠与切换 Wi-Fi 后的 TUN 自动恢复技巧

笔记本电脑在办公室、家中和咖啡馆之间频繁合盖休眠或切换无线网络时，物理网卡的默认网关 IP（例如从 `192.168.1.1` 变为 `10.10.0.1`）发生改变，极少数情况下旧的 TUN 虚拟路由绑定会保留上一次网络的过期网关，导致唤醒电脑后虽然界面显示 TUN 依然处于开启状态，但全网网页都在无限转圈。遇到合盖唤醒后短暂断网时，不必重启电脑，也不必急着重装软件——只需将首页「TUN 模式」开关快速 **关闭 2 秒后再重新打开**，即可触发 Mihomo 内核重新读取新网络接口的网关并重建纯净路由表，耗时不到三秒钟即可恢复畅通。

### 为什么开了 TUN 后，部分银行安全控件或网游反作弊依然提示异常？

需要客观看待的是，TUN 模式虽然能接管几乎全部三层网络流量，但并非在所有软件上都适合长期开启。例如部分国内网上银行安全插件、大型端游反作弊驱动（如内核级防作弊校验）或企业准入控制终端，会主动扫描系统里是否存在非硬件厂商的虚拟网卡或非常规默认路由表，一旦检测到 `Wintun` 或 `utun` 存在便主动拒绝进入安全支付或游戏大厅；此外，部分对网络抖动极度敏感的低延迟金融交易客户端在走系统代理或 TUN 后也可能因多一跳转发而发生会话中断。面对此类特定应用，最稳妥的做法是日常仅保持「系统代理」或直连模式，需要访问海外开发文档或终端拉取代码时再按需开启 TUN，用完随手切换即可。

## 常见问题解答

### 开启系统代理是否就等于开启 TUN？
不是。系统代理只是向操作系统写入 HTTP/SOCKS 本地代理地址（如 `127.0.0.1:7897`），依赖软件主动遵守设置；TUN 则是创建网络层虚拟网卡直接拦截三层 IP 流量，接管范围、权限要求和工作原理完全不同。

### 为什么我已经打开系统代理了，在终端里运行 `curl` 或 `git clone` 还是超时？
因为 macOS、Linux 以及绝大多数 Windows 命令行工具（`git`、`curl`、`npm`、`cargo` 等）默认并不会主动读取图形界面的系统代理设定。解决方式是按照本教程安装权限并开启「TUN 模式」，或在当前终端会话中手动设置 `http_proxy` 与 `https_proxy` 环境变量。

### Windows 上开启 TUN 一定要安装「服务模式（Service Mode）」吗？
是的，这是官方最推荐且最安全的做法。如果不安装服务模式，直接以普通用户权限启动 Clash Verge Rev 会因权限不足无法创建 Wintun 虚拟网卡；虽然右键「以管理员身份运行」也能临时启动，但从安全性和开机自启便利性考虑，通过服务模式进行最小权限托管远比永久用管理员运行 GUI 应用更稳妥。

### 开启 TUN 后 `ping` 任何海外域名都显示 `198.18.0.x`，这是正常的吗？
完全正常。这说明您的 Mihomo 内核启用了 **Fake-IP** DNS 解析机制，内核故意用 `198.18.0.0/16` 保留网段里的虚拟地址快速应答本地程序，再在流量进入 TUN 网卡后将真实域名转交远端节点解析。如果您更习惯看到真实公网 IP 或需与特定容器网络联调，可在 DNS 设置中切换为 `Redir-Host` 模式。

### 为什么一开启 TUN 模式，Windows 任务栏右下角的网络图标就显示「无 Internet 访问」小地球？
这是因为 Windows 系统自带的连通性检测服务（NCSI）会定时访问 `dns.msftncsi.com` 等微软探测域名。如果这些域名被 Fake-IP 拦截或走海外节点延迟过高，系统会误判为断网（即便浏览器实际能正常上网）。在配置的 `fake-ip-filter` 中加入 `*.msftncsi.com` 与 `*.msftconnecttest.com` 直连即可消除该误报。

### 为什么开了 TUN 模式后，局域网里的 NAS 或打印机突然连不上了？
这是因为配置中缺少局域网私有 IP 网段的路由排除，导致发往 `192.168.x.x` 或 `10.x.x.x` 的流量被强行送进了 TUN 虚拟网卡。在覆写配置的 `tun.route-exclude-address` 中加入 `192.168.0.0/16` 与 `10.0.0.0/8`，并在分流规则顶部补充 `DIRECT` 规则即可恢复局域网访问。

### 在 macOS 上开启 TUN 需要去恢复模式关闭 SIP 吗？
完全不需要。正规从官方 GitHub Releases 核验下载的 Clash Verge Rev 仅需在输入开机密码授予辅助服务或网络扩展权限后，即可正常创建 `utun` 虚拟网卡。任何要求您关闭系统完整性保护（SIP）或全局禁用 Gatekeeper 的网络教程都应警惕。

### 开着 TUN 模式看国内视频或者下百度网盘会浪费机场流量吗？
在 **规则模式（Rule）** 下，主流国内视频网站、网盘和银行均会命中 `CN` 与 `DIRECT` 规则直接走您本地宽带，不消耗机场流量；但如果您误切到了 **全局模式（Global）**，或者某款冷门国内软件采用了不在规则列表里的新域名/IP，它的流量就会全部绕道海外节点并扣减套餐流量。因此日常使用务必确认顶部模式处于「规则（Rule）」，必要时可按 `PROCESS-NAME` 显式放行下载器进程。

### 打开 TUN 模式导致完全断网且软件卡死退出不掉怎么办？
可先打开任务管理器（Windows）或活动监视器（macOS）结束 `Clash Verge` 与 `mihomo` 进程，随后检查并清除系统网络设置中的手动代理与异常 DNS 缓存（Fake-IP 残留）。若服务模式仍占用网卡，可参照 [备份升级与卸载恢复教程](/guides/backup-upgrade-uninstall-recovery/) 中的命令行逐条复位网络。
