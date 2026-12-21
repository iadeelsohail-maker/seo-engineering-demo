// Production URL of the site. Set NEXT_PUBLIC_SITE_URL in the deploy
// environment; the fallback uses the reserved .example domain for this demo.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pixelnest-academy.example"
).replace(/\/$/, "");

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path === "/" ? "" : path}`;

// Pages that are not generated from data, with the date their content last
// changed. Update the date when you change the page content.
export const staticPages = [
  { path: "/", lastModified: "2026-12-01" },
  { path: "/courses", lastModified: "2026-12-01" },
  { path: "/about", lastModified: "2026-11-15" },
  { path: "/blog/what-age-should-kids-learn-coding", lastModified: "2026-12-02" },
];
