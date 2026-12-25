import { LinkButton } from "@/components/link-button";
import { Sticker } from "@/components/sticker";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <footer id="contact" className="section wrap contact">
      <div className="contact-stickers">
        <Sticker name="paper-plane" size={128} rotate={-6} />
        <Sticker name="heart-cat" size={104} rotate={6} extra />
        <Sticker name="party-popper" size={100} rotate={-10} extra />
      </div>
      <h2>Say hello</h2>
      <p className="lede">
        I’m looking for internships and full-time software engineering roles.
        Email is the fastest way to reach me.
      </p>
      <a className="email" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="actions">
        <LinkButton icon="github" href={profile.github}>
          GitHub
        </LinkButton>
        <LinkButton icon="linkedin" href={profile.linkedin}>
          LinkedIn
        </LinkButton>
        <LinkButton icon="download" href={profile.cvPath} download>
          Download CV
        </LinkButton>
      </div>
      <p className="credits">
        Stickers from <a href="https://trazo.akoder.xyz">Trazo</a> and{" "}
        <a href="https://winkfold.akoder.xyz">Winkfold</a>. Icons from{" "}
        <a href="https://icons.kubai.design">Kubai</a>,{" "}
        <a href="https://vadivam.praveenjuge.com">Vadivam</a> and{" "}
        <a href="https://runeicons.com">Rune</a>. Background from{" "}
        <a href="https://reactbits.dev">React Bits</a>.
      </p>
    </footer>
  );
}
