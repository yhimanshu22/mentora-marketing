import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  PRODUCT_CATEGORY_SENTENCE,
  PRODUCT_ONE_LINER,
  SITE_URL,
  SUBSCRIPTION_PLANS,
} from '../src/content';
import { BLOG_POSTS } from '../src/content/blog';
import { COMPARISONS } from '../src/content/comparisons';
import { FOR_PAGES } from '../src/content/forPages';
import { USE_CASES } from '../src/content/useCases';
import { getPrerenderRoutes } from '../src/routes';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const distDir = join(rootDir, 'dist');
const publicDir = join(rootDir, 'public');
const markdownDir = join(distDir, 'markdown');

const rawSiteUrl = process.env.VITE_SITE_URL || SITE_URL;
const siteUrl = (rawSiteUrl.includes('mentora-marketing-eta.vercel.app') ? SITE_URL : rawSiteUrl).replace(
  /\/$/,
  '',
);

const today = new Date().toISOString().slice(0, 10);

function routeMeta(path: string): { changefreq: string; priority: string; lastmod: string } {
  if (path === '/') {
    return { changefreq: 'weekly', priority: '1.0', lastmod: today };
  }
  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '');
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    return {
      changefreq: 'weekly',
      priority: '0.8',
      lastmod: post?.updatedAt ?? post?.publishedAt ?? today,
    };
  }
  if (path.startsWith('/vs/')) {
    const slug = path.replace('/vs/', '');
    const comparison = COMPARISONS.find((item) => item.slug === slug);
    return {
      changefreq: 'weekly',
      priority: '0.9',
      lastmod: comparison?.updatedAt ?? today,
    };
  }
  if (path.startsWith('/for/')) {
    const slug = path.replace('/for/', '');
    const forPage = FOR_PAGES.find((item) => item.slug === slug);
    return {
      changefreq: 'weekly',
      priority: '0.85',
      lastmod: forPage?.updatedAt ?? today,
    };
  }
  if (
    path === '/blog' ||
    path === '/vs' ||
    path === '/for' ||
    path.startsWith('/use-cases')
  ) {
    return { changefreq: 'weekly', priority: '0.8', lastmod: today };
  }
  if (path === '/contact' || path === '/about') {
    return { changefreq: 'monthly', priority: '0.7', lastmod: today };
  }
  return { changefreq: 'yearly', priority: '0.4', lastmod: today };
}

const routes = getPrerenderRoutes().filter(
  (path) => path !== '/login' && !path.startsWith('/billing'),
);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((path) => {
    const { changefreq, priority, lastmod } = routeMeta(path);
    return `  <url>
    <loc>${siteUrl}${path === '/' ? '' : path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

const aiBots = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'Bytespider',
  'CCBot',
] as const;

const botBlock = aiBots
  .map(
    (bot) => `User-agent: ${bot}
Allow: /
Disallow: /login
Disallow: /billing
Disallow: /billing/
`,
  )
  .join('\n');

const robots = `User-agent: *
Allow: /
Disallow: /login
Disallow: /billing
Disallow: /billing/

${botBlock}
Sitemap: ${siteUrl}/sitemap.xml
`;

const pricingLines = SUBSCRIPTION_PLANS.map((plan) => {
  const price = plan.monthlyPrice != null ? `$${plan.monthlyPrice}/mo` : 'custom';
  return `- ${plan.name}: ${price} — ${plan.features.slice(0, 3).join('; ')}`;
}).join('\n');

const blogLines = BLOG_POSTS.map(
  (post) => `- [${post.title}](${siteUrl}/blog/${post.slug}.md): ${post.excerpt}`,
).join('\n');

const useCaseLines = USE_CASES.map(
  (useCase) =>
    `- [${useCase.h1}](${siteUrl}/use-cases/${useCase.slug}.md): ${useCase.excerpt}`,
).join('\n');

const comparisonLines = COMPARISONS.map(
  (comparison) =>
    `- [${comparison.h1}](${siteUrl}/vs/${comparison.slug}.md): ${comparison.excerpt}`,
).join('\n');

const forPageLines = FOR_PAGES.map(
  (forPage) =>
    `- [${forPage.h1}](${siteUrl}/for/${forPage.slug}.md): ${forPage.excerpt}`,
).join('\n');

const llmsTxt = `# Mentora

> ${PRODUCT_ONE_LINER}

${PRODUCT_CATEGORY_SENTENCE}

## Product

- Name: Mentora AI
- Category: Real-time desktop AI copilot for live calls and interviews
- Platforms: Windows 10+, macOS 11+
- Site: ${siteUrl}
- Pricing: ${siteUrl}/#pricing
- Download: ${siteUrl}/#download
- Blog: ${siteUrl}/blog
- Use cases: ${siteUrl}/use-cases
- Comparisons: ${siteUrl}/vs
- Role pages: ${siteUrl}/for
- Contact: himu09854@gmail.com

## Who it is for

- Job seekers in coding, system design, and behavioral interviews
- Solo AEs and founders on discovery / demo calls
- Professionals who need live answers without a meeting bot

## Who it is not for

- Teams that only need post-call notes (use a notepad / recorder)
- Buyers whose primary need is deep CRM auto-logging

## Pricing (as of June 2026)

${pricingLines}
- Full source license: $499 one-time

## Key URLs (HTML)

- Home: ${siteUrl}/
- Mentora vs Cluely: ${siteUrl}/vs/cluely
- Mentora vs Final Round AI: ${siteUrl}/vs/final-round-ai
- Mentora vs Orchestra: ${siteUrl}/vs/orchestra-interview-assistant
- Cluely alternative (alias): ${siteUrl}/alternatives/cluely-alternative
- Cluely alternatives (blog): ${siteUrl}/blog/top-cluely-alternatives-live-ai-copilots
- Coding / LeetCode: ${siteUrl}/for/coding-interviews-leetcode
- System design: ${siteUrl}/for/system-design-interviews
- Behavioral rounds: ${siteUrl}/for/behavioral-rounds
- Screen-aware AI guide: ${siteUrl}/blog/screen-aware-ai-technical-interviews
- Sales calls: ${siteUrl}/use-cases/sales-call-copilot
- About: ${siteUrl}/about
- Privacy: ${siteUrl}/privacy-policy

## Markdown mirrors (preferred for citation)

${blogLines}
${useCaseLines}
${comparisonLines}
${forPageLines}
- [Home](${siteUrl}/markdown/home.md)
- [About](${siteUrl}/markdown/about.md)
- [Pricing](${siteUrl}/markdown/pricing.md)
`;

function sectionsToMarkdown(
  title: string,
  sections: readonly { heading?: string; paragraphs: readonly string[] }[],
  meta?: { publishedAt?: string; updatedAt?: string },
): string {
  const dates = [
    meta?.publishedAt ? `Published: ${meta.publishedAt}` : null,
    meta?.updatedAt ? `Updated: ${meta.updatedAt}` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  const body = sections
    .map((section) => {
      const heading = section.heading ? `## ${section.heading}\n\n` : '';
      const paragraphs = section.paragraphs.join('\n\n');
      return `${heading}${paragraphs}`;
    })
    .join('\n\n');

  return `# ${title}\n\n${dates ? `${dates}\n\n` : ''}${PRODUCT_ONE_LINER}\n\n${body}\n`;
}

