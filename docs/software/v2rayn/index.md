---
title: "v2rayN下载与使用指南：多核心、节点管理与配置格式"
shortTitle: "v2rayN"
description: "了解v2rayN的官方入口、多核心、节点管理与配置格式、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "v2rayN"
operatingSystem: "Windows, macOS, Linux"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# v2rayN客户端详解：多核心、节点管理与配置格式、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>v2rayN是面向Windows、macOS、Linux的网络配置与连接管理软件档案。本文重点研究多核心、节点管理与配置格式，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明支持Xray、sing-box等核心及三大桌面平台；具体协议按选用核心与版本核对。
</div>

<OfficialSourcePanel clientId="v2rayn" />

## 1. 软件核心档案与技术规格

v2rayN 是由开发者 `2dust` 长期维护的老牌桌面通用代理客户端。早期 6.x 及之前版本主要基于 Windows WPF 构建，自 7.x 世代迁移至跨平台 Avalonia UI 框架后，正式覆盖 Windows、macOS 与 Linux 三大桌面平台。与单内核客户端最大的不同在于，v2rayN 本质上是一套「多核心节点调度与配置生成器」：用户在同一套节点列表中维护 URI、Base64 订阅或自定义配置文件，软件界面根据节点协议或用户指定的核心类型，动态生成 `Xray JSON`、`sing-box JSON` 或调用 `Mihomo` 内核执行实际加密转发。以下为已核验档案规格：

| 参数项 | 核验记录 | 工程选型提示 |
|---|---|---|
| **软件名称 / 别名** | v2rayN | 注意与同作者维护的 Android 端 [v2rayNG](/software/v2rayng/) 严格区分 |
| **软件分类** | 桌面通用代理客户端 | 以节点列表管理与多核心调度为强项，非单纯 Clash 规则界面 |
| **支持平台** | [Windows](/software/windows/) / [macOS](/software/macos/) / [Linux](/software/linux/) | 跨平台由 7.x 架构提供；老旧 6.x 仅限 Windows |
| **CPU 架构** | `x64` · `ARM64` | Windows 与 Linux 区分 `64`（x64）与 `arm64`；macOS 区分 `arm64` 与 `x64` |
| **系统要求** | Windows 10+ / macOS / Linux | 部分非自包含发行包依赖系统 .NET 运行时，建议新手选完整捆绑包 |
| **底层内核** | Xray-core / sing-box / Mihomo | 多核心并行调度，默认可按协议自动匹配或手工指定运行核心 |
| **协议覆盖（资料）** | VLESS、VMess、Trojan、Shadowsocks、Hysteria 2、TUIC、Socks | 并非所有核心均支持全部协议，例如 TUIC 需匹配 `sing-box` 或 `Mihomo` |
| **配置与订阅格式** | Xray JSON / sing-box JSON / URI 链接 ｜ Base64 / V2RayN 订阅 / SIP008 / sing-box JSON | 原生强兼容 URI 与 Base64 订阅；自定义 JSON 支持高阶分流 |
| **许可与费用** | GPL-3.0 开源（免费开源） | 源码完全公开于 GitHub，不存在付费激活码或官方账号体系 |
| **官方核验版本** | `7.25.6`（发布日期 `2026-10-11`） | 核验来源为官方 GitHub Releases 接口返回记录 |
| **最后核验日期** | `2026-12-14` | 实际安装前请以官方 Releases 最新资产列表为准 |

## 2. 安装前核对与基础使用步骤

部署 v2rayN 时，最容易出错的环节是选错「带核心捆绑包」与「纯界面无核心包」，以及混淆 Base64 节点订阅与 Clash YAML 订阅。完整分步演示可延伸查阅 [v2rayN 安装与基础配置指南](/guides/v2rayn-setup/) 。

