import { projects } from "../data/site";
import ExternalLink from "./ExternalLink";

export default function Projects() {
  return (
    <section className="section section-projects" id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">projects</h2>
      <ul className="project-list">
        {projects.map((project) => (
          <li key={project.name} className="project">
            <h3 className="subhead project-name">{project.name}</h3>
            <p className="project-oneliner">{project.oneLiner}</p>
            {project.description.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="project-tech">{project.tech.join(" · ")}</p>
            <p className="project-links">
              <ExternalLink href={project.github}>github</ExternalLink>
              {project.demo ? (
                <>
                  <span className="sep" aria-hidden="true">
                    /
                  </span>
                  <ExternalLink href={project.demo}>live demo</ExternalLink>
                </>
              ) : null}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
