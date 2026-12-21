"use client";

import { useEffect, useState } from "react";
import { getCourse, type Course } from "@/lib/courses";

// Loads course details only in the browser, after the page has rendered.
export default function CourseDetails({ slug }: { slug: string }) {
  const [course, setCourse] = useState<Course | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setCourse(getCourse(slug) ?? null), 300);
    return () => clearTimeout(timer);
  }, [slug]);

  if (!course) {
    return <p className="muted">Loading course...</p>;
  }

  return (
    <div>
      <div className="title">{course.name}</div>
      <p>{course.summary}</p>
      <ul className="facts">
        <li>Ages: {course.ageRange}</li>
        <li>Level: {course.level}</li>
        <li>Lessons: {course.lessons}</li>
      </ul>
      <div className="subtitle">What your child will learn</div>
      <ul>
        {course.outcomes.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
    </div>
  );
}
