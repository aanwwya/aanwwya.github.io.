import { rabbitHole, profile } from "../data/site";
import ExternalLink from "./ExternalLink";

export default function RabbitHole() {
  return (
    <section className="section" id="rabbit-hole" aria-labelledby="rabbit-heading">
      <h2 id="rabbit-heading">{rabbitHole.heading}</h2>
      {rabbitHole.paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
      <p className="spotify-line">
        <ExternalLink href={profile.links.spotify}>{rabbitHole.spotifyLabel}</ExternalLink>
      </p>
      <p className="photos-line">{rabbitHole.photos}</p>
      <p className="roll-line">
        <ExternalLink href={profile.links.pinterest}>{rabbitHole.photosLabel}</ExternalLink>
      </p>
    </section>
  );
}
