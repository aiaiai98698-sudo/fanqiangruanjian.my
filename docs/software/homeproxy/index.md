---
title: "HomeProxy下载与使用指南：sing-box路由代理、固件与架构"
shortTitle: "HomeProxy"
description: "了解HomeProxy的官方入口、sing-box路由代理、固件与架构、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
schemaType: SoftwareApplication
softwareName: "HomeProxy"
operatingSystem: "OpenWrt"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# HomeProxy客户端详解：sing-box路由代理、固件与架构、安装条件与常见问题

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>HomeProxy是面向OpenWrt/ImmortalWrt环境（具体固件需核实）的网络配置与连接管理软件档案。本文重点研究sing-box路由代理、固件与架构，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明定位ImmortalWrt，明确ARM64/AMD64；不能将其描述为适配全部OpenWrt设备。
</div>

<OfficialSourcePanel clientId="homeproxy" />

## 1. 软件核心档案与技术规格

| 参数项 | 核验记录 |
|---|---|
| **软件名称 / 别名** | HomeProxy |
| **软件分类** | OpenWrt sing-box 原生插件 |
| **支持平台** | [OpenWrt](/software/openwrt/) |
| **CPU 架构** | x86_64 · aarch64 · armv7 |
| **系统要求** | OpenWrt 23.05+（firewall4） |
| **底层内核** | sing-box |
| **协议覆盖（资料）** | VLESS、VMess、Trojan、Shadowsocks、Hysteria 2、TUIC |
| **配置与订阅格式** | sing-box JSON ｜ sing-box / Base64（依版本） |
| **许可与费用** | GPL-3.0 开源（免费开源） |
| **官方核验版本** | 以官方商店/发行页实时状态为准 |
| **最后核验日期** | 2026-12-14 |

## 2. 安装前核对与基础使用步骤

<GuideSteps
  title="HomeProxy 核验安装与导入基础流程"
  platform="OpenWrt"
  :prerequisites="[
    '确认设备操作系统满足要求：OpenWrt 23.05+（firewall4）',
    '仅通过上方官方来源入口获取安装文件或商店授权，不下载第三方修改版',
    '准备好合规的自建节点或机场订阅链接（支持 sing-box / Base64（依版本））'
  ]"
  :steps="[
    { heading: '核对架构与来源完整性', detail: '访问官方入口，对比自身 CPU 架构（x86_64/aarch64/armv7）；GitHub 开源项目建议对照官方 Releases SHA-256 校验值。' },
    { heading: '安装并检查冲突进程', detail: '安装完成后，确保本机没有同时运行其它占用 7890 / 10808 端口的代理软件或冲突 VPN。' },
    { heading: '导入订阅并核对格式', detail: '在配置/订阅管理栏粘贴对应格式订阅并拉取节点；若导入失败，优先核对本机系统时间与订阅格式是否匹配。' },
    { heading: '开启系统代理或 TUN 验证', detail: '先开启基础系统代理测试浏览器连通性；如命令行/桌面软件未走代理，再按需启用 TUN 虚拟网卡权限。' }
  ]"
  rollback="如需卸载或停止使用，请先在软件界面手动关闭「系统代理」与「TUN 模式」再完全退出程序；若退出后网页打不开，请参照退出后断网恢复指南清理系统代理残留。"
/>

## 3. 优点、已知限制与避坑说明

- **核心优势**：聚焦「sing-box路由代理、固件与架构」，项目说明定位ImmortalWrt，明确ARM64/AMD64；不能将其描述为适配全部OpenWrt设备。
- **已知限制**：
  - 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。
  - 第三方客户端不包含网络节点服务，需配合合法自建节点或合规订阅使用。
- **商业界限声明**：第三方客户端软件与机场订阅相互独立。软件免费开源不代表自带免费流量；同样，任何机场注册入口都不等于 HomeProxy 软件官方下载地址。

## 4. 软件特点、底层内核与系统安装条件

HomeProxy 归属「OpenWrt sing-box 原生插件」，重点聚焦于「sing-box路由代理、固件与架构」。项目说明定位ImmortalWrt，明确ARM64/AMD64；不能将其描述为适配全部OpenWrt设备。

- **运行内核**：sing-box
- **支持协议（资料记载）**：VLESS、VMess、Trojan、Shadowsocks、Hysteria 2、TUIC
- **常用配置与订阅格式**：sing-box JSON（订阅：sing-box / Base64（依版本））
- **CPU 架构与系统门槛**：x86_64 / aarch64 / armv7｜OpenWrt 23.05+（firewall4）

## 5. 常见故障定位与同平台替代软件

遇到无法启动、订阅导入报错或节点全超时时，可按以下路径排查：
- 启动闪退或架构报错 → [安装与启动失败排查](/diagnostics/install-and-launch-failures/)
- 导入订阅提示格式无效 → [订阅导入与更新失败排查](/diagnostics/subscription-import-update-errors/)
- 浏览器能上但终端/游戏不通 → [TUN 与系统代理冲突排查](/diagnostics/tun-and-system-proxy-conflicts/)

### 同平台可替代/参考客户端
- [OpenClash](/software/openclash/)：OpenWrt 路由器 Clash 插件（内核：Mihomo (Clash Meta)，支持 OpenWrt）
- [PassWall2](/software/passwall2/)：OpenWrt 路由器多内核插件（内核：sing-box/Xray-core，支持 OpenWrt）
- [Nikki](/software/nikki/)：OpenWrt Mihomo LuCI 插件（内核：Mihomo (Clash Meta)，支持 OpenWrt）

## 6. 相关订阅服务兼容性参考

若需查询具体机场套餐是否兼容 HomeProxy，请使用 [五层兼容性查询工具](/compatibility/) 逐层核对。

## 常见问题解答

### 所有OpenWrt路由器都支持HomeProxy吗？
不能保证。应检查固件分支、CPU架构、依赖包及项目支持范围，先备份再进行合法网络管理。

### HomeProxy官方下载入口在哪里？
本次核对的项目或产品页为 [https://github.com/immortalwrt/homeproxy](https://github.com/immortalwrt/homeproxy) 。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

### HomeProxy能使用所有机场套餐吗？
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及HomeProxy当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。
