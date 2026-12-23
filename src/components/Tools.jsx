import { tools } from "../data/site";

export default function Tools() {
  return (
    <section className="section" id="tools" aria-labelledby="tools-heading">
      <h2 id="tools-heading">{tools.heading}</h2>
      <dl className="tool-list">
        {tools.rows.map((row) => (
          <div key={row.label} className="tool-row">
            <dt className="tool-label">{row.label}</dt>
            <dd className="tool-dash" aria-hidden="true">
              –
            </dd>
            <dd className="tool-items">{row.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}