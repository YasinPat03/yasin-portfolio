import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/profile";
import { replayScript } from "@/lib/looks";
import { Analytics } from "@vercel/analytics/next";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl = "https://www.yasinpatel.com";

const title = "Yasin Patel, computer science student in Montréal";
const description =
  "Yasin Patel studies computer science at Université de Montréal and builds web apps, browser extensions and machine learning projects, including ReFace and SkinFast.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Yasin Patel" },
  description,
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "Yasin Patel",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Computer Science Student",
  email: `mailto:${profile.email}`,
  url: siteUrl,
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Université de Montréal" },
    { "@type": "CollegeOrUniversity", name: "Vanier College" },
  ],
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={plexSans.variable}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: replayScript }} />
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
