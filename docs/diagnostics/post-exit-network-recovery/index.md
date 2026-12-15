---
title: "退出或卸载代理软件后电脑无法上网怎么办？系统网络恢复手册"
shortTitle: "退出后断网恢复"
description: "三分钟解决因强制结束进程、电脑突然重启或直接卸载代理软件导致的 Windows/macOS 系统代理残留断网故障。"
schemaType: TechArticle
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 退出或卸载代理软件后电脑无法上网怎么办？系统网络恢复手册

<div class="ss-answer-box">
<strong>核心排查结论（Answer-First）：</strong>三分钟解决因强制结束进程、电脑突然重启或直接卸载代理软件导致的 Windows/macOS 系统代理残留断网故障。请按照由低风险到高风险的顺序逐条检查，改写任何系统网络选项前先确认恢复方法。
</div>

<GuideSteps
  title="退出后断网恢复检查流程"
  platform="全平台参考"
  :prerequisites="[
    '优先确认软件来源为官方正版渠道',
    '排查过程中暂不要同时运行多个 VPN 或游戏加速器'
  ]"
  :steps='[{"heading":"Windows：清理手动 HTTP 代理开关","detail":"打开「设置 -> 网络和 Internet -> 代理」，找到「手动设置代理 -> 使用代理服务器」，若仍指向 127.0.0.1:7890 等本地端口，将其切换为「关闭」并保存。"},{"heading":"macOS：清除 Wi-Fi 高级代理勾选项","detail":"打开「系统设置 -> 网络 -> 当前连接（Wi-Fi 或以太网）-> 详细信息 -> 代理」，关闭「网页代理 (HTTP)」「安全网页代理 (HTTPS)」「SOCKS 代理」三项开关。"},{"heading":"检查网卡 DNS 是否被改写为本机回环","detail":"若代理曾开启 TUN 后崩溃，进入网卡 DNS 设置查看是否残留 127.0.0.1 或 198.18.0.2，若存在请清除并恢复为自动获取（DHCP）或公共 DNS。"},{"heading":"重建系统网络接口或重连 Wi-Fi","detail":"断开 Wi-Fi 重新连接，或重新打开刚才的代理软件一次并点正常「退出」，通常也可触发软件自动清理注册表残留。"}]'
  rollback="若调整系统代理或 DNS 后导致常规直连网站打不开，请立即切回自动获取（DHCP）并关闭手动代理开关。"
/>

## 为什么软件都已经退出或卸载了，电脑反而彻底断网？

很多用户觉得非常反直觉：明明代理软件已经关掉甚至从系统里卸载了，为什么连百度、淘宝或公司内网都打不开了？核心原因在于 **代理软件退出时的“善后钩子（Cleanup Hook）”没有来得及执行** 。

在正常工作时，代理客户端会向操作系统注册两类或三类网络参数：
1. **系统级 HTTP / HTTPS / SOCKS / PAC 代理地址：** 例如将本地代理指向 `127.0.0.1:7890` 、 `127.0.0.1:7897` 或 `127.0.0.1:10808` 。
2. **网卡自定义 DNS 服务器地址：** 开启 TUN 模式或系统接管后，部分客户端（如 Clash Verge Rev、v2rayN、Mihomo Party 或某些自研加速器）会把当前物理网卡的 DNS 临时修改为 **`127.0.0.1`** 或 Fake-IP 虚拟网关 **`198.18.0.2`** （或 `223.6.6.6` 以外的本地劫持地址），以拦截系统 DNS 查询。
3. **系统底层路由或透明代理规则：** Linux 桌面 `gsettings` 、系统服务或路由器上的接管规则。

如果您使用了任务管理器「强制结束进程」、电脑突然断电/蓝屏重启，或者在代理开关还处于「开启」状态时直接卸载软件，代理内核进程瞬间消失，操作系统却依然保留着上面那些指向 **已死亡本地端口（`127.0.0.1:7897`）或虚拟 DNS（`198.18.0.2`）** 的死命令。于是浏览器每一次请求网页，都会撞上一扇没人开门的本地端口，立即报错 **`ERR_PROXY_CONNECTION_FAILED`** （代理服务器连接失败）或 **`DNS_PROBE_FINISHED_BAD_CONFIG`** 。

### 症状快速分诊对照表（两秒定位残留层级）

| 断网后的典型报错特征 | 微信/QQ 等即时通讯软件状态 | 残留问题所在位置 | 首选恢复章节 |
|---|---|---|---|
| Chrome / Edge 报 `ERR_PROXY_CONNECTION_FAILED` 或“无法连接到代理服务器” | 微信往往能发消息，但浏览器全面瘫痪 | **系统手动代理 / PAC 残留** （ `127.0.0.1:7890` / `7897` ） | Windows / macOS / Linux 代理清理 |
| 浏览器报 `DNS_PROBE_FINISHED_NO_INTERNET` 或“找不到服务器 IP 地址” | 微信也掉线，但直连 IP（如 `ping 223.5.5.5` ）其实能通 | **网卡 DNS 残留** （ `127.0.0.1` 或 `198.18.0.2` ） | 网卡 DNS 恢复与缓存刷新 |
| 浏览器正常了，但终端 `curl` 、 `git` 、Python 脚本依然报错 `127.0.0.1` 拒绝连接 | 浏览器正常 | **WinHTTP 代理或终端环境变量残留** | WinHTTP 与终端变量清理 |
| 已经清除了代理和 DNS，但 Chrome 还是打不开网页（换 Edge 却能开） | 其他软件恢复正常 | **浏览器内存连接池与内部代理缓存未重启** | 浏览器强制重启与缓存验证 |

