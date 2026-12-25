import Image from "next/image";
import { LinkButton } from "@/components/link-button";
import { Sticker } from "@/components/sticker";
import { reface } from "@/content/reface";

const SHOT_ALT =
  "The ReFace side panel open on skinfast.app, with “Make the search bar bigger and hide the footer” typed in";

export function Reface() {
  return (
    <section id="reface" className="project wrap reface">
      <div className="reface-copy">
        <div className="title-row">
          <h3 className="project-title">{reface.title}</h3>
          <p className="date">{reface.date}</p>
        </div>
        <p className="lede">{reface.intro}</p>
        <p className="quiet">{reface.credit}</p>
        <div className="actions">
          <LinkButton icon="github" href={reface.githubUrl}>
            Source on GitHub
          </LinkButton>
        </div>

        <dl className="details">
          {reface.points.map((point) => (
            <div key={point.title}>
              <dt>{point.title}</dt>
              <dd>{point.body}</dd>
            </div>
          ))}
        </dl>
        <p className="stack">{reface.stack.join(", ")}</p>
      </div>

      <div className="reface-shot">
        <div className="shot">
          <Image className="only-light" src="/reface/panel-light.webp" alt={SHOT_ALT} width={760} height={1400} />
          <Image className="only-dark" src="/reface/panel-dark.webp" alt={SHOT_ALT} width={760} height={1400} />
        </div>
        <Sticker name="craft-scissors" size={104} rotate={-18} className="at-bottom-left" />
        <Sticker name="crayon-box" size={112} rotate={9} className="at-top-right" />
        <Sticker name="butterfly" size={84} rotate={-10} extra className="at-top-left" />
        <Sticker name="strawberry" size={76} rotate={12} extra className="at-bottom-right" />
      </div>
    </section>
  );
}
