export const skinfast = {
  title: "SkinFast",
  date: "May 2026",
  githubUrl: "https://github.com/YasinPat03/SkinFast",
  liveUrl: "https://skinfast.app",
  poster: "/skinfast/poster-dec-2026-v2.png",
  video: "/skinfast/demo-dec-2026-v2.mp4",
  intro:
    "Prices and price history for Counter-Strike 2 skins, and a calculator that finds the trade ups worth making.",
  stack: [
    "Next.js",
    "TypeScript",
    "React",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
  ],
  details: [
    {
      title: "Keeping up with the market",
      body: "A scraper works through more than 2,000 skins on the Steam Community Market about twice a day, and slows down when Steam pushes back. Every listing it reads also brings the past sales behind the price charts.",
    },
    {
      title: "What you actually keep",
      body: "Steam takes about 13% of a sale, so trade ups and cases are worked out after fees. If a cost is still an estimate, the site says so.",
    },
    {
      title: "Finding the trade",
      body: "The search mixes skins from any number of collections and lists the contracts that make money on average. Open one in the builder, change the skins, and the odds and result update as you go.",
    },
  ],
} as const;