> **最省力的 10 秒抢救技巧：** 如果您还没有卸载客户端，仅仅是刚强杀过进程或电脑异常重启，**重新打开刚才那个代理软件一次 -> 等界面完全加载 -> 点击软件菜单里的正常「退出 / Quit」** 。多数主流客户端在正常退出的那 1 秒钟，会自动把修改过的系统代理与 DNS 全部复位。如果已经卸载或重开无效，请按下方各平台精准命令行/图形流程复位。

### 分客户端残留位置速查地图（先对号入座，再精准清理）

不同代理软件对操作系统的改动范围差异很大。了解自己刚才用的是哪一款，可以避免盲目重置无关的网络设置：

| 曾使用的客户端 | 常规系统代理写入位置 | 开启 TUN / 增强模式后的额外残留位置 | 卸载前必须先执行的动作 |
|---|---|---|---|
| Clash Verge Rev（ `v2.5.10` ） / Mihomo Party（ `v2.0.5` ） / Clash Nyanpasu（ `v2.0.1` ） | Windows `Internet Settings` / macOS `networksetup` / Linux `gsettings` | Windows `Service Mode` 后台服务、Wintun 虚拟网卡与 `198.18.0.2` DNS | 先关闭软件内「系统代理」与「TUN 模式」开关，再卸载内置服务模式，最后正常退出 |
| v2rayN（ `7.25.6` ） | Windows `Internet Settings` （支持 PAC 或全局 HTTP，常见端口 `10809` / `10808` ） | 若勾选启用 TUN 模式，会建立 `sing-tun` 接口与系统 DNS 接管 | 将软件底部模式切换为「清除系统代理」后再点退出 |
| FlClash（ `v0.9.5` ） / Clash Mi（ `v1.0.34.2003` ） | 桌面端系统 HTTP/SOCKS 代理 | 虚拟网卡接口及临时 DNS 缓存 | 先在主面板关闭出站与系统代理总开关，再右键托盘正常退出 |
| Hiddify（ `v5.9.15` ） / Karing（ `v1.2.28.3100` ） | 系统代理或本地 PAC 脚本（ `AutoConfigURL` ） | `sing-box` TUN 服务与本地 DNS 劫持条目 | 切回断开连接状态并确认系统代理已还原后再退出 |
| Surge Mac / SFM | macOS `networksetup` 系统代理或增强模式默认路由 | macOS 「网络 -> VPN 与过滤条件」中的网络扩展配置 | 在应用内关闭「增强模式」和「设置为系统代理」后正常退出 |
| v2rayA（ `v2.5.17` ） | Linux 透明代理规则或浏览器/桌面代理指向 `2017` 相关端口 | `systemd` 后台服务开机自启与 `nftables` / `iptables` 转发规则 | 在 Web 管理后台点击左上角「停止」，再停止/禁用 `systemd` 服务 |

## Windows 10 / 11 系统网络恢复（注册表代理、WinHTTP 与网卡 DNS）

在 Windows 上，残留可能同时躲在 **当前用户注册表（`Internet Settings`）、WinHTTP 底层服务、以及物理网卡的 IPv4/IPv6 DNS 配置** 三个位置。请先执行第一组只读命令确认哪一层有残留，再执行第二组恢复命令。

### 第 1 步：只读诊断检查（不改动任何设置）

打开 **Windows PowerShell** （右键开始菜单 -> 终端 / PowerShell），复制执行以下命令查看现状：

```powershell
# 1. 检查当前用户注册表系统代理开关（ProxyEnable=1 代表代理仍开启）与 PAC 自动脚本
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" |
  Select-Object ProxyEnable, ProxyServer, AutoConfigURL, ProxyOverride

# 2. 检查系统底层 WinHTTP 代理（影响部分系统服务、终端工具及更新组件）
netsh winhttp show proxy

# 3. 检查所有活跃网卡的当前 IPv4 DNS 服务器（观察是否存在 127.0.0.1 或 198.18.0.2）
Get-DnsClientServerAddress -AddressFamily IPv4 |
  Where-Object { $_.ServerAddresses.Count -gt 0 } |
  Format-Table InterfaceAlias, ServerAddresses -AutoSize
```

### 第 2 步：一键清理 Windows 代理与 DNS 残留（PowerShell 恢复脚本）

若上方检查确认存在 `ProxyEnable : 1` 、 `AutoConfigURL` 非空、WinHTTP 指向本地端口，或网卡 DNS 停留在 `127.0.0.1` / `198.18.0.2` ，请按以下步骤执行恢复：

1. **清理当前用户系统手动代理与 PAC 脚本（无需管理员权限）：**

```powershell
# 关闭手动代理开关并清除 ProxyServer 与 PAC 地址
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyEnable -Value 0
Remove-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyServer -ErrorAction SilentlyContinue
Remove-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name AutoConfigURL -ErrorAction SilentlyContinue

# 立即通知 Windows 网络组件刷新 Internet 设置（等效于在系统设置中点击保存）
$sig = '[DllImport("wininet.dll", SetLastError=true)] public static extern bool InternetSetOption(IntPtr hInternet, int dwOption, IntPtr lpBuffer, int dwBufferLength);'
$wininet = Add-Type -MemberDefinition $sig -Name WinINetRefresh -Namespace Win32 -PassThru
$wininet::InternetSetOption([IntPtr]::Zero, 39, [IntPtr]::Zero, 0) | Out-Null
$wininet::InternetSetOption([IntPtr]::Zero, 37, [IntPtr]::Zero, 0) | Out-Null
```

2. **清理 WinHTTP 代理与网卡残留静态 DNS（需在「以管理员身份运行」的 PowerShell 中执行）：**

```powershell
# 重置 WinHTTP 底层代理为直接访问（不经过代理）
netsh winhttp reset proxy

# 将常见活跃网卡（WLAN / 以太网）DNS 恢复为自动获取（DHCP）
Get-NetAdapter | Where-Object { $_.Status -eq 'Up' -and $_.Virtual -eq $false } | ForEach-Object {
    Set-DnsClientServerAddress -InterfaceIndex $_.ifIndex -ResetServerAddresses
}

# 刷新 Windows 本地 DNS 缓存
ipconfig /flushdns
```

