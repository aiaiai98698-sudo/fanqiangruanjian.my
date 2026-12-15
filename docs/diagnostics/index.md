---
title: "网络软件故障诊断中心（16 类常见异常与交互排查）"
shortTitle: "故障排查"
description: "交互式网络代理软件故障检查流程：涵盖无法安装、启动闪退、订阅导入失败、节点超时、TUN 权限冲突、DNS 异常与退出后断网恢复，低风险优先，不盲目关闭防火墙。"
schemaType: WebApplication
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 网络软件故障诊断中心（交互排查与恢复手册）

<div class="ss-answer-box">
<strong>诊断定位（Answer-First）：</strong>遇到客户端连不上或更新失败时，<strong>超过 70% 的情况源于本地时间误差、旧代理未关闭导致的更新回环、架构版本不匹配或系统 VPN 槽位冲突</strong>，并不需要第一时间更换或重买机场。请先使用下方交互式排查流程定位原因。
</div>

<DiagnosticFlow />

> **交互工具与隐私声明：** 上方交互式诊断流程为纯前端静态向导，仅根据您手动勾选的症状、操作系统与客户端名称输出对应的排查清单。本工具 **不会读取本机磁盘文件、不会探测本地端口或网络接口、也不会执行任何本机命令或上传配置日志** 。所有实际网络排查均需由您在知情且已备份的前提下手动执行。

## 低风险优先排障原则与安全操作边界

网络代理客户端涉及操作系统代理配置、本地环回端口监听、虚拟网卡驱动（TUN / TAP）以及系统级 DNS 解析链条。如果在未定位根因前盲目卸载重装、关闭系统防火墙或执行来源不明的一键脚本，往往会把原本单一的配置错误演变为系统网络栈损坏甚至引入安全风险。因此，本诊断中心所有分册均严格遵循 **由低风险到高风险、先只读观测后受控修改、修改前先确认回滚路径** 的四层排障模型。

| 排障层级 | 操作性质 | 典型动作示例 | 风险等级 | 失败后回滚成本 |
|---|---|---|---|---|
| 第一层：只读状态核对 | 仅观察不写入 | 核对系统时钟、查看客户端日志、检查机场套餐余量、执行 `netstat` 或 `lsof` 查看端口 | 极低（只读） | 零成本，无需还原 |
| 第二层：应用内状态切换 | 仅影响当前软件 | 关闭旧代理开关再拉取订阅、在规则与全局模式间切换、校验 YAML / JSON 语法 | 低（局部） | 重新导入备份配置即可 |
| 第三层：系统网络参数恢复 | 调整操作系统网络项 | 清除残留系统代理 `127.0.0.1:7890` 、将网卡 DNS 恢复为自动获取（DHCP）、重启浏览器 | 中（全局网络） | 可通过系统设置或命令行一键复位 |
| 第四层：虚拟网卡与服务权限 | 涉及内核扩展或系统服务 | 安装或重装 Windows 服务模式、在 macOS 系统设置中授权单个网络扩展、处理路由器 `nftables` | 中高（特权级） | 需先关闭 TUN 并卸载对应服务或恢复路由器备份 |

### 必须严守的五条安全红线

1. **绝不全局关闭系统防火墙、macOS SIP 或 Gatekeeper：** 无论是 Windows Defender 防火墙、macOS 系统完整性保护（SIP）还是公证校验机制（Gatekeeper），都是防止恶意进程横向移动与内核篡改的核心防线。开源客户端所需的服务权限或放行均可通过单应用最小化授权完成，任何要求您运行 `spctl --master-disable` 或彻底关闭防火墙的教程都应直接跳过。
2. **绝不运行来历不明的远程管道脚本：** 切勿在终端中直接复制并执行未经审计的 `curl ... | sh` 或 `irm ... | iex` 一键修复脚本。所有诊断命令都应是您能看懂的原生系统命令（如 `Get-FileHash` 、 `shasum` 、 `scutil` 、 `networksetup` ），且在执行前明确知道每条参数的作用。
3. **绝不将真实订阅链接粘贴到公开在线转换站：** 机场订阅 URL 内嵌了您的个人账户令牌（Token）或认证密钥。将真实订阅发给第三方公共转换网页，相当于把自己的订阅凭据直接提交给陌生服务器，可能导致流量被盗刷或订阅被封禁。
4. **绝不在非官方镜像站下载“破解版”或使用共享 Apple ID：** 第三方篡改安装包常被植入剪贴板劫持木马或代理后门；在 iOS 设备登录他人共享 Apple ID 则可能导致设备被远程锁定。所有软件应仅从官方 GitHub Releases、项目官网或本人合规账号所在的 App Store 商店页获取。
5. **修改任何路由或 DNS 前先记录基线：** 在动手更改 Windows 注册表代理、macOS 网络服务顺序、Linux `resolvectl` 或 OpenWrt 防火墙规则之前，先截图或导出当前工作配置，确保出现异常时能在三分钟内回到原点。

