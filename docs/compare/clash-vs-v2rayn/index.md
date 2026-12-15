---
title: "Clash Verge Rev 与 v2rayN 有什么区别？内核、配置与适用人群对比"
shortTitle: "Clash vs v2rayN 区别"
description: "从配置文件语法（YAML vs Base64/JSON）、多内核支持度（Mihomo vs Xray/sing-box）以及新手理解成本对比 Clash 系与 v2rayN。"
schemaType: Article
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# Clash Verge Rev 与 v2rayN 有什么区别？内核、配置与适用人群对比

<div class="ss-answer-box">
<strong>核心对比结论（Answer-First）：</strong><strong>Clash Verge Rev</strong>（核验版本 <code>v2.5.10</code>）与 <strong>v2rayN</strong>（核验版本 <code>7.25.6</code>）同为桌面端主流开源工具，但设计哲学截然不同：Clash Verge Rev 以 <strong>Mihomo（Clash Meta）单内核 + 声明式 Clash YAML 规则集</strong>为核心，把节点、策略组、DNS 和分流规则打包成一份完整配置，适合机场订阅「导入即用」与精细规则编排；v2rayN 则是 <strong>多核心调度器（支持 Xray-core、sing-box、Mihomo）+ 节点列表管理中心</strong>，擅长直接导入 <code>Base64 / URI</code> 分享链接并针对单条自建节点（如 VLESS Reality）做底层的传输参数微调与核心切换。选择前请先确认您使用的是机场 YAML 订阅还是自建/Base64 节点订阅。
</div>

## 关键维度对照表

在讨论两款软件的优劣之前，必须先厘清一个常见误区：很多人把「Clash」和「v2rayN」当成同一种东西，只是界面不同。实际上，两者在**内核调度数量、原生配置格式、路由分流构建方式以及对新协议跟进路径**上存在根本区别。以下依据站内 `clients.json` 与 `software-releases.json` 核验档案整理对比参数：

