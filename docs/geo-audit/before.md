# GEO / AEO audit: before

**Date:** 23 December 2026
**Site:** local production build (`npm run build && npm start`), main at 709e3af, after PRs #1–#7
**Pages checked:** `/`, `/courses/python-for-kids`, `/blog/what-age-should-kids-learn-coding`, `/about`, `/robots.txt`, `/llms.txt`
**Method:** the GEO checklist from the open-source [claude-seo](https://github.com/AgriciDaniel/claude-seo) `seo-geo` skill, run in Claude Code. I read every page's server HTML (no JavaScript) and the source, then scored each category by hand.

> The score is that skill's own weighted checklist (25/20/15/20/20). It is a way to rank fixes, not a predicted citation rate. Google's [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says optimizing for AI search is still SEO, so every fix below is a normal SEO improvement.

## GEO readiness score: 51 / 100

| Category | Weight | Score | Why |
|---|---|---|---|
| Citability | 25 | 10 | Course pages have a one-line summary and a bullet list, no self-contained answer. The blog answers first, but cites no sources |
| Structural readability | 20 | 13 | Clean H1→H2 everywhere (PR #2). Only the blog FAQ uses question headings. No tables |
| Multi-modal | 15 | 4 | One image on the home page. No tables or diagrams |
| Authority and brand | 20 | 6 | Blog "author" is the organization. No last-updated date on any page, no `dateModified`. About page is 48 words |
| Technical accessibility | 20 | 18 | Everything is in the server HTML (PR #3). robots.txt names the AI crawlers (PR #4). No llms.txt (scored 0 weight) |

Platform scores (AI Overviews, ChatGPT, Perplexity) were **not measured**: the site is not public, so no tool can check real citations.

## AI crawler access

Everything is allowed. Search and training crawlers are listed separately here, because they control different things.

| Crawler | Controls | Status |
|---|---|---|
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed (`*`) |
| OAI-SearchBot | Citations in ChatGPT Search | Allowed |
| Claude-SearchBot | Citations in Claude's search | Allowed |
| PerplexityBot | Perplexity answers | Allowed |
| GPTBot, ClaudeBot | OpenAI / Anthropic model training | Allowed |
| Google-Extended | Gemini training and grounding (not Google Search) | Allowed |
| Applebot-Extended | Apple Intelligence training opt-out signal | Allowed |

No change needed. Blocking training crawlers is a business decision; because each bot is named, it's a one-line change.

## llms.txt

Missing (404). Google says it doesn't help or hurt in Search, and no major AI provider has confirmed using it. Adding one is cheap and optional, so I treat it as low priority and label it that way.

## Brand mentions

Not applicable: Pixelnest Academy is fictional. On a real site this is the highest-impact GEO area (YouTube, Reddit, Wikipedia, LinkedIn mentions), and it is off-site work, not a code change.

## Passage-level citability

| Page | Words in main | Self-contained answer block? | Notes |
|---|---|---|---|
| `/` | 69 | No | Tagline only. Nothing answers "what is Pixelnest Academy?" in one place |
| `/courses/python-for-kids` | 56 | No | Says what is taught. Doesn't answer who it's for, how classes run or what a child needs first |
| `/blog/what-age…` | 211 | Partly | First paragraph is a direct answer (good). No age table, no source for any claim |
| `/about` | 48 | No | Two short paragraphs, no facts an AI could quote about the company |

## Server-side rendering

Pass. All four pages return their full content without JavaScript (fixed in PR #3).

## Top 5 changes, in order

1. **Course pages: answer the three questions parents ask.** Add question H2s ("Who is this course for?", "How do the classes work?", "What does my child need before starting?"), each with a short self-contained answer, plus an at-a-glance facts table. Biggest gap on the most important pages.
2. **Blog: real authorship and sources.** A named author with a short bio and `Person` schema, a visible "Updated" date with `dateModified`, an age-by-age table, and a link to a primary source for the age claim.
3. **Home: a definition block.** One paragraph that answers "What is Pixelnest Academy?" in plain facts (ages, subjects, format, who teaches).
4. **About: facts worth quoting.** How instructors are selected, class sizes, where students are, linked to the author's profile.
5. **llms.txt (optional).** Generated from the same data as the sitemap, so it can't go stale. Clearly marked optional in the code.

## Schema recommendations

- `BlogPosting.author` → `Person` (name, jobTitle, `knowsAbout`, url to a profile section), `dateModified`
- Course pages: keep `Course`; add `timeRequired`/`coursePrerequisites` and `hasCourseInstance.courseWorkload` from the same data the page shows
- Organization: keep as is; add `sameAs` only when real profiles exist (fake profile URLs would be worse than none)

## Not changing

- **FAQ schema on course pages:** Google shows FAQ rich results only for well-known government and health sites, and the blog already has it. The new question headings give AI systems the same pairs.
- **Rewriting for "chunking":** Google's guide says you don't need to chunk content for AI. The answer blocks above exist because they help parents, not because of a word count.
