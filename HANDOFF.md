# HANDOFF — 运维交接与双部署就绪指南

## 1. 当前交付边界与权限状态
- **本地构建与验证**：已完成全量源码、数据底座、136 份静态 HTML 页面、Pagefind 中文检索索引及全套自动化测试。
- **未执行项（等待用户明确授权）**：
  - 未执行 Git `commit` / `push` / `merge`
  - 未执行任何正式生产部署或 DNS 解析更改
  - 未向 Google Search Console / Bing Webmaster Tools / IndexNow 发送正式提交

## 2. 常用命令清单（Node.js >= 20，`.node-version` 已锁定 `22`）
```bash
# 本地开发预览
npm run dev

# 生产静态构建（生成 docs/.vitepress/dist + sitemap.xml + robots.txt + rss.xml + Pagefind）
npm run build

# 临时切换为测试锁定模式（全站 noindex + Disallow: /）
INDEXABLE=false npm run build

# 启动本地静态构建预览（http://localhost:4173）
npm run preview

# 执行全量测试与浏览器验收
npm run verify

# 预演 IndexNow 推送列表（默认 --dry-run）
npm run indexnow:dry
```

## 3. 部署方案

### 首选：Apache 静态部署
1. 将构建产物 `docs/.vitepress/dist/` 部署至服务器文档根目录（如 `/var/www/fanqiangruanjian.my/dist`）。
2. 参考并应用 `deployment/apache/vhost.conf` 与 `deployment/apache/.htaccess`：
   - 开启 HTTPS 与 `www` 到根域 `fanqiangruanjian.my` 的 301 重定向。
   - 保留 cleanUrls 与静态缓存头、`.webp` / `.svg` / `.wasm` / `.pf_*` MIME 类型，并严格保留真实 `ErrorDocument 404 /404.html`。

### 备用：Cloudflare Pages 零配置部署
- 构建命令：`npm run build`
- 输出目录：`docs/.vitepress/dist`
- 仓库根目录 `.node-version`（`22`）与 `package.json` `engines.node` 会自动选择 Node 22；`docs/public/_headers` 会自动发布至 `dist/_headers` 生效（含全局安全头及静态资源缓存，无 `X-Robots-Tag: noindex`）。
- 如需接入站长平台验证，可在部署环境变量配置 `SITE_VERIFY_GOOGLE`、`SITE_VERIFY_BING`、`SITE_VERIFY_BAIDU`、`SITE_VERIFY_SHENMA`（未设置时不输出空标签）。

## 4. 资料增量维护说明
- 外部桌面原始 TXT 与 PNG/JPG 测试原图均保持只读未改动。
- 若后续有新版本或新增品牌数据，可通过 CLI 参数传入外部源目录执行增量更新：
  - `node scripts/ingest-sources.mjs --brand-dir <外部资料目录>`
  - `node scripts/verify-official-releases.mjs`
  - `node scripts/generate-content-pages.mjs && node scripts/generate-content-pages-part2.mjs`
