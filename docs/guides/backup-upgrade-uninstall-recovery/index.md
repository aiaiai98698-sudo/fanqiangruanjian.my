---
title: "代理软件安全升级、配置备份与卸载后网络恢复完整教程"
shortTitle: "备份升级与卸载恢复"
description: "解决「升级客户端后订阅全消失」「直接卸载代理软件导致电脑彻底断网」两大高频痛点，提供各系统安全还原代理设置的详细步骤。"
schemaType: TechArticle
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 代理软件安全升级、配置备份与卸载后网络恢复完整教程

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>直接卸载或强杀正在运行的代理客户端，有极高概率把本地代理端口（如 <code>127.0.0.1:7897</code> 或 <code>10808</code>）、Fake-IP DNS（如 <code>198.18.0.2</code>）或虚拟网卡服务留在操作系统里，导致「软件已经删掉、电脑却彻底断网」。正确卸载必须严格遵循<strong>「关闭 TUN 模式 → 卸载服务模式 → 关闭系统代理 → 完全退出程序 → 卸载软件」</strong>五步顺序；若已经发生断网，无需重装系统，Windows 可通过清理代理注册表与执行 <code>netsh winhttp reset proxy</code> 修复，macOS 可用 <code>networksetup</code> 关闭残余代理并将 DNS 恢复为自动获取。
</div>

<GuideSteps
  title="备份升级与卸载恢复标准操作步骤"
  platform="全平台通用"
  :prerequisites="[
    '确认本地设备操作系统版本与 CPU 架构符合官方说明',
    '所有安装包均已通过官方渠道核对来源',
    '已提前记录好当前可用网络恢复方式与原有配置备份'
  ]"
  :steps='[{"heading":"升级前导出订阅与覆写脚本","detail":"在任何客户端升级前，把控制台原始订阅链接与自定义覆写规则另存到本地加密笔记或离线文档，切勿仅依赖旧版程序缓存目录。"},{"heading":"卸载前先关闭代理与服务模式","detail":"依次关闭「TUN 模式」→ 卸载「服务模式」→ 关闭「系统代理」→ 完全退出程序，最后再执行应用卸载。"},{"heading":"Windows 残留代理修复","detail":"若卸载后浏览器仍提示“代理服务器无响应”，打开 Windows「设置 -> 网络和 Internet -> 代理」，手动关闭「使用代理服务器」并清空 127.0.0.1 地址。"},{"heading":"macOS 网络位置与 DNS 还原","detail":"打开 macOS「系统设置 -> 网络」，检查当前 Wi-Fi/以太网「详细信息 -> 代理」中的网页代理/安全网页代理/SOCKS 代理是否全部处于关闭状态，并将 DNS 还原为默认自动获取。"}]'
  rollback="按以上三四步清理系统级代理变量后，重启浏览器或重新连接一次 Wi-Fi 即可恢复正常直连网络。"
/>

## 为什么直接升级或强行卸载代理软件会导致订阅丢失与彻底断网？

在代理客户端的日常维护中，新手遇到最多的两类崩溃现场极为相似：第一类是「大版本覆盖安装或更换客户端后，原本保存的几条订阅和自己写了半年的分流覆写脚本一夜之间全没了」；第二类是「把代理软件删掉之后，电脑打开浏览器直接提示 `ERR_PROXY_CONNECTION_FAILED`（代理服务器连接失败），微信、微软商店和系统更新全部断网，哪怕拔插网线、重连 Wi-Fi 甚至重启电脑都没用」。

这两类故障的根源在技术上完全可解释、也完全可预防：

1. **订阅与配置目录分离导致误删或路径迁移**：如 Clash Verge Rev（`v2.5.10`）、Clash Party（原 Mihomo Party）或 v2rayN（`7.25.6`）等开源工具，通常把用户订阅链接、节点缓存和覆写脚本保存在操作系统的独立用户配置目录（例如 Windows 的 `%APPDATA%` 或便携目录 `guiConfigs`）。一方面，部分系统卸载程序或第三方清理卫士在勾选「清除用户残留数据」时会将其一并抹除；另一方面，软件跨大版本演进或项目更名（例如由 Mihomo Party 迁移至 Clash Party，或从原版 Clash Verge 迁移至 Clash Verge Rev）时，新程序读取的配置文件夹命名可能改变，表面上就像「配置全丢了」。
2. **系统网络设置属于「持久化外部状态」**：代理客户端在打开「系统代理」或「TUN 模式」时，实质上是向 Windows 注册表、macOS 系统偏好配置、Linux GSettings 或网卡 DNS 写入了持久修改。正常情况下，只有当您点击客户端自带的关闭开关或常规退出时，软件内置的清理钩子才会把 `ProxyEnable` 改回 `0`、把 DNS 还原为 DHCP。但如果您在 **未关闭代理开关的状态下直接运行卸载程序、遭遇客户端闪退、在任务管理器强杀进程或直接断电关机**，软件的退出清理代码根本来不及执行，操作系统就会一直死守着那个早已消失的 `127.0.0.1:7897` 本地端口请求网络，造成整机断网。

