---
title: "OpenWrt 软路由客户端安装条件检查（OpenClash / PassWall2 / Nikki / HomeProxy）"
shortTitle: "OpenWrt 安装条件"
description: "讲解路由器部署代理插件前如何排查 CPU 架构、可用 Flash 空间、firewall4 与 iptables 兼容性、以及防止路由器失联的备份方法。"
schemaType: TechArticle
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# OpenWrt 软路由客户端安装条件检查（OpenClash / PassWall2 / Nikki / HomeProxy）

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>讲解路由器部署代理插件前如何排查 CPU 架构、可用 Flash 空间、firewall4 与 iptables 兼容性、以及防止路由器失联的备份方法。（适用平台：OpenWrt）。动手前请确认软件均来自官方项目仓库或官方应用商店，切勿泄露个人订阅链接与密钥。
</div>

<GuideSteps
  title="OpenWrt 安装条件标准操作步骤"
  platform="OpenWrt"
  :prerequisites="[
    '确认本地设备操作系统版本与 CPU 架构符合官方说明',
    '所有安装包均已通过官方渠道核对来源',
    '已提前记录好当前可用网络恢复方式与原有配置备份'
  ]"
  :steps='[{"heading":"通过 SSH 或系统总览核对硬件参数","detail":"查看 OpenWrt 版本号（区分 21.02 及以前的 iptables 与 22.03/23.05+ 的 firewall4）、处理器架构与 `/overlay` 剩余空间。"},{"heading":"依据架构匹配合适插件","detail":"偏好 Clash YAML 规则生态可选 OpenClash 或专攻 firewall4 的 Nikki；偏好 sing-box 原生与轻量结构可评估 HomeProxy 或 PassWall2。"},{"heading":"预先生成整机配置备份","detail":"在 LuCI「系统 -> 备份/升级」中生成当前可用状态的 `.tar.gz` 备份保存到本地电脑。"},{"heading":"测试 DNS 劫持与局域网直连兜底","detail":"启用前先确认内网 DHCP 与本地 SSH 访问不受阻，切勿盲目执行未知远程一键安装脚本。"}]'
  rollback="一旦部署导致路由器外网异常，先在插件界面停止运行并重启 dnsmasq/network；如后台完全卡死可通过保存好的本地配置备份恢复。"
/>

## OpenWrt 固件与硬件前置门槛

1. **优先核查 Flash 存储与内存剩余**：OpenClash（含 Mihomo 内核与 GeoSite 规则库）以及 Nikki/PassWall2 安装后往往占用 20MB–40MB 空间，小容量 16MB 闪存老旧路由器应先验证空间再部署。
2. **切勿在生产主路由直接执行未知一键脚本**：安装插件应优先通过固件自带软件源、`opkg`/`apk` 校验包或官方 Releases IPK 手动核对架构（如 `aarch64_generic`、`x86_64`）后上传安装。

## 常见问题解答

### OpenWrt 安装好 OpenClash 后为什么内网局域网或终端依旧无法解析境外域名？
软路由插件高度依赖固件防火墙（`fw3`/`fw4`）与 `dnsmasq` 端口转发规则；当系统缺失 `nftables` / `kmod-tun` 依赖包或 LAN 口 DNS 未指向路由器网关时，规则接管会失效，需先查插件运行日志中的内核依赖报错。

### 软路由代理配置出错导致全家无法上网时怎样最快回滚？
登录路由器后台系统「系统 -> 备份/升级」还原操作前导出的 `.tar.gz` 备份包，或直接在 OpenClash / PassWall2 插件页点击停用服务并重启 `network` 与 `dnsmasq` 服务恢复正常 NAT 路由。
