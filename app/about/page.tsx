import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "About Pixelnest Academy" },
  description:
    "Who we are: live online coding and AI classes for kids, taught by instructors with computer science backgrounds, for students in 20+ countries.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <h1>About us</h1>
      <p>
        Pixelnest Academy teaches kids and teens to build games, apps and AI
        projects in live online classes. Every instructor has a computer
        science background and goes through a teaching trial before joining.
      </p>
      <p>
        Students in more than 20 countries learn with us in 1:1 and
        small-group formats.
      </p>
    </>
  );
}