3. **清理遗留的虚拟网卡（仅当代理软件已卸载但设备管理器仍残留时）：**
如果此前客户端已经彻底卸载，但 `Get-NetAdapter` 里依然能看到已断开的 `Wintun Userspace Tunnel` 或旧版 Clash 虚拟网卡，可在打开「网络和 Internet 设置 -> 高级网络设置 -> 更多网络适配器选项（控制面板网络共享中心 -> 更改适配器设置）」中确认并禁用/卸载对应已停用软件的虚拟网卡；切勿误删物理无线网卡（Wi-Fi / Intel / Realtek）或本地以太网卡。

### 第 3 步：Windows 图形界面手动兜底路径

如果不方便使用命令行，也可按以下路径手动点选复位：
- **关闭手动代理与自动脚本：** 「系统设置 -> 网络和 Internet -> 代理」 -> 将「自动检测设置」以外的 **「使用设置脚本（PAC）」** 和 **「使用代理服务器」** 全部切换为「关闭」并保存。
- **重置网卡 DNS：** 「系统设置 -> 网络和 Internet -> WLAN（或以太网）-> 硬件属性 -> DNS 服务器分配 -> 编辑」，从「手动」改回 **「自动（DHCP）」** 。
- **解决“点关闭后一秒又自动跳回开启”的怪象：** 如果在 Windows 11 新版「设置」中把代理开关拨到关，刷新一下却又自动弹回开启，说明后台仍有残留程序在持续写入注册表，或者旧版二进制缓存 `Connections\DefaultConnectionSettings` 损坏。请先打开任务管理器结束所有 `mihomo` / `xray` / `sing-box` / `clash` 残留进程；若仍无效，按 `Win + R` 运行 `inetcpl.cpl` 打开传统「Internet 选项 -> 连接 -> 局域网设置」，同时取消勾选「使用自动配置脚本」和「为 LAN 使用代理服务器」并点确定。

### 第 4 步：开发工具与 Windows 环境变量（`HTTP_PROXY` / Git / npm）深度清理

如果浏览器已经完全恢复，唯独终端 PowerShell、Git、npm 或 Python 包管理器依然报错连接 `127.0.0.1:7890` 拒绝连接，说明代理不仅写在了注册表，还被写入了 **Windows 系统/用户环境变量** 或 **开发工具独立配置文件** 中：

```powershell
# 1. 只读排查用户级与系统级永久环境变量中是否残留代理地址
[Environment]::GetEnvironmentVariable("HTTP_PROXY", "User")
[Environment]::GetEnvironmentVariable("HTTPS_PROXY", "User")
[Environment]::GetEnvironmentVariable("HTTP_PROXY", "Machine")
[Environment]::GetEnvironmentVariable("HTTPS_PROXY", "Machine")

# 2. 若上方返回了 127.0.0.1:xxxx，执行清理（清理用户级残留无需重启，清理系统级需管理员权限）
[Environment]::SetEnvironmentVariable("HTTP_PROXY", $null, "User")
[Environment]::SetEnvironmentVariable("HTTPS_PROXY", $null, "User")
[Environment]::SetEnvironmentVariable("ALL_PROXY", $null, "User")
```

同时，建议一并核对常用开发工具的独立配置（如未设置则不会有输出，属于安全只读自查）：

```bash
# 检查并按需清理 Git / npm / pip 残留代理（跨平台通用）
git config --global --get http.proxy
git config --global --get https.proxy
# 若查出失效本地代理，取消注释下方两行执行清理：
# git config --global --unset http.proxy
# git config --global --unset https.proxy

npm config get proxy
npm config get https-proxy
# 若查出失效本地代理，执行：npm config delete proxy && npm config delete https-proxy
```

## macOS 系统网络恢复（`networksetup`、`scutil --dns` 与网络扩展）

macOS 的代理配置是按 **「网络服务（Network Service）」** 分别存储的（例如 `Wi-Fi` 、 `USB 10/100/1000 LAN` 、 `Thunderbolt Bridge` ）。很多用户只清除了 Wi-Fi 的代理，却忘了昨天插过一次网线或拓展坞，结果今天一插扩展坞又立刻断网。

### 第 1 步：只读诊断检查

打开 macOS **终端（Terminal）** ，执行以下只读命令列出所有网络服务及其代理和 DNS 状态：

```bash
# 1. 列出本机所有网络服务名称（带星号 * 表示被禁用，通常核心为 Wi-Fi 或 Ethernet）
networksetup -listallnetworkservices

# 2. 检查 Wi-Fi 接口的 HTTP / HTTPS / SOCKS / 自动代理(PAC) 状态
networksetup -getwebproxy "Wi-Fi"
networksetup -getsecurewebproxy "Wi-Fi"
networksetup -getsocksfirewallproxy "Wi-Fi"
networksetup -getautoproxyurl "Wi-Fi"

# 3. 检查 Wi-Fi 当前 DNS 服务器是否被改写为 127.0.0.1 或 198.18.0.2
networksetup -getdnsservers "Wi-Fi"

# 4. 查看系统完整 DNS 解析器树（重点观察 resolver #1 是否指向异常私有地址）
scutil --dns | head -n 45
```

### 第 2 步：一键清理 macOS 代理与 DNS 残留

如果您的主要联网接口名为 `"Wi-Fi"` （若使用有线网卡，请将下面引号内的名称替换为第一步查到的实际服务名，如 `"USB 10/100/1000 LAN"` ），执行以下命令即可干净复位：

