---
title: "官方软件下载入口与来源安全核验指南"
shortTitle: "官方入口"
description: "梳理 28 款代理软件的官方 GitHub Releases 仓库与苹果 App Store 正规来源，详解如何核对开发者身份、CPU 架构、SHA-256 哈希值与辨别仿冒软件。"
schemaType: TechArticle
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# 官方软件下载入口与来源安全核验指南

<div class="ss-answer-box">
<strong>核心原则（Answer-First）：</strong>本站不直接托管或重新打包任何第三方客户端安装包，也绝不把机场注册链接伪装成「软件下载按钮」。所有开源软件均引导至开发者官方 GitHub Releases 或官方主页，iOS/macOS 商业软件均引导至正规 App Store 页面。
</div>

## 1. 设备与安装包架构快速核对

<ArchitectureSelector />

在点击任何项目的官方下载资产前，最先容易出错的步骤并不是网络本身，而是**混淆操作系统与 CPU 架构后缀**。一旦下载了与设备架构不匹配的安装包，轻则系统弹窗报错无法安装，重则从搜索引擎随便再找一个“能打开的精简版”，最终掉入第三方重打包木马陷阱。

| 操作系统平台 | 主流常见架构标识符 | 常见文件后缀形态 | 典型误选踩坑场景 |
|---|---|---|---|
| **Windows** | `x64`（`amd64` / `x86_64`）与 `arm64` | `.exe`（安装程序）、`.msi`、`.zip` / `.7z`（绿色压缩包） | 将 Windows on ARM64 误装为传统 x64，或把便携绿色包直接解压进受系统 UAC 保护的 `Program Files` 导致无法写入配置 |
| **macOS** | `arm64`（Apple Silicon M 系列）、`x86_64`（Intel）、`universal`（通用双架构） | `.dmg`、`.pkg`、`.app.zip` | M1/M2/M3/M4 芯片 Mac 误装 Intel x64 版本，被迫走 Rosetta 转译增加耗电；或者将独立分发的 Surge Mac 误以为可在 Mac App Store 搜索安装 |
| **Linux** | `x86_64`（`amd64`）、`aarch64`（`arm64`） | `.deb`、`.rpm`、`.AppImage`、`.tar.gz` | Debian/Ubuntu 误下 `.rpm`，或无桌面环境的服务器强装图形包；命令行/WebUI 用户应区分桌面图形端与 `v2rayA` 等服务形态 |
| **Android** | `arm64-v8a`、敏老旧机 `armeabi-v7a`、模拟器 `x86_64`、`universal` | `.apk` | 现代 64 位手机误下 `armeabi-v7a` 被 Android 14+ 拒绝安装，或安卓模拟器误装 ARM 包反复闪退 |
| **OpenWrt** | `x86_64`、`aarch64_generic` / `cortex-a53`、`mipsel_24kc`、`arm_cortex-a7` | `.ipk` / `.apk`（24.10+ 新包格式） | 未先执行 `ubus call system board` 与 `opkg print-architecture`，把 `ImmortalWrt` 专向插件（如 HomeProxy）或 `24.10+` 插件（如 Nikki）强装至老旧固件 |

### 各平台一键查询本机架构只读命令

如果您不确定手头设备究竟属于哪种 CPU 指令集，切勿靠猜测去盲目点击下载列表里的资产文件。各系统自带的只读查询命令如下，复制运行即可精准锁定后缀：

```powershell
# Windows PowerShell 查询当前操作系统与进程架构（返回 X64 或 Arm64）
[System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture
```

```bash
# macOS / Linux 终端查询硬件指令集（arm64/aarch64 代表 ARM64，x86_64 代表 x64）
uname -m

# Debian / Ubuntu Linux 同时确认系统包管理器主架构（如 amd64 或 arm64）
dpkg --print-architecture 2>/dev/null || rpm --eval '%{_arch}' 2>/dev/null || true
```

### 读懂 GitHub Releases 资产命名规律，避开源码包与精简包误区

点开开源项目的 `Releases` 折叠列表后，新手常常面对十几个文件名不知所措。掌握以下命名规律可以避免九成以上的错下问题：