<GuideSteps
  title="v2rayN 核验安装与导入基础流程"
  platform="Windows / macOS / Linux"
  :prerequisites="[
    '确认设备操作系统满足要求：Windows 10+ / macOS / Linux',
    '仅通过上方官方来源入口获取安装文件或商店授权，不下载第三方修改版',
    '准备好合规的自建节点或机场订阅链接（支持 Base64 / V2RayN 订阅 / SIP008 / sing-box JSON）'
  ]"
  :steps="[
    { heading: '核对架构与来源完整性', detail: '访问官方入口，对比自身 CPU 架构（x64/ARM64）；GitHub 开源项目建议对照官方 Releases SHA-256 校验值。' },
    { heading: '安装并检查冲突进程', detail: '安装完成后，确保本机没有同时运行其它占用 7890 / 10808 端口的代理软件或冲突 VPN。' },
    { heading: '导入订阅并核对格式', detail: '在配置/订阅管理栏粘贴对应格式订阅并拉取节点；若导入失败，优先核对本机系统时间与订阅格式是否匹配。' },
    { heading: '开启系统代理或 TUN 验证', detail: '先开启基础系统代理测试浏览器连通性；如命令行/桌面软件未走代理，再按需启用 TUN 虚拟网卡权限。' }
  ]"
  rollback="如需卸载或停止使用，请先在软件界面手动关闭「系统代理」与「TUN 模式」再完全退出程序；若退出后网页打不开，请参照退出后断网恢复指南清理系统代理残留。"
/>

## 3. 优点、已知限制与商业边界说明

### 核心工程优势
- **多核心自由切换，协议覆盖极广**：在桌面客户端中，v2rayN 是极少数能在同一个界面里无缝调用 `Xray-core`、`sing-box` 与 `Mihomo` 的工具。自建节点用户使用 `VLESS + REALITY + XTLS Vision` 时可发挥 `Xray-core` 原生优势；需要 `Hysteria 2` 或 `TUIC` 配合 TUN 虚拟网卡时，可直接由 `sing-box` 核心接管。
- **URI 单节点与 Base64 订阅原生友好**：对于同时使用多个自建服务器、单条分享链接（`vless://`、`vmess://`、`ss://`）或标准 Base64 订阅的工程师用户，v2rayN 支持直接从剪贴板批量导入、独立编辑每个节点的传输参数（SNI、ALPN、Fingerprint、Flow）以及独立测速真连接延迟（Real Delay）。
- **自定义路由规则与路由集管理**：内置基础绕过大陆规则，并允许用户按域名、IP CIDR、进程名或端口自定义 `Routing` 规则集，甚至直接导入完整的自定义 `Xray JSON` 或 `sing-box JSON` 配置文件运行。

### 已知限制与使用边界
- **截止核验状态说明**：截至 `2026-12-14` 已完成官方仓库与稳定版 `7.25.6` 发布记录核对，安装前请对照官方 Releases 确认压缩包是否包含核心文件；本站不直接托管任何可执行文件。
- **跨核心切换存在参数兼容差异**：不同核心对传输字段的严格度与命名不同。例如同一条 `VLESS` 节点若存在非标准 `alpn` 或特殊 `utls` 指纹参数，在 `Xray-core` 下可正常握手，切换到 `sing-box` 或 `Mihomo` 时可能报错或超时，切勿默认认为三套核心 100% 互通。
- **非图形化 YAML 规则编辑器**：若机场仅下发结构复杂的 Clash YAML（包含多层嵌套 `proxy-groups` 与复杂 `rule-providers`），虽然新版可通过对应内核或转换方式加载，但整体交互逻辑仍以节点列表为中心，习惯策略组面板的用户可评估搭配 Clash 系客户端。

### 商业界限声明
v2rayN 是基于 `GPL-3.0` 协议发布的开源免费软件，与任何网络服务商或机场品牌不存在商业隶属关系。软件自身不提供任何境外服务器节点或免费流量；同样，任何机场网站中标注的「v2rayN 专用客户端下载」若指向非 `github.com/2dust/v2rayN` 域名，均存在篡改或捆绑风险，应以官方仓库为唯一核验入口。

