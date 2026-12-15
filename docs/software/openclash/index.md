---
title: "OpenClash下载与使用指南：路由器规则代理与依赖核查"
shortTitle: "OpenClash"
description: "了解OpenClash的官方入口、路由器规则代理与依赖核查、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "OpenClash"
operatingSystem: "OpenWrt"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# OpenClash客户端详解：路由器规则代理与依赖核查、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>OpenClash 是面向 OpenWrt 软路由与嵌入式路由固件的开源 LuCI 透明代理插件（GPL-3.0 协议，官方核验版本 <code>v0.48.002</code>，发布日期 <code>2026-10-12</code>），官方仓库为 <code>vernesong/OpenClash</code>。插件底层主要调用 <strong>Mihomo (Clash Meta)</strong> 内核执行代理握手与分流匹配，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria 2 与 TUIC 等协议及标准 <code>Clash / Mihomo YAML</code> 订阅，能够让接入同一局域网的智能电视、游戏主机与移动终端无需单独安装客户端即可按规则分流上网。部署路由器插件属于修改网关核心网络栈的高风险操作，安装前必须依次核对 CPU 架构（<code>uname -m</code>）、<code>/overlay</code> 可用闪存空间、<code>opkg</code>/<code>apk</code> 包管理体系、<code>iptables</code> 与 <code>firewall4</code>（<code>nftables</code>）防火墙依赖，并先行生成整机 <code>.tar.gz</code> 配置备份，严禁在路由器终端盲目执行任何未知远程 <code>curl | sh</code> 一键安装脚本。
</div>

<OfficialSourcePanel clientId="openclash" />

## 1. 软件核心档案与技术规格

在 OpenWrt 路由生态中，OpenClash 长期凭借直观的 LuCI 图形界面、完善的 Clash YAML 生态兼容度以及丰富的规则集覆写能力占据极高普及率。与在电脑或手机上单独运行代理客户端不同，运行在路由器网关层面的 OpenClash 直接接管整个局域网的出口流量与 DNS 解析链条。下表汇总了基于官方仓库与项目档案核验的核心规格参数：

| 参数项 | 核验记录 | 工程部署提示 |
|---|---|---|
| **软件名称 / 别名** | OpenClash（`luci-app-openclash`） | 仅适配 OpenWrt / ImmortalWrt 体系 LuCI 路由器固件，非桌面操作系统软件 |
| **软件分类** | OpenWrt 路由器 Clash 插件 | 负责防火墙劫持编排、DNS 转发对接与内核调度，本身不包含任何机场节点 |
| **支持平台** | [OpenWrt](/software/openwrt/)（含常见基于 OpenWrt 构建的分支固件） | 依赖内核模块与防火墙组件完整度，精简版硬路由固件需先核查源内依赖 |
| **CPU 架构** | `x86_64` · `aarch64` · `mips` · `armv7` | 插件主包为全架构通用脚本，但底层 `mihomo` 内核二进制必须严格匹配路由器架构 |
| **系统要求** | OpenWrt LuCI（兼容 `fw3/iptables` 与 `fw4/nftables`，依插件及固件版本核对） | 需 `dnsmasq-full`、内核透明代理/TUN 模块及足够 `/overlay` 闪存与可用内存 |
| **底层内核** | `Mihomo (Clash Meta)` | 协议解析与分流规则核心能力由 `/etc/openclash/core/clash_meta` 内核决定 |
| **协议覆盖（资料）** | Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC | 实际可用传输特性（如 Reality、Port Hopping）需确保核心版本与插件同步更新 |
| **配置与订阅格式** | `Clash YAML` / `Mihomo YAML` ｜ `Clash / Mihomo 订阅` | 支持配置覆写、第三方规则集与多机场 `proxy-providers` 汇聚 |
| **许可与费用** | `GPL-3.0` 开源（免费开源） | 官方源码与 Releases 资产全部免费，警惕任何收费售卖「专属插件版」的渠道 |
| **官方核验版本** | `v0.48.002`（发布日期 `2026-10-12`） | 来源为 GitHub Releases 官方接口核验记录 |
| **最后核验日期** | `2026-12-14` | 部署前建议查阅仓库 Releases 说明确认最新依赖与内核要求 |

## 2. 安装前前置条件核查与强制备份规范

绝大多数「路由器装完 OpenClash 直接变砖或全屋断网进不去后台」的事故，根本原因都不是插件本身有缺陷，而是用户在动手前跳过了硬件空间排查、防火墙体系核对与配置备份。在敲下任何安装命令之前，请先通过 SSH 登录路由器并完成以下四步检查（基础检查准则也可对照 [OpenWrt 客户端安装条件检查指南](/guides/openwrt-client-requirements/)）。

