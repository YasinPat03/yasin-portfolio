import { LinkButton } from "@/components/link-button";
import { Sticker } from "@/components/sticker";
import { projects } from "@/content/projects";

export function MoreProjects() {
  return (
    <section id="more-projects" className="project project-next wrap">
      <h3 className="project-title">Earlier projects</h3>
      <ul className="projects">
        {projects.map((project) => (
          <li key={project.title}>
            <div className="project-stickers" data-count={project.stickers.length}>
              {project.stickers.map((name, i) => (
                <Sticker
                  key={name}
                  name={name}
                  size={project.stickers.length > 2 ? 72 : 100}
                  rotate={i % 2 ? 8 : -7}
                />
              ))}
            </div>
            <div>
              <div className="title-row">
                <h4>{project.title}</h4>
                <p className="date">{project.date}</p>
              </div>
              <p>{project.summary}</p>
              <p className="stack">{project.stack.join(", ")}</p>
              {project.href && (
                <div className="actions">
                  <LinkButton icon="github" href={project.href}>
                    Source on GitHub
                  </LinkButton>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