## 4. 底层架构、配置格式解剖与内核边界

理解 v2rayN 的关键在于掌握「节点配置存储（GUI 层）」与「运行时核心配置生成（Core 层）」之间的转换关系。用户在界面中导入订阅或扫描二维码后，v2rayN 会将节点字段解析并保存在本地 SQLite 数据库（如 `guiNDB.db`）中；每当用户按下回车启动代理时，v2rayN 才会在 `binConfigs` 临时目录中动态拼装出一份标准 `config.json`（针对 `Xray-core` 或 `sing-box`），并通过子进程方式启动对应内核监听本地端口（常见默认本地端口为 `10808`）。

### 多核心调度与协议对应关系表

| 节点协议 / 特性 | Xray-core | sing-box | Mihomo | 选型与避坑要点 |
|---|---|---|---|---|
| **VLESS + XTLS Vision + REALITY** | 原生强兼容 | 兼容良好 | 兼容良好 | `flow=xtls-rprx-vision` 须严格检查 `fingerprint` 与 `shortId` 长度 |
| **VMess + WebSocket / gRPC** | 原生支持 | 原生支持 | 原生支持 | 极度依赖系统时钟准确度，误差超过 60–90 秒即握手失败 |
| **Hysteria 2** | 需核对核心版本 | 原生强兼容 | 原生支持 | 支持端口跳跃（`mport`）时需核对所选核心版本是否支持对应字段 |
| **TUIC v5** | 不推荐 / 非主力 | 原生支持 | 原生支持 | 遇到 `tuic://` 链接时应在节点设置中指定由 `sing-box` 或 `Mihomo` 启动 |
| **TUN 全局虚拟网卡模式** | 不原生内置完整 TUN | 原生主力承担 | 支持 | v2rayN 开启系统级 TUN 模式时，底层通常调度 `sing-box` 创建虚拟网卡 |

### URI 链接、Base64 订阅与 JSON 配置格式解剖
v2rayN 最常用的分享链接（URI）与配置格式各自承担不同角色：
1. **单节点 URI 链接**：例如 `vless://`、`trojan://` 与 SIP002 格式的 `ss://` 采用标准 URL 查询参数描述传输层，而传统 `vmess://` 则将 JSON 对象进行 Base64 编码后拼接在协议头之后。v2rayN 允许在编辑窗口中直接修改这些字段并切换核心。
2. **Base64 / SIP008 订阅**：服务商将多条 URI 链接用换行符拼接后整体做一次 Base64 编码返回，或是返回符合 Shadowsocks `SIP008` 规范的 JSON 数组。v2rayN 拉取后会自动逐行解码入库。
3. **底层运行 JSON 结构（以 Xray-core 典型结构为例）**：当需要精细化控制入站监听、路由分流（`geosite:cn` / `geoip:private`）与多出口负载均衡时，v2rayN 实际生成或加载如下结构的 `config.json`：

