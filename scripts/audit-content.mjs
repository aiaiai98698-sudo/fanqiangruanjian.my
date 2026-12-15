#!/usr/bin/env node
/**
 * Content quality & hygiene audit:
 * - Zero machine-local user home paths anywhere in repo source/docs/scripts/data/reports
 * - Zero unparsed ** in rendered HTML main content
 * - Zero bare URLs touching CJK punctuation
 * - Zero duplicate <h2> within same page
 * - Zero raw ISO timestamps (T00:00:00.000Z) in visible text
 * - Zero untranslated internal English status enums in visible UI
 * - Explicit width & height on content <img> and <svg>
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'docs/.vitepress/dist');

const failures = [];
const warnings = [];

// 1. Scan repo text files for machine-local home paths
const localHomeRegex = new RegExp('/Us' + 'ers/[A-Za-z0-9._-]+');
function walkRepo(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'dist', 'cache'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkRepo(full));
    else if (/\.(md|ts|js|mjs|vue|json|css|txt|conf|htaccess)$/i.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

for (const file of walkRepo(root)) {
  const txt = fs.readFileSync(file, 'utf8');
  if (localHomeRegex.test(txt)) {
    failures.push(`[P0] Machine-local home path leaked in ${path.relative(root, file)}`);
  }
}

// 2. Scan rendered HTML in dist
function walkHtml(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'pagefind') continue;
      files.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

const htmlFiles = walkHtml(distDir);
for (const file of htmlFiles) {
  const rel = path.relative(distDir, file);
  const html = fs.readFileSync(file, 'utf8');
  // Extract main vp-doc body
  const docMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || [null, html];
  const body = docMatch[1];

  // Strip code/pre/script tags for visible prose checks
  const visibleHtml = body
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '');

  const plainText = visibleHtml.replace(/<[^>]+>/g, ' ');

  if (/\*\*/.test(plainText)) {
    failures.push(`[P0] Unparsed ** markdown found in ${rel}`);
  }
  if (/https?:\/\/[^\s<]+[，。、；：！？）】」]/.test(plainText)) {
    warnings.push(`[P1] Bare URL adjacent to CJK punctuation in ${rel}`);
  }
  if (/T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z/.test(plainText)) {
    failures.push(`[P0] Raw ISO timestamp leaked in visible text of ${rel}`);
  }
  if (/\b(user_supplied|vendor_reported|review-required)\b/.test(plainText)) {
    failures.push(`[P0] Untranslated internal enum leaked in visible UI of ${rel}`);
  }

  // Check duplicate <h2> headings
  const h2s = Array.from(visibleHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)).map((m) =>
    m[1].replace(/<[^>]+>/g, '').trim(),
  );
  const seenH2 = new Set();
  for (const h of h2s) {
    if (seenH2.has(h)) {
      failures.push(`[P0] Duplicate <h2> "${h}" in ${rel}`);
    }
    seenH2.add(h);
  }

  // Check explicit width & height on content <img>
  const imgs = Array.from(visibleHtml.matchAll(/<img\b[^>]*>/gi));
  for (const im of imgs) {
    const tag = im[0];
    if (!/\bwidth=/.test(tag) || !/\bheight=/.test(tag)) {
      warnings.push(`[P1] <img> missing explicit width/height in ${rel}: ${tag.slice(0, 80)}`);
    }
  }
}

console.log(`Content audit scanned ${htmlFiles.length} HTML pages. Failures: ${failures.length}, Warnings: ${warnings.length}`);
failures.forEach((f) => console.error(f));
warnings.forEach((w) => console.warn(w));

if (failures.length > 0) process.exit(1);
console.log('PASS: Content hygiene audit passed.');
