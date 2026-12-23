# GEO / AEO audit: after

**Date:** 23 December 2026
**Site:** local production build of the `geo-aeo-audit` branch (PR #8)
**Method:** same checklist and pages as [before.md](before.md), scored the same way.

## GEO readiness score: 51 → 78 / 100

| Category | Weight | Before | After | What changed |
|---|---|---|---|---|
| Citability | 25 | 10 | 20 | Course pages answer who it's for, how classes work and what's needed, each in a self-contained paragraph. The home page defines the school in one paragraph. The blog links its age claim to the primary source |
| Structural readability | 20 | 13 | 18 | Question H2s on course pages (4 each), the blog and About. Facts tables on course pages and the blog |
| Multi-modal | 15 | 4 | 7 | Tables added. Still one image; real photos or a short video would be next |
| Authority and brand | 20 | 6 | 15 | Named author with a bio and `Person` schema, linked from the byline to the About page. Visible "Updated" date that matches `dateModified`. About page explains how instructors are chosen |
| Technical accessibility | 20 | 18 | 18 | Unchanged: already server-rendered with named AI crawlers. llms.txt added, but it carries no weight in the score |

**Why not higher:** the rest is off-site or needs real data: brand mentions (YouTube, Reddit, Wikipedia), `sameAs` links to real profiles, original research, real photos and reviews. A fictional site can't honestly have those.

## Pages

| Page | Words before | Words after | Question H2s after |
|---|---|---|---|
| `/` | 69 | 133 | 1 |
| `/courses/python-for-kids` | 56 | 205 | 4 |
| `/blog/what-age-should-kids-learn-coding` | 211 | 371 | 3 (plus 3 FAQ H3s) |
| `/about` | 48 | 110 | 2 |

The word counts went up because pages now answer more questions, not to hit a length target.

## Checks

- **SEO check** (`npm run seo:check`): passes. It now also fails a build if a course page has fewer than 3 question H2s, if an article's author isn't a named `Person`, or if `dateModified` is missing or not shown on the page.
- **The new rules catch the old site:** with the site code reverted to main and the new check script, it fails with 5 problems: no `Person` author and no `dateModified` on the blog, and 0 question H2s on each of the 3 course pages.
- **Schema.org validator:** course page, blog post and About page: 0 errors, 0 warnings.
- **llms.txt:** returns 200 as `text/plain`, prerendered at build time, generated from the course data.
