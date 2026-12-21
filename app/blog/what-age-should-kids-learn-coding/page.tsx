import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { blogPostSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "What Age Should Kids Learn Coding? A Parent's Guide" },
  description:
    "Kids can start coding at 6 with Scratch, move to Python around 10 and add AI in their teens. A simple guide by age, with answers to common questions.",
  alternates: { canonical: "/blog/what-age-should-kids-learn-coding" },
};

const faqs = [
  {
    q: "What is the best age for a child to start coding?",
    a: "Most children can start with block-based coding like Scratch at around age 6 or 7, once they can read simple words.",
  },
  {
    q: "Should my child learn Scratch or Python first?",
    a: "Children under 10 usually do better with Scratch. From about age 10, most are ready for a text language like Python.",
  },
  {
    q: "How many classes a week does a beginner need?",
    a: "One or two 60-minute classes a week is enough for steady progress without burnout.",
  },
];

export default function BlogPost() {
  return (
    <article>
      {/* Built from the same faqs array as the visible FAQ section, so the
          schema can never drift from what users see. */}
      <JsonLd
        data={blogPostSchema({
          path: "/blog/what-age-should-kids-learn-coding",
          headline: "What age should kids learn coding?",
          description: String(metadata.description),
          datePublished: "2026-12-02",
          faqs,
        })}
      />
      <h1>What age should kids learn coding?</h1>
      <p className="muted">Published 2 December 2026</p>
      <p>
        Parents ask this more than any other question. The short answer is that
        kids can start as early as 6 with visual, block-based tools, and move to
        real programming languages around 10.
      </p>

      <h2>Ages 6 to 9: start with blocks</h2>
      <p>
        Block-based tools like Scratch remove typing and syntax errors, so
        young kids can focus on logic: loops, events and conditions.
      </p>

      <h2>Ages 10 to 14: move to Python</h2>
      <p>
        Python reads almost like English, which makes it the most common first
        text language. Kids can build quiz apps and simple games within weeks.
      </p>

      <h2>Ages 13 and up: add AI</h2>
      <p>
        Teens who know basic Python can start training simple machine learning
        models and building projects with AI tools.
      </p>

      <h2>Frequently asked questions</h2>
      {faqs.map((f) => (
        <div key={f.q} className="faq">
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </article>
  );
}