## 升级或迁移前：全客户端安全导出与脱敏备份指南

无论您准备进行小版本升级、大版本跨代迁移，还是重装电脑系统，都请花两分钟完成配置备份。**核心安全原则：任何导出的订阅链接 URL 与完整配置压缩包内均包含您的机场账户 Token、UUID 或服务器密码，只能存放于本人加密密码库（如 Bitwarden、1Password、KeePass）或本地加密硬盘，绝对禁止上传至公开网盘、公开 GitHub 仓库或粘贴给任何第三方网页工具或社交群聊。**

| 客户端 / 平台 | 核心配置存储位置与导出方式 | 必须备份的关键资产 | 迁移 / 升级安全注意事项 |
|---|---|---|---|
| Clash Verge Rev | 软件内「设置 -> 打开配置目录（Open App Dir）」；或利用内置 WebDAV 备份功能 | `profiles.yaml`（订阅列表与 URL）、`profiles/` 目录下自定义文件、`Merge` 全局扩展配置与 `Script` 脚本 | 使用 WebDAV 时仅填写应用专用密码；若从旧版 Clash Verge 迁移，建议重新导入原始订阅链接并手动迁移覆写脚本，避免旧版不兼容字段引发报错 |
| v2rayN | 便携版直接位于程序根目录 `guiConfigs/`；安装版位于用户 AppData 配置路径 | `guiNConfig.json`、自定义路由规则 JSON 与节点订阅地址列表 | 跨大版本升级前（如 6.x 升至 7.x）先将完整 `guiConfigs` 文件夹复制一份改名备份；不要直接覆盖正在运行中的旧版 `v2rayN.exe` 与内核文件 |
| FlClash / Clash Party | 软件内提供「备份与恢复（WebDAV / 本地导出）」入口 | 订阅配置 URL、规则覆写片段与软件设置 JSON | 若从原 `Mihomo Party` 更名升级至 `Clash Party`，先在旧版导出备份后再执行迁移 |
| Shadowrocket（iOS） | 应用内「设置 -> iCloud」同步；或手动复制订阅 URL 与「配置」纯文本 | 订阅链接清单、自定义 `.conf` 规则文本 | 卸载重装 App 前，务必先在外部密码管理器记录完整订阅 URL 与自定义规则文本 |
| OpenWrt（OpenClash / Nikki / PassWall2 / HomeProxy） | LuCI 界面「系统 -> 备份/升级 -> 生成备份档案」，或 SSH 使用 `sysupgrade -b` 导出 | `/etc/config/` 全部配置文件、`/etc/openclash/` 或插件 YAML/JSON 规则与订阅地址 | 路由器刷新固件或大版本升级插件前 **必做全量备份**，确保随时能退回未出问题的路由表配置 |

### 快速打包本地配置备份与求助脱敏规范

在桌面端客户端点击「**设置 -> 打开配置目录**」后，务必先 **彻底退出主程序**（防止数据库或配置文件被进程锁死写入不全），然后将整个配置文件夹右键压缩为 `.zip` 并以日期命名（例如 `cvr-backup-2026-12-14.zip`）保存到非系统盘或外接移动硬盘。

如果您的自定义配置文件报错，希望在社区发帖求助或放到本站 [纯本地配置结构检查器](/compatibility/) 验证，**必须先执行脱敏处理**：
1. 删掉或用 `REDACTED` 替换完整订阅链接里的 `token=`、`?flag=` 等鉴权参数。
2. 删掉 YAML/JSON 中 `proxies` 或 `outbounds` 节点区块的真实服务器 IP、域名、`uuid`、`password` 与 `public-key`。
3. 仅保留 `dns`、`proxy-groups` 与 `rules` 的框架结构供排查语法缩进和字段拼写。

## 标准安全卸载五步拆解顺序（防断网核心规范）

无论是彻底卸载代理软件、覆盖重装客户端，还是跨软件切换（例如从 v2rayN 换成 Clash Verge Rev），只要严格按以下五步顺序执行「先拆桥、再拆屋」，99% 的卸载后断网故障都不会发生：