### 第一步：核对 CPU 架构、OpenWrt 版本与包管理器（opkg / apk）

OpenWrt 在不同代际固件上采用了不同的包管理工具与防火墙后端：传统 `OpenWrt 21.02` 及更早版本默认使用 `iptables`（`firewall3`）；`OpenWrt 22.03`、`23.05` 与 `24.10` 已全面切换至 `nftables`（`firewall4`）；而较新的开发快照与后续主线分支正逐步将包管理器从 `opkg` 迁移至 `apk`。请先执行以下命令确认您的设备底座：

```sh
# 1. 查看系统发行版代号与目标架构（关注 DISTRIB_RELEASE 与 DISTRIB_ARCH）
cat /etc/openwrt_release

# 2. 核对内核版本与实际处理器架构（如 x86_64、aarch64、armv7l、mips）
uname -a

# 3. 确认当前固件使用的包管理器与防火墙后端
which opkg apk fw3 fw4 nft iptables
```

从输出中记录两项核心事实：
- **包管理后缀匹配**：若系统存在 `opkg`，从官方 Releases 下载 `.ipk` 安装包；若固件已切换至新版 `apk` 体系，需确认对应 `.apk` 插件包或依赖源兼容性。
- **核心二进制架构匹配**：`x86_64`（软路由小主机）对应 `amd64` 核心；树莓派 4/5、NanoPi R2S/R4S/R5S/R6S 等 64 位 ARM 设备（`aarch64`）对应 `arm64` 核心；老旧硬路由需分别核对 `armv7` 或 `mipsel`/`mips` 字节序。

### 第二步：检查 `/overlay` 闪存空间与内存（RAM）余量

OpenClash 插件本体加上 LuCI 依赖、`ruby` 环境（早期或部分版本依赖组件）、`mihomo` 核心二进制文件以及 `GeoIP` / `GeoSite` / `Country.mmdb` 数据库，总计很容易占用 **25MB 至 50MB** 以上的存储空间，运行时加载大型分流规则集通常也需要 **128MB 至 256MB** 以上可用内存。

```sh
# 查看 /overlay 挂载点剩余可写空间与当前系统空闲内存
df -h /overlay
free -m
```

**硬件红线判断**：如果您的硬路由仅配备 16MB 或 32MB SPI Flash 且未挂载外部 U 盘扩容 `/overlay`，`df -h /overlay` 可用空间往往只有几 MB。强行安装 OpenClash 极易把闪存写满，导致配置文件无法落盘、路由器重启后设置全部丢失甚至无法启动进入 LuCI。此类超小闪存设备不建议部署 OpenClash，请评估硬件升级或改用更轻量的原生工具。

### 第三步：强制生成整机 `.tar.gz` 配置备份

在安装任何网络插件或卸载自带 `dnsmasq` 之前，**必须先保留一份当前可正常联网的整机配置备份**：

1. **图形界面路径**：登录路由器 LuCI 网页后台，进入「系统（System）-> 备份/升级（Backup / Flash Firmware）」，点击「生成备份（Generate archive）」，将下载得到的 `backup-xxx.tar.gz` 文件妥善保存至本地电脑桌面。
2. **SSH 命令行路径**：也可直接在路由器终端执行标准系统命令生成备份，并通过 `scp` 拉取到本地电脑：

```sh
# 在路由器生成包含当前全部 /etc 配置的 sysupgrade 标准备份包
sysupgrade -b /tmp/backup-pre-openclash.tar.gz
ls -lh /tmp/backup-pre-openclash.tar.gz
# 然后在您本地电脑的终端中执行 scp 将其拉回本地保存（将 IP 替换为实际路由器地址）：
# scp root@192.168.1.1:/tmp/backup-pre-openclash.tar.gz ~/Desktop/
```

### 第四步：严禁盲目运行远程 `curl | sh` 一键脚本

