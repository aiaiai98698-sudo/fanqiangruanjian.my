---
title: "AI 工具大全与网络使用条件研究（45 份独立档案）"
shortTitle: "AI工具"
description: "完整导入 8 大分类共 45 款 AI 工具档案，覆盖 ChatGPT、Claude、Gemini、Codex、Cursor、Runway、Ollama 等，区分地区账号政策与网络代理条件。"
schemaType: CollectionPage
datePublished: "2026-12-14"
dateModified: "2026-12-14"
---

# AI 工具大全与网络使用条件研究（45 份档案）

<div class="ss-answer-box">
<strong>网络与资格边界声明（Answer-First）：</strong>本库共收录 <strong>45 款</strong> AI 工具（含历史档案）。必须明确：<strong>购买机场节点能打通网络层连接，但不能直接代替平台自身的账号注册资格、年龄限制、发卡行风控或企业组织策略</strong>；且本库不虚构任何当前模型报价与免费额度，实时费用请点击各官方产品入口核对。
</div>

本专题立足中文工程与跨区使用真实场景，全面梳理 **对话助手、办公翻译、编程开发、搜索研究、图像设计、视频制作、语音音乐、本地与自动化** 八大分类共 45 款 AI 工具。全篇不仅提供可交互检索的知识库与全量官方入口台账，还重点解决国内及跨境团队在实际落地中最常碰壁的四大工程难题：**网络代理层与平台风控层的四重隔离**、**CLI 与 IDE 开发代理的终端 TUN 模式与代理环境变量配置**、**本地推理与云端 API 的成本与许可边界**，以及**已下线产品的历史档案规范（如 Sora 网页与 App 体验停止）**。

## 1. 45 款 AI 工具交互式分类检索

下方检索面板直接读取本站已核验的 `data/ai-tools.json` 独立档案。您可以按八大分类快速筛选，识别每款工具的提供方、当前核验状态（有官方资料支持或研究候选）以及是否属于历史归档条目。

<AiDirectory />

### 交互目录使用与核验口径说明

在使用交互目录开展工具选型时，建议按以下三步完成前置核对，避免被过时测评或二手推广截图误导：

1. **区分官方入口与第三方套壳站点**：目录内每款工具仅指向经过登记的官方主入口或官方帮助文档，不收录未经核验的镜像站、共享账号池或中转分发页。
2. **区分网页订阅与开发者 API**：以 ChatGPT、Claude、Gemini、DeepSeek 为例，个人消费级网页会员权益通常不等于控制台 API 余额，两者计费体系、速率限制（Rate Limit）以及数据保留策略彼此独立。
3. **识别历史档案与品牌更名**：如原 Windsurf 桌面产品已更名为 **Devin Desktop（原Windsurf）**，原 NotebookLM 在 Google Workspace 体系下对应 **Gemini Notebook（原NotebookLM）**，而 **Sora（历史档案）** 已明确标注网页与 App 体验停止状态。

## 2. 专题研究文章与垂直扩展导航

针对不同岗位与业务需求，本站将 45 款 AI 工具的深水区拆解为四篇核心研究专题与一篇高密度垂直生产手册，建议按自身角色顺序阅读：

- [对话助手专题研究（ChatGPT / Claude / Gemini / DeepSeek / Kimi）](/ai/chat-assistants/)
- [编程开发与办公翻译工具专题（Codex / Antigravity / Claude Code / Cursor）](/ai/coding-and-office/)
- [图像设计与视频生成工具专题（Midjourney / FLUX / Runway / 可灵 / 即梦）](/ai/image-and-video/)
- [本地 AI 部署、自动化与跨境网络条件专题（Ollama / Dify / n8n）](/ai/local-ai-and-network/)
- **重点垂直扩展**：[AI 短剧与 AI 漫剧制作全流程专题（40 款工具 + 成本 + 版权）](/ai/short-drama/)

| 目标用户角色 | 优先关注分类 | 核心网络与账号痛点 | 推荐延伸阅读 |
|---|---|---|---|
| 软件工程师与架构师 | 编程开发、本地与自动化 | 终端 CLI 不走系统代理、GitHub/API 证书与 TLS 中断 | [编程开发与办公翻译专题](/ai/coding-and-office/) |
| 跨境运营与内容编辑 | 对话助手、办公翻译、搜索研究 | 多区域出口 IP 风控、工作区权限与术语一致性 | [对话助手专题研究](/ai/chat-assistants/) |
| 视觉设计师与短剧团队 | 图像设计、视频制作、语音音乐 | 大文件参考图上传带宽、声音肖像授权与返工预算 | [AI 短剧与漫剧制作专题](/ai/short-drama/) |
| 隐私敏感型本地开发者 | 本地与自动化、开源权重托管 | 模型权重拉取通道、显存量化估算与开源商用许可 | [本地 AI 与跨境网络专题](/ai/local-ai-and-network/) |