1. **区分二进制安装包与自动生成的 `Source code` 压缩包**：GitHub 在每次发布版本时都会自动在列表最末尾生成 `Source code (zip)` 与 `Source code (tar.gz)` 两个文件。那是给程序员编译源码用的纯文本代码仓库打包，里面**没有可双击运行的 `.exe`、`.dmg` 或 `.apk`**，普通用户无需下载这两个文件。
2. **区分安装版（Setup/Installer）与绿色便携版（Portable）**：Windows 平台下，文件名带 `setup` 或 `.msi` 的是标准安装向导，会自动创建桌面快捷方式与注册表卸载项；带 `portable` 的是免安装绿色解压包，适合放在个人非系统盘（如 `D:\Tools\`）独立运行。请注意：**千万不要把绿色便携版直接解压到需要管理员权限才能写入的 `C:\Program Files\` 目录中**，否则软件每次保存节点配置和更新订阅都会报权限拒绝错误。
3. **区分“自带核心包”与“无核心轻量包”（以 v2rayN 为例）**：例如 `v2rayN` 在部分发行版中会区分包含常用核心（如 `With-Core`）的完整包与不含核心的轻量升级包；同时部分基于 `.NET` 或 `WebView2` 的桌面应用会区分 `SelfContained`（自带运行时，体积较大但开箱即用）与普通依赖系统环境包。下载前建议花十秒钟浏览 Release 正文里的打包说明，省去启动报缺失运行库的麻烦。

## 2. 防范仿冒代理客户端的五项核验步骤

搜索引擎广告与来历不明的聚合下载站是「仿冒挖矿木马」或「窃密魔改客户端」的高发渠道。下载前请逐一核对以下五个硬性指标：

1. **核对 GitHub 仓库归属（Owner / Repo）**：真正的开源项目有清晰的作者或组织账号、长期提交历史（Commits）、贡献者列表与 Issue 讨论区。警惕与正版名称仅差一个字母、多一个横杠或后缀的同名高仿仓库（例如把官网域名拼写为近似域名放在搜索广告首位）。同时注意历史仓库的官方更名与合法迁移记录，例如 `FlClash` 原仓库已跳转至 `concord-net/FlClash`，`Mihomo Party` 已更名为 `Clash Party`（`mihomo-party-org/clash-party`）。
2. **核对发行说明（Release Notes）与资产后缀**：进入仓库的 `Releases` 页面后，只选择带有明确版本标签的资产文件（Assets），仔细核对操作系统（Windows/macOS/Linux/Android/OpenWrt）与 CPU 架构（x64 / arm64 / universal）。坚决绕开任何“网盘高速直链”、“博主自编译绿化版”或“已集成免费节点的特别版”。
3. **验证官方提供的 SHA-256 校验值**：若官方在 Release 页面附带了 `.sha256`、`checksums.txt` 文件或正文公布了校验字符串，下载完成后务必在本地终端执行哈希比对（只有当输出字符串逐字符完全一致时，才能证明文件在传输与落地过程中未被中间人篡改或损坏）。
4. **正确理解系统权限弹窗**：不要盲目信任声称“一键免权限、安装前需先关闭杀毒软件与系统防火墙”的安装包。开源客户端开启虚拟网卡（TUN）需要网络配置与管理员提权属于正常操作系统交互；**关闭全机防火墙、彻底关闭 macOS 系统完整性保护（SIP）或全局关闭 Gatekeeper 并非正规软件的正当使用前提**。
5. **警惕「免费破解版」与「共享 Apple ID」**：付费 App Store 软件（如 Shadowrocket、Stash、Quantumult X、Surge）在越狱/破解 IPA 或共享账号模式下存在极高资产与隐私风险（包括激活锁远程勒索、相册通讯录同步泄露及恶意动态库注入）；开源免费客户端本身在 GitHub 即是免费的，不存在“付费解锁或民间破解更稳定”的版本。

### GitHub 仓库真实性深度审查清单（四看一查）

即便直接打开了一个 GitHub 页面，也不代表它一定就是正主。高仿钓鱼项目经常利用相似图标与复制粘贴的 `README.md` 混淆视听。在点击 `Releases` 下载前，养成花三十秒执行“四看一查”的习惯：

- **一看 `Owner` 组织或作者账号主页**：点击仓库斜杠左边的发布者名称（如 `clash-verge-rev`、`2dust`、`concord-net`、`KaringX`、`hiddify`、`MetaCubeX`、`vernesong`），查看其账号注册时间与公开仓库列表。正统维护者往往拥有长期连续的代码贡献日历（Contribution Graph），而钓鱼账号大多刚刚注册不久、名下只有一个孤零零的同名仓库。
- **二看源代码提交树与历史记录（Commits / Contributors）**：点开仓库的 `Commits` 记录，真正的开源客户端会有大量细碎的源码修改、多语言翻译提交与多人参与的 Pull Request 讨论。如果某个高仿仓库只有一个名为 `Initial commit` 的提交且 `Releases` 里孤零零挂着一个编译好的 `.exe`，几乎可以断定是恶意投毒空壳仓。
- **三看 `Issues` 与 `Discussions` 互动状态**：高仿仓库为了防止受害者揭穿骗局，通常会**关闭 Issues 功能**或者页面下没有任何真实用户关于配置、Bug 的技术讨论；正版活跃项目每天都有真实的崩溃日志排查、功能讨论与版本反馈。
- **四看项目包名与数字签名延续性**：在 Android 或 macOS 系统中，真正的版本升级一定会沿用历史一致的包名（例如 Clash Meta for Android 的 `com.github.metacubex.clash.meta`）与开发者签名；如果某个声称“全新官方新版”的安装包突然更换了毫无关系的包名，则必须高度警觉。
- **一查交叉来源印证**：从多个互不隶属的权威技术社区、上游内核文档（如 `sing-box` 官方客户端目录）或本站点整理的唯一官方入口矩阵进行交叉核对，绝不轻信单一聊天群转发的陌生短链接。

## 3. 识别供应链投毒、搜索广告仿冒与历史归档陷阱

近年来，针对中文代理工具用户的攻击手法已经从“简单挂马”升级为“高仿官网 + 搜索引擎竞价广告 + 伪造 GitHub 仓库”。下表梳理了五类真实发生过的典型欺诈套路及对应识别方法：

| 高危仿冒套路 | 常见伪装表现 | 工程核验识别手段 |
|---|---|---|
| **搜索引擎竞价“官网”钓鱼** | 搜索 `Clash Verge`、`v2rayN`、`FlClash` 时，排名最前的赞助广告域名与正版项目拼写极其相似（如 `clash-verge-download[.]com`），下载的 `.exe` 实为远控木马或窃密器 | 永远不要点击搜索引擎顶部带「广告/赞助」字样的第三方下载站；直接核对本文第 6 节给出的精确 GitHub `Owner/Repo` 地址 |
| **GitHub 拼写欺诈（Typosquatting）** | 伪造者新注册账号，建立同名的空壳仓库，Star 数靠刷，只上传编译好的二进制 EXE/APK 而无真实源码提交记录，甚至伪造与正版相同的 Release 文案 | 点开仓库 `Code` 与 `Commits` 标签页，检查是否有连续数月的代码提交记录与源码树；核对维护者是否为 `2dust`、`clash-verge-rev`、`MetaCubeX`、`hiddify` 等可信主体 |
| **应用商店同名抢注与接管** | 某些开源软件从未在 Google Play 或特定第三方商店发布官方版本，或早期曾上线但后续项目归档、商店条目控制权旁落 | 以本站核验提示为例：`NekoBox for Android` 原仓库已于 2026-11-21 归档，且原资料记录其同名 Google Play 版本存在被第三方控制的警告；Android 用户应回到 GitHub 原仓库核对动态并优先迁移至活跃维护替代品 |
| **假借“项目更名/迁移”之名的二次打包** | 趁着原知名项目归档或团队重组，仿冒站点宣称“某某作者新开了接盘版”，实则夹带广告 SDK 与剪贴板劫持 | 真正合法的迁移（如 `chen08209/FlClash` 跳转至 `concord-net/FlClash`，`Mihomo Party` 更名为 `Clash Party`）一定能在原 GitHub 仓库或原组织主页看到明确跳转或官方说明 |
| **机场引流页将推广链接伪装为“客户端下载”** | 部分网页把“注册机场赠送软件”的跳转链接写成硕大的「高速下载客户端」按钮 | 本站严格遵守信息分离原则：客户端安装只走官方开源仓库或官方商店，商业节点服务归属机场推荐与品牌评测专题，二者绝不混为一谈 |

### 为什么被篡改的仿冒客户端极具隐蔽性？

许多受害者事后回忆，都会困惑：“我从那个搜出来的中文网站下载了安装包，装好以后界面跟正版一模一样，连我的订阅节点都能正常连上上网，为什么还会中招？”

这正是现代代理软件供应链木马最危险的地方——**木马作者往往直接在正版开源代码基础上二次编译（即所谓的“套壳魔改”）**，表面上保留 100% 正常的代理与界面功能让你毫无察觉，背地里却在后台静默执行以下三类窃密动作：

1. **剪贴板实时监听与数字资产替换**：程序在后台持续监控系统剪贴板，一旦检测到用户复制了区块链钱包收款地址、助记词或特定账号凭据，在粘贴瞬间将其静默替换为攻击者预设的地址。
2. **机场订阅 URL 与认证密钥回传**：代理软件天然拥有高权限网络能力，被篡改的客户端会在您导入订阅链接或填写自建服务器密码时，悄悄将配置文件明文回传至攻击者远端服务器，导致您的高价独享流量或私有云主机凭证瞬间泄露。
3. **静默修改系统根证书或劫持本地监听端口**：部分恶意改版在请求管理员权限开启 TUN 模式时，趁机在系统受信任根证书存储区植入未知证书，或将您的本地 SOCKS/HTTP 端口反向暴露给外部控制端，把您的个人宽带变为他人非法扫描或刷单的跳板肉鸡。因此，**“能连上网”绝对不等于“软件安全”，只有经过官方渠道与加密哈希验证的安装包才值得放行**。

### 杀毒软件误报与真实恶意行为的理性区分边界

由于不少代理内核使用 Go、Rust 或 Flutter 编译且未购买昂贵的商业代码签名，加上需要操作虚拟网卡路由表或本地系统代理注册表，部分启发式杀毒引擎偶尔会出现误报（False Positive）。面对安全软件告警时，切忌走入两个极端：

- **极端一（盲目关掉所有防护）**：绝对不能按照来历不明博客的指示去永久关闭 Windows Defender、卸载安全软件或关闭 macOS Gatekeeper / SIP。
- **极端二（忽视哈希验证直接跳过）**：正确的工程做法是——**如果您是从第 6 节核验过的唯一官方仓库下载、且本地算出的 SHA-256 与官方 Release 页面一致**，说明安装包未被第三方投毒；若是从任何搜索引擎广告站点、网盘或朋友传来的压缩包触发了安全告警，必须立刻彻底删除并执行全盘扫描，绝不心存侥幸。

## 4. 跨平台完整性校验实操：SHA-256、GPG 与 Minisign

仅仅核对网址还不够，文件下载到本地硬盘后，执行一次离线校验只需 10 秒钟，就能彻底杜绝浏览器下载截断、本地缓存污染或镜像劫持问题。

### 第一步：三端通用 SHA-256 哈希核验命令

请将下面命令中的 `<文件名>` 替换为您实际下载的安装包文件名（可在终端里直接把文件拖进窗口自动补全路径）：

```powershell
# Windows PowerShell（无需安装任何第三方软件，系统内置）
Get-FileHash ".\Clash.Verge_2.5.10_x64-setup.exe" -Algorithm SHA256 | Format-List
```

```bash
# macOS 终端（Zsh / Bash 系统内置 shasum）
shasum -a 256 ~/Downloads/Clash.Verge_2.5.10_aarch64.dmg

