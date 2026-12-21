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
| 7 | Nothing stops these problems from coming back | SEO regressions ship silently | _coming_ |

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.
