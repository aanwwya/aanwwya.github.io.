import { whyIBuild } from "../data/site";

export default function WhyIBuild() {
  return (
    <section className="section" id="why" aria-labelledby="why-heading">
      <h2 id="why-heading">{whyIBuild.heading}</h2>
      {whyIBuild.paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </section>
  );
}
