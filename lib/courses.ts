export type Course = {
  slug: string;
  legacyId: string;
  name: string;
  ageRange: string;
  level: string;
  lessons: number;
  summary: string;
  outcomes: string[];
  /** Who the course is for, written as a complete answer. */
  audience: string;
  /** What a child needs before the first class. */
  prerequisites: string;
  /** Weeks to finish at one lesson a week. */
  weeks: number;
  updatedAt: string;
};

// Shared by every course: how a class runs.
export const classFormat = {
  minutes: 60,
  maxGroupSize: 6,
  summary:
    "Every lesson is a live 60-minute video class with a computer science instructor, once a week, in a group of up to 6 students or 1:1. Students build a small project in each class and keep everything they make.",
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
    audience:
      "Kids aged 6 to 9 who are new to coding. Children should be able to read simple words; no typing skills or coding experience are needed.",
    prerequisites:
      "No coding experience. A laptop, desktop or tablet with a webcam and a free Scratch account, which we help set up in the first class.",
    weeks: 16,
    updatedAt: "2026-12-23",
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
    audience:
      "Kids aged 10 to 14 who read confidently and want to write real code. No coding experience is needed, though children who have used Scratch usually move faster.",
    prerequisites:
      "No coding experience. A laptop or desktop computer (not a tablet) with a webcam; we install Python together in the first class.",
    weeks: 24,
    updatedAt: "2026-12-23",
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
    audience:
      "Teens aged 13 to 17 who already know basic Python, such as variables, loops and functions. It suits students who finished Python for Kids or a similar course.",
    prerequisites:
      "Basic Python. A laptop or desktop computer with a webcam and a modern browser; all AI tools used in class are free.",
    weeks: 20,
    updatedAt: "2026-12-23",
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function getCourseByLegacyId(id: string) {
  return courses.find((c) => c.legacyId === id);
}