```bash
# 1. 关闭 Wi-Fi 下的所有手动代理及 PAC 自动代理开关
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
networksetup -setautoproxystate "Wi-Fi" off

# 2. 将 Wi-Fi 的 DNS 恢复为路由器自动下发（Empty 表示清空自定义静态 DNS，恢复 DHCP）
networksetup -setdnsservers "Wi-Fi" "Empty"

# 3. 刷新 macOS 系统级 DNS 解析缓存
sudo dscacheutil -flushcache
sudo killall -HUP mDNSResponder
```

如果您希望一次性把所有启用的物理网络服务（Wi-Fi 与各种有线网卡）全部清理一遍，可使用以下安全循环脚本（仅关闭代理状态与重置 Empty DNS，不删除任何网络接口）：

```bash
# 自动遍历所有非禁用的网络服务，批量关闭残留代理开关
while IFS= read -r service; do
  case "$service" in
    "An asterisk"*|""|\**) continue ;;
    *)
      echo "正在复位网络服务代理状态: $service"
      networksetup -setwebproxystate "$service" off 2>/dev/null
      networksetup -setsecurewebproxystate "$service" off 2>/dev/null
      networksetup -setsocksfirewallproxystate "$service" off 2>/dev/null
      networksetup -setautoproxystate "$service" off 2>/dev/null
      ;;
  esac
done < <(networksetup -listallnetworkservices)
```

### 第 3 步：检查 macOS 幽灵 VPN 配置与 `utun` 残留

如果代理和 DNS 都已清理，但 `ifconfig` 里依然有一个已卸载软件留下的 `utun` 接口劫持着默认路由：
1. 打开 **「系统设置 -> 网络 -> VPN 与过滤条件」** 。
2. 检查「VPN」与「过滤条件与代理」两栏，若发现已经卸载掉的客户端名称仍显示为「已连接」或带有状态开关，点击右侧感叹号图标将其 **「移除配置」** 或关闭对应网络过滤扩展。
3. 最后关闭 Wi-Fi 开关等待 3 秒后再重新打开，使系统重建干净的默认网关路由。

### 第 4 步：排查 macOS「自动代理发现（WPAD）」与多网络位置残留

除了 HTTP/HTTPS/SOCKS 三个开关外，macOS 的网络服务还支持 **「自动代理发现（Auto Proxy Discovery / WPAD）」** 以及多套 **「网络位置（Location）」** 配置。如果某些软件曾激活过自动发现开关，或您以前切换过不同的网络位置，可执行以下只读核对与清理命令：

```bash
# 1. 只读查看 macOS 底层全局代理汇总字典（一目了然排查所有残留项）
scutil --proxy

# 2. 若输出中发现 ProxyAutoDiscoveryEnable : 1，将其关闭（将 Wi-Fi 替换为实际接口名）
networksetup -setproxyautodiscovery "Wi-Fi" off
```

如果您曾在macOS「系统设置 -> 网络 -> 左下角或底部菜单“位置（Location）”」里建立过专门的代理测试位置，退出软件后若发现参数反复回弹，把网络位置切回默认的 **「自动（Automatic）」** 并重新执行一次上述清理即可彻底根除历史配置残留。

## Linux 桌面与无头环境恢复（`gsettings`、`nmcli`、`resolvectl`）

Linux 环境下代理残留往往分散在桌面环境设置（GNOME / KDE）、终端 Shell 环境变量以及 NetworkManager / `systemd-resolved` DNS 服务中。

### 1. 清理 GNOME / KDE 桌面系统代理与终端变量

```bash
# 1. 只读检查 GNOME 当前代理模式（none 为关闭，manual 为手动）
gsettings get org.gnome.system.proxy mode 2>/dev/null

# 2. 若返回 'manual' 或 'auto'，执行复位关闭桌面系统代理
gsettings set org.gnome.system.proxy mode 'none' 2>/dev/null

# 3. 检查当前终端会话是否残留代理环境变量，如有则立即取消
env | grep -iE "http_proxy|https_proxy|all_proxy"
unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY
```

同时检查您的 `~/.bashrc` 、 `~/.zshrc` 或 `/etc/environment` 中，过去是否手动写入过固定代理行。若有，请使用编辑器注释或删除该行后新开终端窗口验证。

### 2. 使用 `nmcli` 与 `resolvectl` 恢复 Linux DNS 解析

在 Ubuntu 22.04/24.04、Debian、Fedora 等主流发行版中，若开启过 TUN 模式后非正常退出， `/etc/resolv.conf` 或 `systemd-resolved` 上游可能依然指向失效的代理本地 DNS。

```bash
# 1. 只读查看当前所有网络连接名称与 systemd-resolved DNS 状态
nmcli connection show --active
resolvectl status 2>/dev/null | head -n 35
ls -la /etc/resolv.conf

# 2. 清理特定 NetworkManager 连接（将 "<连接名>" 替换为上方第一条命令查到的 NAME，如 "Wired connection 1"）的自定义 DNS
sudo nmcli connection modify "<连接名>" ipv4.dns "" ipv4.ignore-auto-dns no
sudo nmcli connection up "<连接名>"

# 3. 重启 systemd-resolved 并刷新 DNS 缓存（适用于桌面及现代服务器）
sudo systemctl restart systemd-resolved
sudo resolvectl flush-caches 2>/dev/null
```

如果上述命令执行后 `/etc/resolv.conf` 是一个被旧透明代理软件改写过的普通静态文件（而非指向 `/run/systemd/resolve/stub-resolv.conf` 的软链接），且里面只有 `nameserver 127.0.0.1` 或 `198.18.0.2` ，在确认服务已停止后可先备份该文件 `sudo cp /etc/resolv.conf /etc/resolv.conf.bak` ，再按发行版文档恢复 NetworkManager 自动生成或重建标准软链接。

### 3. OpenWrt 路由器插件停用后的局域网恢复要点

