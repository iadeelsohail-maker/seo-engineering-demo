// Authors shown on articles and on the About page. Pixelnest Academy is
// fictional, and so is this person: the point is the pattern (a named
// author with real credentials, one profile URL, the same facts in the
// byline, the About page and the schema).
export type Author = {
  slug: string;
  name: string;
  jobTitle: string;
  bio: string;
  knowsAbout: string[];
};

export const authors: Record<string, Author> = {
  "hina-qureshi": {
    slug: "hina-qureshi",
    name: "Hina Qureshi",
    jobTitle: "Head of Curriculum",
    bio: "Hina designs the Pixelnest curriculum. She has taught programming to children for nine years and holds a master's degree in computer science.",
    knowsAbout: ["Computer science education", "Scratch", "Python", "Teaching coding to children"],
  },
};

export const authorPath = (slug: string) => `/about#${slug}`;
