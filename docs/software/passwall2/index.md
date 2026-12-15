---
title: "PassWall2下载与使用指南：LuCI、多核心及访问控制"
shortTitle: "PassWall2"
description: "了解PassWall2的官方入口、LuCI、多核心及访问控制、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "PassWall2"
operatingSystem: "OpenWrt"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# PassWall2客户端详解：LuCI、多核心及访问控制、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>PassWall2是面向OpenWrt的网络配置与连接管理软件档案。本文重点研究LuCI、多核心及访问控制，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为OpenWrt LuCI代理应用；原资料记录Xray、sing-box及访问控制。
</div>

<OfficialSourcePanel clientId="passwall2" />

## 1. 软件核心档案与技术规格

| 参数项 | 核验记录 |
|---|---|
| **软件名称 / 别名** | PassWall2（luci-app-passwall2） |
| **软件分类** | OpenWrt 路由器多内核插件 |
| **支持平台** | [OpenWrt](/software/openwrt/) |
| **CPU 架构** | x86_64 · aarch64 · mips · armv7 |
| **系统要求** | OpenWrt LuCI |
| **底层内核** | sing-box / Xray-core |
| **协议覆盖（资料）** | VLESS、VMess、Trojan、Shadowsocks、Hysteria 2 |
| **配置与订阅格式** | LuCI UCI / JSON ｜ Base64 订阅 / sing-box |
| **许可与费用** | MIT 开源（免费开源） |
| **官方核验版本** | 26.12.1-1（发布日期 2026-12-01） |
| **最后核验日期** | 2026-12-14 |

## 2. 安装前核对与基础使用步骤

<GuideSteps
  title="PassWall2 核验安装与导入基础流程"
  platform="OpenWrt"
  :prerequisites="[
    '确认设备操作系统满足要求：OpenWrt LuCI',
    '仅通过上方官方来源入口获取安装文件或商店授权，不下载第三方修改版',
    '准备好合规的自建节点或机场订阅链接（支持 Base64 订阅 / sing-box）'
  ]"
  :steps="[
    { heading: '核对架构与来源完整性', detail: '访问官方入口，对比自身 CPU 架构（x86_64/aarch64/mips/armv7）；GitHub 开源项目建议对照官方 Releases SHA-256 校验值。' },
    { heading: '安装并检查冲突进程', detail: '安装完成后，确保本机没有同时运行其它占用 7890 / 10808 端口的代理软件或冲突 VPN。' },
    { heading: '导入订阅并核对格式', detail: '在配置/订阅管理栏粘贴对应格式订阅并拉取节点；若导入失败，优先核对本机系统时间与订阅格式是否匹配。' },
    { heading: '开启系统代理或 TUN 验证', detail: '先开启基础系统代理测试浏览器连通性；如命令行/桌面软件未走代理，再按需启用 TUN 虚拟网卡权限。' }
  ]"
  rollback="如需卸载或停止使用，请先在软件界面手动关闭「系统代理」与「TUN 模式」再完全退出程序；若退出后网页打不开，请参照退出后断网恢复指南清理系统代理残留。"
/>

## 3. 优点、已知限制与避坑说明

- **核心优势**：聚焦「LuCI、多核心及访问控制」，项目说明为OpenWrt LuCI代理应用；原资料记录Xray、sing-box及访问控制。
- **已知限制**：
  - 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。
  - 第三方客户端不包含网络节点服务，需配合合法自建节点或合规订阅使用。
- **商业界限声明**：第三方客户端软件与机场订阅相互独立。软件免费开源不代表自带免费流量；同样，任何机场注册入口都不等于 PassWall2 软件官方下载地址。

## 4. 软件特点、底层内核与系统安装条件

PassWall2 归属「OpenWrt 路由器多内核插件」，重点聚焦于「LuCI、多核心及访问控制」。项目说明为OpenWrt LuCI代理应用；原资料记录Xray、sing-box及访问控制。

- **运行内核**：sing-box、Xray-core
- **支持协议（资料记载）**：VLESS、VMess、Trojan、Shadowsocks、Hysteria 2
- **常用配置与订阅格式**：LuCI UCI / JSON（订阅：Base64 订阅 / sing-box）
- **CPU 架构与系统门槛**：x86_64 / aarch64 / mips / armv7｜OpenWrt LuCI

## 5. 常见故障定位与同平台替代软件

遇到无法启动、订阅导入报错或节点全超时时，可按以下路径排查：
- 启动闪退或架构报错 → [安装与启动失败排查](/diagnostics/install-and-launch-failures/)
- 导入订阅提示格式无效 → [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/)
- 浏览器能上但终端/游戏不通 → [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/)

### 同平台可替代/参考客户端
- [OpenClash](/software/openclash/)：OpenWrt 路由器 Clash 插件（内核：Mihomo (Clash Meta)，支持 OpenWrt）
- [Nikki](/software/nikki/)：OpenWrt Mihomo LuCI 插件（内核：Mihomo (Clash Meta)，支持 OpenWrt）
- [HomeProxy](/software/homeproxy/)：OpenWrt sing-box 原生插件（内核：sing-box，支持 OpenWrt）

## 6. 相关订阅服务兼容性参考

若需查询具体机场套餐是否兼容 PassWall2，请使用 [五层兼容性查询工具](/compatibility/) 逐层核对。

## 常见问题解答

### PassWall2与PassWall是同一个安装包吗？
不应混同。确认项目名、插件包名、固件及依赖，分别阅读文档并保留恢复方案。

### PassWall2官方下载入口在哪里？
本次核对的项目或产品页为 [https://github.com/Openwrt-Passwall/openwrt-passwall2](https://github.com/Openwrt-Passwall/openwrt-passwall2) 。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

### PassWall2能使用所有机场套餐吗？
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及PassWall2当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。