## 3. 八大分类深度解析与接入条件对照

为了消除“把模型名称、网页入口、桌面 IDE 与底层 API 混为一谈”的常见误区，下面逐一拆解 8 大分类共计 45 款工具的定位边界与前置核查要点。

### 3.1 对话助手（9 款）：通用推理、长文档与国内直连生态

对话助手类共收录 9 款工具，按网络可达性与区域策略可分为**境外主线模型平台**与**中文原生生态平台**：

- **ChatGPT（OpenAI）**：定位通用对话、写作、文件分析及多模态任务平台。需明确**订阅权益不等于 API 余额**，且地区、年龄、账号风控及企业组织策略均可能限制特定功能可见性。
- **Claude（Anthropic）**：专注文本推理、长文档理解与知识工作，与 **Claude Code** 及商用 API 分别管理；使用前须核对 Anthropic 官方支持地区列表，不建议在受限节点下高频切换区域登录。
- **Gemini（Google）**：Google 通用 AI 助手。网页版、移动端 App、Google Workspace 集成与 **Google AI Studio** / API 属于不同入口，地区与 Google 账号年龄/托管组织条件彼此独立。
- **Grok（xAI）**：通用问答与信息分析助手（档案标注品牌与主体变化待核验）。需将独立域名入口 `https://grok.com/` 与 X 社交平台的订阅入口及权限分别研究，不把社交平台动态直接视为已验证事实。
- **DeepSeek（深度求索）**：提供中文与英文对话、推理及编程能力，另有独立的开发者 API 体系；网页端免费额度、API 按量计费与开放模型权重许可证不可混为一谈。
- **Kimi（月之暗面）**、**千问（Qwen，阿里巴巴）**、**豆包（字节跳动）**、**腾讯元宝（腾讯）**：构成中文日常与长文本处理的主力生态。其中千问需区分国内对话入口与国际入口及开放权重模型许可；豆包网页端、移动端、企业服务与火山引擎 API 权益分开核算；腾讯元宝亦不能假定可读取所有腾讯系产品数据。

### 3.2 办公翻译（5 款）：知识库、演示排版与双语校对

- **Microsoft Copilot**：消费版入口、Microsoft 365 Copilot 企业许可与 GitHub Copilot 属于三套不同产品，办公文档访问边界完全取决于工作租户（Tenant）与管理员授权。
- **Notion AI**：嵌入知识工作空间的笔记与检索能力，成员权限、工作区数据连接器及外部授权须按组织管理台单独核对。
- **Gamma**：面向演示文稿（Slides）与结构化内容表达，注意网页在线演示效果与导出 PPTX 文件后的可编辑版式可能存在差异，所有统计数字须人工核实。
- **DeepL**：专注于多语言机器翻译与专业术语表管理，涉及敏感合同或未公开产品资料时，必须核对免费版与付费版在数据保留与隐私条款上的实质差别。
- **Grammarly**：英语写作辅助与语气修订工具（档案标注品牌主体待核验），浏览器扩展权限、桌面端应用数据流向及订阅权益须以最新官方条款为准。

### 3.3 编程开发（7 款）：终端代理、AI IDE 与原厂控制台

编程开发类工具对本地网络栈最为敏感，几乎全部依赖稳定的 HTTPS 长连接、WebSocket 或 gRPC 通道：

- **OpenAI Codex**：面向终端与代码仓库的编码代理，支持 CLI 工作流。必须区分 ChatGPT 团队/个人套餐附带额度与独立 OpenAI API Key 计费，且严禁在未经 `git diff` 人工审查和测试验收前直接向生产环境推送变更。
- **Claude Code**：Anthropic 推出的代码仓库开发代理，支持终端与编辑器入口。其 CLI 登录鉴权、API Key 计费以及本地文件修改授权与 Claude 网页聊天窗口完全独立。
- **Google Antigravity**：面向代理式软件开发的产品体系，涵盖桌面应用、CLI 与 IDE 扩展等形态，具体可用模型、额度与命令执行权限随账户状态与版本动态调整。
- **Cursor**：AI 代码编辑与代理工作环境（档案标注 Cursor / Anysphere 主体待核验），套餐包含的请求数与第三方模型调用边界需以官方最新定价页为准，不能默认涵盖全量外部模型。
- **GitHub Copilot**：深度绑定 GitHub 与主流编辑器的补全、对话及代理工具，受企业组织许可（Organization Policy）与编辑器插件版本约束。
- **Devin Desktop（原Windsurf）**：由 Cognition 运营的桌面开发产品（原 Windsurf 更名而来），查阅社区旧教程时务必核对版本迁移说明，且不可把桌面端权益与云端 Devin 代理混同。
- **Google AI Studio**：Gemini API 的原型实验与提示工程控制台，适合在非敏感数据下调试系统提示词与模型 ID，免费试验配额与生产环境计费及数据使用条款完全不同，API 密钥必须仅存放在服务端环境变量中。

