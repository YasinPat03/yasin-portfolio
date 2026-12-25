export const skinfast = {
  title: "SkinFast",
  date: "May 2026",
  githubUrl: "https://github.com/YasinPat03/SkinFast",
  liveUrl: "https://skinfast.app",
  poster: "/skinfast/poster-dec-2026.png",
  video: "/skinfast/demo-dec-2026.mp4",
  intro:
    "Live prices for Counter-Strike 2 skins, and a calculator that finds the cheapest way to trade up to the one you want.",
  stack: [
    "Next.js",
    "TypeScript",
    "React",
    "Tailwind CSS",
    "Node.js",
    "SQLite",
  ],
  details: [
    {
      title: "Reading the whole market",
      body: "A scraper goes through all 21,000+ items on the Steam Community Market in about 15 minutes. It spaces out its requests, backs off when Steam pushes back, and picks up where it left off.",
    },
    {
      title: "Prices that load instantly",
      body: "You see the saved price straight away while a fresh one loads in the background. A full refresh runs every four to six hours.",
    },
    {
      title: "Working out the trade",
      body: "For the skin you want, the optimizer tries combinations of inputs across collections, models the odds of each, and ranks them by cost per attempt and expected value.",
    },
  ],
} as const;
