export type Course = {
  slug: string;
  legacyId: string;
  name: string;
  ageRange: string;
  level: string;
  lessons: number;
  summary: string;
  outcomes: string[];
  updatedAt: string;
};

export const courses: Course[] = [
  {
    slug: "scratch-for-kids",
    legacyId: "scratch",
    name: "Scratch Coding for Kids",
    ageRange: "6-9",
    level: "Beginner",
    lessons: 16,
    summary:
      "Kids learn the basics of coding by building games and animations with Scratch blocks.",
    outcomes: [
      "Understand loops, events and conditions",
      "Build three playable games",
      "Share a final project with family",
    ],
    updatedAt: "2026-11-20",
  },
  {
    slug: "python-for-kids",
    legacyId: "python",
    name: "Python for Kids",
    ageRange: "10-14",
    level: "Beginner to Intermediate",
    lessons: 24,
    summary:
      "A first text-based programming course. Students write real Python code and build small apps and games.",
    outcomes: [
      "Write variables, functions and loops in Python",
      "Build a quiz app and a simple Pygame game",
      "Read and fix error messages on their own",
    ],
    updatedAt: "2026-12-01",
  },
  {
    slug: "ai-for-teens",
    legacyId: "ai",
    name: "AI for Teens",
    ageRange: "13-17",
    level: "Intermediate",
    lessons: 20,
    summary:
      "Teens learn how AI models work, train simple machine learning models and build projects with AI tools.",
    outcomes: [
      "Explain how a machine learning model learns",
      "Train an image classifier",
      "Build a chatbot project with an AI API",
    ],
    updatedAt: "2026-12-10",
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function getCourseByLegacyId(id: string) {
  return courses.find((c) => c.legacyId === id);
}