## 16 类常见网络软件异常症状分诊矩阵

在实际使用中，用户遇到的报错提示虽然千差万别，但底层都可以归纳为安装启动、订阅拉取、隧道接管、应用分流与退出恢复五个生命周期阶段。下表汇总了 **16 类高频异常症状** ，您可以先按表中的“第一眼判断”快速定界，再跳转至对应的专项深度排查手册。

| 编号 | 典型异常现象（用户视角） | 所属故障大类 | 首要排查方向（低风险优先） | 适用平台 | 对应专项排查手册 |
|---|---|---|---|---|---|
| 01 | 双击安装包提示“无法在此电脑上运行”或安装即失败 | 软件无法安装或架构错误 | 核对 x64 与 ARM64 架构、Windows 最低系统版本要求 | Windows / Linux | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| 02 | Android 安装 APK 提示“解析软件包时出现问题”或冲突 | 软件无法安装或架构错误 | 核对 `arm64-v8a` 架构、下载是否半截损坏、旧版签名不一致 | Android | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| 03 | macOS 提示“已损坏无法打开”或“无法验证开发者” | 软件无法安装或架构错误 | 区分 Apple Silicon 与 Intel 安装包，检查安全放行边界，不关 SIP | macOS | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| 04 | 客户端启动后白屏、无响应或秒退 | 软件无法启动或闪退 | 检查 Windows WebView2 运行时是否缺失、Linux `libfuse2` 依赖 | Windows / Linux | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| 05 | 提示端口 `7890` / `7897` / `10808` 已被占用导致内核起不来 | 软件无法启动或闪退 | 用 `netstat -ano` 或 `lsof -i` 定位残留内核进程或冲突软件 | Windows / macOS / Linux | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| 06 | 更新订阅一直转圈，最终报错 Timeout 或无法连接远程服务器 | 订阅导入失败或格式不兼容 | 检查是否因旧代理未关闭形成本地回环，先关代理再拉取 | 全平台 | [订阅导入更新失败排查](/diagnostics/subscription-import-update-errors/) |
| 07 | 导入订阅提示 Invalid Config、YAML syntax error 或节点数为 0 | 订阅导入失败或格式不兼容 | 核对 Clash YAML / Base64 / sing-box JSON 格式匹配，排查全角标点 | 全平台 | [订阅导入更新失败排查](/diagnostics/subscription-import-update-errors/) |
| 08 | 更新订阅返回 HTTP 403 / 404 / 502 或证书校验报错 | 订阅导入失败或格式不兼容 | 核对本地系统时间、机场链接是否重置、是否被浏览器或接口拦截 | 全平台 | [订阅导入更新失败排查](/diagnostics/subscription-import-update-errors/) |
| 09 | 节点列表正常导入，但真连接测速全部 Timeout 或 `-1ms` | 节点超时或无法联网 | 检查本机时间误差是否超过 90 秒、套餐有效期、多 VPN 抢占 | 全平台 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| 10 | 开启 TUN 模式失败、提示服务未安装或权限不足 | TUN 异常或权限受阻 | Windows 安装 Service Mode 服务，macOS 授权对应网络扩展 | Windows / macOS | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| 11 | 手机端刚连上代理几秒后自动断开，或无法同时开广告拦截 | TUN 异常或权限受阻 | Android / iOS 系统同一时间仅允许一个 VPN 槽位，关闭冲突工具 | Android / iOS | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| 12 | 浏览器能翻墙，但终端 `curl` / `git` / 桌面客户端依然直连或报错 | 部分应用或 DNS 异常 | 系统代理不覆盖所有 CLI 工具，需开启 TUN 或设置终端代理变量 | Windows / macOS / Linux | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| 13 | 连上后 YouTube 正常，但 ChatGPT / Gemini 提示不可用或地区受限 | 部分应用或 DNS 异常 | 区分 DNS 泄漏、规则误判直连与落地节点 IP 风控，切换区域测试 | 全平台 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| 14 | 开启代理后国内网银、公司 OA 或局域网 NAS（ `198.18.x.x` 等）失联 | 部分应用或 DNS 异常 | 排查全局模式误开或 Fake-IP `198.18.0.0/16` 与内网网段冲突 | 全平台 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| 15 | 强制结束客户端或直接卸载后，所有浏览器彻底断网（提示代理拒绝连接） | 退出后无法正常上网 | 系统手动代理仍残留 `127.0.0.1:7890` 等地址，需关闭开关并复位 | Windows / macOS / Linux | [退出后断网恢复手册](/diagnostics/post-exit-network-recovery/) |
| 16 | 退出软件后国内域名全部解析失败，或系统网卡 DNS 仍停留在 `198.18.0.2` | 退出后无法正常上网 | 清除网卡残留静态 DNS，恢复为自动获取（DHCP）并刷新 DNS 缓存 | Windows / macOS / Linux | [退出后断网恢复手册](/diagnostics/post-exit-network-recovery/) |

