import { contact, profile } from "../data/site";
import ExternalLink from "./ExternalLink";

export default function GetInTouch() {
  const emailAddress = profile.links.email.replace(/^mailto:/i, "");
  const { links } = profile;

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">{contact.heading}</h2>
      <p>{contact.intro}</p>
      <p className="contact-line">{contact.line}</p>
      <p>{contact.body}</p>
      <nav className="contact-links" aria-label="Contact links">
        <a href={links.email}>{emailAddress}</a>
        <ExternalLink href={links.twitter}>twitter</ExternalLink>
        <ExternalLink href={links.github}>github</ExternalLink>
        <ExternalLink href={links.linkedin}>linkedin</ExternalLink>
        <ExternalLink href={links.instagram}>instagram</ExternalLink>
        <ExternalLink href={links.leetcode}>leetcode</ExternalLink>
      </nav>
      <p className="closer">{contact.closer}</p>
    </section>
  );
}