# Linux 终端（主流发行版内置 sha256sum）
sha256sum ~/Downloads/Clash.Verge_2.5.10_amd64.deb
```

**比对要领**：对比命令行输出的那一长串 64 位十六进制字符（大小写字母等效）与官方 Release 页面 `.sha256` 文件或说明正文中的值。如果只有首尾几位懒得看全，在 macOS/Linux 上可以把官方 `.sha256` 文件一并下载到同一目录后执行自动校验：

```bash
# 若目录中同时存在官方发布的 checksums.txt 或 .sha256 文件，可直接自动核验
sha256sum -c checksums.txt --ignore-missing 2>/dev/null || shasum -a 256 -c *.sha256
```

### 第二步：理解 GPG 与 Minisign 数字签名（防网页篡改进阶）

您可能会在某些严谨的开源项目（如部分核心二进制或发行包）Release 资产里看到 `.asc`、`.sig` 或 `.minisig` 后缀的签名文件。它们与 SHA-256 相比，防护等级更高一层：

- **SHA-256 哈希**只能防传输损坏和外部篡改；如果攻击者侥幸盗号修改了 Release 页面正文里的哈希字符串和安装包，单纯核对哈希会被绕过。
- **GPG（`.asc` / `.sig`）与 Minisign（`.minisig`）非对称数字签名**需要开发者用自己离线保存的**私钥**对安装包签发数学签名，用户使用公开在项目长期文档里的**公钥**验证。只要公钥长期不变，即便下载镜像甚至网页列表被篡改，伪造包也绝对无法通过公钥验签。

```bash
# Minisign 验签逻辑示意（需提前核对项目长期公示的公钥）
minisign -Vm <已下载安装包> -P <官方公示公钥字符串>

