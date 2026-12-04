import { steps } from '../content.js';

export default function Steps() {
  return (
    <section className="section steps" aria-labelledby="steps-title">
      <div className="container">
        <div className="section-head">
          <h2 id="steps-title">{steps.title}</h2>
          <p>For manufacturers and suppliers who want their products in UAE stores.</p>
        </div>
        <ol className="step-list">
          {steps.items.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step-num" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