> **严重安全警告**：互联网上许多软路由教程喜欢提供「一条 `curl -fsSL https://... | sh` 或 `wget -O - ... | bash` 自动安装 OpenClash 并配置全套环境」的脚本。**绝对不要在您的家庭主路由器或企业网关上运行任何未逐行审计的远程一键执行脚本！**
>
> 路由器是全屋网络流量的唯一咽喉，以 `root` 最高权限运行的恶意或被劫持脚本可以静默篡改路由器 DNS 转发、向局域网所有设备注入恶意根证书、将内网 SSH 暴露到公网或直接把您的机场订阅链接回传给第三方。规范做法永远是直接从官方仓库 [vernesong/OpenClash](https://github.com/vernesong/OpenClash) 下载核验过 `SHA-256` 校验值的发行包，使用路由器官方软件源安装所需基础依赖后，再离线安装已验证的本地包。

<GuideSteps
  title="OpenClash 核验安装与导入基础流程"
  platform="OpenWrt"
  :prerequisites="[
    '已完成 uname -m 架构确认、/overlay 剩余空间核查（建议至少留有 40MB+ 可用空间）及防火墙体系确认',
    '已通过 LuCI 或 sysupgrade -b 生成并妥善下载了当前可用状态的 .tar.gz 配置备份到本地电脑',
    '仅通过官方仓库 vernesong/OpenClash Releases 获取安装包与对应架构内核，绝不运行未知远程 curl | sh 脚本'
  ]"
  :steps="[
    { heading: '安装核心系统依赖与防火墙适配组件', detail: '通过 OpenWrt 官方软件源更新列表并安装完整版 dnsmasq-full（替换精简版 dnsmasq）、kmod-tun 与当前防火墙对应的透明代理内核模块（fw4 对应 kmod-nft-tproxy，fw3 对应 iptables-mod-tproxy），确保依赖无报错。' },
    { heading: '校验 SHA-256 并安装插件与 Mihomo 内核', detail: '对比官方 Releases 公布的 SHA-256 哈希核验下载的 .ipk/.apk 插件包与对应架构的 Mihomo 内核压缩包，上传至路由器 /tmp 后安装插件，并将内核置于 /etc/openclash/core/clash_meta 赋予可执行权限。' },
    { heading: '配置 DNS 模式与局域网绕过兜底', detail: '进入 LuCI「服务 -> OpenClash -> 全局设置」，核对运行时模式（Fake-IP 或 Redir-Host），检查开启 DNS 劫持前局域网 DHCP、网关直连与 SSH 管理端口畅通。' },
    { heading: '导入机场订阅并验证单机与局域网连通', detail: '在「配置订阅」填入服务商提供的标准 Clash/Mihomo 订阅 URL 更新配置，启动 OpenClash 后分别测试路由器本地解析、LAN 内电脑/手机国内外分流及延迟稳定性。' }
  ]"
  rollback="一旦配置失败导致全屋断网或无法访问外网，立即通过 SSH 登录路由器执行 /etc/init.d/openclash stop 与 disable，重启 dnsmasq 和 firewall 服务；若后台完全失联，按 OpenWrt Failsafe 安全模式引导并通过提前备份的 .tar.gz 恢复。"
/>

## 3. 优点、已知限制与商业边界说明

### 核心工程优势

- **全屋无感覆盖，解放终端设备限制**：一旦在路由器侧跑通 OpenClash，家中的 Apple TV、PlayStation / Switch 游戏机、智能电视、IoT 设备乃至访客手机无需逐台安装任何代理客户端、也无需购买多套软件授权，连入 Wi-Fi 即可按统一的域名与 GeoIP 规则完成跨境访问或国内高速直连。
- **强大的 Clash YAML 聚合与精细规则管理**：依托底层 `Mihomo (Clash Meta)` 内核，OpenClash 在 LuCI 中提供了丰富的全局覆写（Overwrite）开关、第三方规则集管理、`proxy-providers` 多机场故障转移聚合以及实时日志/连接监控面板。
- **灵活兼容 `fw3` 与 `fw4` 双代际固件**：随着 OpenWrt 从 `iptables` 演进至 `firewall4` (`nftables`)，较新版本的 OpenClash（如核验版 `v0.48.002`）同步提供了对两代防火墙的适配逻辑，便于存量老固件与新固件平滑过渡。

### 已知限制与使用边界

- **核验范围与版本时效说明**：截至 `2026-12-14`，已完成官方仓库与稳定版 `v0.48.002`（发布于 `2026-10-12`）档案核验；由于 OpenWrt 固件分支繁多（官方版、ImmortalWrt、各类第三方精简编译固件）且各自预装包版本各异，实际安装前的具体依赖包名、内核下载路径及防火墙规则表现仍应以官方仓库最新 Releases 文档为准。
- **高门槛与运维责任**：路由器作为家庭局域网网关，任何误操作（例如错误的 `Fake-IP` 配置、强行卸载 `dnsmasq` 后未成功装上 `dnsmasq-full`、或者与路由器内其他端口冲突服务并发）都可能让全屋设备同时断网，因此**不建议完全不了解 SSH 恢复方法的纯新手在家里唯一主力路由器上盲目试错**。
- **硬件性能天花板**：加密流量加解密（特别是高速率下的 TLS 与 QUIC/Hysteria 2 吞吐）会直接消耗路由器 CPU 算力。老旧单核 MIPS 路由器往往只能跑出几十 Mbps，若需要千兆宽带跑满高强度加密代理，需要搭配性能足够的 ARM64（如 RK3568/RK3588）或 `x86_64` 软路由硬件。

