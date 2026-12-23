import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { courses } from "@/lib/courses";
import { organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "Coding & AI Classes for Kids Online | Pixelnest Academy" },
  description:
    "Live coding and AI classes for kids aged 6 to 17. Learn Scratch, Python and AI in 1:1 or small groups with vetted computer science teachers.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <p className="eyebrow">Welcome to Pixelnest Academy</p>
      <h1>Live coding and AI classes for kids</h1>
      <p>
        Small-group and 1:1 online classes in Scratch, Python and AI for ages 6
        to 17, taught by vetted computer science instructors.
      </p>

      <Image
        src="/hero.svg"
        width={640}
        height={240}
        alt="A child's first Python code on a laptop screen next to a game character"
        preload
      />

      <h2>What is Pixelnest Academy?</h2>
      <p>
        Pixelnest Academy is an online coding school for children and teens
        aged 6 to 17. Students learn Scratch, Python and AI in live 60-minute
        video classes, either 1:1 or in groups of up to 6, with instructors
        who all have a computer science background. Courses run from 16 to 24
        weekly lessons, and every lesson ends with a working project.
      </p>

      <h2>Popular courses</h2>
      <div className="grid">
        {courses.map((c) => (
          <div className="card" key={c.slug}>
            <h3>{c.name}</h3>
            <p className="muted">Ages {c.ageRange}</p>
            <Link href={`/courses/${c.slug}`}>View the {c.name} course</Link>
          </div>
        ))}
      </div>
    </>
  );
}
