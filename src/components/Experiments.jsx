import { experiments } from "../data/site";
import ExternalLink from "./ExternalLink";

export default function Experiments() {
  return (
    <section
      className="section section-projects section-experiments"
      id="little-experiments"
      aria-labelledby="experiments-heading"
    >
      <h2 id="experiments-heading">{experiments.heading}</h2>
      <p className="experiments-intro">
        {experiments.intro}
        <br />
        <br />
        {experiments.desktopNote}
      </p>
      <ul className="project-list">
        {experiments.items.map((item) => (
          <li key={item.name} className="project">
            <h3 className="subhead project-name">{item.name}</h3>
            <p>{item.description}</p>
            <p className="project-tech">{item.tech.join(" · ")}</p>
            <p className="project-links">
              <ExternalLink href={item.website}>website</ExternalLink>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