1. **第一步：关闭「TUN 模式」开关**。在软件主界面先关闭虚拟网卡开关，等待 2 秒让内核注销 `Wintun` 或 `utun` 路由表，并把操作系统默认网关交还给真实物理网卡。
2. **第二步：卸载「服务模式（Service Mode）」（Windows/macOS 重点）**。进入软件「设置」，如果之前为了用 TUN 安装过系统服务模式，点击管理按钮选择「**卸载（Uninstall）**」。直接强删带后台系统服务的客户端，容易留下无法自动清理的开机自启孤立服务占用网络接口。
3. **第三步：关闭「系统代理（System Proxy）」开关**。确保这一步执行完毕后再退出软件，让客户端主动调用系统接口将 HTTP/HTTPS/SOCKS 手动代理重置为关闭状态。
4. **第四步：彻底退出主程序并核对后台进程**。不要只点主窗口右上角的关闭按钮（那通常只是最小化到系统托盘！），必须右键点击右下角任务栏或顶部菜单栏托盘图标，选择「**退出（Quit / Exit）**」，并在任务管理器或活动监视器中确认没有残留的 `verge-mihomo`、`mihomo`、`xray` 或 `sing-box` 内核进程。
5. **第五步：执行常规应用卸载**。Windows 前往「设置 -> 应用 -> 安装的应用」正常卸载；macOS 将 `/Applications` 中的应用拖入废纸篓，若需彻底清空残留数据再手动清理 `~/Library/Application Support/` 下对应目录。

## Windows 卸载后断网恢复：图形设置 + 注册表 / PowerShell / Netsh 一键修复

如果您在阅读本指南前就已经直接卸载了软件，现在电脑打开浏览器报错 `ERR_PROXY_CONNECTION_FAILED` 或「无法连接到代理服务器」，请由浅入深依次排查以下四个层级，全部为安全标准的系统级网络复位操作，不会破坏个人文件。

### 方式一：通过 Windows 图形界面快速还原（适合所有用户）

1. **关闭手工代理开关**：按下 `Win + I` 打开系统「设置」，进入「**网络和 Internet -> 代理（Proxy）**」。
   - 「自动检测设置」可保持开启，但必须 **确保「使用设置脚本（PAC）」处于关闭状态**。
   - 在下方「手动设置代理 -> 使用代理服务器」点击「设置 / 编辑」，将开关拨为「**关**」，并将输入框内残留的 `127.0.0.1` 与端口（如 `7897`、`7890`、`10809`）清空后点击保存。
2. **还原网卡 DNS 为自动获取**：进入「设置 -> 网络和 Internet -> 高级网络设置 -> 更多网络适配器选项（或打开控制面板 -> 网络和共享中心 -> 更改适配器设置）」，右键当前正在连接的「WLAN」或「以太网」选择「属性」，双击「**Internet 协议版本 4 (TCP/IPv4)**」，确认「**自动获得 IP 地址**」与「**自动获得 DNS 服务器地址**」均为选中状态（若里面残留着 `127.0.0.1` 或 `198.18.0.2`，立刻改回自动获取并点击确定保存；若有启用 IPv6 属性页，同理检查还原）。

### 方式二：Windows PowerShell 与 Netsh 命令行一键排查及清理（最彻底）

有时图形设置看似已关，但底层的 WinHTTP 代理（影响微软商店、PowerShell、`curl`、系统更新）或用户注册表键值依然残留。您可以右键开始菜单打开「**终端（管理员）**」或「**PowerShell（管理员）**」，先运行只读检查命令看清现状：

```powershell
# 第一步（只读检查）：查看当前用户级代理注册表状态、WinHTTP 代理状态与当前 DNS 设定
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" | Select-Object ProxyEnable, ProxyServer, AutoConfigURL
netsh winhttp show proxy
Get-DnsClientServerAddress -AddressFamily IPv4 | Where-Object { $_.ServerAddresses.Count -gt 0 } | Format-Table InterfaceAlias, ServerAddresses
```

如果上述输出显示 `ProxyEnable : 1`、存在 `127.0.0.1` 代理地址、或活动网卡 DNS 仍指向 `198.18.0.2` / `127.0.0.1`，请复制执行以下标准还原命令：

```powershell
# 第二步（安全还原）：关闭手动系统代理与自动脚本、重置 WinHTTP、还原 DHCP DNS 并刷新缓存
$regPath = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings"
Set-ItemProperty -Path $regPath -Name ProxyEnable -Value 0
Remove-ItemProperty -Path $regPath -Name ProxyServer -ErrorAction SilentlyContinue
Remove-ItemProperty -Path $regPath -Name AutoConfigURL -ErrorAction SilentlyContinue

# 重置 WinHTTP 底层代理（影响 Microsoft Store、Windows Update 与部分命令行请求）
netsh winhttp reset proxy

# 将当前所有活动网卡的 IPv4 DNS 恢复为路由器自动分配（DHCP）
Get-NetAdapter | Where-Object { $_.Status -eq "Up" } | ForEach-Object {
  Set-DnsClientServerAddress -InterfaceIndex $_.ifIndex -ResetServerAddresses
}

# 刷新 Windows 本地 DNS 缓存（清除残留 Fake-IP 映射）
ipconfig /flushdns
```

### 第三步：检查孤立系统服务、虚拟网卡与 Winsock 兜底重置（Windows）

如果先前开启过服务模式后直接强删了主程序文件夹，孤立的系统服务或虚拟网卡适配器可能会长期残留在后台：

