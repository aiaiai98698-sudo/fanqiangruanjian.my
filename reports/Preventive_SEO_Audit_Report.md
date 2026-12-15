# 高级预防性 SEO / GEO / AEO 全站审计报告（V2.0 · 基线至修复复测全记录）

> **审计规范**：高级预防性 SEO / GEO / AEO 全站审计 V2.0  
> **审计与复测日期**：2026-12-15  
> **实施模式**：只读基线审计 -> 用户授权修复（4 项 P2）-> 全站重建 -> 独立复测交付  
> **项目目标**：`翻墙软件`（`https://fanqiangruanjian.my`）

---

## 01｜执行总览与上下轮对比

1. **只读基线阶段**：在未改任何源码前对全站 `136` 个静态产物页与 `34` 路由浏览器会话完成 V2.0 巡检，检出 `0 P0 / 0 P1 / 4 P2 / 1 P3`，基线加权覆盖率 `91.2%`、已测得分 `92.1 / 100`。
2. **授权本地修复阶段**：经用户确认后实施全数 4 项 `P2` 优化（`V2-001` 修复 46 页 `h1 -> h3` 标题跨级、`V2-002` 语境化重写 18 篇子专题复用 FAQ、`V2-003` 移除 `404.html` 虚构 canonical、`V2-004` 补充 `/search/` 静态 `<a>` 可达入口）。
3. **独立复测阶段**：重新运行 `npm run build`（VitePress 8.96s + Pagefind 134 页 / 79,343 纯正文词）及全套静态与 Chromium E2E 校验（`audit:pillars`、`audit:entities`、`test:logic`、`audit:content`、`audit:seo`、`test:browser`、`indexnow:dry` + V2.0 全站复测脚本），**4 项 P2 全部闭环为 `FIXED / PASS`**，本地与静态可评估加权分提升至 **`100.0 / 100`**（覆盖率 `91.2%`，余下 `3` 项外部/生产指标保持 `BLOCKED / NOT_RUN`）。

---

## 02｜修复前后维度评分与覆盖率对比

> 计分口径（严格遵循 V2.0 第 12 节）：仅代表本轮已执行检查的工程与规范就绪完成度，不代表搜索引擎官方得分或排名预测；`BLOCKED / NOT_RUN` 不计通过、不补满分，且不计入已评估分母。

| 维度 | 权重 | 适用项 | 已评估项 | 覆盖率 | 基线得分 | 修复后复测得分 | 状态摘要 (`PASS / WARN / FAIL / BLOCKED·NOT_RUN`) |
|---|---:|---:|---:|---:|---:|---:|---|
| **D1｜抓取、索引与规范化** | 25% | 8 | 7 | 87.5% | 92.9 | **100.0** | `7 PASS / 0 WARN / 0 FAIL / 1 BLOCKED` (`CI-08`) |
| **D2｜内容原创性与商业合规** | 20% | 5 | 5 | 100.0% | 90.0 | **100.0** | `5 PASS / 0 WARN / 0 FAIL / 0` |
| **D3｜GEO/AEO 与内容完整性** | 20% | 5 | 4 | 80.0% | 87.5 | **100.0** | `4 PASS / 0 WARN / 0 FAIL / 1 NOT_RUN` (`GA-05`) |
| **D4｜事实证据及可信度** | 15% | 4 | 4 | 100.0% | 100.0 | **100.0** | `4 PASS / 0 WARN / 0 FAIL / 0` |
| **D5｜SEO Head、Schema 与 SERP** | 10% | 3 | 3 | 100.0% | 83.3 | **100.0** | `3 PASS / 0 WARN / 0 FAIL / 0` |
| **D6｜移动体验、性能、搜索与部署** | 10% | 6 | 5 | 83.3% | 100.0 | **100.0** | `5 PASS / 0 WARN / 0 FAIL / 1 BLOCKED` (`UX-06`) |
| **全站汇总（本地+静态 · 暂定生产）** | **100%** | **31** | **28** | **91.2%** | **92.1** | **100.0** | **28 PASS / 0 WARN / 0 FAIL / 3 BLOCKED·NOT_RUN** |

---

## 03｜问题闭环台账（保留基线记录与复测证据）

