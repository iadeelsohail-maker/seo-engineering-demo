import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { authorPath, authors } from "@/lib/authors";
import { blogPostSchema } from "@/lib/schema";

const PATH = "/blog/what-age-should-kids-learn-coding";
const PUBLISHED = "2026-12-02";
const UPDATED = "2026-12-23";
const author = authors["hina-qureshi"];

// Primary sources for factual claims in the post. Also listed in the
// schema as `citation`.
const SCRATCHJR = "https://www.scratchjr.org/";

export const metadata: Metadata = {
  title: { absolute: "What Age Should Kids Learn Coding? A Parent's Guide" },
  description:
    "Kids can start coding at 5 with block-based apps, move to Python around 10 and add AI in their teens. A simple guide by age, with answers to common questions.",
  alternates: { canonical: PATH },
};

const ages = [
  { age: "5 to 7", start: "ScratchJr (picture blocks, no reading needed)", builds: "Animated stories" },
  { age: "8 to 9", start: "Scratch (word blocks)", builds: "Simple games" },
  { age: "10 to 14", start: "Python", builds: "Quiz apps, small games" },
  { age: "13 and up", start: "AI projects in Python", builds: "Image classifiers, chatbots" },
];

const faqs = [
  {
    q: "What is the best age for a child to start coding?",
    a: "Most children can start with block-based coding at 5 to 7. ScratchJr is designed for that age, and children move to Scratch once they read comfortably.",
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

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function BlogPost() {
  return (
    <article>
      {/* Built from the same data as the visible page (faqs, author, dates),
          so the schema can never drift from what users see. */}
      <JsonLd
        data={blogPostSchema({
          path: PATH,
          headline: "What age should kids learn coding?",
          description: String(metadata.description),
          datePublished: PUBLISHED,
          dateModified: UPDATED,
          author,
          citations: [SCRATCHJR],
          faqs,
        })}
      />
      <h1>What age should kids learn coding?</h1>
      <p className="muted">
        By <Link href={authorPath(author.slug)}>{author.name}</Link>,{" "}
        {author.jobTitle} · Published <time dateTime={PUBLISHED}>{formatDate(PUBLISHED)}</time> ·
        Updated <time dateTime={UPDATED}>{formatDate(UPDATED)}</time>
      </p>
      <p>
        Kids can start coding as early as 5 with visual, block-based apps, move
        to a real programming language like Python around 10, and add AI
        projects from about 13. The right starting point depends on reading
        level more than age.
      </p>

      <table>
        <caption>Where to start, by age</caption>
        <thead>
          <tr>
            <th scope="col">Age</th>
            <th scope="col">Start with</th>
            <th scope="col">What kids build</th>
          </tr>
        </thead>
        <tbody>
          {ages.map((r) => (
            <tr key={r.age}>
              <td>{r.age}</td>
              <td>{r.start}</td>
              <td>{r.builds}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Can a 5-year-old learn to code?</h2>
      <p>
        Yes, with picture-based blocks. <a href={SCRATCHJR}>ScratchJr</a>, from
        the team behind Scratch, is made for children aged 5 to 7: they snap
        blocks together to make characters move and talk, without reading or
        typing.
      </p>

      <h2>When should kids move from blocks to Python?</h2>
      <p>
        Around age 10, once a child reads confidently and can type. Python reads
        almost like English, which makes it the most common first text
        language, and kids can build quiz apps and simple games within weeks.
        Children who used Scratch first usually find the move easier, because
        loops and conditions are already familiar.
      </p>

      <h2>When can teens start learning AI?</h2>
      <p>
        Teens who know basic Python, usually from about 13, can start training
        simple machine learning models and building projects with AI tools.
        Without Python, AI lessons stay at the level of using apps rather than
        building them.
      </p>

      <h2>Frequently asked questions</h2>
      {faqs.map((f) => (
        <div key={f.q} className="faq">
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>About the author</h2>
      <p>{author.bio}</p>
    </article>
  );
}
