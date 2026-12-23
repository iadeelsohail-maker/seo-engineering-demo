import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { authors } from "@/lib/authors";
import { classFormat } from "@/lib/courses";
import { personSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "About Pixelnest Academy" },
  description:
    "Who we are: live online coding and AI classes for kids, taught by instructors with computer science backgrounds, for students in 20+ countries.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const team = Object.values(authors);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": team.map(personSchema),
        }}
      />
      <h1>About Pixelnest Academy</h1>
      <p>
        Pixelnest Academy teaches kids and teens aged 6 to 17 to build games,
        apps and AI projects in live online classes. Students in more than 20
        countries learn with us, 1:1 or in groups of up to{" "}
        {classFormat.maxGroupSize}.
      </p>

      <h2>How are instructors selected?</h2>
      <p>
        Every instructor has a computer science background. Before joining,
        each one teaches a trial class that our curriculum team watches and
        scores, and new instructors are observed again in their first month.
      </p>

      <h2>Who writes the curriculum?</h2>
      {team.map((a) => (
        <div key={a.slug} id={a.slug}>
          <h3>
            {a.name}, {a.jobTitle}
          </h3>
          <p>{a.bio}</p>
        </div>
      ))}
    </>
  );
}
