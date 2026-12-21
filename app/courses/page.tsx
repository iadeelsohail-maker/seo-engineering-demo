import Link from "next/link";
import { courses } from "@/lib/courses";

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