### 3.4 搜索研究（4 款）：可溯源检索与学术证据提取

- **Perplexity**：以实时检索和附带来源引用为特征的 AI 搜索平台。工程实践中必须逐条点击核验引用网页是否真正支撑对应结论，不能把引用角标数量等同于事实准确率。
- **Gemini Notebook（原NotebookLM）**：基于用户上传或指定的可信资料库进行交叉问答与学习辅助（原 NotebookLM 保留为历史别名），文件大小上限、格式支持及音频概览功能以当前 Google Workspace 官方说明为准。
- **Elicit** 与 **Consensus**：分别侧重文献发现/证据矩阵提取与学术论文结论聚合。两款工具均属于辅助检索而非系统综述（Systematic Review）替代品，研究时必须回读原论文的样本量、实验设计与适用人群，避免被高度浓缩的单句摘要误导。

### 3.5 图像设计（6 款）：商业授权、文字渲染与开放权重

- **Midjourney**：以构图美感与风格迭代见长的生成式图像平台，实际使用时需核对不同订阅档位的隐私模式（Stealth Mode）、公开画廊展示规则及商用收入门槛条款。
- **ChatGPT Image**：内置于 ChatGPT 的图像生成与局部编辑能力，适合快速概念草图与多轮自然语言修图，但生成的位图不等同于可分层编辑的设计源文件。
- **Adobe Firefly**：主打商业工作流安全与局部修补（Generative Fill），注意平台内的 Adobe 自研模型与接入的第三方合作模型适用不同的版权与免责条款。
- **Canva AI**：集成在模板化视觉设计平台中的辅助生成能力，海报商用前需分别核对模板版式、内置字体、商用图库素材以及 AI 生成图层的叠加授权。
- **FLUX（Black Forest Labs）**：高性能图像生成模型家族，存在官方 API、开放权重本地运行与第三方云端托管三种截然不同的使用形态，各自对应不同的非商用/商用许可证与算力成本。
- **Ideogram**：在海报排版与图片内文字渲染方面表现突出，但生成带有图形与文字的标志并不自动构成法律意义上的商标独占权，中英文字符仍需逐字人工校对。

### 3.6 视频制作（5 款）：平台与模型解耦、历史档案隔离

- **Runway**：海外主流 AI 视频创作平台，提供镜头生成与多轨视频编辑能力，需将平台订阅方案与开发者 API 计费分开核算，且严禁在未取得肖像权书面许可的情况下处理真人影像。
- **Google Flow**：Google 推出的生成式视频创作工作室与工作流应用（入口位于 Labs），必须与底层 **Veo** 模型及 Gemini 会员计划严格区分，地区资格与积分消耗规则以当期入口为准。
- **可灵AI（快手）** 与 **即梦AI（字节跳动）**：国内视频与多模态创作的代表性应用。两者在中文提示词理解、图生视频与首尾帧控制方面直连可用，但仍需逐项核对当期积分规则、导出分辨率、去水印权益及商用许可范围；如需串联短剧级生产管线，可进一步参阅 [AI 短剧与漫剧制作专题](/ai/short-drama/)。
- **Sora（历史档案）**：OpenAI 曾推出的视频生成产品，官方帮助文档已明确说明其网页与 App 体验于 **2026-04-26** 停止，本库仅作历史档案留存，绝不继续展示失效注册教程。

### 3.7 语音音乐（3 款）：声音克隆红线与音乐版权边界

- **ElevenLabs**：多语言 AI 语音合成与声音克隆服务，支持调节停顿、情绪与配音节奏。核心合规底线是**声音克隆必须具备本人或权利人的明确书面授权**，严禁仿冒公众人物或未经授权的配音演员。
- **Suno** 与 **Udio**：主流生成式音乐工具，适合制作短片配乐草案、环境音与原型主题曲。使用前务必核对生成日期、所属付费档位与商用许可范围，平台通常不保证生成音频具有排他性版权，且严禁在提示词中指定仿冒特定歌手或受版权保护的歌词。

### 3.8 本地与自动化（6 款）：开源引擎、模型仓库与工作流编排