如果您在 OpenWrt 路由器上使用 OpenClash（ `v0.48.002` ）、PassWall2（ `26.12.1-1` ）或 Nikki（ `v1.27.0` ），在停用或卸载插件后出现全屋设备断网，**切忌直接无差别清空 `nftables` / `iptables`** （否则可能导致路由器 WAN 口 NAT 失效）。规范恢复动作如下：
1. 在 LuCI 后台进入对应插件页面点击 **「停止运行 / 禁用自启动」** 。
2. 通过 SSH 检查并重启系统原生 DHCP/DNS 服务 `dnsmasq` 与防火墙 `firewall` ，让路由器按出厂逻辑重建 NAT 与 DNS 转发：

```sh
# OpenWrt SSH 规范恢复原生 dnsmasq 与防火墙规则
/etc/init.d/dnsmasq restart
/etc/init.d/firewall restart
```

## 移动端退出或卸载代理后的断网恢复（Android 与 iOS 专项）

桌面电脑有系统代理开关，而手机端虽然没有传统意义上的“全局 `127.0.0.1` 代理开关”（除非用户手动在 Wi-Fi 详情里填过 HTTP 代理），但在关闭或卸载 v2rayNG（ `2.3.15` ）、Clash Meta for Android（ `v2.11.38` ）、Shadowrocket、Stash 或 Quantumult X 后，依然有两类高发设置会导致手机完全断网：

### 1. Android：“始终开启的 VPN”与“阻止无 VPN 的连接”锁死全网

部分用户为了防止后台掉线漏流，曾在手机「系统设置 -> 网络和互联网 / 连接与共享 -> VPN」中开启过高级选项。一旦代理软件被停用、崩溃或卸载，手机就会立即进入“无网”状态：
- **故障元凶：** 同时开启了 **「始终开启的 VPN（Always-on VPN）」** 与 **「阻止无 VPN 的连接（Block connections without VPN）」** 。后者是一条系统级硬阻断策略——只要 VPN 隧道没连上，系统就会直接丢弃所有普通 Wi-Fi 和 4G/5G 流量。
- **恢复步骤：** 打开手机系统「设置 -> VPN」，找到对应客户端的 VPN 配置条目，点击右侧齿轮图标 -> 关闭「阻止无 VPN 的连接」与「始终开启的 VPN」；如果软件已卸载但列表中仍残留空壳配置，直接点击 **「忘记 VPN（删除配置）」** 。
- **额外检查 Wi-Fi 静态代理与私人 DNS：** 如果您在连公司/校园 Wi-Fi 时手动填过手机 Wi-Fi 详情里的「代理：手动（`127.0.0.1`）」或「私人 DNS（Private DNS）」，退出软件后请将 Wi-Fi 代理改回 **「无」** ，并将「私人 DNS」改回 **「自动」** 。

### 2. iOS / iPadOS：“按需连接（Connect On Demand）”循环重连或残留配置

在 iPhone / iPad 上，如果打开过客户端里的「按需连接」或使用某些工具的全局规则后强退/卸载，系统经常在锁屏唤醒或切换蜂窝网络时不断尝试拉起已失效的隧道，导致 Safari 一直转圈卡死：
- **恢复步骤：** 打开 iPhone **「设置 -> 通用 -> VPN 与设备管理 -> VPN」** 。
- 确认当前状态为「未连接」。如果软件已卸载但列表里仍留有旧描述条目，点击右侧的 **「i」图标 -> 删除 VPN** 。
- 若列表里有多个曾经装过的代理软件（如 Shadowrocket、Stash、Surge 5、SFI），确保它们右侧的「按需连接」开关全部处于关闭状态；最后打开飞行模式 5 秒再关闭，刷新蜂窝与 Wi-Fi 路由表即可恢复。

## 浏览器与桌面应用重启验证（为什么清了代理 Chrome 还打不开？）

非常多用户在严格执行完上面的命令后，发现一个令人抓狂的现象：**明明终端 `curl -I https://www.baidu.com` 已经返回 `200 OK` ，或者电脑上的 Edge 已经恢复上网，可每天用的 Chrome（或微信内置浏览器、VS Code）依然报 `ERR_PROXY_CONNECTION_FAILED` ！**

### 原因：Chromium 内核的持久化连接池与内部状态缓存

Chrome、Edge 以及基于 Electron 的应用（VS Code、Notion、Discord、Slack）在运行期间，会在内存和进程后台维持长连接复用池与独立代理配置缓存。尤其在 Windows 和 macOS 上，您点右上角红叉或“X”关闭最后一个窗口时，**浏览器后台进程默认并没有真正退出** （仍勾选了“关闭后继续运行后台应用”）。因此它一直抱着崩溃前的旧代理地址不放。

### 三步验证与强制重启清单

1. **彻底结束浏览器全部进程：**
   - **Windows：** 在系统托盘（右下角任务栏）右键 Chrome/Edge 图标选择「退出」，或在 Chrome 地址栏输入 `chrome://quit` 回车（Edge 输入 `edge://quit` ），确保任务管理器中无残留 `chrome.exe` / `msedge.exe` 。
   - **macOS：** 使用 **`Command + Q`** 彻底退出浏览器（确保程序坞图标下方小黑点消失），而不仅是点击左上角红色关闭按钮。
2. **手动触发浏览器内部代理与 DNS 缓存重载（如不想重开大量标签页）：**
   - 在 Chrome 新标签页访问 `chrome://net-internals/#proxy` ，点击 **「Re-apply settings」** 按钮强制重新读取系统代理状态。
   - 紧接着切换到 `chrome://net-internals/#dns` ，点击 **「Clear host cache」** 清除残留的 Fake-IP `198.18.x.x` 域名映射缓存。
3. **验证链路彻底通畅：** 打开一个新的无痕/隐私窗口访问常用直连站点（如国内门户或搜索引擎），确认不再依赖旧缓存后，即代表恢复圆满完成。

