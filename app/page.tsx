import { Background } from "@/components/background";
import { Nav } from "@/components/nav";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Hero } from "@/components/sections/hero";
import { MoreProjects } from "@/components/sections/more-projects";
import { Reface } from "@/components/sections/reface";
import { Skills } from "@/components/sections/skills";
import { SkinFast } from "@/components/sections/skinfast";

export default function Home() {
  return (
    <>
      <Background />
      <Nav />
      <Hero />
      <main>
        <Reface />
        <SkinFast />
        <MoreProjects />
        <Skills />
        <Education />
      </main>
      <Contact />
    </>
  );
}
