import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import React from 'react';
import { renderToString } from 'react-dom/server';
import { StrictMode } from 'react';
import { StaticRouter } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';

import { AuthProvider } from '../src/auth/AuthContext';
import { AppRoutes } from '../src/AppRoutes';
import { FOOTER_LEGAL_LINKS } from '../src/content';
import { getBlogPost } from '../src/content/blog';
import { getComparison } from '../src/content/comparisons';
import { getForPage } from '../src/content/forPages';
import { getUseCase } from '../src/content/useCases';
import { getPrerenderRoutes } from '../src/routes';
import { getGoogleClientId } from '../src/lib/google';
import {
  DEFAULT_OG_IMAGE,
  PAGE_SEO,
  SITE_NAME_FULL,
  absoluteUrl,
  blogListingJsonLd,
  blogPostJsonLd,
  comparisonJsonLd,
  faqJsonLd,
  forPageJsonLd,
  formatTitle,
  getBlogPostSeo,
  getComparisonSeo,
  getForPageSeo,
  getUseCaseSeo,
  homeJsonLd,
  infoPageJsonLd,
  useCaseJsonLd,
  type PageSeo,
} from '../src/seo';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');
const distDir = join(projectRoot, 'dist');

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSeoForPath(path: string): {
  page: PageSeo;
  jsonLd: Record<string, unknown>[];
} {
  if (path === '/') {
    return { page: PAGE_SEO.home, jsonLd: [homeJsonLd(), faqJsonLd()] };
  }

  if (path === '/blog') {
    return { page: PAGE_SEO.blog, jsonLd: [blogListingJsonLd()] };
  }

  if (path === '/login') {
    return { page: PAGE_SEO.login, jsonLd: [] };
  }

  if (path === '/billing') {
    return { page: PAGE_SEO.billing, jsonLd: [] };
  }

  if (path === '/billing/success') {
    return { page: PAGE_SEO.billingSuccess, jsonLd: [] };
  }

  const blogMatch = path.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    const post = getBlogPost(blogMatch[1]);
    if (!post) {
      throw new Error(`Unknown blog slug in route: ${path}`);
    }
    const page = getBlogPostSeo(post);
    return { page, jsonLd: [blogPostJsonLd(post)] };
  }

  if (path === '/use-cases') {
    return {
      page: {
        title: 'Mentora Use Cases — Coding Interviews, Sales Calls, System Design',
        description:
          'Narrow Mentora use cases: coding interview copilot, bot-free sales call assistant, and system design interview AI with screen-share privacy.',
        path: '/use-cases',
        keywords:
          'Mentora use cases, coding interview copilot, sales call AI, system design interview assistant',
      },
      jsonLd: [],
    };
  }

  const useCaseMatch = path.match(/^\/use-cases\/([^/]+)$/);
  if (useCaseMatch) {
    const slug = useCaseMatch[1];
    if (!getUseCase(slug)) {
      throw new Error(`Unknown use-case slug in route: ${path}`);
    }
    const page = getUseCaseSeo(slug);
    const jsonLd = useCaseJsonLd(slug);
    if (!page) {
      throw new Error(`Missing SEO for use-case: ${path}`);
    }
    return { page, jsonLd: jsonLd ? [jsonLd] : [] };
  }

  if (path === '/vs') {
    return {
      page: {
        title: 'Mentora vs Alternatives — Cluely, Final Round AI & More',
        description:
          'Side-by-side Mentora comparisons: Cluely, Final Round AI, and Orchestra Interview Assistant — stealth, latency, pricing, and OS support.',
        path: '/vs',
        keywords:
          'Mentora vs Cluely, Mentora vs Final Round AI, Cluely alternative, interview copilot comparison',
      },
      jsonLd: [],
    };
  }

  const vsMatch = path.match(/^\/vs\/([^/]+)$/);
  if (vsMatch) {
    const slug = vsMatch[1];
    if (!getComparison(slug)) {
      throw new Error(`Unknown comparison slug in route: ${path}`);
    }
    const page = getComparisonSeo(slug);
    const jsonLd = comparisonJsonLd(slug);
    if (!page) {
      throw new Error(`Missing SEO for comparison: ${path}`);
    }
    return { page, jsonLd: jsonLd ? [jsonLd] : [] };
  }

  if (path === '/for') {
    return {
      page: {
        title: 'Mentora for Coding, System Design & Behavioral Interviews',
        description:
          'Role-specific Mentora pages: coding/LeetCode interviews, system design rounds, and behavioral interviews with stealth desktop AI.',
        path: '/for',
        keywords:
          'AI for coding interviews, AI for system design interviews, AI for behavioral interviews, Mentora for interviews',
      },
      jsonLd: [],
    };
  }

  const forMatch = path.match(/^\/for\/([^/]+)$/);
  if (forMatch) {
    const slug = forMatch[1];
    if (!getForPage(slug)) {
      throw new Error(`Unknown for-page slug in route: ${path}`);
    }
    const page = getForPageSeo(slug);
    const jsonLd = forPageJsonLd(slug);
    if (!page) {
      throw new Error(`Missing SEO for for-page: ${path}`);
    }
    return { page, jsonLd: jsonLd ? [jsonLd] : [] };
  }

  const infoLink = FOOTER_LEGAL_LINKS.find((link) => link.to === path);
  if (infoLink) {
    const page = PAGE_SEO[infoLink.pageId];
    return { page, jsonLd: [infoPageJsonLd(page)] };
  }

  throw new Error(`No SEO config for route: ${path}`);
}