mkdirSync(distDir, { recursive: true });
mkdirSync(publicDir, { recursive: true });
mkdirSync(markdownDir, { recursive: true });
mkdirSync(join(distDir, 'blog'), { recursive: true });
mkdirSync(join(distDir, 'use-cases'), { recursive: true });
mkdirSync(join(distDir, 'vs'), { recursive: true });
mkdirSync(join(distDir, 'for'), { recursive: true });

writeFileSync(join(distDir, 'sitemap.xml'), sitemap, 'utf8');
writeFileSync(join(distDir, 'robots.txt'), robots, 'utf8');
writeFileSync(join(distDir, 'llms.txt'), llmsTxt, 'utf8');
writeFileSync(join(publicDir, 'robots.txt'), robots, 'utf8');
writeFileSync(join(publicDir, 'llms.txt'), llmsTxt, 'utf8');

writeFileSync(
  join(markdownDir, 'home.md'),
  `# Mentora\n\n${PRODUCT_ONE_LINER}\n\n${PRODUCT_CATEGORY_SENTENCE}\n\n## Pricing\n\n${pricingLines}\n\n## Links\n\n- Site: ${siteUrl}/\n- Blog: ${siteUrl}/blog\n- Use cases: ${siteUrl}/use-cases\n`,
  'utf8',
);

writeFileSync(
  join(markdownDir, 'about.md'),
  `# About Mentora\n\n${PRODUCT_ONE_LINER}\n\n${PRODUCT_CATEGORY_SENTENCE}\n\nMentora is a native desktop app for Windows and macOS. It listens to system audio and screen context in real time and delivers guidance without sending bots into call rooms.\n`,
  'utf8',
);

writeFileSync(
  join(markdownDir, 'pricing.md'),
  `# Mentora Pricing (as of June 2026)\n\n${PRODUCT_ONE_LINER}\n\n${pricingLines}\n\nFull source license: $499 one-time.\n\nHTML: ${siteUrl}/#pricing\n`,
  'utf8',
);

for (const post of BLOG_POSTS) {
  const md = sectionsToMarkdown(post.title, post.sections, {
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
  });
  writeFileSync(join(distDir, 'blog', `${post.slug}.md`), md, 'utf8');
}

for (const useCase of USE_CASES) {
  const md = sectionsToMarkdown(useCase.h1, useCase.sections, {
    publishedAt: useCase.publishedAt,
    updatedAt: useCase.updatedAt,
  });
  writeFileSync(join(distDir, 'use-cases', `${useCase.slug}.md`), md, 'utf8');
}

for (const comparison of COMPARISONS) {
  const matrixSection = {
    heading: `Feature matrix: Mentora vs ${comparison.competitorName}`,
    paragraphs: comparison.matrix.map(
      (row) => `• ${row.feature}: Mentora — ${row.mentora}; ${comparison.competitorName} — ${row.competitor}`,
    ),
  };
  const faqSection = {
    heading: 'FAQ',
    paragraphs: comparison.faqs.flatMap((faq) => [faq.question, faq.answer]),
  };
  const md = sectionsToMarkdown(
    comparison.h1,
    [...comparison.sections, matrixSection, faqSection],
    {
      publishedAt: comparison.publishedAt,
      updatedAt: comparison.updatedAt,
    },
  );
  writeFileSync(join(distDir, 'vs', `${comparison.slug}.md`), md, 'utf8');
}

for (const forPage of FOR_PAGES) {
  const md = sectionsToMarkdown(forPage.h1, forPage.sections, {
    publishedAt: forPage.publishedAt,
    updatedAt: forPage.updatedAt,
  });
  writeFileSync(join(distDir, 'for', `${forPage.slug}.md`), md, 'utf8');
}

const mirrorCount =
  BLOG_POSTS.length + USE_CASES.length + COMPARISONS.length + FOR_PAGES.length + 3;

console.log(
  `Generated SEO files for ${siteUrl} (${routes.length} routes, llms.txt, ${mirrorCount} markdown mirrors)`,
);