```powershell
# 查询是否仍存在 Clash / Mihomo 相关残余系统服务与虚拟适配器
Get-Service | Where-Object { $_.Name -match "clash|verge|mihomo" } | Format-Table Name, DisplayName, Status
Get-NetAdapter | Where-Object { $_.InterfaceDescription -match "Wintun|Meta|Clash" } | Format-Table Name, InterfaceDescription, Status
```

如果确认原客户端已彻底卸载但服务仍在列表里，可在管理员命令行通过 `sc.exe stop 服务名` 与 `sc.exe delete 服务名` 移除该孤立服务条目（执行前务必核对精确服务名）。极少数情况若在经历多款加速器与 VPN 混装卸载后，系统底层网络协议栈出现异常（表现为 `ping` 网关通但所有软件打不开端口），可在保存工作后于管理员终端执行 `netsh winsock reset` 并重启一次电脑重建干净的网络套接字目录。同时顺手检查 `C:\Windows\System32\drivers\etc\hosts` 文件末尾是否被第三方工具写入过异常的静态域名劫持条目。

## macOS 卸载后断网恢复：系统设置 + `networksetup` 与 `scutil` 终端命令

macOS 用户在直接把代理软件拖进废纸篓后，常见症状是 Safari 和 Chrome 打不开任何网页，或者提示「无法连接互联网」，但同一 Wi-Fi 下的手机却能正常上网。这通常是网络服务偏好里的代理勾选项、手工 DNS 或旧「网络位置（Location）」配置没被还原。

### 方式一：通过 macOS「系统设置」图形界面还原

1. 打开左上角苹果图标 ->「**系统设置（System Settings）-> 网络（Network）**」。
2. 点击当前亮绿灯正在使用的网络接口（例如「**Wi-Fi**」或「**USB 10/100/1000 LAN**」），点击右侧「**详细信息…（Details）**」。
3. 切换到左侧「**代理（Proxies）**」标签页：逐项检查列表中的「**自动代理发现**」「**自动代理配置**」「**网页代理 (HTTP)**」「**安全网页代理 (HTTPS)**」「**SOCKS 代理**」，确保它们右侧的开关 **全部处于关闭状态**（重点检查里面是否残留了 `127.0.0.1` 和 `7897` / `7890`）。
4. 切换到左侧「**DNS**」标签页：如果 DNS 服务器列表中存在手工填入的 `127.0.0.1` 或 `198.18.0.2`，选中后点击左下角 `-` 减号删除，直到恢复为系统灰色自动获取的路由器网关地址（例如 `192.168.1.1`），点击「好」保存生效。

### 方式二：macOS 终端一键检测与还原命令

如果图形界面设置繁琐或您名下有多个网络硬件接口（Wi-Fi、雷雳网桥、多块 USB 网卡），可以直接打开 macOS「终端（Terminal）」，先运行只读诊断命令确认状况：

```zsh
# 1. 列出所有网络服务名称（如 Wi-Fi、Ethernet、USB 10/100/1000 LAN）
networksetup -listallnetworkservices

# 2. 检查当前 macOS 全局代理状态与 DNS 解析树状态
scutil --proxy
scutil --dns | head -n 30
```

确认出现残留的 `HTTPEnable : 1`、`HTTPSEnable : 1`、`SOCKSEnable : 1` 或 `198.18.0.2` DNS 后，将下方命令中的 `"Wi-Fi"` 替换为您上一步看到的实际活跃网络接口名称并执行：

```zsh
# 关闭 Wi-Fi 接口下的所有代理状态（如使用有线网卡请将 "Wi-Fi" 替换为实际服务名）
networksetup -setautoproxystate "Wi-Fi" off
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off

# 将 DNS 服务器还原为从路由器自动获取（DHCP）
networksetup -setdnsservers "Wi-Fi" Empty

# 刷新 macOS DNS 缓存（清除残留 Fake-IP）
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
```

如果之前使用过部分带 `LaunchDaemon` 后台服务的 macOS 客户端且卸载后仍有 `utun` 残留，可先在终端用只读命令 `ls -la /Library/LaunchDaemons/` 检查是否有对应客户端残留的 `.plist` 守护条目并按官方文档清理，切勿随意删除苹果系统自带或未知的守护进程。

## Linux 桌面与命令行终端的代理环境变量及 GNOME/KDE 清理

Linux 桌面用户（Ubuntu、Debian、Fedora、Arch 等）以及经常在 Shell 中配置环境变量的开发者，卸载客户端后最容易踩的两个坑是「GNOME 桌面 GSettings 代理未关闭」和「Shell 配置文件残留 `export http_proxy`」。

```sh
# 1. GNOME 桌面环境（Ubuntu 默认）：查看并复位桌面系统代理模式为 none
gsettings get org.gnome.system.proxy mode
gsettings set org.gnome.system.proxy mode 'none'

# 2. 检查当前终端会话是否存在残留环境变量
env | grep -i proxy
```