- **Ollama** 与 **LM Studio**：分别代表命令行驱动与桌面图形界面驱动的本地模型运行工具。两者均可加载量化后的本地权重，但需明确：**本地运行并不意味着所有插件和遥测请求都完全离线**，同时必须核对所加载模型的开源许可证及本地显存、内存与磁盘开销。
- **Hugging Face**：开源模型权重、数据集与演示空间的核心协作枢纽。平台存在大量第三方上传内容，下载前必须核查模型卡（Model Card）、开源协议及文件格式安全（优先选择 `safetensors` 而非存在反序列化风险的旧格式）。
- **OpenRouter**：多模型统一 API 路由聚合网关，适合对比不同上游模型提供商的响应格式与请求费用，但不同底层提供商的数据留存政策（Data Retention）存在差异，敏感数据不可盲目路由。
- **Dify** 与 **n8n**：分别聚焦于 LLM 应用与 RAG 知识库构建，以及跨系统自动化工作流连接。自托管开源版与官方云端版在许可证限制（如商业化条款与并发数）和费用结构上截然不同，部署自动化流程时务必保留人工审核关卡与错误兜底分支，防止未经校验的 AI 内容被自动发布。

## 4. 网络代理层与平台账号资格的四重隔离机制

在中文用户的日常使用中，最普遍的误区是把“无法使用某海外 AI 工具”笼统归咎于“机场节点不好用”。实际上，从用户本地设备发出请求到平台返回正常模型响应，中间至少存在**四重相互独立的技术与合规隔离层**。代理工具只解决第一层（部分解决第二层），无法替代后两层的账号与支付资格。

| 隔离层级 | 拦截表现与典型报错 | 决定因素 | 代理节点能否单独解决 | 工程排查与处理路径 |
|---|---|---|---|---|
| **1. 网络传输与 DNS 层** | 页面转圈、`ERR_CONNECTION_TIMED_OUT`、`SSL_ERROR_RX_RECORD_TOO_LONG` | 本地运营商路由、DNS 污染、代理客户端规则分流 | **可以**（需确保规则命中且无 DNS 泄露） | 检查代理分流规则、开启 DoH/DoT 或终端 TUN 模式 |
| **2. 出口 IP 与风控库层** | Cloudflare 无限人机验证、`403 Forbidden`、提示"所在地区不可用" | 节点落地 IP 所属国家/地区、ASN 类型（数据中心/广播 IP）、高并发共享导致的信誉分下降 | **部分可以**（取决于节点地区与 IP 纯净度） | 切换至支持地区（如新加坡/日本/美国），排查浏览器缓存与 Cookie 定位残留 |
| **3. 账号体系与年龄合规层** | 登录后功能灰显、要求手机号二次验证、Workspace 功能被关闭 | 账号注册地、Google/Microsoft 账号年龄设定、所属组织管理员策略 | **不能**（换再干净的 IP 也无法绕过账号属性） | 核对账号地区档案、年龄认证及所属企业/教育租户控制台策略 |
| **4. 支付账单与企业风控层** | 升级付费订阅时银行卡被拒（Card Declined）、API 预充值风控冻结 | 发卡行 BIN 归属地与账单地址（AVS）一致性、3DS 验证、反欺诈评分 | **不能**（物理发卡地与账单匹配度决定结果） | 使用真实合规的本地/跨境支付方式，不购买来历不明的代充与共享成品号 |

### 为什么连上可用节点后依然提示地区不可用？

当您确认出口节点位于平台官方支持列表内（例如通过 [实测解锁样本分析](/brands/guangsuyun/) 核对过地区归属），浏览器却仍然报错时，通常由以下三个技术残留引起：

1. **浏览器本地存储与服务工作线程缓存**：AI Web 应用广泛使用 `localStorage`、`IndexedDB` 以及 Service Worker 缓存用户的初始地区风控标记。若您曾用非支持区 IP 访问过一次登录页，切换节点后必须使用浏览器**无痕/隐私窗口**或清除对应站点存储后重新测试。
2. **分流规则漏域**：部分工具的登录鉴权域与业务域分离（例如先跳转身份认证域，再回调业务 API 域，或静态资源走独立 CDN）。如果规则只代理了主域名而漏掉了鉴权或流式输出域名，就会出现“能打开首页但无法发送消息”的半截故障。
3. **系统时区、语言与 WebRTC 差异**：部分风控极严的站点会比对 HTTP 出口 IP 时区与浏览器 `Intl.DateTimeFormat().resolvedOptions().timeZone`。日常研究应保持系统标准配置，避免为了伪装环境而安装来源不明的浏览器指纹修改插件，防止插件本身窃取登录 Cookie。

## 5. 终端开发工具的 TUN 模式与代理环境变量实战

