import { authorPath, type Author } from "@/lib/authors";
import { classFormat, type Course } from "@/lib/courses";
import { absoluteUrl, SITE_URL } from "@/lib/site";

// Stable @id values let every page point to the same organization entity
// instead of repeating its details.
export const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

// Short reference used on other pages: carries the name and URL that Google
// expects for provider/author, plus the @id that links it to the full entity.
const orgRef = () => ({
  "@type": "EducationalOrganization",
  "@id": ORG_ID,
  name: "Pixelnest Academy",
  url: absoluteUrl("/"),
});

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": ORG_ID,
        name: "Pixelnest Academy",
        url: absoluteUrl("/"),
        logo: absoluteUrl("/hero.svg"),
        description:
          "Live online coding and AI classes for kids and teens aged 6 to 17, in 1:1 and small-group formats.",
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "Pixelnest Academy",
        url: absoluteUrl("/"),
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function courseSchema(course: Course) {
  const url = absoluteUrl(`/courses/${course.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${url}#course`,
        name: course.name,
        description: course.summary,
        url,
        provider: orgRef(),
        educationalLevel: course.level,
        typicalAgeRange: course.ageRange,
        teaches: course.outcomes,
        audience: { "@type": "EducationalAudience", audienceType: course.audience },
        coursePrerequisites: course.prerequisites,
        inLanguage: "en",
        dateModified: course.updatedAt,
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Online",
          // ISO 8601: one 60-minute lesson a week.
          courseWorkload: `PT${classFormat.minutes}M`,
          courseSchedule: {
            "@type": "Schedule",
            repeatFrequency: "P1W",
            repeatCount: course.lessons,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Courses", item: absoluteUrl("/courses") },
          { "@type": "ListItem", position: 3, name: course.name, item: url },
        ],
      },
    ],
  };
}

type Faq = { q: string; a: string };

// The same author facts as the byline and the About page.
export function personSchema(author: Author) {
  return {
    "@type": "Person",
    "@id": `${absoluteUrl(authorPath(author.slug))}`,
    name: author.name,
    jobTitle: author.jobTitle,
    description: author.bio,
    knowsAbout: author.knowsAbout,
    url: absoluteUrl(authorPath(author.slug)),
    worksFor: orgRef(),
  };
}

export function blogPostSchema(post: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  author: Author;
  citations: string[];
  faqs: Faq[];
}) {
  const url = absoluteUrl(post.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.headline,
        description: post.description,
        url,
        mainEntityOfPage: url,
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        author: personSchema(post.author),
        citation: post.citations,
        publisher: orgRef(),
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
