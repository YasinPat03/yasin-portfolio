export type SkillGroup = {
  label: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "SQL", "HTML/CSS"],
  },
  {
    label: "Frameworks and libraries",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Node.js",
      "Tailwind CSS",
      "TensorFlow",
      "NumPy",
      "Pandas",
      "OpenCV",
      "Dlib",
      "Zod",
    ],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "SQLite", "Supabase"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "Docker", "VS Code", "npm", "Playwright"],
  },
  {
    label: "Concepts",
    items: [
      "REST APIs",
      "Object-oriented programming",
      "Data structures",
      "Algorithms",
      "Web scraping",
      "Agile",
    ],
  },
];
