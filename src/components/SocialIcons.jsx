import { profile } from "../data/site";
import ExternalLink from "./ExternalLink";

function IconGithub() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.11 2.91.85.09-.67.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.9c.85.01 1.71.12 2.51.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
      />
    </svg>
  );
}

function IconEmail() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3.2"
        y="5.2"
        width="17.6"
        height="13.6"
        rx="1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M4 6.4 12 12.2 20 6.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function IconLinkedin() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.54 8.95H3.75V20h2.79V8.95zM5.14 4c-.95 0-1.72.78-1.72 1.73 0 .96.77 1.74 1.72 1.74.96 0 1.73-.78 1.73-1.74C6.87 4.78 6.1 4 5.14 4zM20.25 20h-2.79v-5.4c0-1.29-.02-2.94-1.79-2.94-1.8 0-2.07 1.4-2.07 2.85V20h-2.79V8.95h2.68v1.51h.04c.37-.71 1.28-1.46 2.64-1.46 2.82 0 3.34 1.86 3.34 4.27V20z"
      />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3.4"
        y="3.4"
        width="17.2"
        height="17.2"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle
        cx="12"
        cy="12"
        r="4.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="17.35" cy="6.65" r="1" fill="currentColor" />
    </svg>
  );
}

function IconX() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.65 10.35 21.2 3h-1.56l-5.68 6.37L9.42 3H3.5l6.88 9.73L3.5 21h1.56l6.02-6.75L14.58 21h5.92l-5.85-10.65zm-2.13 2.39-.7-.97L5.62 4.17h2.38l4.49 6.22.7.97 5.84 8.08h-2.38l-4.73-6.7z"
      />
    </svg>
  );
}

const items = [
  { key: "github", label: "github", Icon: IconGithub },
  { key: "email", label: "email", Icon: IconEmail },
  { key: "linkedin", label: "linkedin", Icon: IconLinkedin },
  { key: "instagram", label: "instagram", Icon: IconInstagram },
  { key: "twitter", label: "x", Icon: IconX },
];

export default function SocialIcons() {
  const { links } = profile;

  return (
    <nav className="socials" aria-label="Social links">
      {items.map(({ key, label, Icon }) => (
        <ExternalLink key={key} href={links[key]} className="icon-link">
          <span className="sr-only">{label}</span>
          <Icon />
        </ExternalLink>
      ))}
    </nav>
  );
}
