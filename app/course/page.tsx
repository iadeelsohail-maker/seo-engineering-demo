import { notFound } from "next/navigation";
import CourseDetails from "@/components/CourseDetails";
import { getCourseByLegacyId } from "@/lib/courses";

// Old URL format from the previous site: /course?id=python
export const instant = false;

export default async function LegacyCoursePage({
  searchParams,
}: PageProps<"/course">) {
  const { id } = await searchParams;
  const course = typeof id === "string" ? getCourseByLegacyId(id) : undefined;
  if (!course) notFound();

  return <CourseDetails slug={course.slug} />;
}