对于使用 **Claude Code**、**OpenAI Codex**、**Cursor**、**Google Antigravity** 以及 **Hugging Face CLI** 的开发者而言，一个高频痛点是：浏览器明明可以正常打开官网，但一回到 macOS Terminal 或 Windows PowerShell 执行命令行工具，就会立刻报错 `ECONNREFUSED`、`ETIMEDOUT` 或 `TLS handshake timeout`。

这是因为桌面操作系统中的“**系统代理（System Proxy）**”本质上只是向系统注册了一个 PAC 或 HTTP/SOCKS 端口宣告。浏览器、系统设置界面会主动读取这个宣告，但大量基于 Node.js、Python、Go、Rust 编写的命令行工具与终端子进程默认**不会自动读取操作系统的图形化代理设置**，而是直接尝试直连目标服务器 IP。

### 系统代理、环境变量与 TUN 虚拟网卡对比

| 接管方案 | 作用范围 | 典型适用工具 | 核心优点 | 潜在冲突与回滚成本 |
|---|---|---|---|---|
| **仅开系统代理** | 遵守系统设定的浏览器与部分桌面应用 | 网页版 ChatGPT / Claude / Gemini | 轻量、不影响本地 LAN 通信 | 终端 CLI（Codex / Claude Code）通常直接无视，导致连接超时 |
| **终端环境变量** | 当前 Shell 会话及由其拉起的子进程 | `curl`、`git`、Python `pip`/`huggingface-cli`、Node.js CLI | 作用域精确、无需管理员权限、随时可 `unset` | 部分 Go/Rust 二进制或独立守护进程可能忽略 `HTTP_PROXY`；SOCKS5 与 HTTPS 混配易出错 |
| **客户端 TUN 模式** | 操作系统三层（IP 层）全局虚拟网卡接管 | Cursor、Claude Code、Codex、Antigravity、Docker 容器构建 | 无需逐一配置每个工具的环境变量，强制接管 TCP/UDP 与 DNS | 需要管理员权限创建虚拟网卡；可能与企业内网 VPN 路由冲突，退出软件未清理路由时需手动重置 |

### macOS（zsh）与 Windows（PowerShell）环境变量实操

如果您暂时不想开启全局 TUN 模式，仅希望在单个终端窗口内让 **Claude Code**、**Codex** 或 **Hugging Face CLI** 经由本地代理客户端暴露的端口出站（假设您的合规代理客户端本地 HTTP 混合端口为 `7890`，实际端口请以您本地客户端设置界面为准），可以使用以下安全、可逆的会话级命令：

```zsh
# macOS / Linux (zsh/bash) —— 仅在当前终端会话生效，关闭窗口自动失效
export HTTP_PROXY="http://127.0.0.1:7890"
export HTTPS_PROXY="http://127.0.0.1:7890"
export ALL_PROXY="socks5h://127.0.0.1:7890"
export NO_PROXY="localhost,127.0.0.1,::1,.local,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"

# 验证链路与 TLS 握手（注意：仅检查响应头，不执行任何远程脚本）
curl -I --connect-timeout 8 https://api.openai.com/v1/models
curl -I --connect-timeout 8 https://api.anthropic.com/

# 一键回滚：清除当前会话代理变量
unset HTTP_PROXY HTTPS_PROXY ALL_PROXY NO_PROXY
```

在 Windows PowerShell 中，对应会话级配置与回滚命令如下：

```powershell
# Windows PowerShell —— 仅对当前终端会话有效
$env:HTTP_PROXY = "http://127.0.0.1:7890"
$env:HTTPS_PROXY = "http://127.0.0.1:7890"
$env:NO_PROXY = "localhost,127.0.0.1,::1,10.0.0.0/8,192.168.0.0/16"

# 验证本地代理端口是否处于监听状态以及远端连通性
Test-NetConnection -ComputerName 127.0.0.1 -Port 7890
curl.exe -I --connect-timeout 8 https://huggingface.co/

# 一键回滚：清除当前会话代理变量
Remove-Item Env:HTTP_PROXY, Env:HTTPS_PROXY, Env:NO_PROXY -ErrorAction SilentlyContinue
```

> **工程安全提示**：配置代理或排查终端报错时，**切勿**关闭操作系统的防火墙、macOS SIP（系统完整性保护）或 Gatekeeper，也**切勿**为了图省事而执行未经核验的 `curl ... | sh` 一键安装脚本。若在开启 TUN 后发生企业内网失联或代理退出后本地断网，应先核对 `NO_PROXY` 网段是否放行私有地址，并按照 [退出后网络恢复指南](/diagnostics/post-exit-network-recovery/) 重置系统网络代理与 DNS 缓存。