| Issue ID | 等级 | Check ID | 问题描述 | 修复动作与范围 | 修复后复测结果 | 当前状态 |
|---|---|---|---|---|---|---|
| `V2-001` | P2 | `HS-01` | 基线 46 页出现 `h1 -> h3` 标题跳跃 | 升级 `OfficialSourcePanel.vue`、`GuideSteps.vue`、`DiagnosticFlow.vue` 卡片主标题为 `<h2>`，`BrandDirectory.vue` 改为 `<div class="ss-brand-title">`，`docs/changelog/index.md` 增补 `<h2>` | `headingSkipPagesCount` 由 `46` 降至 **`0`** | **FIXED** |
| `V2-002` | P2 | `CQ-03` | 基线 15 组跨 3+ 页相似正文/FAQ 段落 | 对 4 篇 AI、3 篇 AI 短剧、5 篇故障排查与 6 篇教程子页按各自专题与工具实体重写差异化 FAQ | 跨页重复段落候选降至 `9` 组（仅余组件共用图注免责、防仿冒提示及 P3 次级档案基准结构） | **FIXED** |
| `V2-003` | P2 | `CI-05` | 基线 `404.html` 携带 `/404/` canonical | 在 `docs/.vitepress/config.ts` 中对 `404` 跳过 `canonical` 与 `og:url` 注入，并同步更新 `scripts/audit-seo.mjs` | `npm run audit:seo` 通过（`0` 失败），`dist/404.html` 不含 canonical，预览保持 `HTTP 404` | **FIXED** |
| `V2-004` | P2 | `GA-03` | 基线 `/search/` 缺乏静态 `<a href>` 入口 | 在 `docs/404.md` 与 `docs/sitemap/index.md` 添加显式 `/search/` 锚文本链接（维持 `noindex, nofollow`） | 全站 BFS 不可达页面由 `1` 降至 **`0`**（100% 站内可达），`sitemap.xml` 依然保持 134 页不含 `/search/` | **FIXED** |
| `V2-005` | P3 | `GA-02` | 19 家普通收录品牌 + 18 款次级客户端维持基础篇幅 | 非发布阻塞，待生产上线获取 GSC 实际查询需求后按长尾曝光分批扩展 | 维持 P3 长期迭代队列 | **DEFERRED_BACKLOG** |

---

## 04｜最终本地回归验证命令与结果（全部执行于最后一次文件改动之后）

1. `npm run build` — **PASS**（VitePress 8.96s；Postbuild 生成 `sitemap.xml` 134 条、`rss.xml` 30 条、`llms.txt`；Pagefind `zh-cn` 索引 `134` 页 / `79,343` 词）
2. `npm run audit:pillars` — **PASS**（`37/37` 一级/二级支柱页 >= 8,200 汉字，最高 `9,323` 汉字，重复段落 `0`）
3. `npm run audit:entities` — **PASS**（`29/29` P0 单实体/对比页 >= 4,421 汉字，重复段落 `0`）
4. `npm run test:logic` — **PASS**（计算器、隐私边界、推广链接原 URL 与 15 商业/4 首页固定排序全通过）
5. `npm run audit:content` — **PASS**（`136` 页，Failures: `0`, Warnings: `0`）
6. `npm run audit:seo` — **PASS**（`136` 页，133 页 `FAQPage` 逐字 DOM 同步，Failures: `0`, Warnings: `0`）
7. `npm run test:browser` — **PASS**（Chromium 10 组视口 `320px–1920px`，`max CLS = 0`，16 词 Pagefind 实测、Lightbox、诊断交互、配置校验全通过，Failures: `0`）
8. `npm run indexnow:dry` — **PASS**（干跑准备 `134` 条规范 URL，未对外发送真实请求）
9. V2.0 扩展复测脚本 — **PASS**（`136` 页 `headingSkipPages = 0`、`brokenInternalLinks = 0`、`brokenHashAnchors = 0`、`nonTrailingInternalLinks = 0`、`orphanPages = 0`、`unreachableFromHome = 0`、34 路由桌面/移动 `0` 溢出、5 页禁用 JS 可读性正常）

---

## 05｜待生产上线后执行的外部复测项（`BLOCKED / NOT_RUN`）

以下项目因当前尚未实际部署公网服务器与站长账号，未予模拟通过，上线后请按顺序补验：
1. `CI-08`：**Apache / Cloudflare Pages 线上真实请求验证** — 验证 `https://fanqiangruanjian.my`、`www -> apex` 301、HTTP->HTTPS 301、真 404 HTTP 状态码、`robots.txt`/`sitemap.xml`/`_headers` 真实响应头（严禁出现 `X-Robots-Tag: noindex`）。
2. `UX-06`：**Google Search Console / Bing Webmaster Tools 与 CrUX 现场 CWV 验证** — 提交 `sitemap.xml`、按需执行正式 IndexNow 推送、观测第 75 百分位 LCP/INP/CLS 与索引覆盖报告。
3. `GA-05`：**外部生成式搜索可见性验证** — 域名正式收录后观测实际公开索引、AI 摘要引用及实体归因表现。
