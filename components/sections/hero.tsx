import { LinkButton } from "@/components/link-button";
import { RefacePanel } from "@/components/reface-panel";
import { Sticker } from "@/components/sticker";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <header id="hero" className="hero wrap">
      <div className="hero-name">
        <h1>{profile.name}</h1>
        <Sticker name="bobble-hat" size={104} rotate={-14} className="hero-hat" />
        <Sticker name="blue-crayon" size={92} rotate={12} className="hero-crayon" />
      </div>

      <div className="hero-body">
        <div>
          <p className="lede">{profile.bio}</p>
          <div className="actions">
            <LinkButton icon="mail" primary href={`mailto:${profile.email}`}>
              Email me
            </LinkButton>
            <LinkButton icon="download" href={profile.cvPath} download>
              Download CV
            </LinkButton>
            <LinkButton icon="github" href={profile.github}>
              GitHub
            </LinkButton>
            <LinkButton icon="linkedin" href={profile.linkedin}>
              LinkedIn
            </LinkButton>
          </div>
          <div className="hero-cluster">
            <Sticker name="crt-monitor" size={132} rotate={-6} />
            <Sticker name="hot-cocoa" size={92} rotate={8} />
            <Sticker name="sleepy-fox" size={112} rotate={-3} extra />
            <Sticker name="sun-burst" size={84} rotate={10} extra />
          </div>
        </div>
        <RefacePanel />
      </div>
    </header>
  );
}