### 千万别漏掉：Firefox（火狐）与独立客户端的“私有代理开关”

和 Chrome/Edge 直接读取操作系统代理不同，**Mozilla Firefox（火狐浏览器）** 以及微信电脑版、Telegram Desktop、Steam 等软件允许用户设置独立于操作系统之外的私有代理：
- **Firefox 排查路径：** 打开右上角菜单「设置 -> 常规 -> 滑到底部“网络设置” -> 设置」，如果此前为了防串流或分流手动选过「手动代理配置」或「自动代理配置 URL（PAC）」，即使把 Windows/macOS 系统代理彻底关掉，Firefox 依然会按自己的配置去连死端口。将其切回 **「使用系统代理设置」** 或 **「不使用代理」** 即可。
- **Telegram / 微信桌面端排查：** Telegram 登录界面右上角（或设置 -> 高级 -> 连接类型）若曾手动添加过 `SOCKS5 127.0.0.1:10808` ，必须切回「使用系统代理」或「直接连接」；微信 PC 端登录弹窗右上角齿轮里的「开启代理」同理。

## 最终基线校验：三分钟全链路连通性自检表

完成上述清理后，请用下方三行跨平台只读验证确认网络已回到 100% 干净状态（全程不依赖任何外部第三方测速网站）：

| 验证项目 | Windows 验证命令 | macOS / Linux 验证命令 | 恢复正常的预期结果 |
|---|---|---|---|
| 1. IP 基础路由直连 | `Test-NetConnection 223.5.5.5 -Port 53` | `ping -c 3 223.5.5.5` | 成功收到回包，证明物理网卡与路由已通 |
| 2. 系统直连 DNS 解析 | `Resolve-DnsName www.baidu.com` | `nslookup www.baidu.com` | 返回真实的公网 IP，而不是 `198.18.x.x` 或 `127.0.0.1` |
| 3. 无代理 HTTP 直连 | `curl.exe -I https://www.baidu.com` | `curl -I https://www.baidu.com` | 迅速返回 `HTTP/1.1 200 OK` 或 `HTTP/2 200` |

如果三项全部通过但某个单独软件仍然无法联网，请检查该软件自身的独立设置面板（例如微信电脑版登录界面的「网络代理设置」、QQ 的「代理设置」、Git 的 `git config --global --list` 中的 `http.proxy` 或 Steam/企业客户端内置代理），将其从「使用 HTTP/SOCKS 代理」改回 **「不使用代理」** 即可。

### 常见断网报错代码（浏览器与命令行）速查对照表

恢复过程中如果遇到以下精准报错代码，可直接对照定位当前卡在哪一层残留，无需重复从头摸索：

| 客户端 / 终端 | 常见断网报错代码或提示语 | 对应的精准残留层级 | 立即执行的修复动作 |
|---|---|---|---|
| Chrome / Edge | `ERR_PROXY_CONNECTION_FAILED` | 系统手动 HTTP/SOCKS 代理或 PAC 仍指向 `127.0.0.1` | 清理 `Internet Settings` / `networksetup` 代理开关后彻底重启浏览器 |
| Chrome / Edge | `ERR_TUNNEL_CONNECTION_FAILED` | 代理端口半失效或 HTTPS 代理隧道握手失败 | 检查是否还存在 PAC 脚本 `AutoConfigURL` 或浏览器扩展插件（如 SwitchyOmega）接管 |
| Chrome / Edge | `DNS_PROBE_FINISHED_BAD_CONFIG` | 网卡 DNS 仍指向已关闭的 `127.0.0.1` 或 `198.18.0.2` | 将物理网卡 DNS 恢复为自动获取（DHCP）并刷新系统 DNS 缓存 |
| Chrome / Edge | `DNS_PROBE_FINISHED_NXDOMAIN` / `ERR_NAME_NOT_RESOLVED` | 浏览器自身 DNS 缓存残留 Fake-IP 映射，或 Linux `/etc/resolv.conf` 失效 | 访问 `chrome://net-internals/#dns` 点击 Clear host cache；Linux 检查 `resolvectl` |
| Safari（macOS） | “Safari 浏览器打不开页面，因为无法与服务器建立安全连接 / 找不到服务器” | macOS 其他网卡服务残留代理、网络扩展过滤未关或 `mDNSResponder` 缓存未刷 | 遍历 `networksetup` 关闭所有接口代理并执行 `sudo killall -HUP mDNSResponder` |
| 终端 `curl` / `git` | `curl: (7) Failed to connect to 127.0.0.1 port 7890` | Shell 环境变量 `http_proxy` 或 `~/.gitconfig` 残留 | 执行 `unset http_proxy https_proxy all_proxy` 并清理 `~/.zshrc` / `.gitconfig` |

### 只读排查系统 `hosts` 文件与防火墙残留规则

极少数情况下，某些老旧网络加速工具在崩溃前可能向系统 `hosts` 文件写入过临时域名绑定，或在退出后让浏览器插件（如 Proxy SwitchyOmega）继续劫持着代理状态：
1. **检查浏览器扩展接管：** 如果只有 Chrome 断网而其他软件正常，检查右上角扩展程序里是否装有 **SwitchyOmega** 或同类代理切换插件，确认其当前处于 **「直接连接（Direct）」** 或 **「系统代理（且系统代理已关闭）」** 状态，而不是锁定在某个已失效的 `PROXY 127.0.0.1:7890` 情景模式上。
2. **只读查看系统 `hosts` 是否被写入异常重定向：**

```powershell
# Windows PowerShell 只读查看 hosts 文件末尾是否有不明代理工具写入条目
Get-Content -Path "$env:SystemRoot\System32\drivers\etc\hosts" | Select-Object -Last 25
```

