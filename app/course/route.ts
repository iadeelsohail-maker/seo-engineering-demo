import { getCourseByLegacyId } from "@/lib/courses";

// Old URL format from the previous site: /course?id=python
// Each old URL gets a single 301 to its new canonical page, without the
// old query string. Unknown or missing ids return a real 404.
export function GET(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  const course = id ? getCourseByLegacyId(id.toLowerCase()) : undefined;

  if (!course) {
    return new Response("Not found", { status: 404 });
  }

  return Response.redirect(new URL(`/courses/${course.slug}`, url), 301);
}
