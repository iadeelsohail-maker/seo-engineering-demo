#!/usr/bin/env node
// SEO regression check. Crawls a running build of the site the way a
// non-JavaScript crawler would and fails (exit code 1) if any SEO rule breaks.
//
// Usage: node scripts/seo-check.mjs [baseUrl]   (default http://localhost:3000)
// The site's canonical domain is read from robots.txt, so URLs in the sitemap
// and canonical tags are mapped back to the local server automatically.

import { appendFileSync } from "node:fs";

const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");

// Rules that would fail on the original site, one per fixed issue.
const LIMITS = { titleMax: 60, descMin: 50, descMax: 160, minWords: 30 };
const BANNED_LINK_TEXT = ["click here", "read more", "here", "more"];
const EXPECTED_SCHEMA = [
  { match: (p) => p === "/", types: ["EducationalOrganization", "WebSite"] },
  { match: (p) => p.startsWith("/courses/"), types: ["Course", "BreadcrumbList"] },
  { match: (p) => p.startsWith("/blog/"), types: ["BlogPosting", "FAQPage"] },
];
// GEO/AEO rules (PR #8): pages answer the questions people ask, and articles
// show who wrote them and when they were last updated.
const MIN_QUESTION_HEADINGS = [{ match: (p) => p.startsWith("/courses/"), min: 3 }];
const LEGACY_REDIRECTS = [
  { from: "/course?id=python", status: 301, to: "/courses/python-for-kids" },
  { from: "/course?id=scratch", status: 301, to: "/courses/scratch-for-kids" },
  { from: "/course?id=ai", status: 301, to: "/courses/ai-for-teens" },
  { from: "/course?id=does-not-exist", status: 404 },
];

const failures = [];
const rows = [];
const fail = (where, msg) => failures.push({ where, msg });

