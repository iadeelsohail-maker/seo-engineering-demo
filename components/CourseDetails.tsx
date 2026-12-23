import { classFormat, type Course } from "@/lib/courses";

// Server component: the full course content is in the HTML response,
// so crawlers and AI bots see it without running JavaScript.
//
// The question headings match what parents ask, and each answer is
// complete on its own, so it still makes sense when quoted out of context.
export default function CourseDetails({ course }: { course: Course }) {
  return (
    <div>
      <h1>{course.name}</h1>
      <p>
        {course.name} is a {course.lessons}-lesson live online course for ages{" "}
        {course.ageRange.replace("-", " to ")}. {course.summary}
      </p>

      <table className="facts-table">
        <caption>{course.name} at a glance</caption>
        <tbody>
          <tr>
            <th scope="row">Ages</th>
            <td>{course.ageRange}</td>
          </tr>
          <tr>
            <th scope="row">Level</th>
            <td>{course.level}</td>
          </tr>
          <tr>
            <th scope="row">Lessons</th>
            <td>
              {course.lessons} live lessons of {classFormat.minutes} minutes
            </td>
          </tr>
          <tr>
            <th scope="row">Length</th>
            <td>{course.weeks} weeks at one lesson a week</td>
          </tr>
          <tr>
            <th scope="row">Class size</th>
            <td>1:1 or up to {classFormat.maxGroupSize} students</td>
          </tr>
        </tbody>
      </table>

      <h2>Who is this course for?</h2>
      <p>{course.audience}</p>

      <h2>What will my child learn?</h2>
      <ul>
        {course.outcomes.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>

      <h2>How do the classes work?</h2>
      <p>{classFormat.summary}</p>

      <h2>What does my child need before starting?</h2>
      <p>{course.prerequisites}</p>
    </div>
  );
}
