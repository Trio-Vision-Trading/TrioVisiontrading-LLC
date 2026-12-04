import { vision, photo } from '../content.js';

export default function Vision() {
  return (
    <section
      className="section vision"
      id="vision"
      aria-labelledby="vision-title"
      style={{ '--vision-bg': `url(${photo(vision.image, 1800)})` }}
    >
      <div className="container">
        <h2 id="vision-title" className="ambition">{vision.ambition}</h2>

        <div className="mv-grid">
          <div>
            <h3>Our mission</h3>
            <p>{vision.mission}</p>
          </div>
          <div>
            <h3>Our vision</h3>
            <p>{vision.vision}</p>
          </div>
        </div>

        <h3 className="phases-title">Where we are going</h3>
        <ol className="phases">
          {vision.phases.map((p) => (
            <li key={p.name} className="phase">
              <span className="phase-dot" aria-hidden="true" />
              <span className="phase-name">{p.name}</span>
              <strong className="phase-place">{p.place}</strong>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