### 商业界限声明

OpenClash 与其他开源代理软件一样，属于完全免费的 `GPL-3.0` 开源路由器插件，**软件免费开源不代表自带免费流量或任何节点服务**；同时，任何商业机场官网的推广或注册入口都仅指向其网络线路订阅本身，绝不等同于 OpenClash 插件的官方下载地址。此外，并非所有机场套餐都适合用于路由器——部分机场禁止在路由器等共享网关端使用，或提供的专属登录软件不开放通用 Clash YAML 订阅，购买前务必核实服务商条款。

## 4. iptables vs firewall4、opkg vs apk 与依赖体系深度拆解

为什么有的用户按一篇旧教程在 OpenWrt 上敲 `opkg install` 装完 OpenClash 后一切正常，而另一位用户在新版 OpenWrt 上却报出一堆 `iptables-mod-tproxy` 找不到或 `dnsmasq` 冲突？答案就在 **OpenWrt 的包管理代际与防火墙代际差异**。

### 两代防火墙体系与常见依赖包差异对照

| 技术组件维度 | 传统 OpenWrt（21.02 及以前） | 现代 OpenWrt（22.03 / 23.05 / 24.10+） | 安装排障核心注意要点 |
|---|---|---|---|
| **防火墙内核框架** | `firewall3`（`fw3` / `iptables` + `ipset`） | `firewall4`（`fw4` / `nftables` 原生集合） | `fw4` 固件下无需强行回退安装完整旧版 `iptables`，应检查 `kmod-nft-tproxy` 与 `kmod-nft-nat` |
| **DNS 与规则依赖** | `dnsmasq-full`（支持 `ipset`）、`iptables-mod-tproxy`、`iptables-mod-extra` | `dnsmasq-full`（支持 `nftset`）、`kmod-nft-tproxy`、`kmod-inet-diag` | 系统默认只带精简版 `dnsmasq`，必须在网络畅通时先移除 `dnsmasq` 并立即装回 `dnsmasq-full` |
| **TUN / 虚拟网卡支持** | `kmod-tun` | `kmod-tun` | 启用 TUN 模式或混合模式（Fake-IP TUN）的必需内核驱动 |
| **插件运行时依赖** | `luci-compat`、`ruby`、`ruby-yaml`（按版本要求）、`curl`、`ca-bundle` | `luci-compat`（或新版原生支持）、`ruby` / `ruby-yaml`（依具体版本）、`unzip`、`ca-bundle` | 不同 OpenClash 版本对 `ruby` 的依赖情况在持续精简优化，务必对照当期官方 README 依赖清单 |
| **包管理命令体系** | `opkg update` / `opkg install xxx.ipk` | `opkg`（24.10 及以前）或 `apk`（新版 Snapshot / 新分支） | 若固件使用 `apk`，切勿盲目下载 `.ipk` 强行解压覆盖，应核对对应 `.apk` 发行包或依赖 |

### 安全校验安装与替换 `dnsmasq-full` 的标准化流程

在执行 `dnsmasq` 替换时最常见的失误是：用户在**没有提前缓存或网络不通的情况下**先运行了 `opkg remove dnsmasq`，结果路由器自身立刻丧失 DNS 解析能力，紧接着下一条 `opkg install dnsmasq-full` 因为无法解析软件源域名而失败，陷入「没 DNS 装不了包、没装包又没 DNS」的死锁！

**正确防死锁操作顺序**是「先更新索引并提前下载安装包到 `/tmp`，确认文件存在后再替换安装」：

```sh
# 第一步：在路由器当前联网正常时，更新索引并检查关键依赖可用性（以 opkg 环境为例）
opkg update
opkg download dnsmasq-full

# 第二步：确认 /tmp 或当前目录已成功下载 dnsmasq-full_*.ipk 后，再执行替换安装
ls -lh dnsmasq-full*.ipk
opkg remove dnsmasq && opkg install dnsmasq-full*.ipk

# 第三步：安装透明代理与内核依赖（fw4/nftables 固件示例，按实际缺项补全）
opkg install coreutils-nohup bash curl ca-bundle ip-full kmod-tun kmod-nft-tproxy kmod-inet-diag

# 若已提前在本地电脑校验过官方 Releases 下载的 OpenClash 包 SHA-256 哈希并通过 scp 上传至 /tmp：
# 在本地电脑先运行校验：shasum -a 256 luci-app-openclash_0.48.002_all.ipk
opkg install /tmp/luci-app-openclash_*.ipk
```

