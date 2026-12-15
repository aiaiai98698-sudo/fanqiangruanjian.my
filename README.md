<div align="center">
  <img src="docs/public/brand/logo.svg" alt="翻墙软件 Logo" width="220" height="47" />
  <h1>翻墙软件（fanqiangruanjian.my）</h1>
  <p><strong>找对软件，轻松连接。</strong></p>
  <p>独立中文网络软件知识门户 · 全平台代理客户端档案 · 官方入口核验 · 五层兼容矩阵 · 机场订阅研究</p>

  <p>
    <img src="https://img.shields.io/badge/VitePress-1.6-186B5B?style=flat-square" alt="VitePress" />
    <img src="https://img.shields.io/badge/Vue-3.5-192E2A?style=flat-square" alt="Vue 3" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-186B5B?style=flat-square" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Node-%3E%3D20%20(22)-186B5B?style=flat-square" alt="Node >= 20" />
    <img src="https://img.shields.io/badge/Indexable-true-10B981?style=flat-square" alt="Indexable: true" />
    <img src="https://img.shields.io/badge/Search-Pagefind%20zh--CN-186B5B?style=flat-square" alt="Pagefind zh-CN" />
    <img src="https://img.shields.io/badge/Audit-V2.0%20%26%20V6.0%20PASS-10B981?style=flat-square" alt="Audit Pass" />
  </p>
</div>

---

## 核心定位与差异化设计

本项目定位为以**代理软件知识、官方下载来源核验、安装教程、五层兼容矩阵与网络故障诊断**作为第一流量入口的独立中文网络科技门户，完整闭环服务以下用户路径：

`软件搜索 → 设备平台 → 软件档案 → 官方入口 → 安装教程 → 配置知识 → 订阅服务 → 品牌评测 → 套餐比较 → 商业转化`

- **原创视觉体系**：独立 **Software Studio · 软件工作室编辑风**（`#FAFCFB` / `#FFFFFF` / `#186B5B` / `#192E2A` / `#101827`），交互模块与长文阅读区分，商业推广入口与官方软件下载按钮严格隔离。
- **公网索引默认开启**：遵循默认上线策略（`process.env.INDEXABLE !== 'false'`），公开页面默认输出 `index, follow`、真实 per-URL `lastmod` 的 `sitemap.xml`（134 条规范 URL）、`robots.txt`（`Allow: /`）与零 `X-Robots-Tag: noindex` 安全响应头（`docs/public/_headers`）。

---

## 已核验数据与工程规模

| 模块分类 | 核验规模 | 工程与内容说明 |
|---|---:|---|
| 静态 HTML 与全站页面 | **136 页** | 134 个可索引内容页 + `/search/` 与 `404.html`（均为 `noindex, nofollow`） |
| 代理客户端档案 | **28 款** | 覆盖 Windows / macOS / Android / iOS / Linux / OpenWrt 六大平台；15 款开源项目实测核验官方 GitHub Releases |
| 机场品牌数据库 | **34 家** | 15 家固定商业推荐（光速云第一主推，首页固定 4 档 / 详评完整 7 档）+ 19 家普通收录（含 5 家历史档案隔离标记） |
| 原始价格表格记录 | **231 条** | 保留原始行、去重表与单位流量成本计算，严禁脑补未提供套餐数据 |
| 实测证据截图（WebP） | **24 份** | 16 份 `2026-08-11` 测速 + 3 份 `2026-07` 测速解锁 + 5 份 `2026-08-19` 光速云三网与 VLESS 解锁（完整保留低速/失败样本） |
| AI 工具与短剧工具 | **45 + 40 款** | 含 9 步短剧工作流、单集成本预算器、商用权利核查清单与跨库实体去重 |
| 免费实用资源库 | **48 项** | 8 大类合法免费公共服务、开源软件与网络检测工具 |
| 万字支柱与核心实体 | **37 + 29 页** | 37 个一/二级导航专题页（8,200–9,323 纯汉字/页）+ 29 个高搜量对比及核心单品页（4,421–7,506 纯汉字/页） |
| SEO / GEO / Pagefind | **133 + 79,343** | 133 页逐字同步 `FAQPage` + `BreadcrumbList` JSON-LD；Pagefind `zh-cn` 索引 134 页 / 79,343 纯正文词 |

---

## 项目目录结构

