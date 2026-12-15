#!/usr/bin/env node
/**
 * Real-browser Playwright E2E QA across all 10 viewports:
 * 320, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920
 * Serves docs/.vitepress/dist over an ephemeral TCP port (never conflicting with 4173).
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const distDir = path.join(process.cwd(), 'docs/.vitepress/dist');
const mimeMap = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = path.join(distDir, decodeURIComponent(urlPath));
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
    filePath = `${filePath}.html`;
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    const f404 = path.join(distDir, '404.html');
    res.end(fs.existsSync(f404) ? fs.readFileSync(f404) : '404 Not Found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': mimeMap[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}`;
console.log(`Ephemeral QA server listening at ${baseUrl}`);

const viewports = [320, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920];
const keyRoutes = [
  '/',
  '/software/',
  '/software/windows/',
  '/software/clash-verge-rev/',
  '/compatibility/',
  '/diagnostics/',
  '/brands/guangsuyun/',
  '/pricing/',
  '/benchmark/',
  '/ai/short-drama/',
  '/tools/',
];

const failures = [];
let browser;

try {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  let maxCls = 0;
  await page.addInitScript(() => {
    window.__clsValue = 0;
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__clsValue += entry.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    } catch {}
  });

  for (const route of keyRoutes) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });

    // Scroll lazy-loaded images into view so they actually decode & load
    const imgCount = await page.locator('img').count();
    for (let i = 0; i < imgCount; i++) {
      await page.locator('img').nth(i).scrollIntoViewIfNeeded();
    }
    await page.waitForTimeout(250);

    const metrics = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
      const imgs = Array.from(document.querySelectorAll('img')).map((img) => ({
        src: img.getAttribute('src'),
        complete: img.complete,
        naturalWidth: img.naturalWidth,
      }));
      const brokenImgs = imgs.filter((i) => !i.complete || i.naturalWidth === 0);
      return {
        overflow,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        brokenImgs,
        cls: Number((window.__clsValue || 0).toFixed(4)),
      };
    });
    if (metrics.cls > maxCls) maxCls = metrics.cls;
    if (metrics.cls > 0.1) {
      failures.push(`[P1] CLS exceeded 0.1 on ${route}: ${metrics.cls}`);
    }
    if (metrics.overflow) {
      failures.push(`[P0] Horizontal overflow on ${route} at 1280px (${metrics.scrollWidth} > ${metrics.clientWidth})`);
    }
    if (metrics.brokenImgs.length > 0) {
      failures.push(`[P0] Broken images on ${route}: ${JSON.stringify(metrics.brokenImgs)}`);
    }
  }

  // 2. Test all 10 viewports on core interactive routes
  const viewportRoutes = ['/', '/software/clash-verge-rev/', '/brands/guangsuyun/', '/diagnostics/', '/tools/'];
  for (const w of viewports) {
    await page.setViewportSize({ width: w, height: 800 });
    for (const route of viewportRoutes) {
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
      const check = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      if (check.overflow) {
        failures.push(`[P0] Horizontal overflow at ${w}px on ${route} (${check.scrollWidth} > ${check.clientWidth})`);
      }
    }
  }

  // 3. Test mobile drawer at 390px
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await page.click('.ss-mobile-menu-btn');
  const drawerVisible = await page.locator('.ss-mobile-drawer.is-open').isVisible();
  if (!drawerVisible) failures.push('[P0] Mobile navigation drawer failed to open at 390px');

  // 4. Test Pagefind zh-CN search across all 16 required terms at 1280px
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await page.click('.ss-search-btn');
  await page.waitForSelector('.ss-search-modal');

  const requiredQueries = [
    '翻墙软件', 'Clash', '小火箭', 'Shadowrocket', 'Clash Verge Rev',
    'Mihomo', 'Windows', 'Android', 'ARM64', 'TUN',
    '订阅失败', 'VPN', '机场推荐', '光速云', '99元年付', 'AI短剧',
  ];
  const zeroHitQueries = [];
  for (const q of requiredQueries) {
    await page.fill('.ss-search-modal input[type="search"]', q);
    await page.waitForSelector('.ss-search-item', { timeout: 5000 }).catch(() => null);
    const hitCount = await page.locator('.ss-search-item').count();
    if (hitCount === 0) zeroHitQueries.push(q);
  }
  await page.keyboard.press('Escape');
  if (zeroHitQueries.length > 0) {
    failures.push(`[P0] Pagefind returned 0 results for required queries: ${zeroHitQueries.join(', ')}`);
  }

  // 5. Test DiagnosticFlow interactive step transition
  await page.goto(`${baseUrl}/diagnostics/`, { waitUntil: 'networkidle' });
  await page.click('button:has-text("下一步")');
  await page.click('button:has-text("生成低风险排查清单")');
  if (!(await page.locator('button:has-text("复制检查清单")').isVisible())) {
    failures.push('[P0] DiagnosticFlow failed to reach Step 3');
  }

  // 6. Test CompatibilityMatrix & ConfigStructureCheck
  await page.goto(`${baseUrl}/compatibility/`, { waitUntil: 'networkidle' });
  await page.click('button:has-text("载入脱敏 Clash YAML 示例")');
  const formatText = await page.locator('text=识别格式：Clash / Mihomo YAML').isVisible();
  if (!formatText) failures.push('[P0] ConfigStructureCheck failed to detect Clash YAML sample');

  // 6b. Test EvidencePanel Lightbox & AffiliateCTA copy button on /brands/guangsuyun/
  await page.goto(`${baseUrl}/brands/guangsuyun/`, { waitUntil: 'networkidle' });
  const copyBtnVisible = await page.locator('.ss-copy-btn').first().isVisible();
  if (!copyBtnVisible) failures.push('[P0] AffiliateCTA copy promo button missing on /brands/guangsuyun/');
  await page.locator('.ss-zoom-btn').first().scrollIntoViewIfNeeded();
  await page.locator('.ss-zoom-btn').first().click();
  await page.waitForSelector('.ss-lightbox-overlay');
  await page.click('.ss-lightbox-overlay button:has-text("关闭放大")');
  if (await page.locator('.ss-lightbox-overlay').count()) {
    failures.push('[P0] EvidencePanel Lightbox failed to close');
  }

  // Assert 0 console/page errors BEFORE running intentional 404 probe
  if (consoleErrors.length > 0) {
    failures.push(`[P0] Browser console errors: ${consoleErrors.join(' | ')}`);
  }
  if (pageErrors.length > 0) {
    failures.push(`[P0] Uncaught page errors: ${pageErrors.join(' | ')}`);
  }

  // 7. Test true 404 HTTP status on separate page
  const page404 = await context.newPage();
  const resp404 = await page404.goto(`${baseUrl}/definitely-non-existent-page-xyz/`);
  if (resp404.status() !== 404) {
    failures.push(`[P0] Non-existent page did not return 404, got ${resp404.status()}`);
  }
  await page404.close();

  console.log(`Browser QA complete across ${viewports.length} viewports & ${requiredQueries.length} Pagefind queries (max CLS=${maxCls}). Failures: ${failures.length}`);
  failures.forEach((f) => console.error(f));
  if (failures.length > 0) process.exit(1);
  console.log('PASS: All 10-viewport Playwright & Pagefind E2E checks passed.');
} finally {
  if (browser) await browser.close();
  server.close();
}
