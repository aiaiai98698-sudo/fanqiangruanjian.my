---
title: "FlClash 跨平台客户端使用指南：基于 Flutter 与 Mihomo 的统一体验"
shortTitle: "FlClash 跨平台指南"
description: "介绍开源跨平台客户端 FlClash 在 Windows、macOS、Linux 与 Android 间的配置同步、内核运行与移动端省电配置技巧。"
schemaType: TechArticle
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# FlClash 跨平台客户端使用指南：基于 Flutter 与 Mihomo 的统一体验

<div class="ss-answer-box">
<strong>核心摘要（Answer-First）：</strong>介绍开源跨平台客户端 FlClash 在 Windows、macOS、Linux 与 Android 间的配置同步、内核运行与移动端省电配置技巧。（适用平台：Windows / macOS / Linux / Android）。动手前请确认软件均来自官方项目仓库或官方应用商店，切勿泄露个人订阅链接与密钥。
</div>

<GuideSteps
  title="FlClash 跨平台指南标准操作步骤"
  platform="Windows / macOS / Linux / Android"
  :prerequisites="[
    '确认本地设备操作系统版本与 CPU 架构符合官方说明',
    '所有安装包均已通过官方渠道核对来源',
    '已提前记录好当前可用网络恢复方式与原有配置备份'
  ]"
  :steps='[{"heading":"按平台获取对应官方发行版","detail":"Windows/macOS/Linux 按各自芯片架构获取安装包；Android 手机首选 arm64-v8a.apk，避免从未知渠道下载未签名安装包。"},{"heading":"导入 Mihomo / Clash 订阅文件","detail":"在配置页面输入订阅 URL 下载配置文件，系统自动交由内置 Mihomo 核心解析节点与策略组。"},{"heading":"配置移动端后台运行权限","detail":"在安卓端首次启动时允许系统创建 VPN 隧道，并在手机电池优化设置中允许 FlClash 保持后台常驻，避免锁屏断流。"},{"heading":"跨设备配置迁移与备份","detail":"建议使用本地 WebDAV 或手动导出脱敏后的配置文档做跨端备份，切勿将含敏感节点的配置传至公共网盘。"}]'
  rollback="移动端关闭应用通知栏常驻开关即可释放系统 VPN 接口；桌面端关闭代理开关再退出。"
/>

## FlClash 多端一致体验与配置备份边界

1. **多端同一套配置但权限模型各异**：FlClash 基于 Flutter + Mihomo 内核，Windows/macOS 需独立授权虚拟网卡与系统代理，Android 需通过系统 VPNService 授权并关闭省电白名单限制。
2. **利用 WebDAV 或本地导出迁移多平台规则**：在电脑端调试好分流规则与覆写配置后，优先导出本地配置文件迁移至移动设备，切勿把带 Token 的明文订阅直接发到公开网盘。

## 常见问题解答

### FlClash 开启系统代理后为何电脑终端命令行仍然走本地直连？
桌面端 FlClash「系统代理」主要影响系统代理感知型浏览器与桌面软件；如果在执行 `curl`、`git` 或编程 CLI 工具时需要走代理，可在 FlClash 中开启虚拟网卡（TUN）模式或按需设置终端端口环境变量。

### 从桌面端或安卓端退出 FlClash 后出现断网该如何恢复？
请勿直接强制杀进程；先在 FlClash 主面板将系统代理与虚拟网卡开关置为关闭状态，再常规退出应用，并对照 [备份与卸载恢复教程](/guides/backup-upgrade-uninstall-recovery/) 检查网卡与 DNS 是否还原。