如果是使用新版 **`apk` 包管理器** 的 OpenWrt 固件，则对应的核查与安装语法变更为 `apk update`、`apk fetch dnsmasq-full`、`apk del dnsmasq && apk add ...`，切勿混用 `opkg` 参数。安装完成后，若需手动放入已从官方核验下载并解压的 `Mihomo` 内核文件，应将其命名为 `clash_meta` 放置于 `/etc/openclash/core/clash_meta`，并执行 `chmod +x /etc/openclash/core/clash_meta` 赋予执行权限。

## 5. Fake-IP vs Redir-Host、DNS 劫持与防环路实战

OpenClash 启动后能不能「既流畅打开海外网站，又不影响家里 NAS 访问、不让微信图片转圈、不让手机游戏卡死」，90% 取决于对 **运行模式（Fake-IP vs Redir-Host）** 与 **DNS 劫持链条** 的理解。

### Fake-IP 与 Redir-Host 模式核心机制对比

| 对比维度 | Redir-Host 模式 | Fake-IP 模式（现代 Mihomo 推荐） |
|---|---|---|
| **DNS 响应原理** | 客户端发起域名请求时，OpenClash 必须真实向上游或远端 DNS 解析出真实 IP 后再返回给局域网设备 | OpenClash 几乎零等待地立即向局域网设备返回一个保留网段虚拟 IP（通常为 `198.18.0.1/16`），并在后台建立域名与虚拟 IP 映射表，由内核直接按域名匹配规则发起代理连接 |
| **网页首屏与延迟体验** | 存在一次真实 DNS 往返等待，在跨国域名解析或遭遇污染链路时首包响应相对较慢 | 省去了客户端本地等待海外域名真实解析的时间，**首屏打开速度通常明显更快**，且彻底杜绝了局域网设备拿到被污染 IP 后直连失败的问题 |
| **域名规则命中率** | 依赖本地并发 DNS 准确分流与 TLS SNI 嗅探配合，部分非标准连接容易退化为按 IP 匹配 | 由于内核直接持有域名映射上下文，`DOMAIN-SUFFIX`、`GEOSITE` 等域名类规则命中精准度极高 |
| **局域网兼容性坑点** | 对 BT 下载、PT 做种、游戏联机或内网 NAS 映射兼容度天然友好，不会返回假 IP | **存在典型兼容性盲区**：部分游戏主机（如 Switch/PS 联机检测）、PT 客户端、内网私有域名、企业 VPN 客户端或国内网银控件如果拿到了 `198.18.x.x` 虚拟地址，可能导致连接校验失败 |
| **适用与调优建议** | 适合对内网服务、BT/PT、游戏主机联机兼容性要求极高且不愿维护 `fake-ip-filter` 清单的用户 | 日常家庭与办公首选；但**务必开启并维护 `fake-ip-filter`（Fake-IP 过滤清单）**，把局域网域名、`stun` 服务器、NTP 对时服务器及游戏联机域放行返回真实 IP |

### DNS 劫持（port 53 -> 7874）与防双层代理冲突

1. **路由器 DNS 转发链条**：在 OpenWrt 中，传统由 `dnsmasq` 监听 `53` 端口为全屋设备提供本地 DHCP 域名与缓存解析。启用 OpenClash 后，插件通常会将 `dnsmasq` 的上游转发至 OpenClash/Mihomo 内核监听的 DNS 端口（默认常为 `7874`），或通过 `firewall4` / `iptables` 劫持局域网设备写死向外部 `8.8.8.8` 发起的明文 `53` 端口 UDP 请求，强制纳入分流规则引擎处理，从而防止「设备自己配置了静态 DNS 导致海外域名在进入代理前就被运营商污染」。
2. **注意关闭浏览器 DoH 抢先绕过**：如果局域网内的电脑 Chrome / Edge 浏览器开启了内置「安全 DNS（DNS over HTTPS）」，浏览器请求会直接走加密 HTTPS 443 绕开路由器 `53` 端口劫持，有时反而会命中直连逻辑引发分流错乱。
3. **手机与电脑切忌「软路由 + 本地客户端」双开**：这是家庭部署 OpenClash 后最常见的断网陷阱！当您家中路由器已经开启 OpenClash 透明代理并运行 Fake-IP 模式时，如果手机上同时开着 [Shadowrocket](/software/shadowrocket/) 或电脑开着 [Clash Verge Rev](/software/clash-verge-rev/)，终端客户端会把路由器下发的 `198.18.0.x` Fake-IP 当作普通公网 IP 再次尝试封装进第二层代理隧道，或者两者的虚拟网卡各自做一次相反的域名嗅探，瞬间形成网络死锁。**标准协同做法**：在手机客户端配置「按需连接（On-Demand）」或在连接家庭 Wi-Fi 时自动停用本机代理，彻底交由 OpenClash 网关接管。