### 跨设备与跨网络隔离对照法（三分钟定界软硬件与运营商）

在把时间耗费在反复重装客户端或修改复杂 YAML 规则之前，先执行 **“网络环境替换 + 设备替换”** 的双维度隔离测试，可以在三分钟内把故障范围缩小一半以上：

1. **同一台设备切换物理网络（如家用宽带换手机 5G 热点）：** 如果连上手机热点后原本超时的节点立刻恢复正常，说明客户端软件、订阅配置与本机系统完全健康，故障 100% 来自原 Wi-Fi 所在的校园网、企业防火墙（例如拦截 UDP 或屏蔽特定端口）或本地宽带运营商 DNS 污染。
2. **同一物理网络切换另一台设备（如电脑断连但同一 Wi-Fi 下的手机正常）：** 说明机场节点线路与当前 Wi-Fi 网络均通畅，问题严格局限在故障电脑本机的系统时间、服务模式权限、杀毒软件拦截、端口占用或残留代理配置中。
3. **同一设备关闭所有代理直连本地网站（如访问国内政务、高校或常用门户）：** 如果关闭代理后连直连网站都打不开，切勿再调试机场节点，而应立刻跳转至[退出后断网恢复手册](/diagnostics/post-exit-network-recovery/)先修复基础网络栈与残留 DNS。

### 排障优先级决策树（按平均耗时与命中率排序）

| 排障顺序 | 检查问题 | 预计耗时 | 若发现异常的直接处理 | 若核对正常则进入下一步 |
|---|---|---|---|---|
| 第 1 步 | 本机日期、时间与时区是否自动同步且误差小于 60 秒 | 15 秒 | 打开系统自动同步时间与时区 | 进入第 2 步 |
| 第 2 步 | 是否同时运行了第二个 VPN、广告拦截或网游加速器 | 20 秒 | 仅保留单一代理客户端，彻底退出其余工具 | 进入第 3 步 |
| 第 3 步 | 订阅能否正常刷新且节点数大于 0、套餐流量与有效期正常 | 45 秒 | 关闭旧系统代理避免回环，核对格式后重拉订阅 | 进入第 4 步 |
| 第 4 步 | 打开客户端内核日志，定位 `timeout` / `bind` / `x509` 关键词 | 60 秒 | 按日志报错模块对症清理端口或授权服务模式 | 进入第 5 步 |
| 第 5 步 | 交叉测试系统代理 vs TUN 模式、TCP 协议 vs UDP/QUIC 协议 | 90 秒 | 针对受限 Wi-Fi 换用 TCP 节点或补充内网绕过规则 | 查看对应专项排查手册 |

## 专项故障深度排查文档

如果您已经通过上方交互流程或 16 类分诊矩阵锁定了大致方向，请直接进入对应的深度工程排查手册，按步骤复制只读检查命令并完成修复与回滚：

