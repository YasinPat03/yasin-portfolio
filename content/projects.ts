export type Project = {
  title: string;
  date: string;
  stack: string[];
  summary: string;
  href?: string;
  /** Files in public/stickers, without the extension. */
  stickers: string[];
};

export const projects: Project[] = [
  {
    title: "Rivals!",
    date: "Nov. 2025",
    stack: ["React Native", "TypeScript", "Supabase", "Python", "Riot Games API"],
    summary:
      "A mobile app for comparing your League of Legends stats. A Python crawler walks outward from one player to the next and has found over 100,000 of them across regions. I wrote the impact score that ranks them, and the database behind accounts, profiles and match history.",
    stickers: ["trophy"],
  },
  {
    title: "Facial expression recognition",
    date: "Oct. 2025",
    stack: ["Python", "TensorFlow", "NumPy", "Pandas"],
    summary:
      "A convolutional network that reads the expression on a face from a 48 by 48 pixel grayscale image. Tuning the hyperparameters, batch size and architecture got it to 80% accuracy.",
    stickers: [
      "doodles-beaming",
      "doodles-frowning",
      "doodles-side-eye",
      "doodles-grimacing",
      "doodles-laughing-tear",
    ],
  },
  {
    title: "Roast-Me!",
    date: "Feb. 2025",
    stack: ["Python", "OpenCV", "Dlib", "JavaScript", "HTML", "CSS"],
    summary:
      "A web app that looks at you through your webcam and roasts you out loud. OpenCV and Dlib pick out your facial landmarks, OpenAI writes the joke and ElevenLabs says it, all in under three seconds.",
    href: "https://github.com/YasinPat03/Roast-Me",
    stickers: ["microphone", "blots-yikes"],
  },
];
