import { profile } from "../data/site";

export default function Hero() {
  return (
    <header className="hero">
      <h1 className="name">{profile.title}</h1>
      <p className="tagline">{profile.tagline}</p>
      {profile.paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </header>
  );
}
