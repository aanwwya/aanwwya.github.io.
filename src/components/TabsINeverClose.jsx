import { profile, tabs } from "../data/site";
import ExternalLink from "./ExternalLink";

export default function TabsINeverClose() {
  return (
    <section className="section" id="tabs" aria-labelledby="tabs-heading">
      <h2 id="tabs-heading">{tabs.heading}</h2>
      <p>{tabs.music}</p>
      <p className="spotify-line">
        <ExternalLink href={profile.links.spotify}>{tabs.spotifyLabel}</ExternalLink>
      </p>
      <p className="photos-line">{tabs.photos}</p>
      <p className="roll-line">
        <ExternalLink href={profile.links.pinterest}>{tabs.photosLabel}</ExternalLink>
      </p>
    </section>
  );
}