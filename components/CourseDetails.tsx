import type { Course } from "@/lib/courses";

// Server component: the full course content is in the HTML response,
// so crawlers and AI bots see it without running JavaScript.
export default function CourseDetails({ course }: { course: Course }) {
  return (
    <div>
      <h1>{course.name}</h1>
      <p>{course.summary}</p>
      <ul className="facts">
        <li>Ages: {course.ageRange}</li>
        <li>Level: {course.level}</li>
        <li>Lessons: {course.lessons}</li>
      </ul>
      <h2>What your child will learn</h2>
      <ul>
        {course.outcomes.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
    </div>
  );
}