| 对比维度 | Clash Verge Rev（Clash 生态代表） | v2rayN（多核心桌面代理中心） |
|---|---|---|
| **官方核验版本与日期** | `v2.5.10`（发布于 `2026-11-03`） | `7.25.6`（发布于 `2026-10-11`） |
| **官方项目仓库** | [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | [2dust/v2rayN](https://github.com/2dust/v2rayN) |
| **开源协议与费用** | `GPL-3.0 开源` / 免费开源 | `GPL-3.0 开源` / 免费开源 |
| **支持操作系统与架构** | Windows 10+ / macOS 11+ / Linux（`x64`、`ARM64`、`x86_64`） | Windows 10+ / macOS / Linux（`x64`、`ARM64`） |
| **底层网络内核生态** | 专注 **Mihomo (Clash Meta)** | 可按节点或配置切换 **Xray-core**、**sing-box**、**Mihomo** 等多内核 |
| **原生配置格式** | `Clash YAML`、`Mihomo YAML` | `Xray JSON`、`sing-box JSON`、`URI 链接` |
| **常见订阅输入格式** | `Clash / Mihomo 订阅` | `Base64 / V2RayN 订阅`、`SIP008`、`sing-box JSON` |
| **核心协议支持范围** | Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC、WireGuard | VLESS、VMess、Trojan、Shadowsocks、Hysteria 2、TUIC、Socks（视选用核心而定） |
| **默认本地混合/代理端口惯例** | 常见默认 `7890` / `7897` 混合端口 | 常见默认 `10808`（SOCKS）/ `10809`（HTTP）或混合端口 |
| **规则分流生成机制** | 机场下发完整 YAML 规则树，辅以本地 Merge / JS 脚本覆写 | 客户端内建路由集（如绕过大陆）+ 按域名/IP 自定义规则表 |
| **最核心适用人群** | 习惯订阅即用、看重按国家/流媒体自动分流策略组的机场用户 | 维护自建 VPS 节点（VLESS + Reality）、需排查底层核心差异的技术用户 |

需要提醒的是：无论 Clash Verge Rev 还是 v2rayN，**均不附带任何节点或加速服务**，也不要把桌面端 `v2rayN`（`7.25.6`）与 Android 移动端 `v2rayNG`（`2.3.15`）或 Linux Web 管理端 `v2rayA`（`v2.5.17`）混为一谈。

## 核心哲学差异：规则驱动 YAML vs 节点与多核心切换

理解两者的本质差异，可以用一句话概括：**Clash Verge Rev 管理的是「包含路由大脑的完整配置文件」，而 v2rayN 管理的是「一排可随时更换发动机的独立节点」**。

### Clash Verge Rev：配置即一切（Profile-Centric）

在 Clash / Mihomo 的世界观里，节点只是配置文件 `proxies:` 段落里的基础原料。真正决定体验的是紧随其后的 `proxy-groups:`（例如自动测速 `url-test`、故障转移 `fallback`、按用途手动切换 `select`——如「ChatGPT 专用」「流媒体解锁」「微软直连」）以及长达数千行的 `rules:` / `rule-providers:`：

1. **订阅更新即更新整套路由逻辑**：当您把机场提供的 Clash YAML 订阅导入 Clash Verge Rev，机场运维人员已经把「哪些域名直连、哪些域名走美国节点、哪些广告域名屏蔽」全部写在了 YAML 里。
2. **策略组与二次加工闭环**：用户还可以利用 Clash Verge Rev 的全局扩展配置（Merge）与 JavaScript 脚本（Script），在不改动原始订阅服务器的前提下，给多份订阅动态注入自己的分流规则或屏蔽特定区域节点。
3. **单一核心深度协同**：因为只面向 Mihomo（Clash Meta）这一种内核设计界面，软件 UI 可以直接映射 Mihomo 的所有特性（例如连接监控面板、规则命中详情、Fake-IP 映射表、TUN 服务模式）。

### v2rayN：节点驱动与多内核容器（Node & Multi-Core Centric）

v2rayN 最初诞生于 V2Ray / Xray 时代，后来逐步演进成支持 **Xray-core**、**sing-box** 与 **Mihomo** 的全能桌面控制台（新版已通过跨平台 UI 框架覆盖 Windows、macOS 与 Linux）：

1. **节点和路由分离**：在 v2rayN 中，通过剪贴板导入一条 `vless://...` 或一个 Base64 订阅，主界面直接呈现为一张清晰的**服务器列表**（地址、端口、传输协议、TLS/Reality、真连接延迟）。路由规则（如「绕过大陆及局域网」「全局」「自定义路由集」）由客户端本地的「路由设置」统一管理，不随机场节点增删而频繁重写。
2. **多内核切换能力**：对于自建用户或高阶排查场景，v2rayN 允许您在同一个软件界面里为不同协议选用不同内核。例如：**VLESS + XTLS Vision + Reality** 原生贴合 `Xray-core`，而 **Hysteria 2** 或 **TUIC** 则可以由 `sing-box` 或 `Mihomo` 核心来驱动。遇到某地运营商对特定核心的 TLS 指纹（uTLS）或传输表现异常时，切换核心的验证成本极低。
3. **对裸 JSON 配置的友好度**：如果您手头有一份服务端开发人员给的自定义 `Xray JSON` 或 `sing-box JSON` 配置文件，v2rayN 可以直接作为「自定义配置」挂载运行，不必费力把 JSON 人工翻译成 Clash YAML。

## 配置格式深度拆解：YAML、JSON 与 Base64/URI 迁移避坑

新手在切换 Clash Verge Rev 与 v2rayN 时，90% 的报错都来自**把一种格式的文本硬塞进另一种格式的解析器里**。根据 `data/compatibility.json` 明确记录的内核边界：**Xray-core 不支持直接加载 Clash YAML 规则集**，而 Mihomo 原生并不以裸 `Xray JSON` 为主输入。

### 三大主流配置形态对比

1. **Clash / Mihomo YAML（Clash Verge Rev 主力格式）**：
   - 层级缩进敏感（必须使用空格，严禁混入 Tab 制表符）。
   - 同时包含 `proxies`（节点）、`proxy-groups`（策略组）、`dns`（DNS 策略）和 `rules`（路由规则）。
2. **Base64 / URI 分享链接（v2rayN 最常见输入）**：
   - 本质是一段用 Base64 编码的纯文本，解码后每一行是一个标准 URI（如 `ss://...`、`vmess://...`、`vless://...`、`trojan://...`、`hy2://...`）。
   - **关键局限**：Base64 / URI **只描述节点本身的参数，不包含策略组和复杂分流规则**。因此导入后需要依赖客户端自身的路由设置来决定国内外分流。
3. **Xray JSON / sing-box JSON（v2rayN 与 sing-box 核心底层格式）**：
   - 采用严格的 JSON 对象语法（`inbounds`、`outbounds`、`routing` / `route`），不允许尾部多余逗号，字段名大小写与数据类型校验极其严格。

下面展示同一条脱敏 `VLESS + Reality` 节点在三种语法形态下的结构差异（仅作工程语法对照演示，所有主机与密钥均为占位符）：

```text
# 形态 A：URI 分享链接（v2rayN 可直接 Ctrl+V 粘贴识别，Clash Verge Rev 不能直接当完整订阅导入）
vless://00000000-0000-0000-0000-000000000000@example.invalid:443?encryption=none&flow=xtls-rprx-vision&security=reality&sni=example.com&fp=chrome&pbk=PLACEHOLDER_PUBKEY&sid=01ab&type=tcp#Demo-Reality
```

```yaml
# 形态 B：Mihomo / Clash YAML 节点片段（Clash Verge Rev 原生使用，必须配合完整配置段落）
proxies:
  - name: "Demo-Reality"
    type: vless
    server: example.invalid
    port: 443
    uuid: 00000000-0000-0000-0000-000000000000
    network: tcp
    tls: true
    udp: true
    flow: xtls-rprx-vision
    servername: example.com
    client-fingerprint: chrome
    reality-opts:
      public-key: PLACEHOLDER_PUBKEY
      short-id: 01ab
```

```json
// 形态 C：Xray JSON outbounds 片段（v2rayN 调用 Xray-core 时在底层生成或加载）
{
  "outbounds": [
    {
      "tag": "proxy",
      "protocol": "vless",
      "settings": {
        "vnext": [
          {
            "address": "example.invalid",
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
          "serverName": "example.com",
          "fingerprint": "chrome",
          "publicKey": "PLACEHOLDER_PUBKEY",
          "shortId": "01ab"
        }
      }
    }
  ]
}
```

### 迁移与转换时的五大经典踩坑

1. **订阅类型错配导致「找不到有效节点」**：不少机场在后台只默认展示 Clash 订阅链接（返回 YAML）和通用 Base64 订阅链接（返回 Base64 URI）。如果把 Clash YAML 链接直接按标准 Base64 订阅粘贴进只按 URI 解析的流程里，会提示格式解析失败；反过来，把纯 Base64 订阅链接塞进 Clash Verge Rev 配置文件栏，也可能因为缺乏 `proxies:` 和 `rules:` 骨架而无法启动内核。
2. **切勿把真实订阅交给不明公网「在线订阅转换站」**：部分用户为了把 Base64 转成 Clash YAML，习惯把自己的付费订阅 URL 粘贴到第三方公网在线转换网页。请注意：**订阅链接等同于您的明文节点凭证与流量钥匙**，提交给不受信任的第三方服务器意味着对方可立即获取您的全部服务器地址与密钥。正确做法是在本地使用支持多格式导入的客户端，或确认机场后台本身是否原生提供对应格式的独立订阅地址。
3. **同一节点在 v2rayN 换核心后突然断连**：如 `clients.json` 中 v2rayN 常见问题所指出的，不同核心（`Xray-core` vs `sing-box` vs `Mihomo`）对传输参数、TLS 校验、Reality 字段或特定加密套件的实现细节和版本能力并不完全一致。当发现某节点在 Xray-core 下正常、切到另一核心后失败，应逐项核对核心版本、流控参数（`flow`）与 ALPN/SNI 字段，而不能默认「所有核心 100% 互通」。
4. **旧版 Clash 配置字段在 Mihomo 中被废弃或严格化**：部分早期机场下发的旧版 Clash 配置若混用了不规范的 `cipher` 或过时域名规则语法，在较新 Mihomo 内核中会触发警告或配置校验拒绝。
5. **自定义路由表与 `geoip.dat` / `geosite.dat` 缺失**：在 v2rayN 中使用自定义精细分流时，需要确保本地的地理数据库文件（GeoIP / GeoSite 或 `.srs` 规则集）已随软件更新完整存在，否则路由规则会报找不到匹配集而无法启动核心。

## 桌面技术栈、权限与系统路由实现对比

在桌面操作系统底层，两款软件的交互方式与权限需求也存在值得工程用户关注的差异：

1. **Clash Verge Rev（Tauri + Rust + Service Mode）**：
   - 使用系统内置 WebView（Windows WebView2 / macOS WKWebView / Linux WebKitGTK）渲染 UI，Rust 后端负责托管 `verge-mihomo` 进程。
   - 具备完善的 **Service Mode 系统服务安装流程**，装好服务后即可免反复弹窗切换 TUN 虚拟网卡模式，接管终端命令行、WSL2、Docker 与全局应用流量。
2. **v2rayN（跨平台桌面端 + 核心二进制调度）**：
   - 新版 v2rayN（`7.25.6`）已从早期单纯的 Windows WPF/WinForms 工具演进为支持 Windows、macOS、Linux 的跨平台桌面应用，通过独立进程拉起 `xray`、`sing-box` 或 `mihomo` 可执行文件。
   - **Windows 下的便捷双模式**：v2rayN 在 Windows 桌面长期以「极低理解门槛的系统代理开关（`自动配置系统代理` / `清除系统代理`）+ 按需启用 TUN 模式」闻名。很多用户只需要开着系统代理让浏览器、Telegram、Git（配置本地端口后）走代理，不需要常驻 TUN 虚拟网卡，这时 v2rayN 几乎不需要额外安装后台系统服务即可轻量运行。
   - **端口与本地监听差异**：Clash Verge Rev 常暴露单一混合端口（HTTP 与 SOCKS5 共用同一端口，常见 `7890` 或 `7897`）；v2rayN 默认常分别暴露本地 SOCKS5 端口（如 `10808`）与 HTTP 代理端口（如 `10809`），或根据配置启用混合入站。在终端设置环境变量时，务必先在软件主界面底栏或设置页核对当前实际监听端口号，切勿盲抄网上教程的固定数字。

```powershell
# Windows PowerShell：快速核对当前由哪款客户端及核心监听本地代理端口
Get-NetTCPConnection -State Listen -LocalAddress "127.0.0.1" |
  Where-Object { $_.LocalPort -in 7890,7897,10808,10809,10810 } |
  Select-Object LocalAddress, LocalPort, OwningProcess, @{Name="Process";Expression={(Get-Process -Id $_.OwningProcess).ProcessName}}
```

```bash
# macOS / Linux (zsh/bash)：检查本地常用代理端口监听与对应进程名
lsof -nP -iTCP:7890,7897,10808,10809 -sTCP:LISTEN
```

## 自建节点（VLESS/Reality）与机场订阅实操工作流

究竟该选谁，最直观的检验标准是看您每天 80% 的操作动作是什么。

### 如果您是「自建服务器 / 单节点调试型」用户

假设您自己在海外云厂商或 VPS 上部署了 `VLESS + XTLS Vision + Reality` 或 `Hysteria 2` 服务端：
- **v2rayN 的工作流优势极明显**：服务端面板生成一条 `vless://...` 二维码或文本链接后，复制到剪贴板，在 v2rayN 主界面按 `Ctrl+V` 即可瞬间生成一条独立节点记录；双击即可直接修改其中的 `SNI`、`Fingerprint`、`PublicKey`、`ShortId` 或切换底层核心（Xray-core vs sing-box），紧接着按快捷键就能测算「真连接延迟（Real Delay）」并观察底部日志窗口的实时握手详情。
- **如果改用 Clash Verge Rev**：您要么需要手写一段包含 `proxies:`、`proxy-groups:`、`rules:` 的完整 YAML 文件，要么依赖外部工具转换；每次只改一个节点的 `sni` 参数都要去编辑文本配置文件并重新加载内核，效率远不如 v2rayN 的表单式节点编辑器。

### 如果您是「主流机场订阅 / 多国分流型」用户

假设您购买了一家提供几十上百个国家节点的合规机场套餐，日常既要访问海外开发文档，又要让国内网银、微信、视频网站和局域网 NAS 直连不绕路：
- **Clash Verge Rev 的工作流几乎是降维打击**：机场下发的 Clash YAML 已经把节点按「香港自动」「日本流媒体」「美国 AI」「新加坡低延迟」自动归类到不同策略组中，还预置了成熟的国内外规则库。用户导入订阅后不需要自己写一条路由规则，点选策略组即可直接使用；而且 Mihomo 面板能实时展示每一条请求究竟命中了哪条规则、走了哪个节点、消耗了多少上传/下载字节。
- **如果改用 v2rayN**：导入 Base64 订阅后面对几十上百条扁平节点，虽然也能用分流规则集（如绕过大陆）实现国内外分流，但想做到像 Clash 那样「Netflix 走新加坡组、OpenAI 走美国组、GitHub 走香港组」这种细粒度策略组切换，需要花更多精力去配置路由规则集与多出站映射（或者干脆在 v2rayN 里把核心切到 Mihomo 并导入 Clash 配置，但既然只用 Mihomo，专业度和交互通常不如直接用 Clash Verge Rev 顺手）。

## 跨平台联动与移动端生态配套差异

在多设备时代，选择桌面端往往也决定了您手机端与路由器端的习惯衔接：

1. **Clash / Mihomo 生态协同链（适合 Clash Verge Rev 用户）**：
   - 桌面端：**Clash Verge Rev**（`v2.5.10`）或 **FlClash**（`v0.9.5`）、**Clash Party**（`v2.0.5`）、**Clash Nyanpasu**（`v2.0.1`）
   - Android 端：**FlClash**（`v0.9.5`）、**Clash Meta for Android**（`v2.11.38`）或 **Clash Mi**（`v1.0.34.2003`）
   - iOS / Apple TV 端：**Stash**（App Store 买断，原生兼容 Clash YAML）或 **Shadowrocket**（兼容部分 Clash 订阅）
   - OpenWrt 路由器端：**OpenClash**（`v0.48.002`）或 **Nikki**（`v1.27.0`）
   - **最大收益**：全屋、手机、电脑共用同一套 Clash YAML 逻辑与机场订阅格式，覆写思路完全相通。

2. **Xray / 多核心生态协同链（适合 v2rayN 用户）**：
   - 桌面端：**v2rayN**（`7.25.6`，覆盖 Windows / macOS / Linux）
   - Android 端：**v2rayNG**（`2.3.15`，同由 `2dust` 维护，与 v2rayN 操作心智与 Base64/URI 格式一脉相承）
   - iOS 端：**Shadowrocket**（对 URI/Base64 与 Xray 协议族支持极佳）或 **Streisand**（App Store）
   - Linux 无头服务器 / 网关：**v2rayA**（`v2.5.17`，Web UI 管理）或路由器端 **PassWall2**（`26.12.1-1`，支持 Xray-core 与 sing-box）
   - **最大收益**：一套自建节点 URI 清单或 Base64 订阅通吃全设备，无需编写任何 YAML 策略组骨架。

## 常见故障排查与切换回滚清单

无论是长期使用其中一款，还是准备同时安装对比，建议牢记以下高频故障与排查顺序：

1. **导入后全部节点超时（特别是 VMess / TLS / Reality）**：
   - **首要核对本机系统时间**。`VMess` 协议与现代 TLS 握手对时间偏差极其敏感（`data/network-terms.json` 明确标注通常允许误差在 90 秒内）。若双系统切换（Windows/Linux）导致本机时钟偏差数小时，两款客户端都会全军覆没。
2. **订阅更新一直报错 SSL/连接超时**：
   - 检查是否**开着旧的代理开关去更新新订阅**，导致更新请求绕道已失效的老节点或死循环端口。正确动作是先暂时关闭系统代理和 TUN，再点击更新订阅；若机场订阅域名本身在本地网络环境下难以直连，则需改用机场官网提供的最新备用订阅域或有效代理链路拉取。
3. **混用两款客户端造成退出后断网**：
   - 切勿同时开启 Clash Verge Rev 与 v2rayN 的「系统代理」或「TUN 模式」。若异常退出后浏览器无法打开国内网页，请立即打开系统网络设置关闭残留的 `127.0.0.1` 手动代理，并恢复 DNS 为自动获取（DHCP）。

```bash
# macOS / Linux 核对当前系统时间是否已同步（排除 VMess / TLS 时间误差）
date -u
```

```powershell
# Windows PowerShell：强制触发一次系统时间服务状态检查与手动重同步（需管理员权限执行 resync）
w32tm /query /status
```

## 分场景选型矩阵

| 使用场景与技术背景 | 推荐首选 | 备选 / 搭配建议 | 核心理由 |
|---|---|---|---|
| **刚买主流机场套餐、追求省心分流** | **Clash Verge Rev** | FlClash | 机场 YAML 订阅自带完整策略组与国内外分流规则，零门槛开箱即用 |
| **自建 VPS（VLESS + Reality）开发者** | **v2rayN** | sing-box 原生端 / Karing | 剪贴板秒导入 URI，表单式微调流控/SNI/公钥，多核心切换排错极快 |
| **需要按网站/AI/流媒体精细分流** | **Clash Verge Rev** | Stash（iOS 端） | 策略组（url-test / fallback / select）与 JS 脚本覆写能力远胜扁平节点列表 |
| **习惯手动控制单节点、不需要复杂 YAML** | **v2rayN** | v2rayNG（Android） | 节点列表直观清晰，本地配置绕过大陆规则即可满足常规查阅需求 |
| **同时持有多个自建节点与两家机场订阅** | **均可（视主力格式定）** | 桌面主力可只保留一款，用本地多配置隔离 | Clash Verge Rev 用 `proxy-providers` 聚合；v2rayN 用多订阅分组标签管理 |
| **低权限办公电脑（仅用浏览器且无管理员权限）** | **v2rayN**（免装系统服务）或 **Clash Verge Rev（仅开系统代理）** | — | 两者在不开 TUN 时均可在普通用户权限下通过系统代理端口正常服务浏览器 |

## 实操交互工具延伸

如果您想自由切换其它客户端型号（如 Hiddify、Karing、FlClash、Clash Party 或 v2rayA）对比参数，可使用 [28 款代理软件横向参数对照工具](/compare/software/)；若需核对特定机场套餐是否支持其中某一款，请使用 [五层兼容性查询工具](/compatibility/)。延伸阅读：[Clash Verge Rev 档案](/software/clash-verge-rev/)、[v2rayN 档案](/software/v2rayn/)、[Clash Verge Rev 新手教程](/guides/clash-verge-rev-setup/)、[v2rayN 安装与多核心指南](/guides/v2rayn-setup/) 与 [Clash、Mihomo 与 sing-box 架构解析](/guides/clash-mihomo-singbox-architecture/)。

## 常见问题解答

### 换用另一款代理客户端后需要重新购买机场套餐吗？
不需要。只要您的机场支持通用第三方订阅（且您自己保留了有效订阅链接），在符合套餐同时在线设备数上限的前提下，即可在不同客户端之间免费切换或导出导入配置。若机场同时提供 Clash 订阅和 Base64/V2Ray 订阅两种入口，只需在对应客户端导入对应格式的链接即可。

### 为什么我的机场只给了 Clash 订阅链接，v2rayN 能直接用吗？
在 `7.25.6` 这类支持多核心的现代 v2rayN 版本中，虽然内核生态已涵盖 Mihomo，但常规机场订阅的深度策略组交互体验仍与专精 Clash 生态的客户端不同；若您手头仅持有标准 Clash YAML 订阅且不想折腾格式映射，优先选用 Clash Verge Rev 或 FlClash 会更加顺畅。切忌把 Clash YAML 当作普通 Base64 节点列表导入 Xray-core 模式。

### 同一个节点用 Clash Verge Rev 和 v2rayN 连接，速度会有差异吗？
如果在同一台电脑、同一时刻、使用相同的底层传输协议（例如都是 `VLESS + Reality` 或都是 `Shadowsocks`）连接同一个落地节点，正常情况下吞吐速率不会有明显悬殊。不过 `Xray-core` 与 `Mihomo` 在个别传输参数（例如特定版本的 XTLS Vision 或 QUIC 拥塞控制参数）上的底层实现细节可能存在细微差别，极少数弱网环境下表现可能略有不同，建议按实际核心日志与连通性为准。

### v2rayN 和手机上的 v2rayNG 是同一款软件吗？
不是同一款安装包，它们是同一开源作者体系（`2dust`）分别面向桌面平台（Windows/macOS/Linux）和 Android 手机平台维护的两个独立项目：`v2rayN` 当前核验版本为 `7.25.6`，`v2rayNG` 当前核验版本为 `2.3.15`。两者界面习惯和 Base64/URI 节点逻辑高度相通，但安装包、底层多核心调度范围及系统权限模型完全不同，不能混用安装文件。

### 把 Base64 订阅用网上的在线工具转成 Clash 配置安全吗？
存在明显隐私与资产泄露风险。因为在线订阅转换服务器会接收到您完整的订阅链接或解码后的全部服务器 IP、端口、UUID 与加密密码；部分非开源公共转换站还可能留存日志甚至盗用流量。如需转换格式，应优先查看机场官网是否直接提供了目标格式订阅，或选用本地客户端内置的解析能力（如 Karing、Hiddify 或 Clash Verge Rev 本地覆写）。

### 为什么我开启 v2rayN 或 Clash Verge Rev 后，浏览器能上网但命令行 curl/git 还是超时？
这是因为两者默认开启的都是「系统代理模式」，而 Windows CMD/PowerShell、macOS/Linux Terminal 中的 `git`、`curl`、`pip`、`npm` 等命令行工具默认并不自动读取图形界面的系统代理，或只认特定环境变量。解决办法有两种：要么在软件中开启「TUN 虚拟网卡模式」接管全局底层流量，要么在当前终端会话手动导出 `HTTP_PROXY` / `HTTPS_PROXY` 指向客户端实际监听的本地端口。

### Clash Verge Rev 一定要安装 Service Mode 服务模式吗？
不是强制的。如果您平时只用浏览器、办公软件，且这些软件都能遵守操作系统的 HTTP/SOCKS 代理设置，那么只开「系统代理」无需安装 Service Mode 即可正常使用。只有当您需要开启「TUN 模式」来接管终端、容器、游戏或其它不走系统代理的桌面软件，又不想每次开关都弹出管理员授权提示时，才需要安装 Service Mode。

### 如何确认我下载的 Clash Verge Rev 或 v2rayN 是官方原版而不是被篡改的第三方包？
务必只通过官方 GitHub 仓库主页核对发布者身份（Clash Verge Rev 为 `clash-verge-rev/clash-verge-rev`，v2rayN 为 `2dust/v2rayN`），直接从 Releases 页面下载对应系统与 CPU 架构（`x64` 或 `ARM64`）的安装包，并使用系统自带命令（Windows `Get-FileHash`、macOS/Linux `shasum -a 256`）核对文件 SHA-256 哈希值。切勿在搜索引擎广告位或陌生网盘下载所谓的「中文官网版」「内置免费节点版」。