```text
├── .node-version                  # 锁定 Node 22（Cloudflare Pages 零配置自动识别）
├── package.json                   # engines.node >= 20、构建及全栈验收脚本
├── PROJECT_IDENTITY.json          # 品牌身份、主推机场、推广规则与视觉 Token 配置
├── data/                          # 统一结构化 JSON 数据底座（brands / plans / clients / evidence / keywords）
├── docs/
│   ├── .vitepress/                # VitePress 配置、Head/JSON-LD 注入、Software Studio 主题与 Vue 组件
│   ├── public/                    # 原创 Brand SVG、OG 分享图、24 份 WebP 证据图、_headers、robots.txt
│   ├── software/                  # 六大平台专题与 28 款代理客户端独立档案
│   ├── brands/                    # 光速云旗舰深评与 34 家机场品牌档案
│   ├── guides/ & diagnostics/     # 安装配置教程与交互式故障排查中心
│   └── ai/ & resources/           # 45 款 AI 工具、40 款 AI 短剧工具与 48 项免费资源
├── deployment/apache/             # Apache VirtualHost 与 .htaccess 生产候选配置
├── reports/                       # V2.0 预防性审计与 V6.0 预发布验收清单（非公开产物目录）
└── scripts/                       # 数据入库、图片处理、官方版本核验、后处理 SEO 与全栈自动化验收脚本
```

---

## 本地开发、构建与自动化验收

运行环境要求：**Node.js >= 20**（推荐 Node 22，已由 `.node-version` 锁定）。

```bash
# 1. 安装依赖
npm install

# 2. 本地热更新开发预览
npm run dev

# 3. 生产静态构建（生成 dist + robots.txt + sitemap.xml + rss.xml + Pagefind 中文索引）
npm run build

# 4. 启动构建产物本地预览 (http://localhost:4173)
npm run preview

# 5. 全栈验证（逻辑测试 + 内容卫生 + 技术 SEO + Playwright 10 视口 E2E & Pagefind 检索）
npm run verify

# 6. 分项深度验收与 V6.0 预发布全站扫描
npm run audit:pillars      # 37 个支柱页万字级深度校验
npm run audit:entities     # 29 个 P0 单品/对比页深度校验
npm run audit:prelaunch    # V6.0 四重预发布验收与四类爬虫模拟核验

# 7. IndexNow 增量提交干跑预演（默认 --dry-run，不发送外部网络请求）
npm run indexnow:dry
```

如遇仅用于私密预发、需临时锁定搜索引擎收录的测试构建，可显式传入环境变量：

```bash
INDEXABLE=false npm run build
```

---

## 生产部署方案

### 方案一：Cloudflare Pages（推荐零配置连接 GitHub 自动构建）
- **Production branch**：`main`
- **Build command**：`npm run build`
- **Build output directory**：`docs/.vitepress/dist`
- **Node 版本**：仓库根目录 `.node-version`（`22`）与 `package.json` `engines.node` 会自动引导 Cloudflare Pages 选择 Node 22。
- **响应头与安全策略**：`docs/public/_headers` 会随产物自动部署至 `dist/_headers`（包含全站安全头、`robots.txt` 300s 缓存、`sitemap.xml`/`rss.xml` 零缓存、`/assets/*` 不可变缓存，且无任何 `noindex` 阻断头）。

### 方案二：Apache 静态主机部署
1. 运行 `npm run build` 生成 `docs/.vitepress/dist/`。
2. 参考 [deployment/apache/vhost.conf](deployment/apache/vhost.conf) 与 [deployment/apache/.htaccess](deployment/apache/.htaccess) 配置 `DocumentRoot`、HTTPS 强制跳转、`www -> apex` 301 重定向、Pagefind `.pf_*` MIME 类型与真实 `ErrorDocument 404 /404.html`。

---

## 上线后站长平台接入（零占位环境变量钩子）

正式域名绑定上线后，可在构建命令中传入从各平台后台获取到的真实验证码重新构建（未设置环境变量时绝不输出占位标签）：

```bash
SITE_VERIFY_GOOGLE="<Google验证码>" \
SITE_VERIFY_BING="<Bing验证码>" \
SITE_VERIFY_BAIDU="<百度验证码>" \
SITE_VERIFY_SHENMA="<神马验证码>" \
npm run build
```

完整部署后核验命令与站长平台提交流程见 [reports/search-platform-setup.md](reports/search-platform-setup.md)。