// ---------- small HTML helpers (server HTML only, no JavaScript run) ----------
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const text = (html) => decode(html.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const all = (html, re) => [...html.matchAll(re)];

async function get(path, opts = {}) {
  const res = await fetch(BASE + path, { redirect: "manual", ...opts });
  return { status: res.status, location: res.headers.get("location"), body: await res.text() };
}

// ---------------------------- site-level checks ----------------------------
const robots = await get("/robots.txt");
let siteOrigin = BASE;
if (robots.status !== 200) {
  fail("/robots.txt", `returned ${robots.status}, expected 200`);
} else {
  const sitemapLine = robots.body.match(/^Sitemap:\s*(\S+)/im);
  if (!sitemapLine) fail("/robots.txt", "no Sitemap: line");
  else siteOrigin = new URL(sitemapLine[1]).origin;
  // Block every crawler from the whole site = the classic launch-day accident.
  const groups = robots.body.split(/\n\s*\n/);
  for (const g of groups) {
    if (/^User-Agent:\s*\*/im.test(g) && /^Disallow:\s*\/\s*$/im.test(g)) {
      fail("/robots.txt", "User-Agent: * is blocked from the whole site (Disallow: /)");
    }
  }
}

const toPath = (url) => {
  const u = new URL(url);
  if (u.origin !== siteOrigin) return null;
  return u.pathname + u.search || "/";
};

const sitemap = await get("/sitemap.xml");
let paths = [];
if (sitemap.status !== 200) {
  fail("/sitemap.xml", `returned ${sitemap.status}, expected 200`);
} else {
  const locs = all(sitemap.body, /<loc>([^<]+)<\/loc>/g).map((m) => decode(m[1]).trim());
  if (locs.length === 0) fail("/sitemap.xml", "no <loc> entries");
  if (new Set(locs).size !== locs.length) fail("/sitemap.xml", "duplicate URLs");
  for (const loc of locs) {
    const p = toPath(loc);
    if (p === null) fail("/sitemap.xml", `URL on another domain: ${loc}`);
    else if (p.includes("?")) fail("/sitemap.xml", `non-canonical URL with a query string: ${loc}`);
    else paths.push(p);
  }
}

// No usable sitemap: still check the pages a crawler would find from the home
// page, so a broken sitemap doesn't silently skip every page check.
if (paths.length === 0) {
  const home = await get("/");
  const found = new Set(["/"]);
  for (const m of all(home.body, /<a\b[^>]*href="([^"#]+)"/g)) {
    const u = new URL(decode(m[1]), BASE);
    if (u.origin === new URL(BASE).origin) found.add(u.pathname + u.search);
  }
  paths = [...found];
  console.log(`No sitemap URLs; checking ${paths.length} pages linked from the home page.\n`);
}

for (const r of LEGACY_REDIRECTS) {
  const res = await get(r.from);
  if (res.status !== r.status) {
    fail(r.from, `returned ${res.status}, expected ${r.status}`);
  } else if (r.to) {
    const target = new URL(res.location, BASE);
    if (target.pathname + target.search !== r.to) {
      fail(r.from, `redirects to ${target.pathname}${target.search}, expected ${r.to}`);
    } else {
      const hop = await get(r.to);
      if (hop.status !== 200) fail(r.from, `redirect target returned ${hop.status} (redirect chain?)`);
    }
  }
}

// ------------------------------ page checks ------------------------------
const seenTitles = new Map();
const seenDescs = new Map();

for (const path of paths) {
  const res = await get(path);
  if (res.status !== 200) {
    fail(path, `returned ${res.status}, expected 200 (URL is in the sitemap)`);
    continue;
  }
  const html = res.body;
  const head = html.split("</head>")[0];

  // 1. Title and description
  const titles = all(head, /<title>([^<]*)<\/title>/g).map((m) => decode(m[1]));
  const title = titles[0] ?? "";
  if (titles.length !== 1) fail(path, `${titles.length} <title> tags, expected 1`);
  if (!title) fail(path, "empty title");
  if (title.length > LIMITS.titleMax) fail(path, `title is ${title.length} chars (max ${LIMITS.titleMax})`);
  if (/create next app/i.test(title)) fail(path, "starter title \"Create Next App\"");
  if (title && seenTitles.has(title)) fail(path, `same title as ${seenTitles.get(title)}`);
  seenTitles.set(title, path);

  const descTag = head.match(/<meta name="description"[^>]*>/)?.[0];
  const desc = descTag ? decode(attr(descTag, "content") ?? "") : "";
  if (!desc) fail(path, "missing meta description");
  else if (desc.length < LIMITS.descMin || desc.length > LIMITS.descMax)
    fail(path, `description is ${desc.length} chars (want ${LIMITS.descMin}-${LIMITS.descMax})`);
  if (desc && seenDescs.has(desc)) fail(path, `same description as ${seenDescs.get(desc)}`);
  seenDescs.set(desc, path);

  // 2. Headings, images, link text
  // Visible content only: drop <script> blocks (JSON-LD, hydration data) so
  // they can't pad the word count and hide client-only rendering.
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "").replace(
    /<script\b[\s\S]*?<\/script>/g,
    "",
  );
  const h1s = all(html, /<h1[\s>]/g).length;
  if (h1s !== 1) fail(path, `${h1s} <h1> tags in server HTML, expected 1`);
  for (const [img] of all(html, /<img\b[^>]*>/g)) {
    if (attr(img, "alt") === undefined) fail(path, `image without alt: ${attr(img, "src")}`);
  }
  for (const m of all(main, /<a\b[^>]*>([\s\S]*?)<\/a>/g)) {
    const t = text(m[1]).toLowerCase();
    if (BANNED_LINK_TEXT.includes(t)) fail(path, `vague link text "${t}"`);
  }

  // 3. Content is in the server HTML (catches client-only rendering)
  const words = text(main).split(" ").filter(Boolean).length;
  if (words < LIMITS.minWords) fail(path, `only ${words} words in server HTML (min ${LIMITS.minWords}); content may be rendered client-side only`);
  if (/Loading\b/i.test(text(main))) fail(path, "server HTML contains a loading placeholder");

  // 4. Canonical
  const canonicals = all(head, /<link rel="canonical"[^>]*>/g).map((m) => attr(m[0], "href"));
  if (canonicals.length !== 1) fail(path, `${canonicals.length} canonical tags, expected 1`);
  else if (toPath(canonicals[0]) !== path)
    fail(path, `canonical ${canonicals[0]} does not match the sitemap URL`);

  // 5. Structured data
  const types = [];
  const nodes = [];
  for (const m of all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      for (const node of data["@graph"] ?? [data]) {
        types.push(node["@type"]);
        nodes.push(node);
      }
    } catch {
      fail(path, "JSON-LD block is not valid JSON");
    }
  }
  for (const rule of EXPECTED_SCHEMA.filter((r) => r.match(path))) {
    for (const t of rule.types) if (!types.includes(t)) fail(path, `missing ${t} schema`);
  }

  // 6. GEO/AEO: question headings with answers, named author, visible update date
  const questionH2s = all(main, /<h2[^>]*>([\s\S]*?)<\/h2>/g).filter((m) => text(m[1]).endsWith("?")).length;
  for (const rule of MIN_QUESTION_HEADINGS.filter((r) => r.match(path))) {
    if (questionH2s < rule.min) fail(path, `${questionH2s} question H2s, expected at least ${rule.min}`);
  }
  const article = nodes.find((n) => n["@type"] === "BlogPosting");
  if (article) {
    if (article.author?.["@type"] !== "Person" || !article.author?.name)
      fail(path, "BlogPosting author is not a named Person");
    if (!article.dateModified) fail(path, "BlogPosting has no dateModified");
    else if (!main.includes(`dateTime="${article.dateModified}"`))
      fail(path, `dateModified ${article.dateModified} is not shown on the page`);
  }

  rows.push({ path, title: title.length, desc: desc.length, h1s, words, canonical: canonicals.length, questions: questionH2s, schema: types.join(", ") || "-" });
}

// ------------------------------- report -------------------------------
console.log(`SEO check against ${BASE} (site ${siteOrigin})\n`);
console.table(rows);
if (failures.length === 0) {
  console.log(`\nPASS: ${paths.length} pages, ${LEGACY_REDIRECTS.length} redirects, robots.txt and sitemap.xml checked.`);
} else {
  console.log(`\nFAIL: ${failures.length} problem(s)\n`);
  for (const f of failures) console.log(`  ✗ ${f.where}: ${f.msg}`);
}

if (process.env.GITHUB_STEP_SUMMARY) {
  const md = [
    `## SEO check: ${failures.length === 0 ? "✅ passed" : `❌ ${failures.length} problem(s)`}`,
    "",
    "| Page | Title chars | Description chars | H1s | Words | Canonicals | Question H2s | Schema |",
    "|---|---|---|---|---|---|---|---|",
    ...rows.map((r) => `| \`${r.path}\` | ${r.title} | ${r.desc} | ${r.h1s} | ${r.words} | ${r.canonical} | ${r.questions} | ${r.schema} |`),
    "",
    ...failures.map((f) => `- ❌ \`${f.where}\`: ${f.msg}`),
  ].join("\n");
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, md + "\n");
}

process.exit(failures.length === 0 ? 0 : 1);
