export const reface = {
  title: "ReFace",
  date: "Nov. 2026",
  githubUrl: "https://github.com/YasinPat03/Reface",
  intro:
    "A Chrome extension that changes any website from a sentence. Type “hide the sidebar” or “make this dark” and the page changes in front of you. Keep the change and it’s there every time you come back.",
  credit: "Built with two teammates for CodeJam 2026.",
  stack: [
    "TypeScript",
    "React",
    "Chrome Manifest V3",
    "Zod",
    "Tailwind CSS",
    "Supabase",
    "Playwright",
  ],
  steps: [
    {
      title: "The model never writes code",
      body: "It returns a recipe: JSON checked against a schema. It points at numbered regions of the page, and the extension works out the selectors and compiles the CSS itself.",
    },
    {
      title: "Every change gets checked",
      body: "After a preview, the extension measures contrast, overlapping text and sideways overflow. If it can’t fix a broken result, it takes the preview down and says why.",
    },
    {
      title: "The AI runs once",
      body: "A change you keep is saved as plain CSS on your device. On your next visit it’s applied as the page starts loading, with no call to the AI.",
    },
    {
      title: "Private pages stay private",
      body: "On sites it knows are sensitive, like banks and email, nothing on the page is sent to the model.",
    },
  ],
} as const;
