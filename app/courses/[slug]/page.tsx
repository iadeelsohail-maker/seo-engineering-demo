import { notFound } from "next/navigation";
import CourseDetails from "@/components/CourseDetails";
import { courses, getCourse } from "@/lib/courses";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export default async function CoursePage({
  params,
}: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  if (!getCourse(slug)) notFound();

  return <CourseDetails slug={slug} />;
}