```bash
# macOS / Linux 只读查看 /etc/hosts 末尾条目
tail -n 25 /etc/hosts
```

如果 `hosts` 里除了默认的 `127.0.0.1 localhost` 和 `::1 localhost` 之外，出现了某款已卸载代理工具强行写入的大量自定义映射并导致访问异常，建议先完整复制备份原文件，再仅删除确认由该工具写入的标注行（切勿删除系统的 `localhost` 基础解析行）。

### 多系统账户与浏览器策略（Group Policy / 管理员提权隔离）核对

部分公司配发的办公电脑或多人共用的家庭电脑，在排障时还会遇到“当前用户明明把代理关了，但某个软件还是走代理”的隔离现象：
1. **Windows 管理员账户与普通用户注册表隔离：** 系统代理设置存放在 `HKEY_CURRENT_USER` （当前登录用户）之下。如果您平时用标准账户登录，但此前曾“以管理员身份”在另一个高权限账户环境运行过某些工具，两个账户的 `Internet Settings` 与环境变量互不相同。需要确保在日常实际使用的登录用户下执行前文的清理命令。
2. **浏览器企业策略强制锁定（ `chrome://policy` ）：** 如果电脑曾经加入过公司域控或安装过企业安全客户端，您在浏览器设置里可能看到代理选项呈灰色不可修改状态。此时可在地址栏输入 `chrome://policy` （或 `edge://policy` ）只读查看是否存在强制下发的 `ProxySettings` 策略——此类锁定属于企业 IT 管理员合规策略，切勿尝试破解绕过，联系公司 IT 支持确认即可。

### 完整恢复确认清单（五项全部通过即可放心使用）

在宣布故障彻底排除前，建议花 30 秒对照核对以下五项状态：
1. **系统代理开关：** Windows `ProxyEnable` 等于 `0` 且 `AutoConfigURL` 为空；macOS 所有网络服务代理开关均为 `Off` ；Linux `gsettings` 模式为 `none` 。
2. **网卡 DNS 分配：** 物理网卡（WLAN / 以太网）均已恢复为路由器 DHCP 自动获取，不再包含 `127.0.0.1` 或 `198.18.0.2` 。
3. **浏览器与扩展：** Chrome / Edge 已彻底退出全部后台进程并重启，且扩展列表里的代理插件已切回直连模式。
4. **终端环境变量：** PowerShell / zsh 中执行环境变量检查无残留代理指向死端口。
5. **直连验证通过：** `nslookup` 返回真实公网 IP 且常用直连门户站点秒开无报错。

### 兜底级网络栈重置（仅在前文所有恢复步骤均失效时作为最后手段）

如果在极少数情况下，您曾经安装过多个已停更的底层驱动级网络软件（如老旧 TAP-Windows 驱动、冲突的第三方加速驱动或已损坏的 `LSP` / `Winsock` 协议链），导致前面清空注册表代理、还原 DHCP DNS 和重启浏览器后依然无法连通直连网站，再考虑使用操作系统自带的兜底重置工具。**注意：以下操作会影响系统所有虚拟网卡与自定义网络配置，执行前请确保手头没有正在运行的远程桌面连接或企业专线配置。**

1. **Windows 兜底网络栈重置（需要以管理员身份运行 CMD / PowerShell，执行后必须重启电脑）：**

```cmd
:: 仅在常规代理与 DNS 清理无效后作为最后兜底使用（将重置 Winsock 目录与 TCP/IP 协议栈，需重启生效）
netsh winsock reset
netsh int ip reset
```

2. **macOS 重建干净的 Wi-Fi 网络服务接口（图形安全操作，无需直接删除系统配置文件）：**
   如果 macOS 的 Wi-Fi 接口在多次异常断开后出现路由表卡死、DHCP 始终无法获取到网关 IP，可打开 **「系统设置 -> 网络」** ，选中当前的「Wi-Fi」服务，点击右下角或服务菜单中的「删除服务（移除）」，等待 3 秒后再点击下方「+」号按钮重新「添加服务 -> 接口选择 Wi-Fi」。这比手动去终端删除系统底层 `plist` 配置文件更安全、更可控。

## 预防“退出即断网”的五条日常工程习惯

1. **永远使用“正常退出”代替强杀进程：** 关闭软件时从菜单栏图标或托盘右键点击「退出（Quit）」，切勿养成直接去任务管理器或活动监视器杀进程的习惯。
2. **卸载软件前先关开关再卸服务：** 正确卸载顺序永远是「关闭系统代理 -> 关闭 TUN 模式 -> 卸载服务模式（Service Mode）-> 退出客户端 -> 运行卸载程序」。
3. **关闭系统的“随开机启动代理”与强行接管冲突：** 如果电脑频繁切换公司内网与家庭网络，不建议开启代理软件“开机自动接管全局”，需要用时再开启更稳妥。
4. **不在全局环境写死本地代理：** 终端用 `export https_proxy=...` 仅在当前窗口临时生效即可，绝不永久写进 `~/.zshrc` 或 Windows 系统环境变量。
5. **留存离线恢复口诀：** 记住最核心的两条原则——网页报 `ERR_PROXY_CONNECTION_FAILED` 先查系统代理开关 `127.0.0.1` ；网页报 `DNS_PROBE_FINISHED` 且能 `ping` 通 `223.5.5.5` 先把网卡 DNS 还原为自动获取（DHCP）。

### 恢复后的只读终检：确认无后台僵尸进程与虚拟网卡仍在运行

如果您担心虽然恢复了上网，但已卸载的旧软件服务仍在后台悄悄运行占用内存或端口，可以执行一次零风险终检：在 Windows 上运行 `netstat -ano | findstr "7890 7897 10808"` 与 `Get-Service | Where-Object { $_.Name -match "clash|verge|mihomo|sing" }` ；在 macOS 上运行 `lsof -nP -iTCP:7890,7897,10808 -sTCP:LISTEN` 与 `scutil --nc list` 。确认结果全为空或无意外活跃连接，即可放心继续日常工作。

