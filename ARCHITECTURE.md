# ARCHITECTURE — 全站工程与内容架构

## 1. 技术栈
- **框架与构建**：VitePress 1.x + Vue 3 + TypeScript + Markdown
- **数据底座**：`data/*.json` 结构化数据层（统一驱动软件档案、版本档案、兼容矩阵、诊断树、品牌评测、价格对比与计算器）
- **全文检索**：Pagefind 中文全文搜索（`--force-language zh-cn`）
- **部署目标**：首选 Apache（`deployment/apache/vhost.conf` & `.htaccess`），备用 Cloudflare Pages（`.node-version` = `22`、`docs/public/_headers`、`npm run build` → `docs/.vitepress/dist`）

## 2. 规范 URL 体系（零同义重复路由）
- `/`：原创动态首页（18 个功能模块，移动端优先精简顺序）
- `/software/`：全平台代理软件总目录（28 款客户端）
- `/software/{windows,macos,android,ios,linux,openwrt}/`：六大设备平台专题
- `/software/{slug}/`：28 份客户端独立档案（不另设 `/clients/` 重复页）
- `/download/`：官方软件下载与来源核验指南
- `/releases/`：软件官方版本发布档案
- `/compatibility/`：五层客户端兼容性查询与纯本地配置结构检查
- `/compare/software/`：客户端横向比较工具与 5 篇对比长文
- `/guides/`：软件安装、系统代理/TUN、备份卸载与恢复教程
- `/diagnostics/`：交互式网络软件故障诊断中心 + 5 篇专项排查
- `/vpn/`：VPN 与代理服务研究
- `/network/`：线路、协议、内核与 IP 百科
- `/benchmark/` & `/evidence/`：深色观测实验室与 24 份实测截图证据库
- `/recommend/`、`/ranking/`、`/brands/`、`/brands/{slug}/`、`/pricing/`、`/pricing/history/`、`/offers/`、`/intel/`：34 家机场商业与评测体系
- `/tools/`：流量估算、软件与订阅成本计算器、机场对比
- `/ai/`、`/ai/short-drama/`、`/resources/`：45 款 AI 工具、40 款短剧/漫剧工具（含 9 步工作流与成本计算）与 48 项免费资源
- 信任与合规页：`/about/`、`/methodology/`、`/editorial-policy/`、`/disclosure/`、`/privacy/`、`/terms/`、`/disclaimer/`、`/corrections/`、`/changelog/`、`/contact/`、`/sitemap/`、`/search/`

## 3. 索引与安全默认策略
- 默认仓库配置 `INDEXABLE !== 'false'` 即 `indexable: true`（测试锁定模式通过 `INDEXABLE=false` 一键切换为 `noindex, nofollow` 与 `Disallow: /`）。
- `/search/` 与 `404.html` 固定 `noindex, nofollow`，不进入 `sitemap.xml`。
- 本地配置检查工具纯前端内存解析，不发送任何配置内容、订阅链接、密码或密钥至外部服务。