| 专项排查手册 | 核心覆盖问题 | 包含的实操命令与修复方案 | 详细指南 |
|---|---|---|---|
| 安装与启动失败排查 | CPU 架构错配、WebView2 缺失、APK 解析失败、macOS 单应用安全放行、Linux `libfuse2` 与端口占用 | `Get-FileHash` 、 `shasum -a 256` 、 `netstat -ano` 、 `lsof -i` 、 `uname -m` | [查看安装与启动排查](/diagnostics/install-and-launch-failures/) |
| 订阅导入更新失败排查 | 更新回环超时、YAML/Base64/JSON 格式错配、不可见空格与全角字符、时钟偏移、HTTP 403/404/502 | 订阅格式指纹识别表、只读 `curl -I` 状态码诊断、本地离线转换安全边界 | [查看订阅导入排查](/diagnostics/subscription-import-update-errors/) |
| TUN 与系统代理冲突排查 | Windows Wintun 服务模式、macOS `utun` 扩展冲突、移动端单 VPN 槽位互斥、Fake-IP 网段重叠、UDP 阻断 | `sc query` 、 `ifconfig` 、 `route` 、终端代理环境变量隔离、企业内网绕过规则 | [查看 TUN 与冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| DNS 与部分应用异常排查 | 浏览器可用但应用失效、Fake-IP 缓存污染、AI 工具与流媒体节点风控区分、国内网站变慢 | 系统 DNS 缓存刷新、直连规则校验、分流模式对照 | [查看 DNS 与应用排查](/diagnostics/dns-and-partial-app-failures/) |
| 退出后断网恢复手册 | 强杀进程或卸载后注册表 `Internet Settings` / WinHTTP / macOS `networksetup` / Linux `gsettings` 代理残留与 DNS 残留 | 一键复制 PowerShell、 `netsh` 、 `networksetup` 、 `scutil --dns` 、 `nmcli` / `resolvectl` 恢复脚本 | [查看退出断网恢复](/diagnostics/post-exit-network-recovery/) |
| 辅助工具与官方核验 | 本地订阅格式兼容性核对、客户端官方仓库与版本核验、常见误区防踩坑 | [本地配置兼容性工具](/compatibility/) · [官方客户端来源核验](/download/) | [前往兼容性工具](/compatibility/) |

## 三大核心（Mihomo / sing-box / Xray）日志读取与关键词定位

在排除软件本身无法打开之后，绝大多数“连不上但不知道卡在哪一步”的疑难杂症，答案都直接写在内核运行日志中。现代主流客户端本质上是将三大网络内核（Mihomo / sing-box / Xray-core）封装在图形界面之下，学会识别这三类内核的关键日志特征，能把盲猜时间缩短到一分钟以内。

### 主流客户端对应的日志查看入口与存储位置

| 客户端名称 | 底层核心 | 图形界面日志入口 | 常见本地日志目录定位方式（相对路径概念） |
|---|---|---|---|
| Clash Verge Rev（ `v2.5.10` ） | Mihomo | 左侧导航「日志」页（可切换 `info` / `debug` ） | 应用界面「设置 -> 打开配置目录 -> `logs` 子目录」 |
| Mihomo Party / Clash Party（ `v2.0.5` ） | Mihomo | 侧边栏「日志」与「连接」实时流 | 界面内「打开日志目录」按钮直接跳转 |
| Clash Nyanpasu（ `v2.0.1` ） | Mihomo / Clash Rust | 「日志」面板（支持按关键词过滤） | 「设置 -> 路径设置 -> 日志文件夹」 |
| FlClash（ `v0.9.5` ） | Mihomo | 「工具 -> 日志」实时滚动窗口 | 应用数据目录下的日志导出功能 |
| v2rayN（ `7.25.6` ） | Xray-core / sing-box / Mihomo | 主界面底部「信息」输出框与「日志」菜单 | 程序根目录 `guiLogs` 与 `bin` 运行临时目录 |
| Hiddify（ `v5.9.15` ） | sing-box | 左侧「日志」页面（需手动开启日志级别） | 应用设置中的「导出日志」文件 |
| Karing（ `v1.2.28.3100` ） | sing-box | 「设置 -> 日志」查看或导出 | 支持界面内脱敏分享或导出 `.log` 文本 |
| OpenClash（ `v0.48.002` ） | Mihomo | LuCI 后台「运行日志」选项卡 | `/tmp/openclash.log` （仅存放在内存临时目录） |
| PassWall2（ `26.12.1-1` ） | sing-box / Xray-core | LuCI 后台「日志」页面 | `/tmp/log/passwall2.log` |

### 常见内核报错原文与工程释义对照表

查看日志时不要只盯着最后一行的红色报错，而要重点看 **日志级别（level）、触发模块（DNS / Inbound / Outbound）以及具体错误字符串** 。

| 内核日志典型报错原文（关键词） | 常见内核来源 | 真实含义解释 | 建议首选处理动作 |
|---|---|---|---|
| `bind: address already in use` 或 `Only one usage of each socket address` | Mihomo / sing-box / Xray | 本地监听端口（如 `7890` 、 `7897` 、 `10808` 或 `53` ）已被其他软件或旧内核进程占用 | 排查冲突进程或修改当前客户端混合端口 |
| `x509: certificate has expired or is not yet valid` | Mihomo / sing-box / Xray | 本机系统时间偏差过大，或远端服务器证书已过期 / 遭到中间网络拦截 | 首先开启系统自动同步时间，确认误差在 60 秒以内 |
| `i/o timeout` 或 `context deadline exceeded` | Mihomo / sing-box | 握手包发出后在超时阈值内未收到对端回包；常见于节点离线、校园网阻断 UDP 或本地时间偏差 | 换用 TCP 节点对照测试，核对机场线路通知与时间同步 |
| `dial tcp 127.0.0.1:xxxx: connect: connection refused` | 系统浏览器 / 客户端 | 本地代理端口没有处于监听状态，常见于内核启动失败或软件退出后系统代理未关闭 | 检查内核是否运行，或按退网恢复流程关闭系统代理 |
| `rejected` 或 `VMessAEAD` / `invalid user` | Xray-core / Mihomo | 节点 UUID、密码或加密方式与服务端不一致，或本地时间与服务端相差超过 90 秒 | 校准系统时间后重新更新订阅获取最新节点参数 |
| `yaml: line xx: did not find expected key` | Mihomo | 订阅下载内容不是合法 YAML（例如机场返回了 HTML 登录页或提示信息） | 用文本编辑器查看下载的配置文件前 10 行是否为网页代码 |
| `TUN interface creation failed` / `operation not permitted` | Mihomo / sing-box | 当前进程权限不足以创建系统虚拟网卡，或与其他 VPN 虚拟网卡产生冲突 | Windows 安装服务模式，macOS 授权网络扩展，移动端关闭其他 VPN |
| `lookup xxx: no such host` / `DNS resolve failed` | Mihomo / sing-box / Xray | 上游 DNS 解析失败或 DoH/DoT 地址在当前网络环境不可达 | 切换基础直连 DNS 测试，检查是否存在本地断网或回环 DNS 配置 |

### 寻求社区或工单协助前的日志脱敏规范

如果您需要将日志截图或文本发送给机场工单或开源社区 Issue，务必先做好以下三项脱敏处理：
1. **删除或打码节点域名与服务器 IP：** 日志中经常出现 `dial tcp [节点IP]:[端口]` ，公开贴出可能暴露您使用的服务器信息。
2. **绝不附带订阅链接（含 `token=` 或 `sub=` 参数）：** 订阅日志里偶尔会打印完整拉取 URL，发送前必须将查询参数替换为 `***` 。
3. **隐藏个人内网特征域名：** 如公司内网域名前缀、家庭 NAS DDNS 域名等，避免泄露隐私拓扑。

## 只读命令行自检清单（不改动系统安全策略）

当图形界面提示语过于模糊时，打开系统自带终端运行以下 **纯只读诊断命令** ，可以在不修改任何系统设置、不关闭任何安全模块的前提下，把本机时间、代理状态、监听端口与虚拟网卡状态一次性核对清楚。

### Windows 10 / 11（PowerShell 只读排查命令）

```powershell
# 1. 核对本机系统时间与时区（排除超过 60-90 秒的时间漂移）
Get-Date
w32tm /query /status

# 2. 核对当前用户注册表中系统代理开关与地址是否残留
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" | Select-Object ProxyEnable, ProxyServer, AutoConfigURL

# 3. 核对 WinHTTP 底层代理状态（排查终端或系统更新组件走错代理）
netsh winhttp show proxy

# 4. 核对常见代理端口 7890 / 7897 / 10808 是否被进程占用
netstat -ano | Select-String "7890|7897|10808"

# 5. 根据上方查到的 PID（最后一列数字）确认对应程序名称（请将 <PID> 替换为实际数字）
Get-Process -Id <PID>

# 6. 检查当前活跃网卡与 DNS 服务器是否残留 127.0.0.1 或 198.18.0.2
Get-DnsClientServerAddress -AddressFamily IPv4
```

### macOS（终端 zsh 只读排查命令）

```bash
# 1. 查看 CPU 架构（arm64 为 Apple Silicon，x86_64 为 Intel）与系统版本
uname -m
sw_vers

# 2. 查看本机当前时间与系统时区
date
systemsetup -getusingnetworktime 2>/dev/null || sntp -d time.apple.com 2>/dev/null | head -n 5

# 3. 核对当前 Wi-Fi 接口（如名称不同可先执行 networksetup -listallnetworkservices）代理状态
networksetup -listallnetworkservices
networksetup -getwebproxy "Wi-Fi"
networksetup -getsecurewebproxy "Wi-Fi"
networksetup -getsocksfirewallproxy "Wi-Fi"

# 4. 核对本地端口占用情况（查看 7890 / 7897 / 10808 属于哪个进程）
lsof -nP -iTCP:7890,7897,10808 -sTCP:LISTEN

# 5. 核对系统 DNS 解析器列表与当前虚拟网卡 utun 接口
scutil --dns | head -n 45
ifconfig | grep -E "^utun|inet "
```

### Linux 桌面与无桌面服务器（只读排查命令）

```bash
# 1. 查看系统架构与发行版（x86_64 对应 amd64，aarch64 对应 arm64）
uname -a

# 2. 检查系统时间同步状态
timedatectl status

# 3. 检查常见本地端口占用（ss 或 lsof 二选一）
ss -tlpn | grep -E "7890|7897|10808|2017"

# 4. 检查环境变量中是否残留或缺失终端代理设置
env | grep -iE "http_proxy|https_proxy|all_proxy|no_proxy"

# 5. 检查 systemd-resolved 当前接管的 DNS 与活跃 tun 接口
resolvectl status 2>/dev/null | head -n 35
ip addr show | grep -E "tun|Meta|singbox"
```

### OpenWrt 路由器（SSH 只读排查命令）

```sh
# 1. 核对路由器 CPU 架构与 OpenWrt 固件版本（例如判断 Nikki 是否满足 24.10+）
cat /etc/openwrt_release
opkg print-architecture

# 2. 核对固件底层是 firewall3 (iptables) 还是 firewall4 (nftables)
which fw4 fw3 nft iptables

# 3. 查看核心服务日志末尾 50 行（以 OpenClash 或系统日志为例）
logread | tail -n 50
df -h /overlay
```

### 如何分辨命令行只读检查输出中的“正常状态”与“异常信号”

执行上方的 PowerShell 或 macOS/Linux 只读命令后，很多用户不知道如何解读返回文本。以下对照表列出了最关键的判别依据：

| 检查项目 | 健康的基线输出特征 | 代表存在故障的异常输出特征 | 建议后续动作 |
|---|---|---|---|
| Windows `ProxyEnable` | `ProxyEnable : 0` （未开代理时）或等于当前软件开关状态 | 客户端已关闭但仍显示 `ProxyEnable : 1` 且 `ProxyServer : 127.0.0.1:7890` | 执行退网恢复流程复位注册表 |
| macOS `networksetup -getwebproxy` | 客户端关闭时显示 `Enabled: No` | 客户端已退出仍显示 `Enabled: Yes` 、 `Server: 127.0.0.1` | 使用 `networksetup -setwebproxystate` 关闭残留开关 |
| Windows/macOS 端口占用 | 未开代理时 `7890` / `7897` / `10808` 没有任何 `LISTEN` 记录 | 客户端未启动却有 `mihomo` / `xray` 残留 PID 占着端口 | 结束残留僵尸内核进程或更换新客户端混合端口 |
| 系统网卡 DNS 服务器 | 指向路由器网关（如 `192.168.1.1` ）或常规运营商/公共 DNS | 代理已关闭但仍显示 `127.0.0.1` 或 `198.18.0.2` | 将网卡 DNS 恢复为自动获取（DHCP）并刷新缓存 |
| 系统时钟同步状态 | `timedatectl` 显示 `System clock synchronized: yes` | 本地时间明显偏离标准时间超过 60 秒，或 NTP 服务未启用 | 开启自动设置时间与时区并立即同步 |

## 常见客户端与内核故障高频触发点对照

不同客户端的架构设计与封装方式差异很大。下表结合本站核验的官方项目资料，整理出主流客户端最容易触发的特定故障点，排查时可以做到有的放矢。

| 客户端名称 | 核验版本（截至 `2026-12-14` ） | 底层核心 | 特定平台高频故障触发点 | 对应核验建议 |
|---|---|---|---|---|
| Clash Verge Rev | `v2.5.10` | Mihomo | Windows 缺少 WebView2 导致白屏；开启 TUN 未安装服务模式 | 补装微软 WebView2 运行时；在设置中安装并启动 Service Mode |
| v2rayN | `7.25.6` | Xray-core / sing-box / Mihomo | 混用 Clash YAML 订阅与 Base64 订阅；升级后未连带下载核心二进制文件 | 核对核心下载完整性；Clash 订阅请切回支持 YAML 的客户端或核对转换结果 |
| FlClash | `v0.9.5` | Mihomo | 项目仓库曾从旧开发者迁移至 `concord-net/FlClash` ，旧版来源容易失效 | 核对最新官方 Releases 发布页，切勿混装不同签名的旧版包 |
| Clash Nyanpasu | `v2.0.1` | Mihomo / Clash Rust | 跨客户端直接复制覆盖整个配置目录导致内核参数不兼容 | 仅迁移订阅链接与必要规则，内核配置按新版本重置 |
| Mihomo Party（Clash Party） | `v2.0.5` | Mihomo | 项目更名后旧教程中的配置路径或覆写脚本字段变化 | 更新前备份配置目录，按新仓库说明核对覆写脚本语法 |
| Hiddify | `v5.9.15` | sing-box | 自动选择节点策略触发高频探测，部分机场拦截特定 User-Agent | 核对机场是否允许第三方客户端直接拉取，尝试切换节点探测间隔 |
| Karing / Clash Mi | `v1.2.28.3100` / `v1.0.34.2003` | sing-box / Mihomo | 容易把两款同属 KaringX 项目的软件混用配置文件，导致解析差异 | 明确 Karing 偏向 sing-box 多订阅规则，Clash Mi 偏向轻量化 Mihomo YAML |
| v2rayNG | `2.3.15` | Xray-core | Android 机型下载到 `armeabi-v7a` 或 `universal` 冲突导致安装或闪退；与后台其他 VPN 互斥 | 现代手机优先选 `arm64-v8a` ；关闭广告拦截 VPN 或游戏加速器后再启动 |
| Clash Meta for Android | `v2.11.38` | Mihomo | 与已停更的旧版 Clash for Android 包名及签名不同，无法直接覆盖升级 | 先导出订阅链接，卸载旧版后再安装官方 `com.github.metacubex.clash.meta` |
| NekoBox for Android | `1.4.2` | sing-box | 原仓库已于 `2026-11-21` 归档，且原资料提示同名商店版本存在第三方接管风险 | 不宜再作为新部署首选，建议保留配置后平稳迁移至活跃维护客户端 |
| v2rayA | `v2.5.17` | Xray-core / v2ray-core | Linux 无桌面环境下 `2017` Web 管理端口未放行，或透明代理与宿主防火墙规则冲突 | 核对 `systemctl status v2raya` 状态，明确内网访问控制边界 |
| Shadowrocket / Stash / Quantumult X / Surge 5 | 以 App Store 商店页为准 | 自研 / 兼容核心 | iOS 系统同时只允许激活一个 VPN 扩展；多款代理工具切换时易出现配置抢占 | 确认只开启一个软件的 VPN 开关；避免用非本人的共享账号下载更新 |
| OpenClash / PassWall2 / Nikki | `v0.48.002` / `26.12.1-1` / `v1.27.0` | Mihomo / sing-box / Xray | OpenWrt 固件分支、内核版本与 `nftables` / `iptables` 依赖缺失导致能装不能用 | 如 Nikki 明确要求 OpenWrt 24.10+、内核 5.13+ 与 `firewall4` ，装前先查架构与空间 |

### 路由器（OpenWrt）与桌面/移动端排障的本质差异

许多用户在电脑和手机上习惯了图形界面“点一下开关就能连”，但在部署 OpenWrt 软路由插件（如 OpenClash `v0.48.002` 、PassWall2 `26.12.1-1` 、Nikki `v1.27.0` 或 HomeProxy）时，如果沿用桌面端思维去排查，往往会陷入“插件装上了却全屋断网”的困境。路由器环境有四项必须单独核对的硬性边界：

| 检查维度 | 桌面 / 移动端特点 | OpenWrt 路由器特点 | 路由器高频故障原因 |
|---|---|---|---|
| 防火墙底座 | 使用操作系统内置接口（Wintun / NetworkExtension / VpnService） | 依赖 Linux 内核的 `firewall3 (iptables)` 或 `firewall4 (nftables)` | 混装不兼容固件底座的插件，例如 Nikki `v1.27.0` 明确要求 OpenWrt 24.10+、内核 5.13+ 与 `firewall4` |
| 存储空间容量 | 电脑手机通常有数十 GB 空间 | 硬路由闪存 `/overlay` 可能仅剩几 MB 到几十 MB | 解压 Mihomo / sing-box 二进制与 GeoIP 数据库时空间写满，导致配置文件写入零字节并无限重启 |
| DNS 接管链条 | 仅影响本机单个设备 | 作为整个局域网的 DHCP 与 DNS 上游（ `dnsmasq` 53 端口） | 透明代理与 `dnsmasq` 端口转发死循环，导致全屋设备既打不开外网也打不开国内网站 |
| 恢复与回滚门槛 | 关闭开关即可恢复本机网络 | 误改 LAN 口或防火墙规则可能导致无法进入 LuCI 管理后台 | 调试新插件或升级前未备份 `/etc/config/` 配置文件，出故障后只能接网线重置 |

### 常见机场与客户端配套排障边界（工具与服务分离原则）

排查网络故障时，最容易浪费时间的心态是把“客户端软件自身问题”和“机场节点服务问题”混为一谈。所有开源代理软件（如 Clash Verge Rev `v2.5.10` 、v2rayN `7.25.6` 、FlClash `v0.9.5` 、Hiddify `v5.9.15` 等）本质上都是本地网络工具箱，不包含任何内置服务器节点；而商业服务商（机场）提供的则是远端链路与订阅接口。为了避免无效重装，建议按以下三条边界快速切割责任范围：

1. **订阅链接归属与格式边界：** 如果同一条订阅在官方推荐客户端里能拉取、但换用第三方小众软件却报格式错误，属于“格式兼容性问题”，可通过[纯本地配置格式校验工具](/compatibility/)核对对应内核要求；此外，部分服务商仅提供专属登录客户端而不开放第三方通用订阅，遇到后台找不到订阅网址时应先核对套餐权益说明。
2. **软件版本与协议演进边界：** 当机场批量升级至 VLESS-Reality 或 Hysteria 2 协议，而本机仍在运行已停止维护数年的旧版客户端时，表现就是节点列表缺失或握手报错。此时应前往[客户端官方来源核验指南](/download/)确认当前客户端是否仍在稳定维护并升级至官方最新版本。
3. **单一软件故障与多节点同时瘫痪的界定：** 如果仅某一个应用打不开但其他网站正常，大概率是本机分流规则、DNS 或系统代理覆盖范围问题；如果全设备、全地域节点在时间校准且单开客户端的前提下同时超时，则应优先排查机场套餐到期、流量耗尽或服务端线路维护公告。

## 静态诊断工具声明与信息脱敏规范

为了让您清晰了解本诊断中心的能力边界与责任划分，在您继续浏览下属 5 篇专项故障排查手册之前，请务必阅读以下技术说明：

1. **交互式流程的静态性质：** 本页顶部的 `<DiagnosticFlow />` 组件以及各专项指南中的 `<GuideSteps />` 清单，均完全运行在您的浏览器本地内存中，属于 **静态知识检索与清单生成工具** 。它们不会调用浏览器特权接口去探测您的内网 IP、代理端口是否开放、DNS 是否污染，也不会向任何后端服务器发送遥测数据。
2. **真实网络测试与软件资料的边界：** 客户端档案中的版本与支持状态均来源于公开官方仓库与商店页面核验，软件本身仅是本地网络工具，不包含也不绑定任何节点服务。排查时请务必把 **“客户端软件自身问题”** 、 **“本机操作系统网络问题”** 与 **“机场订阅或节点线路问题”** 三者分开验证。
3. **操作前快照原则：** 当您需要在多台设备间迁移配置、修改 Windows 服务模式或重置网络栈时，建议将原始订阅链接、自定义规则集保存在本地加密笔记中，切勿以纯文本形式发往公共网盘或在线网页工具。

## 常见问题解答

### 故障排查工具会读取我的本地订阅密码或扫描设备吗？
不会。本页交互流程完全基于您手动勾选的症状和操作系统给出静态低风险排查建议，不读取本地磁盘文件，不执行真实网络探测，也不会要求上传配置或日志。

### 为什么排查建议里不让我直接关闭杀毒软件和系统防火墙？
盲目关闭操作系统防火墙或 SIP/Gatekeeper 会将设备暴露在真实网络攻击风险之下；正规代理软件通过标准系统服务权限或网络扩展即可工作，若必须放行也是针对特定已核验程序做最小化授权。

### 遇到节点全部超时时，为什么首先要检查电脑和手机的系统时间？
因为 VMess、VLESS、Trojan 以及拉取订阅所使用的 HTTPS TLS 握手都高度依赖时间戳校验。当设备本地时间与标准 UTC 时间误差超过 60 到 90 秒时，服务端会直接拒绝认证或判定证书无效，表面现象就是“所有节点同时 Timeout”，实则与机场线路好坏无关。

### 为什么刚买完新机场或新装客户端，点击更新订阅一直转圈超时？
最隐蔽的常见原因是“本地代理回环”。如果您的电脑上之前装过其他代理软件，且退出时没有自动关闭系统的 HTTP/SOCKS 代理开关（例如仍指向 `127.0.0.1:7890` ），新客户端在发起更新订阅的 HTTP 请求时，会先尝试连接那个已经死掉的本地端口，从而卡死超时。解决方法是先在系统设置中彻底关闭手动代理，再点更新。

### 系统代理（System Proxy）和 TUN 模式有什么本质区别？
系统代理本质上是在操作系统中发布一个本地 HTTP/SOCKS5 地址通告，只有主动遵循系统代理设置的软件（如主流浏览器）才会把流量交过去；而 TUN 模式会在系统底层创建一张虚拟网卡并接管路由表，能够捕获终端命令行、桌面游戏、未适配代理的独立软件流量。如果浏览器能上网但命令行 `curl` 失败，通常就是仅开了系统代理而未配环境变量或未开 TUN。

### 为什么同一个机场订阅，在 Clash Verge Rev 里正常，导入 v2rayN 或 sing-box 却报错？
因为不同客户端的底层解析格式不同。Clash Verge Rev、FlClash 与 Mihomo Party 使用的是 Clash / Mihomo YAML 格式；v2rayN 与 v2rayNG 传统上使用 Base64 编码的 URI 节点列表或 Xray JSON；而原生 sing-box（SFA / SFI / SFM）需要 sing-box JSON。格式不对就会报配置无效，必须从机场后台复制对应客户端格式的专用链接。

### 可以在网上找“在线订阅转换”网站把 Clash 订阅转成 sing-box 吗？
强烈不建议将真实订阅 URL 粘贴到陌生的公共在线转换站。订阅链接里包含了您的身份认证密钥，一旦提交给第三方服务器，对方即可获得您的完整节点信息甚至盗用流量。如果确实需要格式转换，应优先向机场官方客服确认是否已提供对应格式入口，或使用自带本地转换能力的客户端（如 Hiddify、Karing）在本地内存完成解析。

### 电脑强制关机或直接卸载代理软件后为什么彻底打不开任何网页？
这是典型的“系统代理残留”或“网卡 DNS 残留”。代理软件正常退出时会把注册表或系统网络设置中的代理开关复位，如果进程被任务管理器强杀或直接被卸载程序删除， `127.0.0.1:7890` 依然留在系统代理栏中，甚至网卡 DNS 仍指向 `198.18.0.2` 。此时任何直连网页都会试图连接一个不存在的本地端口。请按照[退出后断网恢复手册](/diagnostics/post-exit-network-recovery/)在一分钟内复位即可。

### Android 或 iOS 手机为什么不能同时开启代理软件和广告拦截 VPN？
Android 的 `VpnService` 与 iOS 的 `NEPacketTunnelProvider` 在系统内核层都遵循“单激活槽位”机制，同一时刻只允许一个应用接管全局 VPN 隧道。当您开启第二个基于 VPN 原理的广告拦截器、游戏加速器或企业 SSL VPN 时，系统会直接强制断开第一个代理客户端的连接。测试连通性时必须确保仅运行单一代理应用。

### 按照所有低风险步骤排查后依然全部节点无响应，该如何最终定界？
当您已经确认：1. 本机系统时间误差小于 60 秒；2. 没有其他 VPN 或加速器冲突；3. 订阅能够正常拉取且节点列表非空；4. 关闭所有代理后直连国内网页完全正常，但切换不同地域（如香港、新加坡、日本、美国）节点均超时，此时问题大概率出在账户层面或服务商侧——请登录服务商官网控制台核对套餐是否过期、流量是否耗尽，并查看公告是否处于线路维护窗口。