```json
{
  "log": {
    "loglevel": "warning"
  },
  "inbounds": [
    {
      "tag": "socks-in",
      "port": 10808,
      "listen": "127.0.0.1",
      "protocol": "socks",
      "settings": {
        "auth": "noauth",
        "udp": true
      },
      "sniffing": {
        "enabled": true,
        "destOverride": ["http", "tls", "quic"]
      }
    }
  ],
  "outbounds": [
    {
      "tag": "proxy",
      "protocol": "vless",
      "settings": {
        "vnext": [
          {
            "address": "example.domain.invalid",
            "port": 443,
            "users": [
              {
                "id": "00000000-0000-0000-0000-000000000000",
                "encryption": "none",
                "flow": "xtls-rprx-vision"
              }
            ]
          }
        ]
      },
      "streamSettings": {
        "network": "tcp",
        "security": "reality",
        "realitySettings": {
          "serverName": "cdn.example.invalid",
          "fingerprint": "chrome",
          "publicKey": "EXAMPLE_PUBLIC_KEY_PLACEHOLDER",
          "shortId": "0123abcd"
        }
      }
    },
    {
      "tag": "direct",
      "protocol": "freedom"
    },
    {
      "tag": "block",
      "protocol": "blackhole"
    }
  ],
  "routing": {
    "domainStrategy": "IPIfNonMatch",
    "rules": [
      {
        "type": "field",
        "ip": ["geoip:private", "geoip:cn"],
        "outboundTag": "direct"
      },
      {
        "type": "field",
        "domain": ["geosite:cn"],
        "outboundTag": "direct"
      }
    ]
  }
}
```

如果用户从机场获取了原生的 `sing-box JSON` 订阅，v2rayN 也可将其作为「自定义配置」导入并直接交由 `sing-box` 核心解析，避免二次转换导致的规则丢失。

## 5. 各平台权限模型、系统代理与 TUN 模式实战

v2rayN 在底部状态栏同时提供「系统代理（自动配置 / 清除）」与「启用 Tun」两套独立的流量接管机制，两者的系统权限边界在三大桌面系统上存在显著区别。

### 本地监听端口与工作流对比
v2rayN 默认常在 `127.0.0.1:10808` 提供混合（SOCKS5 + HTTP）本地代理入站（老版本常见 SOCKS `10808` 与 HTTP `10809` 拆分端口）。当仅开启「自动配置系统代理」时，浏览器或支持系统代理的软件会把请求转交给该本地端口，不需要管理员权限；而一旦打开「启用 Tun」，v2rayN 会调用 `sing-box` 创建虚拟网卡并接管全系统 IP 层数据包，此时必须具备系统级网络权限。

### Windows 权限、UAC 提权与代理清理
在 Windows 10 / 11 中，开启 v2rayN 的 TUN 模式需要管理员权限（创建 `WinTUN` 网卡及写入路由表）。软件通常会提示以管理员身份重启，或安装对应的提权辅助项：
- **安全边界**：Windows Defender 防火墙首次询问 `xray.exe`、`sing-box.exe` 或 `v2rayN.exe` 网络访问时，应允许其通过专用/公用网络，**切勿图省事关闭系统防火墙或把整个 C 盘加入杀毒白名单**。
- **端口冲突检查与退出恢复**：若同时运行其他代理或 Docker/Hyper-V 动态端口占用了 `10808`，内核将启动失败。使用 PowerShell 可快速排查 `10808` 端口归属并在异常退出后重置系统代理：

```powershell
# 检查本机 10808 / 10809 端口是否已被占用
Get-NetTCPConnection -LocalPort 10808,10809 -ErrorAction SilentlyContinue | Select-Object LocalAddress, LocalPort, State, OwningProcess

# 异常强退后清理 Windows 系统代理残留（确认 v2rayN 已退出后执行）
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyEnable -Value 0
Remove-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyServer -ErrorAction SilentlyContinue
```

### macOS 权限与签名弹窗处理
macOS 版 v2rayN 在首次启动时，若因开源未走 Apple 公证渠道弹出「无法验证开发者」，请前往「系统设置 → 隐私与安全性」核对文件来源后选择「仍要打开」，**严禁全局关闭 SIP 或禁用 Gatekeeper**。在 macOS 上开启 TUN 模式会请求输入本机管理员密码以配置 `utun` 接口与系统路由；而在终端（zsh）仅需临时走 HTTP/SOCKS 代理时，无需开启 TUN，可直接导出本地环境变量：

```zsh
# 仅对当前终端窗口生效，避免开启全局 TUN 影响局域网调试
export http_proxy="http://127.0.0.1:10808"
export https_proxy="http://127.0.0.1:10808"
export all_proxy="socks5://127.0.0.1:10808"

# 若关闭 v2rayN 后网页仍打不开，复位 Wi-Fi 系统代理状态
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
```

