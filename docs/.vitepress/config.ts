import { defineConfig } from 'vitepress';
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://fanqiangruanjian.my';
const SITE_NAME = '翻墙软件';
const IS_INDEXABLE = process.env.INDEXABLE !== 'false';

function toCanonicalPath(relativePath: string): string {
  let p = '/' + relativePath.replace(/\\/g, '/');
  if (p.endsWith('/index.md')) p = p.slice(0, -'index.md'.length);
  else if (p.endsWith('.md')) p = p.slice(0, -'.md'.length) + '/';
  if (!p.startsWith('/')) p = '/' + p;
  return p === '//' ? '/' : p;
}

function extractFaqPairsFromMarkdown(mdText: string): Array<{ q: string; a: string }> {
  const faqSectionMatch = mdText.match(/^##\s+(?:\d+｜)?常见问题[^\n]*\n([\s\S]*)$/m);
  if (!faqSectionMatch) return [];
  const block = faqSectionMatch[1];
  const pairs: Array<{ q: string; a: string }> = [];
  const lines = block.split('\n');
  let currentQ = '';
  let currentA: string[] = [];

  for (const line of lines) {
    if (line.startsWith('### ')) {
      if (currentQ && currentA.length) {
        pairs.push({
          q: currentQ,
          a: currentA.join(' ').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim(),
        });
      }
      currentQ = line.replace(/^###\s+/, '').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').trim();
      currentA = [];
    } else if (line.startsWith('## ')) {
      break;
    } else if (currentQ && line.trim() && !line.trim().startsWith('<')) {
      currentA.push(line.trim());
    }
  }
  if (currentQ && currentA.length) {
    pairs.push({
      q: currentQ,
      a: currentA.join(' ').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim(),
    });
  }
  return pairs;
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: `:title｜${SITE_NAME}`,
  description:
    '翻墙软件提供Windows、macOS、Android、iOS等平台的代理软件与VPN知识，涵盖Clash Verge Rev、Shadowrocket、v2rayN等客户端指南、机场推荐、套餐价格及网络故障排查。',
  cleanUrls: true,
  appearance: false,
  lastUpdated: false,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/brand/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#186B5B' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/og/og-default.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/og/og-default.png` }],
    ...(process.env.SITE_VERIFY_GOOGLE ? [['meta', { name: 'google-site-verification', content: process.env.SITE_VERIFY_GOOGLE }]] : []),
    ...(process.env.SITE_VERIFY_BING ? [['meta', { name: 'msvalidate.01', content: process.env.SITE_VERIFY_BING }]] : []),
    ...(process.env.SITE_VERIFY_BAIDU ? [['meta', { name: 'baidu-site-verification', content: process.env.SITE_VERIFY_BAIDU }]] : []),
    ...(process.env.SITE_VERIFY_SHENMA ? [['meta', { name: 'shenma-site-verification', content: process.env.SITE_VERIFY_SHENMA }]] : []),
  ] as any,

  markdown: {
    config: (md) => {
      const defaultLinkOpen =
        md.renderer.rules.link_open ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));

      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const hrefIdx = tokens[idx].attrIndex('href');
        if (hrefIdx >= 0) {
          const href = tokens[idx].attrs![hrefIdx][1];
          if (/^https?:\/\//i.test(href) && !href.startsWith(SITE_URL)) {
            const isAffiliate =
              href.includes('gsyvipaff.com') ||
              href.includes('roxi123.us') ||
              href.includes('aff') ||
              href.includes('code=') ||
              href.includes('register');
            tokens[idx].attrSet('target', '_blank');
            tokens[idx].attrSet(
              'rel',
              isAffiliate ? 'nofollow sponsored noopener' : 'noopener noreferrer',
            );
          }
        }
        return defaultLinkOpen(tokens, idx, options, env, self);
      };
    },
  },

  transformPageData(pageData) {
    const canonicalPath = toCanonicalPath(pageData.relativePath);
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;
    const fm = pageData.frontmatter || {};
    const isNoindexPage =
      !IS_INDEXABLE ||
      canonicalPath === '/404/' ||
      canonicalPath === '/404.html' ||
      canonicalPath === '/search/' ||
      fm.noindex === true;

    const is404Page = canonicalPath === '/404/' || canonicalPath === '/404.html';
    pageData.frontmatter.head = pageData.frontmatter.head || [];
    if (!is404Page) {
      pageData.frontmatter.head.push(
        ['link', { rel: 'canonical', href: canonicalUrl }],
        ['meta', { property: 'og:url', content: canonicalUrl }],
      );
    }
    pageData.frontmatter.head.push(
      ['meta', { name: 'robots', content: isNoindexPage ? 'noindex, nofollow' : 'index, follow' }],
      ['meta', { property: 'og:title', content: pageData.title || SITE_NAME }],
      ['meta', { property: 'og:description', content: pageData.description || fm.description || '' }],
      ['meta', { name: 'twitter:title', content: pageData.title || SITE_NAME }],
      ['meta', { name: 'twitter:description', content: pageData.description || fm.description || '' }],
    );

    // Extract verbatim FAQ pairs from source markdown
    const mdFilePath = path.join(process.cwd(), 'docs', pageData.relativePath);
    let faqPairs: Array<{ q: string; a: string }> = [];
    if (fs.existsSync(mdFilePath)) {
      const rawMd = fs.readFileSync(mdFilePath, 'utf8');
      faqPairs = extractFaqPairsFromMarkdown(rawMd);
    }

    const schemaType = fm.schemaType || (canonicalPath === '/' ? 'WebPage' : 'Article');
    const dateModified = fm.dateModified ? String(fm.dateModified).slice(0, 10) : '2026-12-14';
    const datePublished = fm.datePublished ? String(fm.datePublished).slice(0, 10) : '2026-12-14';

    const graph: any[] = [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/brand/logo.svg`,
        sameAs: ['https://t.me/XXFF555333'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'zh-CN',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ];

    if (canonicalPath !== '/404/' && canonicalPath !== '/search/') {
      const mainEntity: any = {
        '@type': schemaType,
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageData.title || SITE_NAME,
        headline: pageData.title || SITE_NAME,
        description: pageData.description || fm.description || '',
        inLanguage: 'zh-CN',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        datePublished,
        dateModified,
      };
      if (schemaType === 'SoftwareApplication' && fm.softwareName) {
        mainEntity.applicationCategory = 'NetworkingApplication';
        mainEntity.operatingSystem = fm.operatingSystem || 'Windows, macOS, Android, iOS, Linux';
        mainEntity.name = fm.softwareName;
      }
      if (schemaType === 'Article' || schemaType === 'TechArticle') {
        mainEntity.author = { '@id': `${SITE_URL}/#organization` };
        mainEntity.publisher = { '@id': `${SITE_URL}/#organization` };
      }
      graph.push(mainEntity);

      if (canonicalPath !== '/') {
        const segmentLabels: Record<string, string> = {
          software: '软件大全', windows: 'Windows', macos: 'macOS', android: 'Android',
          ios: 'iOS / iPadOS', linux: 'Linux', openwrt: 'OpenWrt', download: '官方入口',
          releases: '版本档案', compatibility: '兼容查询', vpn: 'VPN指南',
          recommend: '机场推荐', brands: '机场品牌', guangsuyun: '光速云', ranking: '客观排行',
          pricing: '套餐价格', history: '历史价格', guides: '使用教程', diagnostics: '故障排查',
          network: '网络百科', benchmark: '观测实验室', evidence: '实测证据', tools: '对比与工具',
          compare: '横向比较', ai: 'AI工具', 'short-drama': 'AI短剧与漫剧', resources: '免费资源',
          offers: '优惠信息', intel: '风险情报', about: '关于我们', methodology: '研究方法',
          'editorial-policy': '编辑原则', disclosure: '商业推广说明', privacy: '隐私政策',
          terms: '服务条款', disclaimer: '免责声明', corrections: '内容纠错', changelog: '更新记录',
          contact: '联系方式', sitemap: '网站地图',
        };
        const segs = canonicalPath.split('/').filter(Boolean);
        const bcItems = [{ '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }];
        let acc = '';
        segs.forEach((seg, idx) => {
          acc += `/${seg}`;
          const isLast = idx === segs.length - 1;
          const label = isLast && fm.shortTitle ? fm.shortTitle : (segmentLabels[seg] || seg);
          bcItems.push({ '@type': 'ListItem', position: idx + 2, name: label, item: `${SITE_URL}${acc}/` });
        });
        graph.push({ '@type': 'BreadcrumbList', itemListElement: bcItems });
      }
    }

    if (faqPairs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqPairs.map((pair) => ({
          '@type': 'Question',
          name: pair.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: pair.a,
          },
        })),
      });
    }

    pageData.frontmatter.head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
    ]);
  },

  themeConfig: {
    siteTitle: SITE_NAME,
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    returnToTopLabel: '返回顶部',
  },
});