### 一段安全的 Fake-IP 过滤与内网直连配置思路参考

当您的机场订阅下发的 YAML 缺乏完善的 `fake-ip-filter` 保护，导致家里设备 NTP 时间无法同步、小米/苹果设备联网检测报感叹号或 NAS 内网域名解析异常时，可在 OpenClash 的「覆写设置 -> DNS 设置 / 开发者选项」中确保包含以下基础保留过滤条目（仅为安全概念示例）：

```yaml
# Mihomo / OpenClash 推荐保留的基础 fake-ip-filter 示例片段
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
    - "time.*.com"
    - "time.*.gov"
    - "pool.ntp.org"
    - "+.stun.*.*"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
```

## 6. 局域网失联急救、回滚方案与故障排查矩阵

在路由器上调试网络规则，一定要把「怎么快速退回安装前可用状态」作为最高优先级能力来掌握。只要能通过有线网线连接路由器 LAN 口并能登录 SSH（或通过物理按键进入 OpenWrt Failsafe 安全模式），任何软配置错误都可以无损挽救。

### 场景一：OpenClash 启动后全屋无法上网，但还能 SSH 登录路由器

不要慌张去重置整台路由器！直接在电脑终端 SSH 连入路由器网关（假设网关为 `192.168.1.1`），依次执行以下标准停用与网络恢复命令：

```sh
# 1. 立即停止 OpenClash 并取消开机自启
/etc/init.d/openclash stop
/etc/init.d/openclash disable

# 2. 检查 /etc/config/dhcp 中是否残留了 OpenClash 写入的转发服务器或自定义端口
uci show dhcp.@dnsmasq[0]
# 如发现 server='127.0.0.1#7874' 且确认需彻底回退直连，可清除该临时上游并提交
# uci delete dhcp.@dnsmasq[0].server
# uci commit dhcp

# 3. 重启防火墙、dnsmasq 与网络服务清理残留规则
/etc/init.d/firewall restart
/etc/init.d/dnsmasq restart
/etc/init.d/network reload

# 4. 验证路由器自身能否直连解析与出网（测试 DNS 与连通性）
nslookup baidu.com 223.5.5.5
```

### 场景二：彻底移除并从 `.tar.gz` 备份一键恢复

如果您此前卸载了某些系统组件导致状态紊乱，或者打算放弃部署彻底恢复原厂配置状态，只需在 LuCI「系统 -> 备份/升级 -> 恢复备份」上传您动手前保存的 `backup-xxx.tar.gz`，或通过 SSH 上传后执行恢复命令：

```sh
# 假设已通过 scp 将 backup-pre-openclash.tar.gz 传回路由器 /tmp 目录
sysupgrade -r /tmp/backup-pre-openclash.tar.gz
reboot
```

重启完成后，路由器的全部网络接口、防火墙规则与 `dnsmasq` 设置将精确还原至动手安装前的健康状态。

### 常见故障排查矩阵

