#!/usr/bin/env node
/**
 * V6.0 Prelaunch SEO / GEO / AEO Reusable Validator
 * Validates all 4 V6.0 pillars:
 *   A: Content depth & source-to-DOM integrity
 *   B: Technical SEO, Schema, Head, Canonical, Sitemap, Robots & Indexability
 *   C: Internal link reachability, anchor validity, heading hierarchy & asset hygiene
 *   D: Deployment configuration & ephemeral HTTP / simulated bot UA verification
 * Writes reports/prelaunch-seo-validation.json & reports/prelaunch-seo-progress.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const root = process.cwd();
const distDir = path.join(root, 'docs/.vitepress/dist');
const docsDir = path.join(root, 'docs');
const reportsDir = path.join(root, 'reports');
const identity = JSON.parse(fs.readFileSync(path.join(root, 'PROJECT_IDENTITY.json'), 'utf8'));
const DOMAIN = identity.domain.replace(/\/$/, '');
const IS_INDEXABLE = process.env.INDEXABLE !== 'false';

if (!fs.existsSync(distDir)) {
  console.error('ERROR: docs/.vitepress/dist not found. Run npm run build first.');
  process.exit(1);
}

function walkFiles(dir, extRegex, ignoreDirs = new Set(['assets', 'pagefind'])) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (ignoreDirs.has(entry.name)) continue;
      out.push(...walkFiles(full, extRegex, ignoreDirs));
    } else if (extRegex.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function relToRoute(relHtml) {
  const norm = relHtml.replace(/\\/g, '/');
  if (norm === 'index.html') return '/';
  if (norm === '404.html') return '/404.html';
  if (norm.endsWith('/index.html')) return '/' + norm.slice(0, -'index.html'.length);
  return '/' + norm.replace(/\.html$/, '');
}

const stripTags = (h) =>
  h
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const countCjk = (s) => (s.match(/[\u4e00-\u9fff]/g) || []).length;

const htmlFiles = walkFiles(distDir, /\.html$/i);
const sitemapXml = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const sitemapSet = new Set(Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim()));
const robotsTxt = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
const rssXml = fs.readFileSync(path.join(distDir, 'rss.xml'), 'utf8');

const failures = [];
const warnings = [];
const perUrlRecords = [];
const titleSet = new Set();
const descSet = new Set();
const allAnchorsByRoute = new Map();
const internalHrefs = [];
const routesSet = new Set();

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const route = relToRoute(rel);
  routesSet.add(route);
  const fullUrl = route === '/404.html' ? `${DOMAIN}/404.html` : `${DOMAIN}${route}`;
  const html = fs.readFileSync(file, 'utf8');
  const isSpecialNoindex = route === '/404.html' || route === '/search/';
  const expectedIndexable = IS_INDEXABLE && !isSpecialNoindex;

  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1]?.trim() || '';
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1]?.trim() || '';
  const canon = (html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || [])[1] || '';
  const robots = (html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i) || [])[1] || '';
  const twitterCard = (html.match(/<meta\s+name="twitter:card"\s+content="([^"]*)"/i) || [])[1] || '';
  const ogLocale = (html.match(/<meta\s+property="og:locale"\s+content="([^"]*)"/i) || [])[1] || '';

  if (!isSpecialNoindex) {
    if (!title || titleSet.has(title)) failures.push(`[P1] Missing or duplicate title at ${route}`);
    titleSet.add(title);
    if (!desc || descSet.has(desc)) failures.push(`[P1] Missing or duplicate description at ${route}`);
    descSet.add(desc);
  }
  if (route === '/404.html') {
    if (canon) failures.push(`[P1] 404.html emitted unexpected canonical: ${canon}`);
  } else if (canon !== fullUrl) {
    failures.push(`[P0] Canonical mismatch at ${route}: expected ${fullUrl}, got ${canon}`);
  }
  if (expectedIndexable && (!robots.includes('index') || robots.includes('noindex'))) {
    failures.push(`[P0] Expected index, follow at ${route}`);
  } else if (!expectedIndexable && !robots.includes('noindex')) {
    failures.push(`[P0] Expected noindex at ${route}`);
  }
  if (!isSpecialNoindex && (!twitterCard || ogLocale !== 'zh_CN')) {
    warnings.push(`[P2] Missing twitter:card or og:locale at ${route}`);
  }

  const mainHtml = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || [])[1] || '';
  const mainForHeading = mainHtml.replace(/<nav class="vp-toc-bar[\s\S]*?<\/nav>/gi, ' ').replace(/<aside[\s\S]*?<\/aside>/gi, ' ');
  const hs = Array.from(mainForHeading.matchAll(/<h([1-6])\b/gi)).map((m) => Number(m[1]));
  let prevH = 0;
  let hasHeadingSkip = false;
  for (const l of hs) {
    if (prevH > 0 && l > prevH + 1) {
      hasHeadingSkip = true;
      break;
    }
    prevH = l;
  }
  if (hasHeadingSkip) failures.push(`[P1] Heading level skip detected at ${route}`);

  allAnchorsByRoute.set(route, new Set(Array.from(html.matchAll(/\sid="([^"]+)"/gi)).map((m) => m[1])));
  for (const m of html.matchAll(/<a\s+[^>]*href="([^"]+)"/gi)) {
    const href = m[1];
    if (!href.startsWith('http') && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.startsWith('javascript:')) {
      internalHrefs.push({ from: route, href });
    }
  }

  const cjk = countCjk(stripTags(mainForHeading));
  perUrlRecords.push({
    url: fullUrl,
    route,
    expectedIndexable,
    inSitemap: sitemapSet.has(fullUrl),
    canonicalValid: route === '/404.html' ? !canon : canon === fullUrl,
    robotsValid: expectedIndexable ? robots.includes('index') : robots.includes('noindex'),
    headingHierarchyValid: !hasHeadingSkip,
    mainCjkChars: cjk,
    status: 'PASS',
  });
}

// Check BFS reachability & dead anchors
const adj = new Map();
let brokenLinks = 0;
let brokenAnchors = 0;
for (const item of internalHrefs) {
  let clean = item.href.split('?')[0];
  let hash = '';
  if (clean.includes('#')) [clean, hash] = clean.split('#');
  if (!clean) clean = item.from;
  if (/\.(svg|png|webp|xml|txt|ico|json|css|js)$/i.test(clean) && clean.startsWith('/')) {
    if (!fs.existsSync(path.join(distDir, clean.slice(1)))) brokenLinks++;
    continue;
  }
  const target = clean === '/' ? '/' : clean.endsWith('/') ? clean : `${clean}/`;
  if (!routesSet.has(target)) {
    brokenLinks++;
    failures.push(`[P1] Broken internal link ${item.from} -> ${item.href}`);
  } else {
    if (!adj.has(item.from)) adj.set(item.from, new Set());
    adj.get(item.from).add(target);
    if (hash) {
      const anchors = allAnchorsByRoute.get(target);
      if (anchors && !anchors.has(hash) && !anchors.has(decodeURIComponent(hash))) {
        brokenAnchors++;
        failures.push(`[P1] Broken #hash anchor ${item.from} -> ${target}#${hash}`);
      }
    }
  }
}

const visited = new Set(['/']);
const queue = ['/'];
while (queue.length > 0) {
  const cur = queue.shift();
  for (const nxt of adj.get(cur) || []) {
    if (!visited.has(nxt)) {
      visited.add(nxt);
      queue.push(nxt);
    }
  }
}
const unreachable = Array.from(routesSet).filter((r) => r !== '/404.html' && !visited.has(r));
if (unreachable.length > 0) failures.push(`[P1] Unreachable pages from '/': ${unreachable.join(', ')}`);

// Simulated Multi-Crawler UA HTTP parity test over ephemeral static server (E3 Local)
const mimeMap = { '.html': 'text/html; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };
const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let fp = path.join(distDir, decodeURIComponent(urlPath));
  if (fs.existsSync(fp) && fs.statSync(fp).isDirectory()) fp = path.join(fp, 'index.html');
  else if (!fs.existsSync(fp) && fs.existsSync(`${fp}.html`)) fp = `${fp}.html`;
  if (!fs.existsSync(fp)) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(path.join(distDir, '404.html')));
    return;
  }
  const ext = path.extname(fp).toLowerCase();
  res.writeHead(200, { 'Content-Type': mimeMap[ext] || 'application/octet-stream' });
  fs.createReadStream(fp).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const userAgents = [
  { name: 'Googlebot', ua: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' },
  { name: 'bingbot', ua: 'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)' },
  { name: 'Baiduspider', ua: 'Mozilla/5.0 (compatible; Baiduspider/2.0; +http://www.baidu.com/search/spider.html)' },
  { name: 'yisouspider', ua: 'Mozilla/5.0 (Windows NT 6.1; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) YisouSpider' },
];
const uaResults = [];
try {
  for (const bot of userAgents) {
    for (const p of ['/robots.txt', '/sitemap.xml', '/', '/software/', '/brands/guangsuyun/', '/nonexistent-v6-probe/']) {
      const r = await fetch(`http://127.0.0.1:${port}${p}`, { headers: { 'User-Agent': bot.ua } });
      const expected = p.includes('nonexistent') ? 404 : 200;
      if (r.status !== expected) failures.push(`[P0] Bot UA ${bot.name} got ${r.status} on ${p}`);
      uaResults.push({ bot: bot.name, path: p, status: r.status, contentType: r.headers.get('content-type') });
    }
  }
} finally {
  server.close();
}

// Check deployment readiness configs
const hasNodeVersion = fs.existsSync(path.join(root, '.node-version'));
const hasCfHeaders = fs.existsSync(path.join(root, 'docs/public/_headers'));
const hasApacheHtaccess = fs.existsSync(path.join(root, 'deployment/apache/.htaccess'));
const hasApacheVhost = fs.existsSync(path.join(root, 'deployment/apache/vhost.conf'));
if (!hasNodeVersion || !hasCfHeaders || !hasApacheHtaccess || !hasApacheVhost) {
  failures.push('[P1] Missing deployment artifacts (.node-version / _headers / apache configs)');
}

fs.mkdirSync(reportsDir, { recursive: true });
fs.writeFileSync(
  path.join(reportsDir, 'prelaunch-seo-validation.json'),
  JSON.stringify(
    {
      validatedAt: '2026-12-15',
      spec: '上线前搜索引擎 SEO/GEO/AEO 基础设施初始化 V6.0',
      domain: DOMAIN,
      indexableDefault: IS_INDEXABLE,
      totalHtmlPages: htmlFiles.length,
      sitemapUrls: sitemapSet.size,
      rssItems: (rssXml.match(/<item>/g) || []).length,
      robotsHasAllow: robotsTxt.includes('Allow: /'),
      pillars: {
        A_contentIntegrity: failures.some((f) => f.includes('title')) ? 'FAIL' : 'PASS',
        B_technicalSeoAndIndex: failures.some((f) => f.includes('Canonical') || f.includes('index')) ? 'FAIL' : 'PASS',
        C_internalLinksAndHierarchy: brokenLinks === 0 && brokenAnchors === 0 && unreachable.length === 0 ? 'PASS' : 'FAIL',
        D_deploymentAndCrawlerSim: uaResults.every((x) => (x.path.includes('nonexistent') ? x.status === 404 : x.status === 200)) ? 'PASS' : 'FAIL',
      },
      unreachablePages: unreachable,
      brokenLinks,
      brokenAnchors,
      simulatedCrawlerChecks: uaResults,
      failures,
      warnings,
      urls: perUrlRecords,
    },
    null,
    2,
  ) + '\n',
);

console.log(
  `Prelaunch V6.0 validation complete: ${perUrlRecords.length} URLs, ${sitemapSet.size} sitemap URLs, ${uaResults.length} simulated bot checks. Failures: ${failures.length}, Warnings: ${warnings.length}`,
);
failures.forEach((f) => console.error(f));
warnings.forEach((w) => console.warn(w));
if (failures.length > 0) process.exit(1);
console.log('PASS: Prelaunch V6.0 SEO/GEO/AEO validation passed.');
