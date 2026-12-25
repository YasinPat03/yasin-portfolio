import { Sticker } from "@/components/sticker";
import { skills } from "@/content/skills";

export function Skills() {
  return (
    <section id="skills" className="section wrap split">
      <div className="split-title">
        <h2>Skills</h2>
        <Sticker name="headphones" size={104} rotate={-8} />
        <Sticker name="potted-cactus" size={92} rotate={6} extra />
      </div>
      <dl className="facts">
        {skills.map((group) => (
          <div key={group.label}>
            <dt>{group.label}</dt>
            <dd>{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