## 6. 本地推理部署与云端 API 成本结构拆解

许多团队在选型时会陷入一个经典伪命题：“本地跑开源模型是不是完全免费？”答案是否定的。无论是 **Ollama** / **LM Studio** 本地推理，还是 **ChatGPT** / **Claude** / **OpenRouter** 云端按量调用，本质上只是**资本性支出**（CAPEX）与**运营性支出**（OPEX）的权衡。本库不虚构任何厂商的实时价格数字，但提供一套严谨的成本核算框架供团队立项对齐。

| 成本维度 | 本地推理部署（Ollama / LM Studio / Hugging Face 权重） | 云端网页订阅（ChatGPT / Claude / Cursor 等个人或团队计划） | 云端按量 API / 路由（OpenAI API / Google AI Studio / OpenRouter） |
|---|---|---|---|
| **核心计费口径** | 硬件一次性采购折旧 + 持续电费与散热 + 工程师维护工时 | 固定月费或年费（按席位计费，通常存在周期消息数或上下文上限） | 按输入/输出 Token 百万级用量计费（不同模型倍率差异极大） |
| **隐私与数据边界** | 数据留在本地内存与磁盘，但需排查客户端遥测与外部插件调用 | 取决于个人版还是 Team/Enterprise 协议是否默认关闭模型训练 | 通常默认不用于训练，但经过第三方聚合路由（如 OpenRouter）时需查上游策略 |
| **可复现与并发上限** | 严格受限于单机显存（VRAM）容量、内存带宽与磁盘 I/O | 高并发受限，严禁多人共享同一消费级账号导致封号 | 支持高并发异步调用，但必须设置预算硬上限（Hard Limit）与告警 |
| **许可证商用约束** | 必须逐一核查 Hugging Face 模型卡（如 Llama、Qwen、FLUX 不同版本协议） | 需核对软件服务条款中的商用授权与生成物归属说明 | 遵循 API 商业服务条款，注意第三方模型接入方的转授权限制 |

### 开发与部署中极易踩中的四类计费误区

1. **把网页会员当作免费 API**：开通 ChatGPT 付费订阅、Claude 付费计划或 Google 高级会员后，在 **OpenAI Codex**、**Claude Code** 或第三方自动化工作流（如 **Dify**、**n8n**）中填入 API Key 仍然会产生独立的按量账单，且余额通常需要单独充值。
2. **忽略代理工具（Agent）的上下文滚雪球消耗**：在 Cursor、Claude Code 或 Codex 中执行多轮代码库检索与修补时，每次对话都会把系统提示词、目录树、工具调用日志与历史对话重新作为 Input Token 送入模型，实际消耗速度远高于单轮问答。
3. **混淆 Google AI Studio 免费试验与生产条款**：在 Google AI Studio 中使用免费试验额度时，官方条款对输入数据的审查、记录与训练策略通常不同于开启计费（Pay-as-you-go）后的生产 API 项目；切勿将含客户隐私或未脱敏源码的数据直接送入免费试验入口。
4. **低估本地部署的硬件门槛与量化折损**：使用 Ollama 或 LM Studio 运行模型时，高参数模型即便经过 4-bit 量化，对统一内存或独立显存的占用依然可观；此外，部分扩展模型若包含远程联网检索或云端加速组件，也并非完全离线。

## 7. 历史档案处理规范：以 Sora 停止网页与 App 体验为例

AI 行业产品迭代与服务关停频率极高。为了保证技术档案的真实可信度，本知识库遵循“**不直接删除历史条目、不继续展示失效注册诱导、明确标注官方停服节点与合规替代路径**”的三原则。

以 `data/ai-tools.json` 中收录的 **Sora（历史档案）** 为典型案例：

- **核验事实记录**：OpenAI 官方帮助中心文档已明确说明 Sora 的网页和 App 体验于 **2026-04-26** 停止。本库在交互目录与静态全表中均将其状态标记为 `历史档案（网页/App停止）`，并将 `officialUrl` 指向 OpenAI 官方公告页，而非失效的旧注册入口。
- **为什么不静默删库**：大量中文自媒体教程与旧版书签仍残留 Sora 的注册引导词。如果知识库直接删除该条目，用户在搜索时反而无法辨别旧教程是否依然有效；保留历史档案并亮明红线，才能第一时间阻断无效的时间与付费投入。
- **现行替代方案核查路径**：若您的工作流需要视频片段生成能力，应转向现行有效且仍在维护的工具档案核对条款，包括海外的 **Runway**、**Google Flow**，以及国内直连可用的 **可灵AI**、**即梦AI**，并在 [AI 短剧与漫剧制作专题](/ai/short-drama/) 中对照实际返工系数进行成本评估。