如果 `env | grep -i proxy` 输出了类似 `http_proxy=http://127.0.0.1:7897` 或 `ALL_PROXY=socks5://127.0.0.1:7897`，且新开一个终端窗口依然存在，说明它们曾被手工写入了 Shell 初始化脚本。请检查并编辑清理以下常见文件中的相关 `export` 行（删除或注释保存后重新打开终端）：
- `~/.bashrc`、`~/.zshrc`、`~/.profile`
- `/etc/environment`（系统级全局环境变量文件）
- `/etc/apt/apt.conf.d/` 下手工新建过的 `proxy.conf`（如果曾为 `apt` 包管理器配置过独立代理）

同时，若您在 Linux 上曾启用过客户端的 TUN 模式并接管了 `/etc/resolv.conf` 或 `systemd-resolved`，可通过以下只读命令核查 DNS 是否已恢复指向路由器或上游正常 DNS：

```sh
# 检查 systemd-resolved 当前上游 DNS 状态与 resolv.conf 软链接
resolvectl status
ls -la /etc/resolv.conf
```

## OpenWrt 软路由插件卸载与网关防失联回退

在路由器上安装、升级或卸载 OpenClash、Nikki、PassWall2 或 HomeProxy 时，一旦操作顺序有误导致 `dnsmasq` 转发中断或 `firewall4` 规则残留，受影响的不是一台电脑而是 **全屋设备同时断网**，甚至可能连路由器 LuCI 管理后台都打不开。因此软路由的操作与恢复必须遵循比桌面端更严格的防失联规范：

1. **停用插件并清理劫持链再卸载包**：先在 LuCI 插件页面点击「关闭 / 停用」开关并保存应用，待日志确认已还原 `dnsmasq` 与 `nftables`/`iptables` 默认转发链后，再进入「系统 -> 软件包」卸载对应插件包。
2. **还原局域网设备网关与 DNS（旁路由场景必看）**：如果之前在家里台式机、手机或 Apple TV 上手工把「默认网关」和「DNS 服务器」改成了 OpenWrt 旁路由 IP（例如 `192.168.1.2`），一旦停止或拆下旁路由，这些终端就会立刻彻底失联。恢复直连时必须同步将终端网络改回「DHCP 自动获取」，或者把主路由 DHCP 下发的网关改回主路由自身 IP（如 `192.168.1.1`）。
3. **SSH 下排查 `dnsmasq` 与路由配置残留**：如果卸载插件后路由器自身能 `ping` 通公网 IP 但局域网设备解析不了域名，先通过 SSH 登录路由器执行 `uci show dhcp` 检查 `noresolv`、`server` 或自定义 `resolvfile` 是否仍指向已被删除的插件端口，必要时还原升级前导出的 `/etc/config/dhcp` 与 `/etc/config/firewall` 备份并重启 `dnsmasq` 与 `firewall` 服务即可恢复全屋上网。

## 浏览器扩展、企业内网与校园网环境下的特殊清理规范

### 排查浏览器独立代理与扩展冲突（Chrome / Edge / Firefox / SwitchyOmega）

有些用户已经严格按照上面的步骤把操作系统代理和 DNS 全部清零，Windows 命令提示符里 `ping` 也通了，微信和钉钉也能正常收发消息，**但唯独 Chrome、Edge 或 Firefox 依然报错无法连接代理服务器**。这说明问题出在浏览器自身或扩展插件的独立代理接管上：

1. **排查浏览器代理切换扩展（最高频原因）**：如果您曾在 Chrome 或 Edge 里安装过 **Proxy SwitchyOmega**、**ZeroOmega** 等扩展程序，而扩展当前停留在某个自建情景模式（例如写死了转发向 `127.0.0.1:7897`），即使操作系统已经关闭代理，浏览器扩展依然会强行拦截所有网页请求发往已经关闭的本地端口。解决方式：点击浏览器右上角扩展图标，将其切换为「**直接连接（Direct）**」或「**系统代理（System Proxy）**」，若不再使用代理直接禁用或卸载该扩展。
2. **排查 Firefox 独立代理设定**：Firefox 默认维护一套独立于操作系统的网络偏好。打开 Firefox「设置 -> 常规 -> 滑到最底部“网络设置” -> 设置…」，确认单选项处于「**不使用代理服务器**」或「**使用系统代理设置**」，而不是手工填入过 `127.0.0.1`。
3. **清理浏览器内置 DNS 缓存**：在 Chrome 地址栏输入 `chrome://net-internals/#dns`（Edge 为 `edge://net-internals/#dns`），点击「**Clear host cache**」，清除浏览器内部缓存的旧 Fake-IP 地址（`198.18.x.x`）。

### 企业办公内网与高校校园网下的防冲突清理

