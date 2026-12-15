#!/usr/bin/env node
/**
 * Post-build SEO artifact generator:
 * - Dynamic robots.txt (reads process.env.INDEXABLE !== 'false')
 * - Per-URL real lastmod sitemap.xml (excludes 404.html and /search/)
 * - rss.xml feed
 */
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://fanqiangruanjian.my';
const IS_INDEXABLE = process.env.INDEXABLE !== 'false';
const rootDir = process.cwd();
const docsDir = path.join(rootDir, 'docs');
const publicDir = path.join(docsDir, 'public');
const distDir = path.join(docsDir, '.vitepress/dist');

if (!fs.existsSync(distDir)) {
  console.error('dist directory not found. Run vitepress build docs first.');
  process.exit(1);
}

// 1. Dynamic robots.txt
const robotsTxt = IS_INDEXABLE
  ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n`;

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

// 2. Collect all built HTML files
function walkHtml(dir, base = '') {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'pagefind') continue;
      out.push(...walkHtml(full, rel));
    } else if (entry.name.endsWith('.html')) {
      out.push({ full, rel });
    }
  }
  return out;
}

const htmlFiles = walkHtml(distDir);
const urls = [];

function findSourceMd(relHtml) {
  if (relHtml === 'index.html') return path.join(docsDir, 'index.md');
  if (relHtml.endsWith('/index.html')) {
    return path.join(docsDir, relHtml.replace(/\/index\.html$/, '/index.md'));
  }
  const direct = path.join(docsDir, relHtml.replace(/\.html$/, '.md'));
  if (fs.existsSync(direct)) return direct;
  const idx = path.join(docsDir, relHtml.replace(/\.html$/, '/index.md'));
  return idx;
}

function extractFrontmatterDate(mdPath) {
  if (!fs.existsSync(mdPath)) return '2026-12-14';
  const raw = fs.readFileSync(mdPath, 'utf8');
  const m = raw.match(/^dateModified:\s*["']?(\d{4}-\d{2}-\d{2})/m);
  if (m) return m[1];
  const stat = fs.statSync(mdPath);
  return stat.mtime.toISOString().slice(0, 10);
}

function extractTitle(htmlPath) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const m = html.match(/<title>([^<]+)<\/title>/i);
  return m ? m[1].trim() : '翻墙软件';
}

for (const item of htmlFiles) {
  if (item.rel === '404.html' || item.rel.startsWith('search/')) continue;
  let routePath = '/' + item.rel.replace(/index\.html$/, '');
  if (!routePath.endsWith('/') && routePath.endsWith('.html')) {
    routePath = routePath.replace(/\.html$/, '/');
  }
  if (routePath === '/404/') continue;

  const mdPath = findSourceMd(item.rel);
  const lastmod = extractFrontmatterDate(mdPath);
  urls.push({
    loc: `${SITE_URL}${routePath}`,
    routePath,
    lastmod,
    title: extractTitle(item.full),
  });

  // Inject data-pagefind-body on <main> in indexable HTML pages so Pagefind excludes nav/footer noise
  let htmlContent = fs.readFileSync(item.full, 'utf8');
  if (htmlContent.includes('<main ') && !htmlContent.includes('data-pagefind-body')) {
    htmlContent = htmlContent.replace('<main ', '<main data-pagefind-body ');
    fs.writeFileSync(item.full, htmlContent, 'utf8');
  }
}

urls.sort((a, b) => a.routePath.localeCompare(b.routePath));

// 3. Generate sitemap.xml
const sitemapXml = IS_INDEXABLE
  ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (u) =>
          `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`,
      )
      .join('\n')}\n</urlset>\n`
  : `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n</urlset>\n`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

// 4. Generate rss.xml (top 30 core & updated pages)
const rssItems = urls
  .filter((u) => u.routePath !== '/')
  .slice(0, 30)
  .map(
    (u) => `    <item>
      <title><![CDATA[${u.title}]]></title>
      <link>${u.loc}</link>
      <guid>${u.loc}</guid>
      <pubDate>${new Date(`${u.lastmod}T08:00:00Z`).toUTCString()}</pubDate>
    </item>`,
  )
  .join('\n');

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>翻墙软件（fanqiangruanjian.my）</title>
    <link>${SITE_URL}/</link>
    <description>翻墙软件推荐、代理客户端、VPN指南、官方安装入口与机场订阅研究。</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${rssItems}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf8');

// 5. Generate llms.txt for GEO / AI crawler indexing
const clients = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/clients.json'), 'utf8'));
const brands = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/brands.json'), 'utf8'));
const llmsTxt = [
  '# 翻墙软件（fanqiangruanjian.my）',
  '',
  '> 找对软件，轻松连接。独立中文网络软件知识门户，聚焦全平台代理客户端研究、官方下载来源核验、五层兼容矩阵、故障诊断与机场订阅研究。',
  '',
  '## 事实与数据边界声明',
  '- 开源软件版本号仅记录官方 GitHub Releases 实测返回值；App Store 商业软件以商店页为准，不编造版本。',
  '- 机场品牌展示区分固定商业推荐（01—15，光速云第一主推）与普通收录（16—34），历史品牌严格隔离。',
  '- 实测截图保留原始失败与低速样本，单日快照不构成跨品牌绝对网速排名。',
  '',
  '## 核心专题入口',
  `- [首页](${SITE_URL}/)`,
  `- [全平台代理软件目录 (28款)](${SITE_URL}/software/)`,
  `- [Windows 代理软件](${SITE_URL}/software/windows/)`,
  `- [macOS 代理软件](${SITE_URL}/software/macos/)`,
  `- [Android 代理软件](${SITE_URL}/software/android/)`,
  `- [iOS / iPadOS 代理软件](${SITE_URL}/software/ios/)`,
  `- [Linux 代理软件](${SITE_URL}/software/linux/)`,
  `- [OpenWrt 软路由插件](${SITE_URL}/software/openwrt/)`,
  `- [官方入口与防仿冒核验](${SITE_URL}/download/)`,
  `- [官方版本发布档案](${SITE_URL}/releases/)`,
  `- [五层兼容性查询与本地配置检查](${SITE_URL}/compatibility/)`,
  `- [VPN 与代理软件研究](${SITE_URL}/vpn/)`,
  `- [网络软件故障诊断中心](${SITE_URL}/diagnostics/)`,
  `- [机场推荐总榜 (15家)](${SITE_URL}/recommend/)`,
  `- [光速云旗舰深度评测](${SITE_URL}/brands/guangsuyun/)`,
  `- [34 家机场品牌与 231 条套餐价格库](${SITE_URL}/pricing/)`,
  `- [网络技术百科](${SITE_URL}/network/)`,
  `- [实测观测实验室与 24 份截图证据](${SITE_URL}/benchmark/)`,
  `- [AI 工具与 AI 短剧制作专题](${SITE_URL}/ai/)`,
  `- [免费网络与开源资源中心](${SITE_URL}/resources/)`,
  '',
  '## 28 款代理客户端档案',
  ...clients.map((c) => `- [${c.name}](${SITE_URL}${c.canonicalUrl})`),
  '',
  '## 34 家机场品牌档案',
  ...brands.map((b) => `- [${String(b.rank).padStart(2, '0')}. ${b.name}](${SITE_URL}${b.canonicalUrl})`),
  '',
].join('\n');

fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8');

console.log(`Postbuild complete: indexable=${IS_INDEXABLE}, sitemap URLs=${IS_INDEXABLE ? urls.length : 0}, rss items=30, llms.txt generated.`);