## 返回诊断中心或查阅关联教程

- 交互式选型排查：[回到网络软件故障诊断中心](/diagnostics/)
- 安装与启动排查：[代理软件无法安装或启动闪退排查指南](/diagnostics/install-and-launch-failures/)
- 订阅导入排查：[订阅导入失败与订阅更新超时排查指南](/diagnostics/subscription-import-update-errors/)
- 隧道与冲突排查：[节点连接超时、TUN 模式异常与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/)
- DNS 与应用分流：[连接后部分应用或网站不可用排查](/diagnostics/dns-and-partial-app-failures/)

## 常见问题解答

### 重装代理软件恢复上网后依然发现节点全超时，这和退网断网有关吗？
退网残留主要表现为直连国内网站失败或报错 `ERR_PROXY_CONNECTION_FAILED`。如果直连网页已经彻底恢复正常，仅重新打开代理后节点全红，则多半属于本机时间漂移、服务商节点维护或套餐状态变化，请回到控制面板核对账户状态后再试。

### 为什么强制关闭代理软件或直接卸载后，Chrome 报错 `ERR_PROXY_CONNECTION_FAILED` ？
因为软件在正常运行期间将操作系统代理设置改成了 `127.0.0.1:7890` 或 `7897` 等本地端口。强制结束或直接卸载跳过了软件正常的退出清理流程，系统代理开关仍保持开启。浏览器仍在试图把流量发给已经不存在的本地端口，从而报错拒绝连接。

### 有没有不用敲命令、十秒钟快速恢复断网的办法？
如果代理软件还没有被卸载，最快的恢复方法就是 **重新打开该代理软件一次，等待主界面启动完成，然后通过软件菜单或托盘图标点击正常的「退出（Quit）」** 。绝大多数客户端会在正常退出事件中自动把系统代理与网卡 DNS 还原。

### 我已经关闭了 Windows 设置里的手动代理，为什么浏览器和系统更新依然上不去网？
有三个常见遗漏点：第一是同一页面的「使用设置脚本（PAC 地址）」开关仍未关闭；第二是曾经开启过 TUN 模式，导致网卡 IPv4 的 DNS 服务器仍停留在 `127.0.0.1` 或 `198.18.0.2` ，必须改回自动获取（DHCP）；第三是部分命令行工具或系统组件读取的 `netsh winhttp` 代理未被同步清空，需执行 `netsh winhttp reset proxy` 。

### 为什么系统代理和 DNS 都还原了，微信能用但 Chrome 还是打不开网页？
这是因为 Chrome、Edge 等基于 Chromium 的浏览器会在关闭窗口后继续保留后台驻留进程，并缓存着旧的系统代理参数与 Fake-IP 解析结果（ `198.18.x.x` ）。您需要在地址栏访问 `chrome://quit` 彻底杀掉全部后台进程后重启，或者在 `chrome://net-internals/#proxy` 与 `#dns` 中手动重载代理设置并清空主机缓存。

### macOS 使用 `networksetup` 清理完 Wi-Fi 代理，插上网线扩展坞后为什么又断网了？
因为 macOS 对每一个独立的硬件网络接口（例如 `Wi-Fi` 与 `USB 10/100/1000 LAN` ）分别维护独立的代理和 DNS 开关。如果代理软件曾经在您插着有线网卡时开启过系统代理，那么拔掉后再插上网线时，有线接口的残留开关依然处于勾选状态。先用 `networksetup -listallnetworkservices` 查出所有接口名称并逐一关闭即可。

### 退出代理后为什么所有网站都提示“找不到服务器的 IP 地址”，但能 ping 通 `223.5.5.5` ？
这 100% 是 **DNS 残留故障** 。说明底层网络物理连接完好，但当前网卡的 DNS 服务器地址被代理软件临时改写成了 `127.0.0.1` 或 `198.18.0.2` ，软件退出后本机已无 DNS 服务监听该地址。Windows 可在网卡属性中将 DNS 改回“自动获取（DHCP）”，macOS 执行 `networksetup -setdnsservers "Wi-Fi" "Empty"` 即可瞬间恢复。

### 我把电脑的代理彻底还原后，为什么终端里的 `git push` 或 `npm install` 还是报错连接 `127.0.0.1:7890` 失败？
这是因为您之前可能在终端配置文件（ `~/.zshrc` 、 `~/.bash_profile` ）或 Git 全局配置（ `~/.gitconfig` ）中手动写入过静态代理地址。请执行 `env | grep -i proxy` 与 `git config --global --get http.proxy` 核对，删除或取消对应的配置行后重开终端窗口即可。

### 在 Linux 桌面系统上关闭软件后断网，该怎么同时处理桌面代理和 `systemd-resolved` DNS？
在 GNOME 桌面环境先运行 `gsettings set org.gnome.system.proxy mode 'none'` 关闭图形代理；接着用 `resolvectl status` 检查 DNS 状态，通过 `nmcli` 将对应网络连接的自定义 DNS 清空并恢复自动获取，最后重启 `systemd-resolved` 并执行 `resolvectl flush-caches` 清空旧缓存即可。

### 重启路由器或断开重连 Wi-Fi 能不能解决电脑退出代理软件后的断网问题？
通常不能彻底解决系统代理残留。重启路由器只能刷新设备重新获取的 DHCP 网关和 DNS，如果 Windows 注册表里的 `127.0.0.1:7890` 手动代理开关依然开启，或者物理网卡上被强行写死了静态 DNS `198.18.0.2` ，重连 Wi-Fi 后浏览器依然会继续往失效本地端口发包。必须按照本文对应平台的代理开关与 DHCP DNS 恢复步骤清理后才能根治。