| 故障现象 | 最可能根因 | 标准化排查与修复动作 | 关联排障指南 |
|---|---|---|---|
| **安装 `.ipk` 时报错依赖不足或 `/overlay` 空间已满** | 路由器剩余闪存空间不足、`opkg update` 未刷新、或未替换 `dnsmasq-full` | 执行 `df -h /overlay` 清理无用残留文件；严格按照第 4 节先 `opkg download` 再替换安装 `dnsmasq-full` | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| **内核启动失败，日志提示无核心或架构不匹配** | 未放置 `/etc/openclash/core/clash_meta` 内核、无执行权限、或下错了 CPU 架构包 | 执行 `uname -m` 与 `file /etc/openclash/core/clash_meta` 核对架构一致，执行 `chmod +x` 授权，并排查是否因内核文件被破坏所致 | [安装与启动失败排查](/diagnostics/install-and-launch-failures/) |
| **订阅拉取失败或报错格式不合法** | 服务商链接为 Base64/sing-box 而非 Clash YAML、或旧配置尚未接通时无法拉取被污染域名 | 先在临时直连网络确认订阅 URL 可下载且为有效 YAML；切勿将订阅贴入陌生在线转换网站，可用 [本地配置结构检查器](/compatibility/) 核查脱敏结构 | [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/) |
| **启动后海外通了，但国内银行/NAS/游戏联机异常** | `Fake-IP` 模式下缺少关键 `fake-ip-filter` 白名单、或 IPv6 DNS 泄漏绕过分流 | 补充第 5 节的保留域名与 STUN/NTP `fake-ip-filter`；若内网未配妥 IPv6 代理策略，建议在 OpenClash 中先谨慎核对 IPv6 劫持与 DNS 过滤选项 | [DNS 与部分应用异常排查](/diagnostics/dns-and-partial-app-failures/) |
| **电脑手机单独连入网络后反而不通，关掉本地客户端才正常** | 路由器 OpenClash 与电脑/手机上开启的 Clash Verge Rev / Shadowrocket 发生双层代理与 Fake-IP 冲突 | 在连接软路由 Wi-Fi 时务必关闭终端设备上的本地代理或配置按需断开例外，禁止路由器与手机双重代理套娃 | [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/) |
| **停用 OpenClash 后全屋设备仍无法解析域名** | `dnsmasq` 上游仍指向已停止监听的 `127.0.0.1#7874`，或防火墙残留了拦截规则 | 参照本节场景一执行 `uci show dhcp.@dnsmasq[0]` 清除失效转发，并依次重启 `firewall` 与 `dnsmasq` 服务 | [退出后断网恢复指南](/diagnostics/post-exit-network-recovery/) |

### 同平台可替代 OpenWrt 路由客户端对比

如果您的固件环境（如全新 `OpenWrt 24.10` / `ImmortalWrt` 纯 `firewall4` 架构）更偏好极简轻量设计或原生 `sing-box` 生态，也可以横向评估以下三款同平台路由插件：

- [PassWall2](/software/passwall2/)：OpenWrt 路由器多内核插件（内核：`sing-box` / `Xray-core`），支持直观的节点列表管理与灵活访问控制策略。
- [Nikki](/software/nikki/)：专为现代 OpenWrt（README 要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 及 `firewall4`）打造的 Mihomo LuCI 插件，结构极为干练现代，无旧包历史负担。
- [HomeProxy](/software/homeproxy/)：由 ImmortalWrt 生态维护的原生 `sing-box` 路由插件（明确支持 ARM64 / AMD64），深度契合 `firewall4` 与现代 `sing-box JSON` 体系。

## 7. 相关订阅服务兼容性与选购边界

把 OpenClash 部署在全屋软路由上之前，必须注意两条服务商侧的商业事实：第一，OpenClash 本身不包含任何跨境线路；第二，**路由器出口往往同时服务全家多台终端，部分商业机场对「多 IP / 软路由共享」或「同时在线设备数」有明确风控或套餐限制**，且仅支持自研客户端的机场完全无法填入 OpenClash。

以下收录品牌在其公开资料中记载支持 Clash 或 Shadowrocket 第三方订阅格式（注意：具体套餐是否允许路由器部署、当前在售价格与协议支持细节请点击品牌档案或通过 [五层兼容性查询工具](/compatibility/) 逐项核实，**本站不以同类或历史文字记载自动等同于全部版本已实测**）：

- [光速云](/brands/guangsuyun/)（第一主推）— 资料记载支持自研客户端及 Clash、Shadowrocket；具体系统及各套餐限制需购前核对。
- [快狸](/brands/kuaili/)（重点商业推荐）— 资料记载主推自研客户端；Clash 与 Shadowrocket 第三方订阅在资料中注明仅限一次性订阅，且当前清单无对应一次性价格表。
- [小明 Cloud](/brands/xiaoming-cloud/)（普通收录）— 资料记载明确列明 Clash、Shadowrocket 第三方订阅入口。

## 常见问题解答

