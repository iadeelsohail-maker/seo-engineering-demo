import { courses } from "@/lib/courses";

export default function Home() {
  return (
    <>
      <h1>Welcome</h1>
      <h1>Live coding and AI classes for kids</h1>
      <p>
        Small-group and 1:1 online classes in Scratch, Python and AI for ages 6
        to 17, taught by vetted computer science instructors.
      </p>

      <img src="/hero.svg" width={640} height={240} />

      <h2>Popular courses</h2>
      <div className="grid">
        {courses.map((c) => (
          <div className="card" key={c.slug}>
            <h3>{c.name}</h3>
            <p className="muted">Ages {c.ageRange}</p>
            <a href={`/course?id=${c.legacyId}`}>Click here</a>
          </div>
        ))}
      </div>
    </>
  );
}
