import type { MetadataRoute } from "next";
import { courses } from "@/lib/courses";
import { absoluteUrl, staticPages } from "@/lib/site";

// Only canonical, indexable URLs go here. Legacy /course?id= URLs are left
// out on purpose: they will redirect to /courses/[slug].
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = staticPages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: p.lastModified,
  }));

  const coursePages = courses.map((c) => ({
    url: absoluteUrl(`/courses/${c.slug}`),
    lastModified: c.updatedAt,
  }));

  return [...pages, ...coursePages];
}
