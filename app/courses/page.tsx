import type { Metadata } from "next";
import Link from "next/link";
import { courses } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Coding Courses for Kids & Teens",
  description:
    "Compare our live online courses: Scratch for ages 6-9, Python for ages 10-14 and AI for ages 13-17. See lessons, levels and outcomes.",
};

export default function CoursesPage() {
  return (
    <>
      <h1>All courses</h1>
      <div className="grid">
        {courses.map((c) => (
          <div className="card" key={c.slug}>
            <h3>{c.name}</h3>
            <p>{c.summary}</p>
            <Link href={`/courses/${c.slug}`}>Read more</Link>
          </div>
        ))}
      </div>
    </>
  );
}
