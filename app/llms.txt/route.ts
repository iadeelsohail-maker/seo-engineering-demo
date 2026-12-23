import { courses } from "@/lib/courses";
import { absoluteUrl } from "@/lib/site";

// /llms.txt: a plain-text map of the site for AI tools.
//
// Optional. Google says llms.txt does not help or hurt in Google Search, and
// no major AI provider has confirmed using it. It is here because it is cheap
// and is built from the same course data as the pages and the sitemap, so it
// can never go stale. Don't expect ranking or citation gains from it.
//
// It reads no request data, so Next.js prerenders it at build time.
export function GET() {
  const lines = [
    "# Pixelnest Academy",
    "",
    "> Live online coding and AI classes for kids and teens aged 6 to 17, 1:1 or in small groups.",
    "",
    "## Courses",
    ...courses.map(
      (c) => `- [${c.name}](${absoluteUrl(`/courses/${c.slug}`)}): ages ${c.ageRange}, ${c.lessons} lessons. ${c.summary}`,
    ),
    "",
    "## Guides",
    `- [What age should kids learn coding?](${absoluteUrl("/blog/what-age-should-kids-learn-coding")}): where to start, by age`,
    "",
    "## About",
    `- [About Pixelnest Academy](${absoluteUrl("/about")}): how instructors are selected and who writes the curriculum`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
