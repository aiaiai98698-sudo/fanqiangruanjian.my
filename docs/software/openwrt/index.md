---
title: "OpenWrt 软路由代理客户端插件研究（OpenClash / PassWall2 / Nikki / HomeProxy）"
shortTitle: "OpenWrt 插件"
description: "深入解析 OpenWrt 路由器四款核心代理插件：OpenClash、PassWall2、Nikki 与 HomeProxy，重点核对固件版本、firewall4 环境、Flash 存储与回滚机制。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# OpenWrt 软路由代理客户端插件研究（OpenClash / PassWall2 / Nikki / HomeProxy）

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>本专题共收录 <strong>4 款</strong>适配 OpenWrt 平台的代理客户端（含跨平台工具与专属软件）。安装 OpenWrt 插件前必须先确认路由器的 CPU 架构（如 x86_64、aarch64_generic、mipsel_24kc），架构不匹配将无法通过 opkg / apk 安装或直接报错。
</div>

## 1. OpenWrt 平台适配客户端筛选器

<SoftwareDirectory initialPlatform="OpenWrt" />

## 2. OpenWrt 客户端详细档案汇总表

与手机或桌面端“点开即用”不同，OpenWrt 软路由插件直接工作在 Linux 网关层，涉及内核网络命名空间、`nftables` / `iptables` 流量劫持、`dnsmasq` 端口转发与嵌入式闪存空间分配。下面汇总本站核验的 4 款主流 OpenWrt 插件档案：