在实际排错中，有一类极其隐蔽的断网场景发生在企业办公网、酒店无线热点或高校校园网环境中：用户明明只是临时安装或卸载过一次代理软件，结果发现公司自带的网页门户认证弹不出来，或者电脑恢复直连后依然打不开公司内部 ERP 和校园网选课系统。这往往是因为企业或校园网络本身带有特殊认证或代理策略，和客户端残留纠缠在了一起。

1. **区分「个人代理残留」与「企业 IT 下发的 PAC 脚本」**：部分公司电脑由 IT 管理员统一通过组策略或 MDM 在「使用设置脚本（PAC）」一栏写入了类似 `http://pac.corp.internal/proxy.pac` 的地址。如果您在执行恢复命令时盲目删除了 `AutoConfigURL` 或修改了企业 PAC 设定，虽然能连上普通外网，但可能反过来打不开公司内网资源。因此，执行 PowerShell 或终端清理前，**务必先用只读命令查看并记下原有地址**——如果里面是 `127.0.0.1` 或 `localhost`，属于代理软件残留，应果断删除；如果是公司内网域名指向的 `.pac` 地址，则应保留不要误删。
2. **校园网与酒店 Captive Portal（强制门户认证）无法弹出**：许多高校与酒店 Wi-Fi 需要连上后先弹出一个 `10.x.x.x` 或 `172.16.x.x` 的网页登录窗口。如果您开机自启了代理客户端（尤其是启用了 Fake-IP 与 TUN 模式），或者卸载后系统里还残余着静态 DNS（例如 `127.0.0.1` 或 `198.18.0.2`），路由器劫持门户弹窗的 HTTP 请求就会失效。正确流程是：先彻底关闭代理开关并保证网卡 DNS 处于自动获取（DHCP），打开一个无痕浏览器窗口访问 `http://neverssl.com` 或网关 IP 完成校园网登录认证，认证放行通网之后再开启代理客户端。
3. **macOS 用户善用「网络位置（Network Location）」彻底物理隔离**：经常在公司、学校与家中切换环境的 Mac 用户，可以在「系统设置 -> 网络」或老版本系统偏好顶部创建一个名为「纯直连纯净环境」的位置与「日常开发」位置。一旦因为调试规则或迁移软件出现莫名断网，在苹果菜单或网络设置里切到纯净位置即可一秒回到零代理状态，完全不影响日常办公交接。

## 升级后配置找回与跨客户端安全迁移实战

### 场景一：覆盖升级客户端后列表空了，如何找回旧配置？

1. **切勿立即在空白软件里新建同名文件覆盖**：先不要急着瞎点导入，立刻点击客户端「设置 -> 打开配置目录」，向上退一级目录检查是否存在旧版或更名前的文件夹（例如由旧版 `Clash Verge`、`Mihomo Party` 切换至新版 `Clash Verge Rev`、`Clash Party` 时，磁盘上往往还安静躺着老版本的配置目录与 `profiles.yaml`）。
2. **从服务商控制台重新拉取订阅**：绝大多数机场服务商或自建面板的订阅 URL 长期绑定在您的登录账户内。只需登录控制台重新复制订阅链接导入新版软件，再把之前独立保存的 `Merge` / `Script` 覆写片段贴入即可恢复如初。

### 场景二：Clash Verge Rev 升级后，TUN 模式打不开或提示服务异常

这是 Windows 桌面端大版本覆盖升级后最典型的现象——新版主程序已安装完成，但后台还在运行着路径或协议版本不匹配的旧版 `Clash Verge Service`。标准无痛修复步骤如下：
1. 打开 Clash Verge Rev「设置 -> 服务模式」，先点击右侧管理按钮选择「**卸载（Uninstall）**」。
2. 右键托盘菜单彻底退出软件，随后重新打开一次程序。
3. 再次进入「设置 -> 服务模式」点击「**安装（Install）**」并通过 Windows UAC 弹窗授权，即可立刻恢复正常的 TUN 虚拟网卡运行能力。

### 跨客户端安全迁移实战：从老旧归档软件迁至现代活跃分支

当您原先使用的代理工具停止维护、仓库归档，或者协议跟不上现代服务商要求（例如需要从只支持原版 Clash 内核的老旧程序升级到支持 VLESS Reality、Hysteria 2 的现代客户端）时，切忌直接把老软件安装目录里的二进制文件硬拷到新软件里，正确且零失误的迁移应当分项目推进：

