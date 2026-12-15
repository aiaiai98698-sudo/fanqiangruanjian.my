# 多搜索引擎所有权验证、Sitemap 提交与双平台上线人工操作清单（V6.0）

> **重要边界**：本项目尚未部署至公网域名，严禁在静态产物中注入假验证码或执行外部真实提交。请严格按「先部署上线 -> 线上 HTTP 复核 -> 平台所有权验证 -> 正式提交 Sitemap / IndexNow」顺序人工操作。

---

## 01｜HTML 零占位验证钩子（已在 `docs/.vitepress/config.ts` 就绪）

在构建正式生产产物前，仅注入您从官方站长后台获取到的真实验证码（留空变量不会向 HTML 写入任何虚假标签）：

```bash
SITE_VERIFY_GOOGLE="<真实Google验证码>" \
SITE_VERIFY_BING="<真实Bing验证码>" \
SITE_VERIFY_BAIDU="<真实百度验证码>" \
SITE_VERIFY_SHENMA="<真实神马验证码（如平台提供）>" \
npm run build
```

如遇仅需临时预览且禁止搜索引擎收录的隔离测试环境，显式传入：
```bash
INDEXABLE=false npm run build
```

---

## 02｜双平台部署上线前核对

### 方案 A｜Apache 静态部署（首选）
1. 部署静态产物目录：`docs/.vitepress/dist/` 至服务器站点目录（如 `/var/www/fanqiangruanjian.my/dist`）。
2. 参考配置：[deployment/apache/vhost.conf](file:///../deployment/apache/vhost.conf) 与 [deployment/apache/.htaccess](file:///../deployment/apache/.htaccess)（含 `DirectoryIndex index.html`、HTTP->HTTPS 与 `www -> apex` 301、`ErrorDocument 404 /404.html`、`.webp/.svg/.wasm/.pf_fragment` MIME 与长短缓存规则）。
3. 确认 Apache 启用 `mod_rewrite`、`mod_headers`、`mod_deflate` 与 `AllowOverride All`。

### 方案 B｜Cloudflare Pages 备用部署
1. **构建命令**：`npm run build`
2. **构建输出目录**：`docs/.vitepress/dist`
3. **Node 版本**：仓库根目录 `.node-version` 已锁定为 `22`，`package.json` `"engines.node": ">=20"`。
4. **响应头与 404**：`docs/public/_headers` 已自动打包至 `dist/_headers`（含安全头及 `/sitemap.xml` `max-age=0`，**不含**任何 `X-Robots-Tag: noindex`）；`dist/404.html` 自动接管真实 `404` 响应。
5. 若使用 Cloudflare WAF / Bot Fight Mode：确认未拦截 `robots.txt`、`sitemap.xml` 与关键 `.js/.css/.webp`，切勿仅凭不验证来源的 User-Agent 随意开启全站白名单。

---

## 03｜上线后第一时间执行公网 HTTP 自检（必须先通过再提交站长平台）

```bash
# 1. 根路径、www 重定向与 HTTPS 验证
curl -I https://fanqiangruanjian.my/
curl -I https://www.fanqiangruanjian.my/
curl -I http://fanqiangruanjian.my/

# 2. robots.txt 与 sitemap.xml（确认返回 text/plain 与 text/xml 且不含 noindex）
curl -s -D - https://fanqiangruanjian.my/robots.txt | head -n 20
curl -s -D - https://fanqiangruanjian.my/sitemap.xml | head -n 20

# 3. 深层静态路由与真实 404 验证
curl -I https://fanqiangruanjian.my/software/clash-verge-rev/
curl -I https://fanqiangruanjian.my/non-existent-url-check-404/
```

---

## 04｜各搜索平台真实验证与提交流程

### 1. Google Search Console（`https://search.google.com/search-console`）
- **状态**：未验证（等待生产上线）
- **步骤**：
  1. 添加 **Domain 域资源**（`fanqiangruanjian.my`，推荐用 DNS TXT 验证以覆盖主域和子域）或 **网址前缀资源**（`https://fanqiangruanjian.my/`，可用 `SITE_VERIFY_GOOGLE` meta 标签或官方 HTML 文件验证）。
  2. 进入左侧 **Sitemaps（站点地图）**，提交：`https://fanqiangruanjian.my/sitemap.xml`。
  3. 使用 **网址检查（URL Inspection）** 手动核查首页、`/software/`、`/brands/guangsuyun/`、`/pricing/` 的实时抓取与索引状态。
  4. 注：Google 不支持 IndexNow，日常更新依赖 Sitemap 与正常抓取。

### 2. Bing Webmaster Tools & IndexNow（`https://www.bing.com/webmasters`）
- **状态**：未验证（等待生产上线）
- **步骤**：
  1. 添加站点 `https://fanqiangruanjian.my/`，使用 DNS TXT 或 `SITE_VERIFY_BING`（输出 `<meta name="msvalidate.01" ...>`）完成验证；或从已验证的 GSC 导入。
  2. 提交 Sitemap：`https://fanqiangruanjian.my/sitemap.xml`。
  3. **可选接入 IndexNow**：
     - 在 Bing 后台或本地生成 32 位小写十六进制 key，并将同名 `<KEY>.txt` 放入 `docs/public/<KEY>.txt`（正文仅为 `<KEY>` 本身），重新构建上线确保 `https://fanqiangruanjian.my/<KEY>.txt` 可访问 HTTP 200。
     - 执行增量干跑预览：`npm run indexnow:dry` 或指定变更：`node scripts/submit-indexnow.mjs --urls=/software/clash-verge-rev/,/brands/guangsuyun/`。
     - **确认上线且仅针对真实新增/修改 URL 时**才执行实际推送：`INDEXNOW_KEY=<你的KEY> node scripts/submit-indexnow.mjs --submit --urls=<变更路径>`（切勿频繁全站轰炸提交）。

### 3. 百度搜索资源平台（`https://ziyuan.baidu.com`）
- **状态**：未配置（需账户登录与备案/平台可用能力确认）
- **步骤**：
  1. 登录后添加站点 `https://fanqiangruanjian.my/`，按平台可选方式选择 **HTML 标签验证**（注入 `SITE_VERIFY_BAIDU` -> `baidu-site-verification`）或 **DNS/文件验证**。
  2. 在当前账号已开通对应资源提交权限的前提下，提交 Sitemap 或常规收录入口（平台规则以提交时界面提示为准，不保证快速收录）。

### 4. 神马搜索 / UC / 夸克站长接入
- **状态**：待人工核对当前官方开放能力（未写入虚假占位符）
- **步骤**：若使用当前可访问的官方站长入口且明确要求 Meta 验证，可通过环境变量 `SITE_VERIFY_SHENMA` 注入 `shenma-site-verification` 后重建发布；本地构建已对 `YisouSpider` UA 保持完整 HTML 可读与 `robots.txt` 放行。