function upsertTag(html: string, pattern: RegExp, replacement: string): string {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n  </head>`);
}

function injectHead(html: string, page: PageSeo, jsonLd: Record<string, unknown>[]): string {
  const title = escapeHtml(formatTitle(page.title));
  const description = escapeHtml(page.description);
  const canonical = escapeHtml(absoluteUrl(page.path));
  const image = escapeHtml(absoluteUrl(DEFAULT_OG_IMAGE));
  const robots = page.noindex ? 'noindex, nofollow' : 'index, follow';

  let output = html;
  output = upsertTag(output, /<title>.*?<\/title>/, `<title>${title}</title>`);
  output = upsertTag(
    output,
    /<meta\s+name="description"[\s\S]*?\/?>/i,
    `<meta name="description" content="${description}" />`,
  );
  output = upsertTag(
    output,
    /<meta\s+name="robots"[\s\S]*?\/?>/i,
    `<meta name="robots" content="${robots}" />`,
  );

  if (page.keywords) {
    output = upsertTag(
      output,
      /<meta\s+name="keywords"[\s\S]*?\/?>/i,
      `<meta name="keywords" content="${escapeHtml(page.keywords)}" />`,
    );
  }

  const ogType = page.ogType ?? 'website';
  const ogTags = [
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="${SITE_NAME_FULL}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<link rel="canonical" href="${canonical}" />`,
  ];

  for (const tag of ogTags) {
    const attrMatch = tag.match(/(?:name|property|rel)="([^"]+)"/);
    const attr = attrMatch?.[1];
    if (!attr) continue;

    const pattern =
      tag.includes('rel="canonical"')
        ? /<link rel="canonical" href="[^"]*"\s*\/?>/
        : tag.includes('property=')
          ? new RegExp(`<meta property="${attr}" content="[^"]*"\\s*/?>`)
          : new RegExp(`<meta name="${attr}" content="[^"]*"\\s*/?>`);

    output = upsertTag(output, pattern, tag);
  }

  const jsonLdScripts = jsonLd
    .map(
      (schema) =>
        `<script type="application/ld+json">${JSON.stringify(schema)}</script>`,
    )
    .join('\n    ');

  output = output.replace('</head>', `    ${jsonLdScripts}\n  </head>`);
  return output;
}

function renderRoute(path: string): string {
  const googleClientId = getGoogleClientId();
  const routes = React.createElement(
    StaticRouter,
    { location: path },
    React.createElement(AppRoutes),
  );
  const withAuth = React.createElement(AuthProvider, null, routes);
  const withGoogle = googleClientId
    ? React.createElement(GoogleOAuthProvider, { clientId: googleClientId }, withAuth)
    : withAuth;

  return renderToString(React.createElement(StrictMode, null, withGoogle));
}

function outputPath(route: string): string {
  if (route === '/') {
    return join(distDir, 'index.html');
  }
  return join(distDir, route.slice(1), 'index.html');
}

function prerenderRoute(template: string, path: string): void {
  const { page, jsonLd } = getSeoForPath(path);
  const bodyHtml = renderRoute(path);
  const html = injectHead(
    template.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`),
    page,
    jsonLd,
  );

  const filePath = outputPath(path);
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, html, 'utf8');
  console.log(`Prerendered ${path}`);
}

const template = readFileSync(join(distDir, 'index.html'), 'utf8');
const routes = getPrerenderRoutes();

for (const route of routes) {
  prerenderRoute(template, route);
}

console.log(`Prerendered ${routes.length} routes into ${distDir}`);