| 迁移方向（旧项目 → 现代活跃项目） | 迁移核心原因 | 建议保留与带走的资产 | 绝对不要直接硬拷的文件 |
|---|---|---|---|
| Clash for Windows / 原版 Clash Verge → Clash Verge Rev | 原版项目早已停止开发维护，旧内核不支持现代 VLESS Reality 与 Hysteria 2 | 原始机场订阅 URL、自己编写的直连/代理域名列表、Merge/Script 逻辑片段 | 不要直接把旧版 `clash-win64.exe` 内核或完整 `config.yaml` 缓存覆盖到新版安装目录 |
| Mihomo Party → Clash Party | 项目官方仓库更名与架构持续演进（核验版本 `v2.0.5`） | 先导出完整配置备份与原始订阅链接，核对 `github.com/mihomo-party-org/clash-party` 新版安装包 | 不要在不备份的前提下跨版本覆盖正在运行中且开启了服务模式的旧安装目录 |
| NekoBox for Android → FlClash / Karing / Clash Meta for Android | 原项目 `MatsuriDayo/NekoBoxForAndroid` 已于 2026-11-21 归档，且公开资料提示同名 Play 应用存在被第三方控制风险 | 从旧版界面复制或重新从机场控制台获取原始订阅 URL（Clash 或 Base64/sing-box） | 切勿从非官方渠道下载未知修改版同名 APK 覆盖安装 |
| v2rayN 6.x 旧版 → v2rayN 7.x 现代版 | 多核心统一管理与新传输参数支持增强（核验版本 `7.25.6`） | 备份 `guiConfigs/` 目录与完整订阅 URL；在新目录解压并按需同步 Xray/sing-box/Mihomo 核心 | 不要在旧核心进程未退出的状态下覆盖核心二进制文件 |

无论执行哪种跨软件迁移，请统一遵守「**先在老软件走完五步安全退出与卸载 → 清理并确认直连网络正常 → 从官方仓库核验 SHA-256 后全新安装新客户端 → 重新导入原始订阅链接并逐段迁入覆写规则**」的标准工作流。只要原始订阅链接和自定义规则片段握在手里，更换任何客户端都只需三分钟即可无缝恢复生产力，绝不会因为盲目覆盖造成双倍排错负担。

### 还原操作完成后：如何确认系统已经彻底恢复纯净直连状态？

在完成系统代理清空、DNS 还原与浏览器缓存清理后，建议花三十秒做一次闭环验收，确保不会在下次开会或重启后再次掉链子：首先，在命令行或终端直接访问一个国内常用域名（或使用系统自带测速检查），确认延迟与本地宽带直连平时一致；其次，用无痕模式打开浏览器确认不再弹出任何「代理服务器无响应」报错，且 Windows 任务栏或 macOS 菜单栏不再残留虚假的断网标识；最后，检查「开机启动项（Task Manager Startup / macOS 登录项）」确认已卸载的旧代理程序没有留下无效的开机自启残留条目。做好这最后一步闭环确认，无论未来是重新安装新客户端还是彻底回归纯直连环境，您的系统网络栈都会保持干爽稳定。

### 手机端（iPhone / Android）辅助清理与局域网共享代理回收

虽然手机端（iOS / Android）卸载代理软件通常会自动撤销系统级 VPN 描述文件，但在多设备协同场景下仍有一个容易遗漏的死角：如果您以前曾用电脑开启过「Allow LAN（允许局域网连接）」，并在手机或 iPad 的某个 Wi-Fi 详情里手动填入过电脑局域网 IP 与 `7897` 端口，当电脑上的代理软件关闭或卸载后，手机连上家里这个 Wi-Fi 时也会瞬间全面断网（而切换到 5G 蜂窝网络却一切正常）。排查和修复非常直接：在 iPhone 打开「设置 -> 无线局域网 -> 点击当前 Wi-Fi 右侧信息图标 -> 配置代理」，将其改回「关闭」；在 Android 手机打开「WLAN -> 当前网络修改/高级选项 -> 代理」，将其改回「无」，手机即可立刻恢复无线直连。同理，如果您曾经为家用任天堂 Switch、PS5 或 Apple TV 在连接家里的 Wi-Fi 时手工配置过电脑局域网 IP 作为 HTTP 代理服务器，一旦电脑关机或卸载了代理软件，这些客厅娱乐设备也会立即提示无法连接互联网或商店报错，只需回到对应主机的「互联网设置 -> 更改设置 -> 代理服务器」改回「不使用」即可马上恢复游戏联机与系统更新。

### 故障排查自检速查：断网症状与对应排查命令对照表

| 断网具体表现 | 最可能的残留根源 | 优先验证的排查与清理路径 |
|---|---|---|
| 浏览器提示 `ERR_PROXY_CONNECTION_FAILED`，微信却正常 | 浏览器扩展（SwitchyOmega 等）或系统级 `ProxyEnable=1` 未关闭 | 先检查浏览器扩展是否切回「直接连接」，再核对系统网络设置或注册表 `ProxyEnable` |
| 浏览器和微信都不通，但 `ping 223.5.5.5` 通畅 | 网卡残留 `127.0.0.1` 或 `198.18.0.2` 死 DNS，或浏览器缓存未清 | 还原网卡 IPv4/IPv6 DNS 为自动获取（DHCP），执行 `ipconfig /flushdns` 或清理 `chrome://net-internals/#dns` |
| 网页能正常打开，但微软商店、PowerShell 或命令行更新报错 | WinHTTP 底层代理或终端环境变量 `HTTP_PROXY` 残留 | Windows 执行 `netsh winhttp reset proxy`；macOS/Linux 检查 `env` 代理输出与 Shell 初始化文件 |
| 家里仅手机连 Wi-Fi 断网，切到 5G 蜂窝网络一切正常 | 手机 Wi-Fi 曾手工绑定过电脑局域网代理 IP，或 OpenWrt 旁路由网关已下线 | 清除手机 Wi-Fi 详情页里的手动 HTTP 代理，或将终端网关/DNS 改回 DHCP 自动获取 |

