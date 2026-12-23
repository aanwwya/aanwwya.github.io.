import { projects } from "../data/site";
import ExternalLink from "./ExternalLink";

function descriptionLines(description) {
  return Array.isArray(description) ? description : [description];
}

export default function Projects() {
  return (
    <section className="section section-projects" id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">projects</h2>
      <ul className="project-list">
        {projects.map((project) => (
          <li key={project.name} className="project">
            <h3 className="subhead project-name">{project.name}</h3>
            {descriptionLines(project.description).map((text) => (
              <p key={text}>{text}</p>
            ))}
            {project.note ? <p className="project-note">{project.note}</p> : null}
            <p className="project-links">
              {project.github ? (
                <ExternalLink href={project.github}>github</ExternalLink>
              ) : null}
              {project.website ? (
                <ExternalLink href={project.website}>website</ExternalLink>
              ) : null}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}