### Linux 平台打包格式与无头/桌面权限
Linux 版 v2rayN 提供 `.deb`、`.rpm` 与压缩包形态。在桌面环境下开启系统代理会写入 `gsettings` 或桌面环境代理设置；若在 Linux 启用 TUN 模式，需确保 `sing-box` 二进制具备 `CAP_NET_ADMIN` 能力或通过受控提权方式运行（注意不要执行来历不明的一键提权脚本）：

```bash
# 查看 Linux 下 v2rayN 监听端口与相关进程
ss -tlnp | grep -E "10808|xray|sing-box|mihomo"

# 检查本地是否存在 core 文件及可执行权限（以常见解压目录为例）
ls -l ~/.local/share/v2rayN/bin/ 2>/dev/null || ls -l ./bin/
```

## 6. 官方来源校验、SHA-256 验真与版本迁移指南

前往 `github.com/2dust/v2rayN` Releases 页面时，你会看到同一版本号下存在多个前缀相近的发布包。选错包体类型是新手遭遇「打不开软件」或「提示缺少核心/运行时」的首要原因。

### 官方发行包命名与选型对照表

| 发行包特征命名 | 适用系统与架构 | 是否内置核心与运行时 | 选型建议 |
|---|---|---|---|
| `v2rayN-windows-64-WithCore.zip` | Windows `x64` | 含界面 + 常用核心 + 自包含运行时 | 绝大多数 Windows 用户首选，解压即可核验启动 |
| `v2rayN-windows-64-SelfContained.zip` | Windows `x64` | 含界面 + 自包含 .NET，不含核心 | 适合希望自行从官方仓更新指定版本 `xray` / `sing-box` 的进阶用户 |
| `v2rayN-windows-64.zip` | Windows `x64` | 不含 .NET 运行时与核心 | 仅限本机已安装对应版本 .NET Desktop Runtime 的极简升级覆盖 |
| `v2rayN-windows-arm64-*.zip` | Windows `ARM64` | 视后缀 `WithCore` / `SelfContained` 而定 | 专用于 ARM64 架构 Windows 设备 |
| `v2rayN-macos-arm64.dmg` / `x64.dmg` | macOS Apple Silicon / Intel | 桌面安装包（按发行说明核对核心携带情况） | M 系列芯片务必选择 `arm64`，Intel Mac 选择 `x64` |
| `v2rayN-linux-64.deb` / `arm64.deb` | Debian / Ubuntu 等 | `.deb` 系统安装包 | 建议使用 `apt` 本地安装以补齐桌面库依赖 |

### 本地 SHA-256 哈希校验命令
下载完成后，请对照官方 Releases 页附带的 `.sha256` 文件或校验和摘要，在终端执行本地校验后再解压运行：

```powershell
# Windows (PowerShell)：验证压缩包 SHA-256 摘要
Get-FileHash -Path "$env:USERPROFILE\Downloads\v2rayN-windows-64-WithCore.zip" -Algorithm SHA256
```

```zsh
# macOS (zsh)：验证 .dmg 安装镜像 SHA-256 摘要
shasum -a 256 ~/Downloads/v2rayN-macos-arm64.dmg
```

```bash
# Linux (bash)：验证 .deb 安装包 SHA-256 摘要
sha256sum ~/Downloads/v2rayN-linux-64.deb
```

