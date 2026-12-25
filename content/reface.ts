export const reface = {
  title: "ReFace",
  date: "Nov. 2026",
  githubUrl: "https://github.com/YasinPat03/Reface",
  intro:
    "Ever wish you could just tell a website to look different? ReFace is a Chrome extension that lets you. Type “hide the sidebar” or “make this dark” and watch the page change.",
  credit: "Built with two teammates for CodeJam 2026.",
  stack: ["TypeScript", "React", "Tailwind CSS", "Supabase"],
  points: [
    {
      title: "It remembers",
      body: "Keep a change you like and it’s already there the next time you visit.",
    },
    {
      title: "It checks its own work",
      body: "If a change would break the page, ReFace takes it back and tells you why.",
    },
    {
      title: "It knows when to look away",
      body: "On sites like your bank or your email, it doesn’t send the page to the AI.",
    },
  ],
} as const;
