# Mentora SEO weekly loop

Canonical product sentence (use everywhere — site, G2, Crunchbase, LinkedIn, GitHub, Product Hunt):

> Mentora is a real-time AI copilot for live calls and interviews with sub-second audio transcription, resume-grounded answers, and a screen-share-invisible desktop overlay.

Category sentence:

> Mentora is a desktop AI interview and meeting copilot for candidates and professionals who need live answers without meeting bots or a $150/mo stealth add-on — not a post-call note taker.

Rule: **one site, one page worth the week.** Agent proposes → you approve → ship → re-run buyer prompts → log in `CHANGELOG.md`. Do not mass-publish AI articles.

---

## Already shipped in-repo

- `llms.txt` + markdown mirrors (`/markdown/*.md`, `/blog/*.md`, `/use-cases/*.md`, `/vs/*.md`, `/for/*.md`)
- Explicit AI bot allow in `robots.txt` (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, …)
- Prerendered HTML (not empty shells) + pricing in raw HTML
- Comparison H2s as buyer questions + honest tradeoffs
- Dedicated `/vs/*` comparison landers (feature matrix, pros/cons, FAQ + SoftwareApplication/FAQPage schema)
- Narrow use-case URLs under `/use-cases/*` and role pages under `/for/*`
- Internal links inside posts + related guides
- Published + updated dates on posts/use cases
- GA4 `ai_referral` event (separate from Google organic)
- Buyer question list + citation scorecard templates below

---

## Needs your accounts (do weekly)

### 1–5. Google Search Console

1. Export last 16 months **Queries** + **Pages** CSVs → paste into Claude for gaps (high impressions, low CTR, no answering page).
2. Performance → Search results → Query filter → Custom regex:

```
^(?:\S+\s+){7,}\S+$
```

Sort by impressions. Long questions (≥8 words) = ChatGPT-style intents.

3. For high-impression / near-zero-click queries: open the Pages URL Google already shows → add that exact question as H2 → answer in first two sentences with one concrete fact.
4. Commercial regex:

```
\b(vs|versus|compare|compared|comparing|comparisons?|alternatives?|competitors?|instead of|replacements?|better than|difference between|switch from|switching from)\b
```

Refresh or cut dedicated comparison pages for positions 4–20.

5. Prefer refreshing pages stuck in positions **4–20** over new articles. Rewrite title/H1 from queries those URLs already get.

### 6. Internal linking pass (weekly)

Fill `internal-links-queue.md` as a table (**source | anchor | target | current position**) and get approval **before** editing. Use each post’s best-ranking queries as natural anchors; add 3–5 links to pages in positions 4–15.

### 7. Bing Webmaster → AI Performance

Open **Intents** (Commercial + Comparison) and **Grounding Query-Page Mapping**. If Copilot cites an old post when a better comparison/use-case exists, fix that page.

### 8–9. Buyer prompts + citation list

Run `buyer-questions.md` every week through ChatGPT, Claude, Gemini, Perplexity, Google AI. Score in `citation-scorecard.md`: named / cited / recommended / missing. Save every third-party URL models cite in `cited-sources.md`.

### 20–22, 28. Off-site

- Reddit: `site:reddit.com` + problem; be useful; profile URL only.
- YouTube: one real Mentora vs Cluely (or alternatives) comparison video.
- Profiles: GitHub, Crunchbase, G2/Capterra, Product Hunt — same one-liner.
- Email listicle authors with exact blurb + fresh proof point.

### 23. Indexing

After each ship: Search Console → URL Inspection → Request indexing for changed URLs.

### 25. Agent install test (if docs/SDK matter)

Clean Claude Code / Codex session → install from docs alone → fix broken package names / auth → retest.

### 29. Branded prompts

Ask “What is Mentora pricing?” / “Does Mentora work on screen share?” — if wrong, fix the cited source and make the correct number unmistakable on-site.

### 30. Refresh cadence

Touch pages that already matter every 30–90 days; keep visible Published/Updated dates (already in templates).