## 8. 45 款 AI 工具静态全表与核验状态清单

下表完整导入 `data/ai-tools.json` 中的全部 45 款工具档案，方便您在不依赖前端筛选组件的情况下，快速核对提供方归属、档案核对状态与官方直达入口。

| 工具名称 | 分类 | 提供方 | 档案核对状态 | 官方入口 |
|---|---|---|---|---|
| ChatGPT | 对话助手 | OpenAI | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://chatgpt.com/) |
| Claude | 对话助手 | Anthropic | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://claude.ai/) |
| Gemini | 对话助手 | Google | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://gemini.google.com/) |
| Grok | 对话助手 | xAI（品牌与主体变化待核验） | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://grok.com/) |
| DeepSeek | 对话助手 | 深度求索 | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://chat.deepseek.com/) |
| Kimi | 对话助手 | 月之暗面 | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://www.kimi.com/) |
| 千问（Qwen） | 对话助手 | 阿里巴巴 | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://www.qianwen.com/) |
| 豆包 | 对话助手 | 字节跳动 | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://www.doubao.com/) |
| 腾讯元宝 | 对话助手 | 腾讯 | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://yuanbao.tencent.com/) |
| Microsoft Copilot | 办公翻译 | Microsoft | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://copilot.microsoft.com/) |
| Notion AI | 办公翻译 | Notion | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://www.notion.com/) |
| Gamma | 办公翻译 | Gamma | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://gamma.app/) |
| DeepL | 办公翻译 | DeepL | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://www.deepl.com/) |
| Grammarly | 办公翻译 | Grammarly（品牌主体待核验） | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://www.grammarly.com/) |
| OpenAI Codex | 编程开发 | OpenAI | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://github.com/openai/codex) |
| Google Antigravity | 编程开发 | Google | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://antigravity.google/) |
| Claude Code | 编程开发 | Anthropic | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://code.claude.com/docs/en/overview) |
| Cursor | 编程开发 | Cursor / Anysphere（主体待核验） | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://cursor.com/) |
| GitHub Copilot | 编程开发 | GitHub | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://github.com/features/copilot) |
| Devin Desktop（原Windsurf） | 编程开发 | Cognition | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://devin.ai/desktop) |
| Google AI Studio | 编程开发 | Google | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://aistudio.google.com/) |
| Perplexity | 搜索研究 | Perplexity | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://www.perplexity.ai/) |
| Gemini Notebook（原NotebookLM） | 搜索研究 | Google | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://workspace.google.com/products/gemini-notebook/) |
| Elicit | 搜索研究 | Elicit | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://elicit.com/) |
| Consensus | 搜索研究 | Consensus | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://consensus.app/) |
| Midjourney | 图像设计 | Midjourney | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://www.midjourney.com/) |
| ChatGPT Image | 图像设计 | OpenAI | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://chatgpt.com/) |
| Adobe Firefly | 图像设计 | Adobe | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://firefly.adobe.com/) |
| Canva AI | 图像设计 | Canva | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://www.canva.com/) |
| FLUX | 图像设计 | Black Forest Labs | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://bfl.ai/) |
| Ideogram | 图像设计 | Ideogram | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://ideogram.ai/) |
| Runway | 视频制作 | Runway | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://runway.com/) |
| Google Flow | 视频制作 | Google | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://labs.google/fx/) |
| 可灵AI | 视频制作 | 快手 | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://klingai.com/) |
| 即梦AI | 视频制作 | 字节跳动 | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://jimeng.jianying.com/) |
| Sora（历史档案） | 视频制作 | OpenAI | 历史档案（网页/App停止） | [官方入口](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation) |
| ElevenLabs | 语音音乐 | ElevenLabs | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://elevenlabs.io/) |
| Suno | 语音音乐 | Suno | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://suno.com/) |
| Udio | 语音音乐 | Udio | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://www.udio.com/) |
| Ollama | 本地与自动化 | Ollama | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://ollama.com/) |
| LM Studio | 本地与自动化 | LM Studio | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://lmstudio.ai/) |
| Hugging Face | 本地与自动化 | Hugging Face | 有官方资料支持；实际账户及功能未测试 | [官方入口](https://huggingface.co/) |
| OpenRouter | 本地与自动化 | OpenRouter | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://openrouter.ai/) |
| Dify | 本地与自动化 | Dify | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://dify.ai/) |
| n8n | 本地与自动化 | n8n | 研究候选；正式发布前核验官方入口及现行功能 | [官方入口](https://n8n.io/) |

## 常见问题解答

### 为什么连上了代理软件，打开 ChatGPT 或 Gemini 还是提示不可用？
这通常涉及出口 IP 风控（例如部分香港 IP 无法使用 Gemini 或仅支持部分 App）或浏览器残留 Cookie 定位，以及账号本身所在区域政策限制。可参照本站 [实测解锁样本分析](/brands/guangsuyun/) 合理切换新加坡/美国/日本节点验证，并先用浏览器无痕窗口清除缓存后复测。

### 为什么浏览器能打开 Claude 或 OpenAI 官网，但 Claude Code 和 Codex 在终端里一直超时？
因为桌面操作系统的“系统代理”通常只对浏览器及部分 GUI 应用生效，Node.js、Python、Go 等编写的终端 CLI 默认直连目标 IP。解决方法是在代理客户端中开启 **TUN 虚拟网卡模式**，或在当前终端窗口临时设置 `HTTP_PROXY`、`HTTPS_PROXY` 与 `NO_PROXY` 环境变量进行会话级接管。

### 开通了 ChatGPT 或 Claude 的网页会员，是不是就能直接在 Cursor、Codex 或 Dify 里免费调用 API？
不是。网页端订阅计划（Consumer Subscription）与开发者控制台的 API 计费属于完全独立的账单与权限体系。在第三方编辑器、自动化工作流（如 Dify、n8n）或原生 API 模式下填写真实 API Key，仍会按 Token 用量单独扣费，具体关联权益请以各官方最新定价说明为准。

### 原来的 Windsurf 和 NotebookLM 在本库中为什么换了名称？
本库严格跟踪官方品牌更名记录：原 Windsurf 桌面开发产品已并入 Cognition 体系并更名为 **Devin Desktop（原Windsurf）**；原 NotebookLM 在 Google Workspace 体系下更名为 **Gemini Notebook（原NotebookLM）**。保留原名称作为别名标注，是为了防止用户在阅读早期教程时找错官方入口或误认授权条款。

### Sora 为什么在本库被标为历史档案？还能通过旧教程注册使用吗？
根据 OpenAI 官方发布的停服说明，Sora 的网页与 App 体验已于 **2026-04-26** 停止，因此本库将其归类为历史档案，仅保留官方公告链接供核验，不再引导用户前往已停止服务的旧入口。视频创作需求建议核对 Runway、Google Flow、可灵AI 或即梦AI 等现行有效平台。

### 使用本地 Ollama 或 LM Studio 运行模型，是不是就绝对离线且完全免费？
不完全是。虽然推理软件本身在合规硬件上不收软件授权费，但仍存在显著的硬件采购折旧、显存与电力成本；同时，部分桌面客户端或第三方扩展可能存在联网检查更新、远程检索或遥测请求，且从 Hugging Face 下载的模型权重各自带有独立的商用或非商用开源许可证。

### 从 Hugging Face 下载本地模型文件时，如何降低安全风险？
第一，优先阅读模型卡（Model Card）核对发布者身份与开源协议，不下载来源不明的个人魔改权重；第二，优先选用 `safetensors` 格式权重文件，规避传统 `.pkl` / `.bin` 反序列化格式可能携带的任意代码执行风险；第三，在终端使用 `shasum -a 256` 或 `Get-FileHash` 核对官方仓库提供的 SHA256 校验值。

### Google Antigravity、Google AI Studio 和 Gemini 网页版有什么区别？
三者同属 Google 生态但定位截然不同：**Gemini** 是面向大众的通用对话助手；**Google AI Studio** 是面向开发者的 API 原型实验控制台，拥有独立的免费试验条款与付费计费体系；**Google Antigravity** 则是面向代理式软件开发的产品体系（含应用、CLI 与 IDE 扩展），三者的账号资格与额度限制不能混为一谈。

### Grok、Grammarly、Cursor 等条目的提供方为什么标注了“待核验”？
本库坚持“有实证才下定论”的编辑规范。当目标公司的品牌主体变更、企业并购或最新官方服务条款页在本轮核验周期内出现动态跳转或暂未取得完整书面主体验证时，档案会显式标注主体或官方资料待核验，提示读者在付费订阅或企业采购前前往官方页核对最新签约主体。

### 使用 Dify 或 n8n 搭建 AI 自动化工作流时，有哪些必须保留的安全边界？
首先，任何接入外部发布渠道（如博客、社媒或邮件）的自动化流程，都必须设置**人工审核节点（Human-in-the-loop）**，避免将未经事实核查的幻觉内容自动发布；其次，API 密钥与服务凭据严禁硬编码在工作流导出 JSON 中公开分享；最后，自托管开源版与官方云端版在商用许可与并发限制上存在明显差异，立项前需核对协议。