## 常见问题解答

### 为什么把 Clash Verge Rev 或 v2rayN 彻底卸载了，浏览器还是打不开任何网页？
因为您在卸载前没有先关闭客户端内部的「系统代理」开关（或强杀了进程），导致软件之前写入操作系统的手动代理地址（如 `127.0.0.1:7897`）依然保留在 Windows 注册表或 macOS 网络设置里。系统还在傻等一个已经不存在的本地端口响应，从而造成彻底断网。只要按本教程在网络设置里关闭「手动代理服务器」并清除残余 DNS，几秒钟就能恢复正常。

### 卸载前按照什么顺序关闭才能保证电脑一定不会断网？
请牢记标准五步顺序：**先关「TUN 模式」→ 再卸载「服务模式」→ 再关「系统代理」→ 右键托盘彻底「退出程序」→ 最后再去系统应用列表里卸载软件**。绝对不要在开启代理开关的状态下直接点右键卸载或用清理工具强删目录。

### 为什么 Windows 重启电脑后，还是连接不上互联网？
因为 Windows 的手动代理开关（`ProxyEnable=1`）与固定 DNS 服务器地址是写入注册表和网卡配置文件的永久配置，重启电脑并不会自动将它们重置。必须通过图形界面或本教程提供的 PowerShell 命令将其恢复为关闭及 DHCP 自动获取。

### 我把系统代理全部关掉了，微信都能用，为什么只有 Chrome 还是打不开网页？
这几乎 100% 是因为您在 Chrome 里安装并启用了 SwitchyOmega 等代理扩展，且扩展里手动选择了指向 `127.0.0.1` 端口的情景模式；或者 Chrome 内部还缓存着开启 TUN 时产生的 `198.18.x.x` Fake-IP。请将扩展切回「直接连接」或「系统代理」，并在 `chrome://net-internals/#dns` 清理一次浏览器 DNS 缓存。

### 升级 Clash Verge Rev 或 v2rayN 之前一定要先卸载旧版本吗？
小版本正常迭代通常无需完全删除，但强烈建议在覆盖安装前先关闭系统代理与 TUN 模式、卸载服务模式、右键托盘彻底退出旧程序，并顺手把配置目录压缩备份一份；跨大版本或更换不同作者分支的客户端时，则建议全新安装后重新导入订阅与备份的覆写脚本。

### 备份出来的配置压缩包或 YAML 文件可以直接发给朋友或上传网盘吗？
绝对不能。配置目录里的订阅文件与备份压缩包里包含您的真实订阅 URL Token、机场账户认证密钥以及节点服务器密码，一旦公开分享或保存在未加密的公共网盘，别人就能直接消耗您的付费套餐流量。如需在社群求助排查语法错误，务必先抹除所有链接、IP 与密码字段，或仅用本地工具检测脱敏文本。

### macOS 使用终端执行 `networksetup` 恢复网络时提示找不到网络服务怎么处理？
因为不同 Mac 设备当前连网的接口名称可能叫 `Wi-Fi`，也可能是 `USB 10/100/1000 LAN`、`AX88179A` 或中文 `以太网`。请先执行 `networksetup -listallnetworkservices` 查看列表里精确的名称，再把双引号里的接口名称替换后执行即可。

### 为什么电脑恢复上网后，任务栏右下角的网络图标依然显示一个小地球「无 Internet 访问」？
这是 Windows 系统连通性检测缓存（NCSI）尚未刷新，或之前残留的 Fake-IP 解析结果还在生效所致。请确保所有网卡的 DNS 已恢复为自动获取（DHCP），在管理员命令行运行 `ipconfig /flushdns`，然后断开重连一次 Wi-Fi 或禁用再启用一次网卡即可消除小地球误报。

### 手机端（iOS / Android）卸载代理软件后也会断网吗？
绝大多数情况不会断网，因为手机端的代理是基于系统级 VPN 描述文件（`VpnService` / `NEPacketTunnelProvider`）运行的，应用卸载时操作系统会自动销毁对应的 VPN 隧道。唯一例外是如果您曾在手机当前连接的 Wi-Fi 详情页里 **手工配置过 HTTP 局域网代理**（例如共享过电脑端口），则需要在手机 Wi-Fi 设置里把「配置代理」改回「关闭」。