| 客户端名称 | 底层内核 | 核心适用格式 | 收费与许可 | 官方核验版本 | 官方仓库 | 档案链接 |
|---|---|---|---|---|---|---|
| OpenClash | Mihomo (Clash Meta) | Clash YAML / Mihomo YAML | 免费开源（GPL-3.0） | v0.48.002 | [vernesong/OpenClash](https://github.com/vernesong/OpenClash) | [查看详情](/software/openclash/) |
| PassWall2 | sing-box / Xray-core | LuCI UCI / JSON | 免费开源（MIT） | 26.12.1-1 | [Openwrt-Passwall/openwrt-passwall2](https://github.com/Openwrt-Passwall/openwrt-passwall2) | [查看详情](/software/passwall2/) |
| Nikki | Mihomo (Clash Meta) | Mihomo YAML | 免费开源（MIT） | v1.27.0 | [nikkinikki-org/OpenWrt-nikki](https://github.com/nikkinikki-org/OpenWrt-nikki) | [查看详情](/software/nikki/) |
| HomeProxy | sing-box | sing-box JSON | 免费开源（GPL-3.0） | 见官方页 | [immortalwrt/homeproxy](https://github.com/immortalwrt/homeproxy) | [查看详情](/software/homeproxy/) |

### 四款 OpenWrt 插件工程定位与固件门槛对比

| 对比维度 | OpenClash | PassWall2 | Nikki | HomeProxy |
|---|---|---|---|---|
| 底层引擎体系 | Mihomo (Clash Meta) | sing-box / Xray-core | Mihomo (Clash Meta) | sing-box |
| 配置心智模型 | 直接托管 Clash/Mihomo YAML | LuCI 界面节点与分流规则表单 | 原生 Mihomo 配置与精细透明代理控制 | 原生 sing-box LuCI 抽象 |
| 防火墙与固件门槛 | 兼容范围较广，依具体依赖安装 `iptables` 或 `nftables` 模块 | 依赖多核心与内核模块，须按固件架构安装配套依赖 | 官方 README 要求 OpenWrt 24.10 及以上、内核 >= 5.13 与 `firewall4` | 定位 ImmortalWrt（OpenWrt 23.05+ / `firewall4`），重点面向 ARM64 与 AMD64 |
| 历史与兼容性注意点 | 功能庞大、内核与地理数据库占用空间较大 | 切勿与初代 PassWall 混同，二者包名、配置与依赖树不同 | 不能将当前最新版承诺直接兼容 OpenWrt 23.05 | 不能将其描述为适配全部第三方魔改 OpenWrt 设备 |
| 适合场景 | 习惯桌面 Clash YAML、需要丰富面板与覆写的用户 | 习惯表单勾选节点、Xray/sing-box 混合分流的用户 | 运行现代 OpenWrt 24.10+ 且追求原生 `firewall4` 透明代理效率的用户 | 运行 ImmortalWrt（ARM64/x86_64）且偏爱 sing-box 生态的用户 |

1. **OpenClash**：历史最悠久、生态最完善的 OpenWrt Clash 客户端，界面集成度极高，可直接接管机场 Clash YAML 订阅并配合面板管理节点。但正因为功能全面，其依赖包（如 `bash`、`curl`、`ruby` 或各类内核及 `GeoIP`/`GeoSite` 数据库）合计体积较大，对小闪存路由器非常不友好。
2. **PassWall2**：由 Openwrt-Passwall 组织维护，以 `sing-box` 与 `Xray-core` 为核心，通过 LuCI 表单和 UCI 配置项管理节点与分流规则。注意 `PassWall2`（包名 `luci-app-passwall2`）与早期的 `PassWall` 是不同项目分支，切勿交叉覆盖配置文件。
3. **Nikki**：专为现代 OpenWrt 架构设计的轻量级 Mihomo 插件（包名 `luci-app-nikki`）。根据项目仓库当前核验资料，**Nikki 当前版本明确要求 OpenWrt 24.10 及以上版本、Linux 内核不低于 5.13 且运行 `firewall4`**。如果您手上是较老的 OpenWrt 21.02 或 23.05 固件，直接强装新版 Nikki 往往会因防火墙接口与依赖版本不符而失败。
4. **HomeProxy**：由 ImmortalWrt 社区维护的原生 `sing-box` LuCI 插件，与新式 `firewall4` 深度契合。不过项目定位明确指向 **ImmortalWrt** 环境及 **ARM64 / AMD64（x86_64）** 架构，将其生搬硬套到非标准老旧 MIPS 硬路由上通常缺乏官方支持。

## 3. CPU 架构、固件分支与包管理器核查

<ArchitectureSelector />

在 OpenWrt 中，软件包的“架构”远比桌面端复杂。桌面端只需分清 `x64` 和 `ARM64`，而 OpenWrt 设备涵盖了工业 x86_64 工控机、ARMv8 软路由（如 NanoPi R4S/R5S/R6S）、ARMv7（如早年高通或博通硬路由）以及各类 MIPS 芯片，甚至同一颗 ARM 芯片还可能细分出 `aarch64_cortex-a53`、`aarch64_cortex-a72` 或 `aarch64_generic`。

### 登录路由器 SSH 执行只读环境体检

在下载任何 `.ipk` 或 `.apk`（OpenWrt 24.10/25.x 新引入的包管理器格式）插件前，请先通过终端 SSH 登录路由器，依次执行以下只读诊断命令核对真实环境：

```sh
# 1. 查看系统板卡型号、OpenWrt 发行版号与精确目标架构（Target）
ubus call system board

# 2. 查看当前 Linux 内核版本与硬件指令集
uname -a

# 3. 查看包管理器支持的精确架构优先级（传统 OpenWrt 使用 opkg）
opkg print-architecture

# 4. 如果是切换至 apk 包管理器的新版 OpenWrt 固件，可核对 apk 架构标识
apk --print-arch 2>/dev/null || true

# 5. 查看当前系统可用的剩余内存与闪存挂载空间
free -m && df -h
```

**命令结果解读重点**：

- `ubus call system board` 中的 `release.version` 决定了您的系统代际（如 `21.02`、`23.05`、`24.10`）以及发行分支（官方 `OpenWrt` 还是 `ImmortalWrt`）。
- `opkg print-architecture` 输出中**数字优先级最高**的那一行（通常是最后一行，如 `arch aarch64_cortex-a53 10` 或 `arch x86_64 10`），才是您在插件 GitHub Releases 中应该挑选的架构包。如果强行安装其它架构包，轻量一点直接报错 `incompatible with the architectures configured`，严重时可能破坏系统依赖索引。

### 主路由部署 vs 旁路由部署与硬件算力评估

在决定安装哪款插件之前，先明确软路由在家庭网络中的拓扑位置，以及处理器的加解密算力边界：

| 部署拓扑模式 | 典型硬件与连接方式 | 工程优势 | 潜在维护坑点 |
|---|---|---|---|
| **主路由一体模式** | 光猫改桥接 -> OpenWrt 软路由直接拨号与 DHCP -> 下联纯无线 AP 面板 | 拓扑最干净，无额外网关转发开销，所有设备天然统一走一套网关策略与防火墙规则 | 一旦插件规则写错或调试重启，全家人（包括电视、智能家居与手机）会瞬间同时断网 |
| **旁路由网关模式（单臂辅助）** | 光猫/主路由负责拨号与默认稳态 Wi-Fi，OpenWrt 仅接一根网线连入 LAN 口，指定需要的设备把网关与 DNS 指向旁路由 | 容错率极高：即便旁路由死机或关机，只需把电脑/手机的网关改回主路由即可秒恢复，不影响家人日常刷剧 | 容易发生不对称路由（去程走旁路由、回程走主路由导致丢包断流），往往需要谨慎调整 LAN 口网关或 SNAT 规则，且排障门槛高于主路由 |

**硬件吞吐参考原则**：加密代理隧道（无论是 Shadowsocks、VMess、VLESS 还是 Hysteria 2 / WireGuard）都会消耗路由器 CPU 进行对称加解密与内核态转发。早期老旧的 MIPS 架构硬路由（主频几百 MHz 且缺乏硬件 AES 加速指令集）在跑现代加密隧道时，实测极限带宽往往只有几十 Mbps 左右就会把 CPU 单核打满；现代具备 **ARMv8 硬件加密扩展**的软路由（如 Cortex-A53/A72/A76 系列）或支持 **AES-NI** 指令集的 x86_64 低功耗工控机，则能从容应对数百兆至千兆宽带下的规则匹配与分流计算。

## 4. 防火墙后端演进：iptables (21.02) 与 firewall4 / nftables (22.03+)

在 OpenWrt 软路由折腾过程中，“明明插件装上了、节点测速也通，但局域网内电脑就是上不去网”的头号元凶，往往是插件的流量劫持模式与底层防火墙后端不匹配。

### OpenWrt 防火墙代际差异对照表

| 固件代际 | 默认防火墙引擎 | 核心底层工具 | 兼容现状与常见坑点 |
|---|---|---|---|
| **OpenWrt 21.02 及更早版本** | `firewall3` (`fw3`) | `iptables` / `ip6tables` | 老旧固件及部分厂商魔改 SDK（如旧版 Lean / 厂商闭源 SDK）仍在沿用；无法原生运行仅支持 `nftables` 的现代插件（如新版 Nikki / HomeProxy） |
| **OpenWrt 22.03 / 23.05** | `firewall4` (`fw4`) | `nftables` (`nft`) | 官方正式全面抛弃 `iptables` 转向 `nftables`；如果安装依赖旧版 `iptables-mod-tproxy` 的老插件脚本，容易出现规则加载失败或规则表残留冲突 |
| **OpenWrt 24.10 及以后** | `firewall4` (`fw4`) + 新内核 | `nftables` + 新版内核模块 | Nikki 当前版本明确要求的最低环境；同时包管理逐步向 `apk` 演进，安装传统 `.ipk` 前须先核对当前固件发行说明 |

### 只读核查当前防火墙状态与关键内核模块

在部署透明代理前，建议先确认路由器究竟运行 `fw4` 还是 `fw3`，以及必要的 TPROXY / TUN 内核模块是否已安装（不同模式对应不同内核模块需求）：

```sh
# 确认 firewall4 (nft) 是否在运行
which fw4 && nft --version

# 检查当前活跃的 nftables 规则表（只读查看，勿随意清空）
nft list tables

# 检查是否已加载透明代理常用的 TUN 或 TPROXY 内核模块
lsmod | grep -E "tun|nft_tproxy|xt_TPROXY"
```

**三种常见透明代理转发模式取舍**：

1. **Redir-Host / Redirect（TCP 重定向）+ TPROXY（UDP 透明代理）**：性能损耗低、不改动原始网卡拓扑，但强依赖防火墙对 `tproxy` 模块与策略路由（`ip rule`）的完整支持；一旦 `nftables` 钩子优先级写错，局域网 UDP（如游戏、QUIC/Hysteria 2 链路或视频通话）会直接断流。
2. **TUN 虚拟网卡模式**：代理内核（Mihomo / sing-box）自身接管系统创建的 `tun` 虚拟接口，由内核直接处理三层 IP 数据包并路由转发。TUN 模式兼容性极好、对复杂 UDP 场景更省心，但数据包需要经过用户态与内核态拷贝，CPU 占用比纯 Redirect 略高，在性能偏弱的百元嵌入式硬路由上跑高带宽下载时更容易遇到 CPU 瓶颈。

### 严禁同时启用多款透明代理插件（规则表互斥法则）

很多用户为了对比 OpenClash 与 PassWall2 或 Nikki 的效果，在同一台 OpenWrt 路由器上先后安装了两款甚至三款代理插件。需要明确：**同一台路由器在同一时间，绝对只能启用其中一款透明代理插件**，其余插件必须确保在「启动项」与自身界面开关中处于完全停止且禁用开机自启的状态。

这是因为无论是 OpenClash、PassWall2、Nikki 还是 HomeProxy，在启动时都会向 `nftables` / `iptables` 写入全局流量劫持钩子、修改 `dnsmasq` 转发配置并占用特定防火墙标记（fwmark）及本地监听端口（如 `7890`、`7874`、`1053` 等）。如果两个插件同时处于开启状态，它们会互相覆盖 DNS 上游、争抢数据包标记位，甚至形成“插件 A 把流量送进插件 B、插件 B 又转回本地回环”的**局部死循环**，直接导致路由器 CPU 飙升至 100% 且全网彻底瘫痪。

### 关键底层依赖与常见防火墙冲突排查（dnsmasq-full 与硬件加速）

在官方原版 OpenWrt 固件上手动部署插件时，除了防火墙代际外，最容易绊倒进阶用户的还有两个底层环境冲突：

1. **原厂 `dnsmasq` 精简版与 `dnsmasq-full` 的替换死锁坑**：官方出厂固件默认预装的是裁剪版 `dnsmasq`，它通常不包含 `ipset` 或 `nftset` 域名动态集合支持。当部分插件依赖集合模式分流时，要求必须替换为 `dnsmasq-full`。**极易翻车的错误操作是先卸载了 `dnsmasq`，导致路由器瞬间失去域名解析能力，紧接着在线下载 `dnsmasq-full` 失败并陷入无 DNS 死局！** 正确稳妥的操作顺序是：先在有网状态下把 `dnsmasq-full` 及相关依赖包预下载缓存到 `/tmp` 本地目录，确认包完整存在后，再执行本地替换安装，绝不在断网风险下先拆掉基础解析服务。
2. **防火墙“流卸载（Flow Offloading）”导致分流失效**：OpenWrt 的「网络 -> 防火墙 -> 常规设置 -> 路由/NAT 卸载（Software/Hardware Flow Offloading）」功能旨在让路由器转发大流量时跳过完整防火墙规则链以降低 CPU 占用。但对于依赖 `nftables` / `iptables` 钩子或 TPROXY 标记实施按域名/按 IP 分流的透明代理插件来说，一旦开启了硬件流卸载（或部分联发科芯片上的 HWNAT），TCP/UDP 流量建立首包后会被直接下放硬件快路径转发，从而**彻底绕过代理插件的拦截规则**，表现为海外网站时通时断或规则彻底失效。部署透明代理前，建议先确认关闭硬件流卸载，或者核实所用插件的文档是否明确声明了兼容的旁路放行规则。
3. **软件源离线更新时 `ca-certificates` / `curl` 缺失**：如果插件无法拉取远程 HTTPS 机场订阅或规则集更新，日志频繁报 TLS 证书校验失败，往往是因为基础固件里漏装了 `ca-bundle` / `ca-certificates` 根证书包，或者路由器系统时间因断电没有通过 NTP 同步而停留在出厂年份（系统时间偏差过大必然导致 HTTPS 证书过期校验失败）。部署时先核对 `date` 命令输出的时间是否准确，比盲目重装插件有效得多。

## 5. /overlay 闪存空间计算：为什么 16MB 硬路由极易翻车

在 OpenWrt 社区，一条血泪铁律是：**16MB SPI Flash 的传统消费级硬路由（例如早年经典的 16MB/128MB 硬件），不要强行在内部闪存同时部署全功能 Mihomo / sing-box 代理插件**。

### 空间账本算一算

OpenWrt 固件通常使用只读的 `squashfs` 根文件系统，外加一个可写的 **`/overlay`（JFFS2 或 UBIFS 分区）** 用来存放用户后续安装的插件与配置。在一台总闪存只有 16MB 的路由器上：

- 系统内核 + 基础 OpenWrt 固件 + LuCI 中文界面：约占用 **10MB 至 12MB**；
- 留给 `/overlay` 可自由支配的剩余空间：通常仅剩 **2MB 至 4MB**！

再来看现代代理插件及其核心组件需要多少空间：

| 组件 | 典型占用体积（解压后） | 说明 |
|---|---|---|
| LuCI 插件主体 + 依赖包（如 bash/jq/kmod） | 1MB – 5MB | 视插件而定，OpenClash 依赖项偏多 |
| Mihomo 或 sing-box 二进制核心 | 12MB – 25MB | Go 语言编译静态二进制，体积远超老旧 C 语言代理 |
| GeoIP.dat / GeoSite.dat / rule-provider | 10MB – 20MB | 规则库与 IP 库自动更新后迅速膨胀 |
| 订阅缓存与日志临时文件 | 1MB – 5MB | 若误写入持久存储而非 `/tmp` 内存盘，更会雪上加霜 |

**闪存写满后的灾难性后果**：当您强行往只有 3MB 剩余空间的 `/overlay` 写入上十兆的核心或规则库时，JFFS2 文件系统会迅速报 `No space left on device`。此时即便您在 LuCI 界面点“保存并应用”，任何新配置都无法落盘；重启路由器后，更可能因为文件系统损坏或空间耗尽而直接触发重置、丢配置甚至无法进入 Web 后台。

**安全门槛建议**：

- 若需稳定长期在路由器上运行现代代理插件与完整分流规则，建议硬件具备 **至少 128MB 以上可用存储空间（推荐 256MB+ 或 x86_64 SSD/NVMe 软路由）与 256MB 至 512MB 以上内存**。
- 如果只有小闪存硬路由，要么采用合法的外接 USB 移动存储扩容方案（Extroot）并确认供电稳定，要么仅保留硬路由做纯 AP/主路由转发，由桌面/手机客户端或独立旁路由硬件承担代理计算。

### 内存溢出（OOM）与闪存保护诊断技巧

在嵌入式路由器上，除了存储空间不足外，**运行内存（RAM）耗尽**同样是导致插件每隔几小时莫名自动退出、需要重启路由器才能恢复的高发原因。在配置 Mihomo 或 sing-box 插件时，注意以下内存保护措施：

1. **检查历史 OOM 强杀日志**：如果发现路由器在无人操作时突然代理中断，可登录 SSH 运行只读日志命令排查内核是否触发了内存保护杀手：
   ```sh
   # 检查系统内核日志中是否出现内存耗尽强杀记录
   dmesg | grep -i -E "oom|killed process"
   logread | tail -n 100
   ```
2. **慎选全量规则集与 GeoData 缓存策略**：在 256MB 内存设备上同时加载超大体积的文本规则表与全量 `GeoSite.dat`，内核解析阶段瞬时内存峰值可能突破 150MB 以上，极易与无线驱动、路由转发缓冲区抢占内存。建议优先使用轻量化二进制规则集（`.mrs` 或 `.srs`）、适当控制并发测速线程数，并在插件界面设置把临时运行日志限制在 `/tmp` 内存盘且设定上限条数，绝不向闪存长期高频写调试日志（频繁写入不仅拖慢响应，还会加速消费级 SPI Flash 闪存颗粒磨损）。

## 6. 透明代理中的 DNS 劫持：Fake-IP 与 Redir-Host 机制解析

OpenWrt 透明代理最容易引发“国内网站变慢、海外网站打不开或局域网设备互相找不到”的核心环节在于 **DNS 架构**。路由器内默认运行着 `dnsmasq` 监听 53 端口为所有局域网设备提供域名解析。启用代理插件后，常见有两种截然不同的工作模式：

| 对比维度 | Fake-IP 模式 | Redir-Host 模式 |
|---|---|---|
| **核心工作机制** | 代理内核拦截 DNS 请求后，立即返回一个虚拟保留 IP（通常为 `198.18.0.0/15` 段），同时记录域名与假 IP 的映射关系；内核收到发往该假 IP 的连接时，再还原域名决定直连或由远端节点解析 | 代理内核真实解析出目标域名的实际公网 IP（国内域名交由国内 DNS 解析，海外域名通过可信加密 DNS 或远端解析），再将真实 IP 返回给局域网设备 |
| **首包延迟与分流精度** | 极快（无需等待海外 DNS 往返即可发起连接），且域名规则匹配几乎 100% 精准，极少发生 DNS 污染 | 相对略慢一跳，但在排障时 `ping` / `nslookup` 看到的是真实公网 IP，更符合直觉 |
| **常见副作用与坑点** | 1. 局域网设备直接访问宿主机或部分智能家居设备若被误发 Fake-IP，会导致无法直连；2. 重启路由器后旧设备浏览器还缓存着 `198.18.x.x`，重启瞬间部分网页会暂时打不开直到 TTL 过期 | 如果国内/海外分流规则不完善或存在 DNS 泄漏，海外域名被运营商 DNS 抢答污染 IP 后，规则匹配会失效 |
| **与手机端协同注意** | 如果手机在家里连上开启了 Fake-IP 的软路由，同时手机自身又打开了客户端代理，会出现“手机把 `198.18.x.x` 当作目标地址送进自己的隧道”，导致彻底断网 | 同样不建议手机端与网关端同时开启双层代理，否则延迟翻倍且日志混乱 |

### IPv6 泄漏与 dnsmasq 端口避坑 checklist

1. **避免 `dnsmasq` 与核心抢占 53 端口**：标准做法是保留 `dnsmasq` 监听 53 作为局域网入口，将它的上游转发（`noresolv=1`）指向代理内核的自定义监听端口（如 `1053` 或 `7874`），或者由插件防火墙规则把 LAN 口的 UDP/TCP 53 请求直接重定向至内核。千万不要手动把两者都绑到 53 端口，否则其中一方必启动失败。
2. **排查 IPv6 导致的规则绕过**：许多家庭宽带默认下发了运营商 IPv6 与 IPv6 DNS。如果路由器代理插件只劫持了 IPv4 流量或未正确接管 IPv6 DNS 通告，局域网设备会直接通过 IPv6 DNS 解析海外域名并直连，表现为“分流时灵时不灵、YouTube 偶尔超时”。确认您的插件与固件策略对 IPv6 转发及 DNS 通告保持一致逻辑。

### 局域网多设备分流：接入控制与直连白名单管理

将代理部署在家庭网关层后，所有接入路由器 Wi-Fi 与网线的设备都会受到规则影响。在实际家庭与小型办公网络中，并不是每台终端都适合经过代理网关：

- **必须加入网关绕过/直连名单的设备**：
  - **家庭私有云（NAS）与本地下载机**：若家中 NAS 正在跑高并发 PT 下载、网盘备份或内网影音共享，让几百 Mbps 的纯国内大流量反复穿过用户态代理进程（哪怕最终命中了 `DIRECT` 直连规则），依然会白白占用软路由宝贵的 CPU 中断与连接追踪（conntrack）表项。建议直接把 NAS 的局域网静态 IP 或 MAC 地址加入插件的「绕过代理目标/不走内核列表」，让其纯粹由硬件或内核快速转发通道直出。
  - **公司配发的办公笔记本电脑**：许多企业电脑运行了公司加密 SSL VPN、零信任终端检测或固定网关检测策略，网关层贸然使用 Fake-IP 劫持其 DNS 极易导致企业内网域名无法解析或触发安全告警。这类设备建议同样在软路由访问控制中设为直连。
  - **国内智能家居中枢、扫地机器人、米家/HomeKit 网关与 IPTV 机顶盒**：保持直连最省心，避免云端联动控制或运营商组播 IPTV 画面卡顿。
- **精细按需代理策略**：部分插件（如 PassWall2、Nikki 与 OpenClash）均支持“仅代理局域网特定 IP 段或 MAC 地址（例如只代理客厅 Apple TV、书房电脑与测试手机，其余所有家庭设备默认完全不进代理插件）”，在多人口家庭中这是兼顾稳定性与可维护性的黄金法则。

## 7. 安全红线：严禁执行来历不明的一键远程脚本与本地安装校验

OpenWrt 拥有完整的 `root` 权限且直接扼守家庭或办公内网出口。在中文网盘和博客中，经常能看到号称“一条命令自动安装所有插件和依赖”的远程执行模式（即从第三方网址下载未知脚本直接通过管道交给 `sh` 执行，俗称 `curl | sh` 模式）。

**为什么本站严厉禁止用户盲目运行不明来源的一键安装脚本？**

1. **高权限后门植入**：在路由器上以 `root` 身份执行未审阅的远程脚本，攻击者只需在脚本里夹带两行代码，就能静默添加 SSH 公钥、修改 `uhttpd` 配置向公网开放 LuCI 管理页面，甚至劫持您内网所有设备的银行或网购 HTTP 明文及 DNS 请求。
2. **破坏固件包依赖完整性**：非官方仓库的打包脚本经常强制使用 `--force-depends` 或混刷不同发行版编译的内核模块（`kmod-*`），短期看似能运行，一旦后续小版本升级或重启就会触发内核恐慌（Kernel Panic）。

### 合规安全的插件获取与校验流程

1. **只从官方 GitHub Releases 或固件内置官方软件源获取**：例如 OpenClash、PassWall2、Nikki、HomeProxy 的官方仓库均已在本文第 2 节完整列出。
2. **核对包完整性后再上传安装**：在桌面电脑下载官方 `.ipk` / `.apk` 包后，先用 `shasum -a 256`（macOS/Linux）或 `Get-FileHash`（Windows PowerShell）比对官方发布的校验码，再通过 LuCI 后台的「系统 -> 软件包 -> 上传软件包」或 `scp` 上传到路由器 `/tmp` 目录安装。
3. **只读核查开放端口**：安装并启用插件后，检查其管理面板（如 Clash Dashboard API 端口 `9090`）默认是否仅绑定在局域网或内网接口，且设置了强密码（Secret），切忌将管理 API 或 SOCKS5 端口暴露在广域网（WAN）接口上。

### 公网暴露风险自检与订阅密钥保护

OpenWrt 设备直接连接光猫拨号时，往往会拿到公网 IPv4 或公网 IPv6 地址。在启用代理插件后，建议顺手执行一次基础只读端口监听自检，确认没有意外打开高危端口给互联网扫描器：

```sh
# 只读查看当前路由器所有监听中的 TCP/UDP 端口及绑定地址
# 注意观察是否有 0.0.0.0 或 [::] 绑定了代理混入端口（如 7890/1080）或管理 API 端口（如 9090）
netstat -tulnp 2>/dev/null || ss -tulnp
```

如果您的端口绑定在了 `0.0.0.0`（表示所有网卡接口），那么至少必须确认 OpenWrt 的 `firewall4` / `firewall3` 的 WAN 区域入站规则严格设为 **拒绝（Drop / Reject）**，绝不能为了图省事在家里开了一堆端口转发把本地 SOCKS5、HTTP 代理或未设密码的 Dashboard 暴露到公网——一旦暴露在公网，几分钟内就会被全网自动化扫描器发现并被大量恶意肉鸡盗用流量，不仅瞬间耗光您的机场配额，还可能引发严重合规责任。同时，请定期清理 `/tmp` 与过期的配置备份目录，避免带有敏感订阅 Token 的 YAML 文件被不相关设备在局域网内任意读取。

## 8. 变更前强制备份与有线 LAN 口回滚恢复 SOP

在路由器上修改防火墙规则、更换代理插件或升级内核前，**“先备份、再动手”是避免全屋断网后手足无措的唯一保障**。

### 第一步：变更前下载 `.tar.gz` 系统配置归档

- **LuCI 图形化备份（推荐）**：登录路由器管理后台 -> 进入「系统（System） -> 备份与升级（Backup / Flash Firmware）」-> 点击「生成备份（Generate archive）」，浏览器会下载一个形如 `backup-OpenWrt-YYYY-MM-DD.tar.gz` 的归档文件至您的电脑本地硬盘。
- **SSH 命令行本地备份**：

```sh
# 在路由器终端执行内置 sysupgrade 命令生成标准配置备份压缩包到 /tmp 目录
sysupgrade -b /tmp/backup-pre-proxy.tar.gz

# 随后在您的桌面电脑终端通过 scp 将该备份拉取到本地电脑安全保存（以实际路由器 LAN IP 为准）
# scp root@192.168.1.1:/tmp/backup-pre-proxy.tar.gz ~/Desktop/
```

### 第二步：断网或失联后的四级回滚救援流程

如果更新插件或调整 DNS/防火墙设置后，出现全家设备无法上网、甚至连路由器 LuCI 页面都打不开的情况，请按顺序执行以下恢复操作：

1. **使用网线直连路由器 LAN 口**：无线网络在系统服务异常时极易掉线，先用网线将电脑直连路由器 LAN 口，并在电脑网卡手动检查是否获取到网关同网段 IP（如 `192.168.1.x`）；若 DHCP 失效，临时为电脑网卡设置同网段静态 IP（如 `192.168.1.100`，子网掩码 `255.255.255.0`）。
2. **停用异常插件并恢复系统网络**：通过 SSH 登录路由器后，第一时间关闭代理插件服务并重启系统防火墙与 `dnsmasq`：
   ```sh
   # 示例：查看并停用对应服务（按实际安装的插件名称调整，如 openclash / passwall2 / nikki / homeproxy）
   /etc/init.d/openclash stop 2>/dev/null
   /etc/init.d/openclash disable 2>/dev/null
   /etc/init.d/firewall restart
   /etc/init.d/dnsmasq restart
   ```
3. **恢复变更前的 `.tar.gz` 备份**：若插件修改了底层 `/etc/config/network`、`dhcp` 或 `firewall` 导致状态错乱，可在 LuCI 的「备份与升级」中上传此前保存的 `backup-*.tar.gz` 并重启，或在 SSH 中利用 `sysupgrade -r` 恢复归档。
4. **OpenWrt Failsafe 安全模式兜底**：如果连 SSH 都无法登录且完全锁死，大多数标准 OpenWrt 固件支持在通电启动时、指示灯快速闪烁阶段按下 Reset 物理按键进入 **Failsafe 模式**（默认固定 IP `192.168.1.1`），通过 `mount_root` 挂载根分区后禁用出错的 `/etc/init.d/` 脚本或执行 `firstboot` 恢复出厂状态。更多升级与备份策略可延伸阅读 [OpenWrt 客户端运行前置条件检查](/guides/openwrt-client-requirements/) 与 [软件升级与配置备份指南](/guides/backup-upgrade-uninstall-recovery/)。

### 插件小版本升级与内核替换前的安全检查习惯

在 OpenWrt 上后续维护已跑通的代理插件时，尽量不要在没有备份的情况下直接点击界面里来历不明的“一键升级所有内核与插件”按钮。正确的日常升级习惯是：先在电脑保存一份最新的 `.tar.gz` 系统配置归档；在插件官方 GitHub Releases 确认新版 Changelog 是否涉及配置结构破坏性变更（例如从旧版配置字段迁往新版 UCI 架构）或提高了最低固件版本要求（如 Nikki 要求 OpenWrt 24.10+）；下载对应架构的 `.ipk` / `.apk` 包并做本地 SHA-256 哈希核验；最后在夜晚家人不用网的时段通过 LuCI 上传覆盖安装并观察 5 分钟日志，确认 `/overlay` 剩余空间充足且无内存溢出告警，才算完成一次稳妥更新。

### 旁路由（单臂网关）故障时的零折腾快速脱敏与回滚

如果您采用的是最稳妥的“旁路由辅助模式”，即主路由继续保持正常拨号与默认 DHCP 网关分配，仅让需要代理的电脑、手机或电视盒子手动将默认网关与 DNS 指向旁路由 LAN IP。在这种拓扑下，一旦旁路由折腾崩溃或正在重启维护，无需拔插光猫网线或惊动全家其它设备：只需在当前调试电脑或手机的 Wi-Fi 详情页，把静态网关与 DNS 暂时切回“自动获取（DHCP）”或直接填回主路由 IP，一秒钟内即可彻底脱离代理插件恢复日常高速直连办公，随后再从容打开电脑通过网线或局域网 SSH 登录旁路由排查日志或导入备份归档。相比主路由一损俱损的结构，这也是最推荐新手练习 OpenWrt 插件折腾的安全防线。

### 官方 OpenWrt 与 ImmortalWrt 固件软件源差异说明

部分用户在安装 `HomeProxy` 或 `PassWall2` 时，会疑惑“为什么自己装的官方原版 OpenWrt 在软件源列表里直接搜不到代理插件，而朋友的 ImmortalWrt 却自带？”。原因在于：官方原版 OpenWrt（`downloads.openwrt.org`）出于上游开源发行版中立维护策略，默认仓库主要提供底层网络与内核模块（如 `kmod-tun`、`kmod-nft-tproxy`、`sing-box` 基础包等），通常不直接预置部分针对特定区域场景的 LuCI 第三方分流前端；而社区分支如 ImmortalWrt 则在自身软件源内集成了部分原生适配组件（如与 HomeProxy 配套的前后端依赖）。因此，使用官方原版 OpenWrt 时，建议仅从官方源安装经过社区验证的标准内核模块，再前往本文第 2 节列出的插件官方 GitHub Releases 下载与本机 `ubus call system board` 版本完全匹配的 `.ipk` 或 `.apk` 发行包，切忌混刷不同固件分支的源码包源地址，以免造成 `libc` 或内核 ABI 不兼容崩溃。

## 9. 相关使用教程与故障诊断入口

- 新手必读：[官方软件来源核验与防仿冒指南](/download/)
- 固件门槛参考：[OpenWrt 客户端固件与前置条件详解](/guides/openwrt-client-requirements/)
- 兼容性查询：[五层客户端与机场订阅兼容性查询](/compatibility/)
- 排障中心：[网络软件故障诊断与恢复中心](/diagnostics/)
- 商业服务参考：[支持常见订阅的机场推荐总榜](/recommend/)

## 常见问题解答

### OpenWrt 平台上哪款代理插件最合适新手？
没有唯一标准答案，主要取决于您的固件分支与平时使用的订阅格式。如果您运行标准 OpenWrt 且机场提供 Clash YAML 订阅，OpenClash 资料最丰富、生态成熟；如果是 24.10 及以上现代固件且追求简洁 `firewall4` 适配，可核验 Nikki；如果是 ImmortalWrt 且偏好 sing-box，HomeProxy 是常见原生选择；如果习惯直接填节点表单并混用 Xray/sing-box，PassWall2 更为直观。

### 安装 OpenWrt 插件时遇到架构不兼容提示怎么办？
先通过 SSH 运行 `ubus call system board` 和 `opkg print-architecture`（新版固件可用 `apk --print-arch`）确认最高优先级的架构名称（如 `x86_64`、`aarch64_generic` 或 `aarch64_cortex-a53`），然后回到插件官方 GitHub Releases 页面下载文件名后缀完全一致的发行包；切勿使用第三方聚合包或强行忽略架构报错安装。

### 为什么 OpenWrt 23.05 不能直接按照最新教程安装 Nikki？
根据本站核验的项目官方 README 文档，Nikki 当前版本明确要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且使用 `firewall4`。因此不能将当前最新版直接视为兼容 OpenWrt 23.05；若您的固件停留在 23.05，应考虑兼容对应固件版本的插件，或按官方指南规划固件升级及配置备份。

### 为什么 16MB 闪存的旧路由器经常安装 OpenClash 或 PassWall2 失败，甚至重启配置丢失？
16MB 闪存在扣除内核与基础固件后，留给可写 `/overlay` 分区的空间通常只有 2MB 至 4MB，而 Mihomo/sing-box 二进制核心加上 GeoIP/GeoSite 规则库动辄需要 20MB 至 40MB 以上。空间写满后 JFFS2 会变成只读或损坏，导致保存配置失败并在重启后丢配置。建议在具备 128MB 以上存储与足够内存的路由器上运行完整代理插件。

### OpenWrt 里的 Fake-IP 和 Redir-Host 两种 DNS 模式该怎么选？
Fake-IP 会立即返回 `198.18.x.x` 虚拟地址，首包响应更快、域名规则匹配极准，但可能导致设备切回直连后浏览器短期残留虚拟 IP 缓存，且不建议在手机上同时再开一层客户端代理；Redir-Host 解析真实 IP，排查 `ping` 和局域网连通性更直观，但须确保规则与可信加密 DNS 配置严密以免发生污染。

### 为什么插件已经显示“运行中”，局域网里的电脑还是打不开海外网页？
路由器装上插件并不代表透明代理必然生效。常见原因包括：防火墙后端不匹配（如将仅支持 `iptables` 的旧规则装在了 `firewall4`/`nftables` 固件上）、缺少 `kmod-nft-tproxy` 或 `kmod-tun` 内核模块、系统 `dnsmasq` 端口转发与插件 DNS 冲突、或本地宽带 IPv6 DNS 绕过了代理分流。建议先看插件内核日志，再结合 `nft list tables` 只读检查规则状态。

### 为什么强烈不建议在 OpenWrt 上直接运行网上的“一键安装脚本”？
来历不明的远程脚本通常以管道交给 `sh` 在路由器 `root` 最高权限下直接执行，您无法在执行前完整审计脚本内容，极易被植入后门、开放外网管理端口、劫持内网 DNS 或强制覆盖不匹配的内核模块导致固件崩溃。安全做法是始终从官方 GitHub Releases 下载并校验哈希后再通过 LuCI 或 `scp` 手动安装。

### HomeProxy 和所有 OpenWrt 路由器固件都能通用吗？
不能这样假设。根据 HomeProxy 项目官方说明，该插件主要定位于 **ImmortalWrt** 环境并重点面向 **ARM64 / AMD64（x86_64）** 架构，依赖现代 `firewall4` 特性。对于官方原版旧版本 OpenWrt、第三方深度魔改 SDK 或部分冷门 MIPS 硬路由，安装前必须核对固件分支与完整依赖支持情况。

### 在 OpenWrt 上折腾插件把网折腾断了、甚至后台都进不去怎么恢复？
首先用网线直连路由器 LAN 口排查物理链路，若已提前在 LuCI 下载过 `.tar.gz` 系统配置备份，可在恢复 SSH 或通过 OpenWrt Failsafe 安全模式挂载系统后停止异常插件服务、重启 `firewall` 与 `dnsmasq`，必要时导入变更前的配置备份压缩包即可快速回滚到可用状态。

### 家里 NAS 或公司办公电脑连上软路由后下载变慢或内网打不开，怎么设置才不影响？
不需要彻底关闭整台路由器的代理插件，只需利用 OpenClash、PassWall2、Nikki 或 HomeProxy 提供的“局域网访问控制/绕过名单”功能，把 NAS、下载机或企业办公电脑的局域网静态 IP 与 MAC 地址设为完全绕过代理插件直接转发，即可避免大流量占用软路由内存并防止企业客户端冲突。