# GPG 验签逻辑示意（需提前导入并核对开发者公钥指纹）
gpg --verify <安装包.asc> <已下载安装包>
```

### 第三步：macOS 与 Windows 系统安全提示的合规处理

- **Windows SmartScreen 蓝色提示**：由于个人开源作者通常无力每年支付高昂的商业 EV 代码签名证书费用，首次运行刚发布不久的合法开源软件时，Windows Defender SmartScreen 可能会提示“Windows 已保护你的电脑（未知发布者）”。**前提是您已经严格按第 2 节与第 4 节完成 GitHub 来源与 SHA-256 校验**，确认文件 100% 来自官方，方可点击「更多信息 -> 仍要运行」；**切勿为了运行未知来源程序而去永久关闭 Windows Defender 实时防护或系统防火墙**。
- **macOS Gatekeeper “已损坏/无法验证开发者”提示**：同样源于部分开源作者未购买 Apple Developer ID 进行公证（Notarization）。如果已确认安装包下载自官方 GitHub Releases 且 SHA-256 匹配，可通过只读命令先检查其扩展属性与架构，再在系统「隐私与安全性」中按官方引导针对**单个应用**放行，**绝不要全局关闭 macOS 的 Gatekeeper（`spctl --master-disable`）或关闭 SIP 系统完整性保护**。

```bash
# macOS 只读检查下载文件是否带有隔离标记及对应代码签名信息
xattr -l /Applications/FlClash.app
codesign -dv --verbose=2 /Applications/FlClash.app
```

### 第三方包管理器（Winget / Homebrew / Scoop）核验提醒

部分习惯命令行效率的用户喜欢使用 Windows 上的 `winget`、`scoop`，或者 macOS 上的 `homebrew`（`brew install --cask`）来批量安装和更新桌面代理客户端。这里需要明确一条安全与时效边界：

- 大多数此类第三方包管理仓库中的软件清单是由社区志愿者维护的（并非软件原作者亲自推送），可能出现版本更新滞后于 GitHub Releases 数天、或者新仓库迁移后旧清单尚未同步更新的情况。
- 使用包管理器安装前，建议先运行只读查看命令（如 `brew info --cask ...` 或 `winget show ...`）确认其配置清单指向的下载 URL 域名与本文第 6 节核验的官方 GitHub `Owner/Repo` 一致、且清单内声明的 SHA-256 哈希可与官方 Release 页面交叉对应，再执行安装。对于不熟悉清单审计的普通用户，直接访问官方 GitHub Releases 页面下载并手动校验始终是最透明、最可控的路径。

### 如果怀疑自己已经误装了仿冒软件，该如何立即止损？

万一您在阅读本指南之前，不小心从搜索引擎广告站点、陌生网盘或别人发来的压缩包里安装过可疑客户端，请不要仅仅“右键卸载图标”就以为安全，务必按以下五步完成彻底止损与排查：

1. **立即断开设备网络连接并彻底退出相关进程**：在彻底清理之前先拔掉网线或关闭 Wi-Fi，防止潜在后台远控木马继续向外回传剪贴板内容、浏览器缓存凭据或订阅配置文件。
2. **排查异常开机自启项、后台服务与计划任务**：仿冒木马常把代理外壳留在表面，同时在 Windows 的「任务管理器 -> 启动」、「任务计划程序」或 macOS 的 `~/Library/LaunchAgents/` 中植入持久化自启脚本。如果具备基础安全工具使用经验，应先使用正规系统安全软件（如 Windows Defender 离线扫描）执行全盘查杀，必要时重装操作系统是最彻底的清除手段。
3. **吊销并更换曾在该设备上导入过的全部敏感凭证**：凡是曾在可疑客户端里导入过的机场订阅链接，建议立刻前往机场官网后台执行「重置订阅链接（Reset Subscription Token）」；若该设备曾登录过交易所、云服务后台或存放过私钥与密码库，应立刻在另一台确认干净的设备上修改密码、更新双重认证并转移重要数字资产。
4. **检查系统根证书列表与浏览器代理扩展**：部分恶意软件会在系统信任区悄悄加装中间人证书或在浏览器安装恶意扩展以劫持网页表单。在 Windows 可查看系统证书管理器（`certmgr.msc`）中的「受信任的根证书颁发机构」，在 macOS 可在「钥匙串访问」核对是否存在非系统原厂的陌生根证书。
5. **从本页核验的官方源头重新开始**：确认系统干净后，再按第 2 节与第 4 节的流程从官方 GitHub Releases 重新获取正版客户端并比对 SHA-256 校验码。

## 5. App Store 与非开源商业客户端正规入口规则

并非所有代理软件都托管在 GitHub Releases。对于苹果生态商业软件及部分独立发行的客户端，官方来源核验需遵循不同的检查清单：

1. **iOS / iPadOS 客户端（App Store 唯一合法入口）**：
   - Shadowrocket（`id932747118`）、Stash（`id1596063349`）、Quantumult X（`id1443988620`）、Surge 5（`id1442620678`）、Streisand（`id6450534064`）、Potatso（`id1239860606`）、OneClick（`id1545555197`）均须通过**您个人注册的非大陆区 Apple ID** 在官方 App Store 下载。
   - **严禁使用来历不明的“共享 Apple ID”**：登录他人共享账号存在极高的「查找我的 iPhone」激活锁远程勒索与 iCloud 隐私数据泄露风险；同时也严禁从任何第三方网页下载“破解版 IPA”或企业签名包。
2. **macOS 独立分发商业软件（以 Surge Mac 为例）**：
   - 根据 Surge 官方购买说明，**Surge Mac 并非通过 Mac App Store 分发**，而是由开发者官网（`nssurge.com`）独立提供安装包与发布说明；且 iOS 版 Surge 5 与 Surge Mac 的授权彼此独立，不能假定买了一个就自动拥有另一个。
3. **sing-box 官方客户端家族（SFA / SFI / SFM / Desktop）**：
   - sing-box 上游项目维护了专门的客户端官方文档入口（`sing-box.sagernet.org/clients/` 与 `clients/apple/`），并采用 SFI（iOS）、SFM（macOS）、SFT（tvOS）、SFA（Android）命名体系。由于部分应用商店审核名称与分发路径可能随地区动态调整，请始终以官方客户端文档页给出的直达链接为准，不要在商店凭关键词盲目下载同名应用。

### 识别网页上的“假下载按钮”：开源软件与机场商业推广的边界

很多新手第一次接触代理工具时，容易被搜索引擎里各类聚合站点的页面排版误导——页面标题写着“Clash/Shadowrocket 免费高速下载”，结果点开硕大的蓝色「立即下载」按钮，跳过去的却是一个机场服务的注册充值页面，或者强制要求关注微信公众号、加群下载解压密码。为了保护自身数字资产安全并建立清晰的消费认知，浏览任何第三方教程网页时请学会在点击前将鼠标悬停查看链接目标（移动端长按复制链接预览）：

- **真正的客户端下载链接**：目标域名必然指向官方开源托管平台（如 `github.com/<官方Owner>/<官方Repo>/releases`）、苹果官方商店（`apps.apple.com/.../id...`）或开发者独立官方发布域名（如 `nssurge.com`、`sing-box.sagernet.org`）。这类官方开源发布页面完全免费开放下载，不需要用户先注册第三方机场账号、也不需要输入任何群聊提取码或解压密码。
- **机场商业推广与定制客户端边界**：机场服务商为了降低新手客户的使用门槛，有时会提供套壳自研客户端或贴牌定制版工具（仅适配自家服务器接口）。即便您选择使用机场提供的官方专版客户端，也应当直接从您本人确认购买的那家机场官网后台获取，而绝对不要从搜索引擎广告里的不知名下载站获取所谓“通用整合包”，更不要混淆“软件本身”与“网络流量订阅”的付费归属。本站也将商业服务推荐与开源客户端指南完全物理分离，所有客户端页只引导至原始官方入口。

## 6. 28 款软件官方入口与核验状态完整参考矩阵

除了下方的实时交互检索表外，此处将本站收录的全部 **28 款**代理客户端按平台分组列出其唯一核验官方入口，便于直接收藏核对（所有未提供固定单一标签的商店/官网动态分发软件，严格标注为「见官方页」，绝不编造版本号）：

<SoftwareReleaseTable />

### 桌面端、跨平台与移动端全量官方来源对照表

| 软件名称 | 适用平台 | 底层内核 | 收费与许可 | 官方核验版本 | 唯一核验官方来源 |
|---|---|---|---|---|---|
| Clash Verge Rev | Windows / macOS / Linux | Mihomo (Clash Meta) | 免费开源（GPL-3.0） | v2.5.10 | [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) |
| v2rayN | Windows / macOS / Linux | Xray-core / sing-box / Mihomo | 免费开源（GPL-3.0） | 7.25.6 | [2dust/v2rayN](https://github.com/2dust/v2rayN) |
| FlClash | Windows / macOS / Android / Linux | Mihomo (Clash Meta) | 免费开源（GPL-3.0） | v0.9.5 | [concord-net/FlClash](https://github.com/concord-net/FlClash) |
| Clash Nyanpasu | Windows / macOS / Linux | Mihomo / Clash Rust | 免费开源（GPL-3.0） | v2.0.1 | [LibNyanpasu/clash-nyanpasu](https://github.com/LibNyanpasu/clash-nyanpasu) |
| Mihomo Party (Clash Party) | Windows / macOS / Linux | Mihomo (Clash Meta) | 免费开源（GPL-3.0） | v2.0.5 | [mihomo-party-org/clash-party](https://github.com/mihomo-party-org/clash-party) |
| Hiddify | Windows / macOS / Android / iOS / Linux | sing-box | 免费开源（GPL-3.0） | v5.9.15 | [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) |
| Karing | Windows / macOS / Android / iOS / Linux | sing-box | 免费（GPL-3.0） | v1.2.28.3100 | [KaringX/karing](https://github.com/KaringX/karing) |
| Clash Mi | Windows / macOS / Android / iOS / Linux | Mihomo (Clash Meta) | 免费（开源） | v1.0.34.2003 | [KaringX/clashmi](https://github.com/KaringX/clashmi) |
| v2rayA | Windows / macOS / Linux | Xray-core / v2ray-core | 免费开源（AGPL-3.0） | v2.5.17 | [v2rayA/v2rayA](https://github.com/v2rayA/v2rayA) |
| Surge Mac | macOS | Surge 引擎 | 商业买断授权 | 见官方页 | [Surge Mac 官方发布说明](https://nssurge.com/support/mac/release-notes/) |
| SFM | macOS | sing-box | 免费（GPL-3.0） | 见官方页 | [sing-box Apple 客户端页](https://sing-box.sagernet.org/clients/apple/) |
| sing-box for Desktop | Windows / Linux | sing-box | 免费开源（GPL-3.0） | 见官方页 | [sing-box 官方客户端页](https://sing-box.sagernet.org/clients/) |
| v2rayNG | Android | Xray-core | 免费开源（GPL-3.0） | 2.3.15 | [2dust/v2rayNG](https://github.com/2dust/v2rayNG) |
| Clash Meta for Android | Android | Mihomo (Clash Meta) | 免费开源（GPL-3.0） | v2.11.38 | [MetaCubeX/ClashMetaForAndroid](https://github.com/MetaCubeX/ClashMetaForAndroid) |
| NekoBox for Android | Android | sing-box | 免费开源（原项目已归档） | 1.4.2 | [MatsuriDayo/NekoBoxForAndroid](https://github.com/MatsuriDayo/NekoBoxForAndroid) |
| SFA | Android | sing-box | 免费开源（GPL-3.0） | 见官方页 | [sing-box 官方客户端页](https://sing-box.sagernet.org/clients/) |
| Shadowrocket | iOS / iPadOS | 自研引擎 | 商店一次性付费 | 见官方页 | [App Store id932747118](https://apps.apple.com/us/app/shadowrocket/id932747118) |
| Stash | iOS / iPadOS / tvOS | Stash 兼容 Clash 内核 | 商店一次性付费 | 见官方页 | [App Store id1596063349](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) |
| Quantumult X | iOS / iPadOS | 自研引擎 | 商店一次性付费 | 见官方页 | [App Store id1443988620](https://apps.apple.com/us/app/quantumult-x/id1443988620) |
| Surge 5 | iOS / iPadOS | Surge 引擎 | 免费下载 + 买断/订阅 | 见官方页 | [App Store id1442620678](https://apps.apple.com/us/app/surge-5/id1442620678) |
| SFI | iOS / iPadOS | sing-box | 免费（GPL-3.0） | 见官方页 | [sing-box Apple 客户端页](https://sing-box.sagernet.org/clients/apple/) |
| Streisand | iOS / iPadOS | Xray / sing-box | 免费（含可选内购） | 见官方页 | [App Store id6450534064](https://apps.apple.com/us/app/streisand/id6450534064) |
| Potatso | iOS / iPadOS | 自研引擎 | 免费 / 内购 | 见官方页 | [App Store id1239860606](https://apps.apple.com/us/app/potatso/id1239860606) |
| OneClick | iOS / iPadOS | 自研引擎 | 免费 | 见官方页 | [App Store id1545555197](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197) |
| OpenClash | OpenWrt | Mihomo (Clash Meta) | 免费开源（GPL-3.0） | v0.48.002 | [vernesong/OpenClash](https://github.com/vernesong/OpenClash) |
| PassWall2 | OpenWrt | sing-box / Xray-core | 免费开源（MIT） | 26.12.1-1 | [Openwrt-Passwall/openwrt-passwall2](https://github.com/Openwrt-Passwall/openwrt-passwall2) |
| Nikki | OpenWrt | Mihomo (Clash Meta) | 免费开源（MIT） | v1.27.0 | [nikkinikki-org/OpenWrt-nikki](https://github.com/nikkinikki-org/OpenWrt-nikki) |
| HomeProxy | OpenWrt / ImmortalWrt | sing-box | 免费开源（GPL-3.0） | 见官方页 | [immortalwrt/homeproxy](https://github.com/immortalwrt/homeproxy) |

## 7. 安装前备份与后续排障协同入口

完成官方安装包核验后，建议在覆盖升级旧版本前先备份本地配置与订阅 URL（尤其是 OpenWrt 路由器用户必须先下载 `.tar.gz` 系统配置归档）。如果安装或启动阶段遇到权限、端口占用或断网恢复难题，可配合使用以下站点工具：

### 下载后安全装机与日常维护七步核查单

为了把上述防仿冒与完整性原则真正落实到每一次日常装机动作中，建议收藏并按以下七步流程操作：

1. **确认需求与订阅格式**：先确定手头合法自建节点或服务商提供的是 Clash YAML、sing-box JSON 还是 Base64 URI，避免下错客户端反复重装。
2. **锁定唯一官方仓库或商店 ID**：从本页第 6 节表格核对准确归属（如 `clash-verge-rev/clash-verge-rev`、`2dust/v2rayN`、`concord-net/FlClash` 或 App Store 对应 `id`），拒绝搜索引擎赞助广告链接。
3. **匹配设备系统与 CPU 架构**：核对 `x64`/`arm64`/`arm64-v8a`/`universal` 后缀，避开 `Source code` 源码压缩包。
4. **本地运行 SHA-256 校验**：使用 `Get-FileHash`、`shasum -a 256` 或 `sha256sum` 比对官方发行页面校验字符串；若发现哪怕一个字符不匹配，立即删除重新下载。
5. **升级前做好双层备份**：把原始订阅 URL 存入离线加密备忘录，并导出客户端本地配置目录或 OpenWrt `.tar.gz` 系统归档。
6. **在隔离状态下平滑替换**：升级桌面客户端前，先关闭软件内的系统代理与 TUN 模式，彻底退出旧版托盘驻留进程再安装新版；若在 Android 覆盖安装遇到签名冲突，立即停止安装排查新版真伪。
7. **最小权限放行原则**：仅对核验通过的单一客户端配置所需的网络或后台电池权限，绝不为了图省事关闭操作系统防火墙、Gatekeeper、SIP 或 Google Play Protect。

### 常见企业与多人共用电脑环境下的权限及合规提示

如果您使用的是公司统一配发的办公电脑或受企业 MDM（移动设备管理）策略监管的终端设备，在下载和运行任何第三方网络客户端前还应留意两条边界：第一，普通用户权限账户通常无法在 Windows 安装系统服务模式（Service Mode）或创建 TUN 虚拟网卡，这是企业 IT 权限隔离的正常表现，切勿尝试通过破解或非正规提权工具强行绕过工作设备安全基线；第二，千万不要在多人共用的实验室或公司测试机里长期登录个人机场账号并保存明文订阅链接，更不要把带有个人 Token 的配置文件夹遗留在公共桌面或网盘同步目录中，使用完毕后务必清理干净本地配置文件并退出账号。

- 版本维护状态追踪：[代理客户端官方版本发布档案（28 款软件维护状态表）](/releases/)
- 手把手来源核验教程：[软件来源核验专题教程](/guides/software-source-verification/)
- 升级前备份 SOP：[软件升级、配置备份与异常恢复指南](/guides/backup-upgrade-uninstall-recovery/)
- 故障排查中心：[软件安装与启动失败排障指南](/diagnostics/install-and-launch-failures/)
- 商业服务参考（与软件下载严格分离）：[支持常见订阅的机场推荐总榜](/recommend/)

## 常见问题解答

### 为什么本站不直接提供本地高速下载链接或网盘打包？
直接二次打包或镜像托管他人开源软件不仅会造成版本更新滞后，更在客观上削弱用户辨别上游真实性的能力。一旦养成“去第三方网盘找打包”的习惯，未来在其它地方遇到夹带木马的同名安装包时就很难识别。引导至官方项目仓库或正规 App Store，并教会读者执行 SHA-256 哈希核验，才是长期防仿冒的根本做法。

### 找不到对应软件的最新版本号、表格显示“见官方页”怎么办？
如果档案表格某行显示「见官方页」，说明该软件属于苹果 App Store 商店动态分发应用（如 Shadowrocket、Stash、Quantumult X、Surge 5），或通过官网独立发布页与暂无标准统一 Releases API 的项目（如 sing-box 官方应用及 HomeProxy）。本站严格遵循不编造版本号原则，点击对应官方链接即可实时核对当前商店或发行页状态。

### 在搜索引擎找 Clash Verge Rev 或 v2rayN 时，为什么总能搜到一模一样的假官网？
黑产团伙经常注册高度相似的拼音或英文拼写域名，在搜索引擎投放竞价广告抢占第一条位置，诱导新手下载植入窃密木马的安装包。最稳妥的防范方法是直接核对官方 GitHub 仓库的 `Owner/Repo` 路径（例如 `clash-verge-rev/clash-verge-rev` 与 `2dust/v2rayN`），不要从非官方聚合下载站获取安装包。

### 校验 SHA-256 哈希值时，命令输出的大小写与官方页面不一致正常吗？
正常。SHA-256 校验值本质上是十六进制编码字符串，`a-f` 与 `A-F` 代表完全相同的数值（例如 Windows PowerShell 的 `Get-FileHash` 默认输出大写字母，而 macOS 的 `shasum` 与 Linux 的 `sha256sum` 默认输出小写字母）。只要忽略字母大小写后全部 64 位字符逐位一致，即表示文件完整无误。

### macOS 提示“无法打开，因为无法验证开发者”或“已损坏”时，能不能直接关闭系统 Gatekeeper？
不建议为了安装单个应用去全局关闭 macOS 的 Gatekeeper 或系统完整性保护（SIP），这会让整台 Mac 暴露在恶意软件风险之下。您应首先核对安装包确实下载自官方 GitHub Releases 且 SHA-256 校验通过，随后仅通过系统「设置 -> 隐私与安全性」对这一个已知安全的程序进行单独放行。

### 为什么部分开源项目会在教程里出现两个不同的 GitHub 仓库地址？
开源软件可能因维护团队变更、组织迁移或项目更名而切换仓库地址。例如本站档案核验记录显示，`FlClash` 原仓库 `chen08209/FlClash` 目前已跳转至 `concord-net/FlClash`，`Mihomo Party` 已更名为 `Clash Party`（`mihomo-party-org/clash-party`）。不过切记：旧仓库重定向不代表第三方随便架设的镜像或同名分支都可信，仍需核对提交历史与签名。

### Android 上如果用新版 APK 覆盖安装旧版时提示“签名冲突”，说明什么？
Android 操作系统要求同一包名覆盖安装必须使用完全相同的开发者私钥签名。如果系统提示签名冲突，说明您新下载的 APK 与之前安装的官方版本出自不同签名者——其中至少有一个不是原开发者官方构建（极大概率是第三方重打包版或仿冒软件）。此时应立即停止覆盖，并回到官方 GitHub Releases 核验全部安装包来源。

### 为什么教程经常把 Surge Mac 和 Mac App Store 分开说明？
因为根据 Surge 官方购买与分发说明，macOS 版本的 Surge Mac 并不在 Mac App Store 上架，而是从开发者官方网站独立分发和更新；同时 iOS 端的 Surge 5（App Store 分发）与 Surge Mac 属于不同的商业授权体系，不能混为一谈。

### 免费开源的代理软件本身会自带流量节点吗？如果有人卖“自带永久节点的破解版”可信吗？
绝对不可信。合法正规的开源客户端（如 Clash Verge Rev、v2rayN、v2rayNG、FlClash、Hiddify、Karing 等）与商业商店客户端（如 Shadowrocket、Stash、Surge）均只是纯本地网络配置与协议工具，不包含任何自带节点或流量。所有宣称“永久免费节点破解版”的安装包几乎都是骗取预付费或植入窃密木马的陷阱。

### 看到开源项目 Release 列表里有 Source code (zip)，新手需要下载那个吗？
不需要。`Source code (zip)` 与 `Source code (tar.gz)` 是 GitHub 自动生成的纯源代码压缩包，仅供开发者或技术用户自行编译审查源码使用，解压后无法直接双击安装运行。普通用户应当只下载对应自己操作系统与 CPU 架构后缀的编译产物（如 `.exe`、`.dmg`、`.deb`、`.apk` 或 `.ipk`）。