### 从 6.x 旧版或移动端 v2rayNG 迁移指南
1. **Windows 6.x 升级至 7.x**：由于 7.x 更换了跨平台数据库与配置结构，切勿直接将 7.x 压缩包解压覆盖进正在运行的 6.x 目录。请先在 6.x 中导出订阅列表与自建节点的分享链接文本（或备份整个旧目录作应急回滚），关闭旧进程并取消开机自启后，将 7.x 解压到全新目录导入配置。
2. **与 Android 端 v2rayNG 互通配置**：v2rayN 与 [v2rayNG](/software/v2rayng/) 均出自 `2dust` 生态，支持直接通过菜单「导出所选服务器为分享链接 / 二维码」快速同步单条自建节点；若节点数量较多，建议双方同时配置同一机场订阅链接或加密同步自建订阅文本，避免逐条扫码出错。更多升级与回滚规范可查阅 [备份、升级与卸载恢复指南](/guides/backup-upgrade-uninstall-recovery/) 。

## 7. 故障排查矩阵、替代客户端与订阅服务兼容性

### 高频故障排查矩阵

| 故障现象 | 最常见根因 | 优先排查路径与定位方法 | 对应专篇排障指引 |
|---|---|---|---|
| 启动提示缺少 .NET 或缺少核心 | 下载了不含运行时与核心的精简升级包 | 删除残缺目录，改下官方 Releases 中的 `WithCore` 或 `SelfContained` 包 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| 订阅更新报错 `403` / `SSL` / 解析为空 | 旧代理未关导致更新请求被拦截，或机场返回了 Clash YAML | 先关闭系统代理再更新订阅；核对订阅链接是否为 Base64 / V2RayN 格式 | [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/) |
| 真连接测速 `-1` 或大量 `context deadline exceeded` | 本机系统时间偏差大于 60 秒，或核心不支持节点传输字段 | 同步系统时间；检查该节点选用的核心（如 TUIC 应切至 `sing-box`） | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| 开启系统代理后国内站点变慢或局域网失联 | `Routing` 规则未正确更新 `geosite.dat` / `geoip.dat` 或被全局模式接管 | 检查底部路由模式是否为「绕过大陆」，更新官方 Geo 资源文件 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| 关闭 v2rayN 后浏览器提示代理服务器拒绝连接 | 非正常退出导致 `127.0.0.1:10808` 代理残留 | 重新启动并点击「清除系统代理」，或运行上文 PowerShell / `networksetup` 清理 | [退出后断网恢复指南](/diagnostics/post-exit-network-recovery/) |

### 同平台可替代/参考客户端
如果您的使用习惯更偏重 Clash YAML 策略组可视化或五端统一配置，可对比以下桌面客户端：
- [Clash Verge Rev](/software/clash-verge-rev/)：专注于 `Mihomo` 与 Clash YAML 的现代 Tauri 桌面客户端，适合以机场 Clash 订阅为主的用户。
- [FlClash](/software/flclash/)：基于 Flutter 与 `Mihomo` 的跨平台客户端，在 Windows、macOS、Linux 与 Android 上保持统一交互界面。
- [Clash Nyanpasu](/software/clash-nyanpasu/)：支持 `Mihomo` 与 `Clash Rust` 内核的桌面增强客户端，提供丰富的配置覆写面板。
- [Hiddify](/software/hiddify/)：基于 `sing-box` 的全平台多协议客户端，可同时原生导入 `sing-box`、Clash 与 Base64 三类订阅。

### 相关订阅服务兼容性参考
v2rayN 自身定位为多核心通用工具，对于开放标准 `Base64 / V2RayN`、`SIP008` 或 `sing-box JSON` 订阅的服务商兼容度极高；但对于仅提供专属封闭客户端、明确不向用户下发第三方订阅链接的品牌（例如资料记载仅限专属客户端登录且无订阅链接的隐形人、灵猫网络、闪跃、全球云、SOGO 云等），v2rayN 无法导入其节点。

如果您手头的机场主要下发 Clash YAML 订阅而不直接提供 V2Ray Base64 链接，切勿使用陌生网页版「在线订阅转换」暴露账户令牌。建议优先联系服务商获取原生 `Base64 / sing-box` 订阅入口，或在本地使用 [五层兼容性查询工具](/compatibility/) 核对格式、核心与套餐权限的逐层匹配关系。

