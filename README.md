# SEO Engineering Demo

A small Next.js site for a fictional online coding academy for kids, **Pixelnest Academy**. It starts with real technical SEO problems, like the ones I find on client sites. Each problem is then fixed in its own pull request, the way it would ship in a production codebase.

Every PR follows the same format: **Problem → Fix → How I tested it.**

> Pixelnest Academy is a made-up brand. All content and data are for demonstration only.

## Stack

Next.js (App Router), React, TypeScript

## SEO issues in the starting version

| # | Issue | Why it matters | Fix PR |
|---|---|---|---|
| 1 | Every page uses the starter title "Create Next App" and the same description | Search engines and AI assistants can't tell pages apart, and snippets look broken | [#1](https://github.com/iadeelsohail-maker/seo-engineering-demo/pull/1) |
| 2 | Two H1s on the home page; course pages have no H1 (titles are styled `div`s); image without alt text; "Click here" link text | Weak page structure and accessibility signals | [#2](https://github.com/iadeelsohail-maker/seo-engineering-demo/pull/2) |
| 3 | Course details are loaded in the browser only. The server HTML says "Loading course..." | Crawlers and AI bots that don't run JavaScript see an empty page | [#3](https://github.com/iadeelsohail-maker/seo-engineering-demo/pull/3) |
| 4 | No `sitemap.xml` or `robots.txt`; no rules for AI crawlers | Slower discovery, and no control over AI crawler access | [#4](https://github.com/iadeelsohail-maker/seo-engineering-demo/pull/4) |
| 5 | Old URLs (`/course?id=python`) serve the same content as new URLs (`/courses/python-for-kids`); no canonical tags | Duplicate content splits ranking signals | [#5](https://github.com/iadeelsohail-maker/seo-engineering-demo/pull/5) |
| 6 | No structured data | No rich results; AI systems have less to understand and cite | [#6](https://github.com/iadeelsohail-maker/seo-engineering-demo/pull/6) |
| 7 | Nothing stops these problems from coming back | SEO regressions ship silently | [#7](https://github.com/iadeelsohail-maker/seo-engineering-demo/pull/7) |

## GEO / AEO audit (after the technical fixes)

With the technical issues fixed, I ran a GEO audit with an AI-assisted checklist in Claude Code and fixed what it found: pages that didn't answer the questions parents ask, an article with no named author or update date, and no facts worth quoting on the About page.

| # | Issue | Why it matters | Fix PR |
|---|---|---|---|
| 8 | GEO readiness 51/100: no self-contained answers, no question headings on course pages, anonymous article author, no update dates | AI answers quote pages that answer a question directly and show who wrote them and when | [#8](https://github.com/iadeelsohail-maker/seo-engineering-demo/pull/8) |

Audit reports: [before](docs/geo-audit/before.md) (51/100) and [after](docs/geo-audit/after.md) (78/100).

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## SEO check

`scripts/seo-check.mjs` crawls a running build the way a non-JavaScript crawler would and fails if any rule breaks: titles and descriptions, one H1, image alt text, vague link text, content present in server HTML, canonicals, JSON-LD schema, robots.txt, sitemap.xml and legacy redirects. Since PR #8 it also checks GEO rules: question headings on course pages, and a named author and visible update date on articles. It runs on every pull request through GitHub Actions (`.github/workflows/seo-check.yml`).

Run it locally:

```bash
npm run build
npm start
npm run seo:check -- http://localhost:3000
```