### OpenClash 官方下载入口在哪里？可以在网上搜所谓「整合一键脚本」直接安装吗？
本次核对的官方开源项目仓库为 [https://github.com/vernesong/OpenClash](https://github.com/vernesong/OpenClash)（核验版本 `v0.48.002`，发布于 `2026-10-12`）。**绝对不要在路由器上直接运行来历不明的 `curl | sh` 或 `wget -O - | sh` 一键安装脚本**。路由器拥有全屋最高网络控制权，任何不可信脚本都能篡改 DNS 或窃取局域网信息；务必从官方 Releases 下载 `.ipk`（或对应体系包）与内核，在本地校验 `SHA-256` 后手动规范安装。

### 为什么有些硬路由明明能装上 OpenClash 插件，却始终启动失败或一重启就丢失设置？
常见原因主要是 `/overlay` 可用闪存空间耗尽、内存（RAM）不足或缺少底层内核依赖。OpenClash 插件加上 Mihomo 内核和 GeoIP 数据库通常需要占用几十 MB 空间；很多 16MB/32MB Flash 的硬路由剩余 `/overlay` 只有几 MB，强行写入会直接撑爆存储区导致配置无法保存。安装前务必先执行 `df -h /overlay` 和 `free -m` 确认硬件余量。

### 为什么路由器能装插件并启动内核，局域网设备却依然无法正常联网？
在 OpenWrt 网关上，「插件安装」「核心二进制」「CPU 架构匹配」「`firewall4`/`iptables` 内核模块」「`dnsmasq-full` 替换」与「Fake-IP DNS 劫持」是六个独立的环节，其中任意一环缺失或冲突都会导致断网。例如未替换 `dnsmasq-full` 会导致规则集 IP 映射失败，而误选架构的 `clash_meta` 内核则根本拉不起来。排障时务必在 LuCI 查看 OpenClash「运行日志」与系统日志逐项定位，切忌盲目修改全部防火墙规则。

### Fake-IP 模式和 Redir-Host 模式有什么区别？家里该选哪一种？
`Fake-IP` 模式会在客户端询问域名时立即分配一个 `198.18.0.1/16` 虚拟 IP 并直接由内核按域名分流，网页首屏更快、规则命中率高且防本地污染能力更强；`Redir-Host` 则需等待真实 DNS 解析结果后再匹配。普通家庭用户优先建议开启 `Fake-IP` 模式并配置好常见 `fake-ip-filter`（放行局域网域名、NTP 对时与游戏 STUN 域名）；若家里重度运行 BT/PT 下载或游戏机联机遇频繁兼容报错，则可切换对比 `Redir-Host`。

### 我的 OpenWrt 是最新的 23.05 / 24.10（firewall4），能直接照着旧版 iptables 教程装吗？
不能照搬。`OpenWrt 22.03` 及以上版本默认已使用基于 `nftables` 的 `firewall4 (fw4)`，彻底移除了旧式 `iptables` 默认栈。虽然新版 OpenClash 提供了对应适配，但您在安装透明代理依赖时应优先核对 `kmod-nft-tproxy` 等 `nftables` 内核模块（若系统已转向 `apk` 包管理器，还需匹配 `.apk` 包体系），而不要强行按照五年前旧教程安装会引发冲突的旧版包。

### 家里开了 OpenClash 软路由后，iPhone 上的 Shadowrocket 或电脑上的 Clash Verge Rev 还需要开吗？
不需要，且**强烈建议在连接家里 Wi-Fi 时自动关闭手机和电脑上的本地代理软件**。若路由器网关层与终端设备上同时开着两套代理（尤其是两者都启用了 Fake-IP 模式），会导致虚拟 IP 被二次封装甚至陷入路由回环死锁。建议在手机客户端配置「按需连接」，仅在外出切回移动蜂窝网络或连接公共 Wi-Fi 时自动开启。

### 安装或调试 OpenClash 导致全屋彻底断网、连 LuCI 后台都打不开怎么办？
只要您按本文第 2 节要求提前通过 `sysupgrade -b` 或 LuCI 备份了整机 `.tar.gz` 配置，就可以快速急救：首先用网线直连路由器 LAN 口，通过 SSH 执行 `/etc/init.d/openclash stop && /etc/init.d/openclash disable`，检查并清理 `dhcp` 中的失效转发后重启 `firewall` 和 `dnsmasq`；若连 SSH 都无法访问，可在路由器通电启动瞬间按物理复位键进入 OpenWrt Failsafe 安全模式并执行 `sysupgrade -r` 还原备份。

### OpenClash 能兼容所有机场套餐吗？手头只有自研客户端机场账号能用吗？
不能保证。OpenClash 仅支持导入标准 `Clash YAML` / `Mihomo YAML` 订阅链接或兼容节点配置。如果您的机场属于「纯专属自研客户端登录、不提供任何通用订阅链接」的品牌（如资料库中标注仅限专属客户端的服务商），则无法在 OpenClash 上使用；此外购买前也应确认该机场套餐条款是否允许在软路由网关上多终端共享使用。
