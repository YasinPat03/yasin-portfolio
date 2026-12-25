import { LinkButton } from "@/components/link-button";
import { SkinfastPreview } from "@/components/skinfast-preview";
import { Sticker } from "@/components/sticker";
import { skinfast } from "@/content/skinfast";

export function SkinFast() {
  return (
    <section id="skinfast" className="project project-next wrap">
      <div className="title-row">
        <h3 className="project-title">{skinfast.title}</h3>
        <p className="date">{skinfast.date}</p>
      </div>
      <p className="lede">{skinfast.intro}</p>
      <div className="actions">
        <LinkButton icon="globe" primary href={skinfast.liveUrl}>
          Open skinfast.app
        </LinkButton>
        <LinkButton icon="github" href={skinfast.githubUrl}>
          Source on GitHub
        </LinkButton>
      </div>

      <div className="skinfast-shot">
        <SkinfastPreview poster={skinfast.poster} video={skinfast.video} />
        <Sticker name="game-coin-stack" size={108} rotate={-8} className="at-top-right" />
        <Sticker name="game-reward-chest" size={112} rotate={8} extra className="at-bottom-right" />
        <Sticker name="lightning-bolt" size={84} rotate={-12} extra className="at-top-left" />
      </div>

      <dl className="details details-row">
        {skinfast.details.map((detail) => (
          <div key={detail.title}>
            <dt>{detail.title}</dt>
            <dd>{detail.body}</dd>
          </div>
        ))}
      </dl>
      <p className="stack">{skinfast.stack.join(", ")}</p>
    </section>
  );
}
