import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseDetails from "@/components/CourseDetails";
import JsonLd from "@/components/JsonLd";
import { courseSchema } from "@/lib/schema";
import { courses, getCourse } from "@/lib/courses";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};

  return {
    title: `${course.name} (Ages ${course.ageRange})`,
    description: `${course.summary} ${course.lessons} live lessons, ${course.level.toLowerCase()} level.`,
    alternates: { canonical: `/courses/${course.slug}` },
  };
}

export default async function CoursePage({
  params,
}: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  return (
    <>
      <JsonLd data={courseSchema(course)} />
      <CourseDetails course={course} />
    </>
  );
}