## 常见问题解答

### 为什么同一节点换核心后可能无法连接？
核心实现、传输参数与版本能力存在差异。例如 `Xray-core`、`sing-box` 与 `Mihomo` 对 `XTLS` 流控字段、`alpn` 数组格式、`TLS fingerprint` 以及 `Hysteria 2` 端口跳跃语法的解析规则并不完全一致；切换核心前必须核对节点协议与传输参数是否落入目标核心的受支持范围，不能认为所有核心完全兼容。

### v2rayN 官方下载入口在哪里？
本次核对的项目官方主页为 [v2rayN GitHub 仓库](https://github.com/2dust/v2rayN) 。请根据实际操作系统、CPU 架构（`x64` 或 `ARM64`）以及是否需要随包附带核心来选择对应的 Releases 资产，安装前务必通过 `SHA-256` 校验文件完整性；本站不提供未经核实的镜像分流。

### v2rayN 能使用所有机场套餐吗？
不能保证。需要同时核对三项条件：机场是否面向您购买的套餐开放第三方订阅、订阅格式是否为 v2rayN 支持的 `Base64 / V2RayN / SIP008 / sing-box JSON`（或兼容核心格式）、以及节点协议是否受当前所选核心版本支持；仅有品牌宣传或同类软件支持记录时，应保留未确认状态。

### 下载时选择 `WithCore`、`SelfContained` 还是普通压缩包？
普通用户在 Windows 上建议优先选择 `WithCore` 版本，因为它同时捆绑了独立运行所需的 `.NET` 环境与常见代理核心，解压即可开始配置；`SelfContained` 不含核心，适合希望自行放入特定版本核心二进制文件的用户；普通无后缀压缩包仅适合已装好运行时且仅做 GUI 升级覆盖的场景。

### 为什么开启 v2rayN 的「自动配置系统代理」后，命令行终端还是连不上？
因为 Windows 与 macOS 的「系统代理」只针对遵循操作系统代理 API 的应用（如主流浏览器）生效，很多命令行工具（如 `git`、`curl`、`pip`、`npm`）默认直接发起直连请求。此时您可以直接在终端导出 `http_proxy` / `https_proxy` 指向 `127.0.0.1:10808`，或者在需要全系统接管时以合规权限开启「TUN 模式」。

### 开启 v2rayN 的 TUN 模式提示权限不足或网卡创建失败怎么办？
TUN 模式需要在操作系统内核态创建虚拟网卡并修改路由表。在 Windows 上需通过 UAC 提示授予管理员运行权限并确认 `WinTUN` 驱动未被安全软件拦截；在 macOS 与 Linux 上需授权网卡管理权限。同时请检查是否还开着其他 VPN、游戏加速器或 Clash 客户端的 TUN 服务，避免虚拟网卡冲突。

### 为什么导入节点后真连接测试全部超时，但把时间校准后立刻恢复？
`VMess` 协议强制要求客户端与服务端系统时间误差不超过 90 秒（TLS 证书有效期的校验同样依赖准确的本地时间）。如果电脑 CMOS 电池老化、双系统切换导致时区偏移或系统未开启自动对时，所有节点都会在握手阶段被服务端直接拒绝。请开启操作系统的「自动设置时间与时区」后再重新测速。

### 如何把 v2rayN 中的节点迁移到新电脑或手机 v2rayNG？
如果您使用的是在线订阅链接，只需在新电脑 v2rayN 或手机端 [v2rayNG](/software/v2rayng/) 中重新粘贴同一条官方订阅链接并更新即可；如果是手动添加的自建节点，可在 v2rayN 列表中选中节点，右键或通过菜单导出分享 URI 链接文本或生成二维码，切勿在未加密的公网聊天工具中明文转发包含 UUID 与密码的配置。
