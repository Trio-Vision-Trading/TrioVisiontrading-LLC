import { values } from '../content.js';

export default function Values() {
  return (
    <section className="section values" aria-labelledby="values-title">
      <div className="container values-grid">
        <h2 id="values-title">{values.title}</h2>
        <dl className="value-list">
          {values.items.map((v) => (
            <div key={v.name} className="value">
              <dt>{v.name}</dt>
              <dd>{v.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
