import { aimingFor } from "../data/site";

export default function AimingFor() {
  return (
    <section className="section" id="aiming" aria-labelledby="aiming-heading">
      <h2 id="aiming-heading">{aimingFor.heading}</h2>
      <p>{aimingFor.intro}</p>
      <ul className="aim-list">
        {aimingFor.items.map((item) => (
          <li key={item.title} className="aim-item">
            <h3 className="subhead">{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
