#!/usr/bin/env node
/**
 * IndexNow submission helper (defaults strictly to --dry-run).
 * Supports incremental URL files (--file=changed.txt) or comma list (--urls=/a/,/b/),
 * deduplicates and validates canonical host ownership, and batches <= 10,000 URLs/request.
 * Never sends external requests unless --submit and INDEXNOW_KEY are explicitly provided.
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'fanqiangruanjian.my';
const DOMAIN = `https://${HOST}`;
const isDryRun = !process.argv.includes('--submit');
const sitemapPath = path.join(process.cwd(), 'docs/.vitepress/dist/sitemap.xml');

function getArgValue(prefix) {
  const found = process.argv.find((a) => a.startsWith(prefix));
  return found ? found.slice(prefix.length) : '';
}

let candidateUrls = [];
const fileArg = getArgValue('--file=');
const urlsArg = getArgValue('--urls=');

if (fileArg) {
  if (!fs.existsSync(fileArg)) {
    console.error(`URL list file not found: ${fileArg}`);
    process.exit(1);
  }
  candidateUrls = fs
    .readFileSync(fileArg, 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
} else if (urlsArg) {
  candidateUrls = urlsArg
    .split(',')
    .map((u) => u.trim())
    .filter(Boolean)
    .map((u) => (u.startsWith('http') ? u : `${DOMAIN}${u.startsWith('/') ? u : `/${u}`}`));
} else {
  if (!fs.existsSync(sitemapPath)) {
    console.error('sitemap.xml not found. Run npm run build first.');
    process.exit(1);
  }
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  candidateUrls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());
}

const locs = Array.from(
  new Set(
    candidateUrls.filter(
      (u) => u.startsWith(`${DOMAIN}/`) && !u.includes('/404') && !u.includes('/search/'),
    ),
  ),
);

if (isDryRun) {
  console.log(`[DRY-RUN] IndexNow payload prepared: ${locs.length} canonical URLs.`);
  console.log('[DRY-RUN] Sample URLs:', locs.slice(0, 5));
  console.log('[DRY-RUN] No external HTTP requests sent.');
  process.exit(0);
}

const apiKey = process.env.INDEXNOW_KEY;
if (!apiKey) {
  console.error('INDEXNOW_KEY environment variable is required for --submit mode.');
  process.exit(1);
}

const BATCH_SIZE = 10000;
for (let i = 0; i < locs.length; i += BATCH_SIZE) {
  const batch = locs.slice(i, i + BATCH_SIZE);
  const payload = {
    host: HOST,
    key: apiKey,
    keyLocation: `${DOMAIN}/${apiKey}.txt`,
    urlList: batch,
  };
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow batch ${Math.floor(i / BATCH_SIZE) + 1} (${batch.length} URLs) status:`, res.status);
  if (!res.ok) process.exitCode = 1;
}
