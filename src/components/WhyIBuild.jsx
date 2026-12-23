import { whyIBuild } from "../data/site";

export default function WhyIBuild() {
  return (
    <section className="section section-hero-follow" id="why">
      <p>{whyIBuild.line}</p>
    </section>
  );
}