# SEO changelog

## 2026-11-30

- Dedicated comparison landers: `/vs/cluely`, `/vs/final-round-ai`, `/vs/orchestra-interview-assistant` (matrix + pros/cons + FAQ; SoftwareApplication + FAQPage JSON-LD)
- Alias redirect: `/alternatives/cluely-alternative` → `/vs/cluely`
- Role niches: `/for/coding-interviews-leetcode`, `/for/system-design-interviews`, `/for/behavioral-rounds`
- Home title/H1/meta aligned to alternatives + “stealth desktop AI for live technical interviews”
- Blog: `/blog/screen-aware-ai-technical-interviews` for screenshot / undetected screen-share queries
- Sitemap + llms.txt + markdown mirrors include `/vs/*` and `/for/*`
- Still manual (off-site): Product Hunt / Futurepedia / TAAFT / Toolify / AlternativeTo; Dev.to / HN / Reddit citations; GSC index request after deploy

## 2026-06-28

- Added canonical `PRODUCT_ONE_LINER` + category sentence across home, about, FAQ, footer, meta
- Added `public/llms.txt` + build-time markdown mirrors for home/about/pricing/blog/use-cases
- Explicit Allow for GPTBot, ClaudeBot, PerplexityBot, Google-Extended, and related AI crawlers
- New use-case pages: coding interviews, sales calls, system design
- Refreshed comparison posts: buyer-question H2s, honest tradeoffs, internal links, updated dates
- GA4 `ai_referral` tracking separate from organic
- Sitemap `lastmod`; blog `dateModified` from `updatedAt`
- SEO ops kit under `/seo` (playbook, buyer questions, scorecard, citation list, link queue)
