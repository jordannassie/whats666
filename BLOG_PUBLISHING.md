# Blog publishing guide (Whats666.com)

Daily automation should add **one markdown file** under `content/blog/` and deploy. The Next.js App Router picks up new files at build time.

## File naming

```text
content/blog/<slug>.md
```

- Use lowercase kebab-case slugs.
- Daily briefings: `research-briefing-YYYY-MM-DD.md` (example: `research-briefing-2026-12-21.md`).
- Pillar guides: descriptive SEO slugs (rarely added).

## Frontmatter schema

```yaml
---
title: "Clear, search-intent headline"
description: "Meta description ≤ ~155–300 chars; no fabricated claims."
slug: research-briefing-2026-12-21
datePublished: 2026-12-21
dateModified: 2026-12-21
type: briefing          # or pillar
featured: false         # true for pillars
researchDate: 2026-12-21
topics:
  - ai-superintelligence-warnings
keywords:
  - example keyword
related:
  - what-is-666-in-the-bible-revelation-13-mark-of-the-beast
researchIds:
  - W666-0001
quickAnswer: "40–60 words. Only verified facts/quotes from the database."
keyTakeaways:
  - "Bullet grounded in a W666 ID"
scripture:
  - reference: Revelation 13:16-18 (WEB)
    text: "Exact WEB text from master.json Scripture row"
    sourceUrl: https://ebible.org/eng-web/REV13.htm
faqs:
  - question: "Real question people ask?"
    answer: "Concise answer; cite classifications; no invented stats."
comparisons:            # optional
  - claim: "Viral claim"
    evidence: "Verified counter-evidence with W666 ID / URL"
    verdict: "Classified Misleading / Unverified / etc."
sources:
  - id: W666-0001
    title: "Source title"
    url: https://example.com/verified-url
    classification: Verified factual evidence
    credibility: 10
    quote: "Exact verified quote"
    speaker: "Speaker name"
    org: "Organization"
    date: "2023-05-30"
# Optional media (all must be verified — never invent URLs)
featuredVideo: https://www.youtube.com/watch?v=XXXXXXXXXXX
videos:
  - url: https://www.youtube.com/watch?v=YYYYYYYYYYY
    title: "Optional caption override"
image: https://verified.example/cover.jpg   # optional non-YouTube cover
imageAlt: "Describe the verified image"
imageCaption: "Optional caption under the lead image"
---

## Question-based H2

Article body in Markdown. Use WEB Scripture only from verified rows. Link related pillars and `/#gospel` / `/#decision`.
```

## Automatic YouTube embeds & thumbnails

You usually **do not** need `featuredVideo` / `videos` / `image` for daily briefings.

1. Any verified `sources[].url` that is a YouTube link (`youtube.com/watch?v=…`, `youtu.be/…`, `youtube.com/shorts/…`, `/embed/`, `/live/`) is parsed into a video ID.
2. Up to **3 unique** videos are embedded on `/blog/[slug]`:
   - First = **Featured video** (click-to-play facade → `youtube-nocookie.com` embed)
   - Remaining = **Watch related videos**
3. Card/article cover thumbnails default to `https://i.ytimg.com/vi/<ID>/hqdefault.jpg` (always available for valid IDs — do **not** use `maxresdefault.jpg` without a fallback).
4. Optional frontmatter overrides:
   - `featuredVideo` — force which video leads (string URL/ID or `{ url, title?, id?, sourceId? }`)
   - `videos` — ordered list of extra/override videos
   - `image` / `imageAlt` / `imageCaption` — verified non-YouTube cover image
5. Posts with **no** verified YouTube URL and **no** `image` render a clean text-only card (no broken `<img>`).

Facades keep Core Web Vitals healthy: the page ships a lightweight thumbnail + play button; the iframe loads only after click.

## Topic slugs (stable)

| Slug | Use for |
|------|---------|
| `666-mark-of-the-beast` | 666, mark, buy/sell, CBDC/ID adjacent |
| `antichrist-beast-system` | Antichrist, beast, global authority |
| `ai-superintelligence-warnings` | Extinction risk, ASI, lab warnings |
| `ai-spiritual-claims-fact-checks` | Nora/Emma/demon AI fact-checks |
| `bible-prophecy-end-times` | Daniel, Matt 24, Thess, Revelation overview |
| `gospel-return-of-jesus` | Gospel, return of Christ |

## Integrity rules (non-negotiable)

1. Never invent URLs, quotations, timestamps, dates, or statistics.
2. Every quote/link/claim must come from `data/master.json` (or historically from the verified research export) or `data/report.md`.
3. Scripture must be World English Bible (WEB) text from verified Scripture rows.
4. Preserve evidence classifications: Verified factual evidence, Expert prediction, Documented AI behavior, Theological interpretation, Unverified claim, Speculation, Misleading or manipulated content, Personal testimony.
5. Include counterpoints when the day’s batch has disputed/misleading rows.
6. Only embed YouTube videos / cover images that are already in verified sources or explicit verified frontmatter — never fabricate media.

## Regenerating the backfill (maintainers)

```bash
node scripts/generate-blog-content.mjs
```

This rebuilds all pillar + Dec 6–20 briefing files from `data/master.json`. Prefer editing a single new daily file by hand for ongoing mornings.

## After adding a post

1. Confirm frontmatter parses (`npm run build`).
2. Confirm the article appears on `/blog`, its topic hubs, `/sitemap.xml`, `/rss.xml`, and `/llms-full.txt`.
3. If the day includes YouTube source URLs, confirm the article shows a Featured Video facade and the index card shows a thumbnail + Video pill.
4. Commit and deploy (Netlify build: `npm run build`).

## Routes generated automatically

- `/blog` — index + client search + topic pills + news-style cards  
- `/blog/topic/[topic]` — topic hubs  
- `/blog/[slug]` — article (lead video/image, Quick Answer, takeaways, Scripture, FAQ, sources, Gospel invite, JSON-LD)  
- `/sitemap.xml`, `/robots.txt`, `/rss.xml`, `/blog/rss.xml`, `/llms.txt`, `/llms-full.txt`
