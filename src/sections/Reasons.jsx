import { reasons, photo } from '../content.js';

export default function Reasons() {
  return (
    <section className="section reasons" aria-labelledby="reasons-title">
      <div className="container">
        <div className="section-head">
          <h2 id="reasons-title">Why retailers and manufacturers work with us</h2>
        </div>
        <div className="reason-list">
          {reasons.map((r) => (
            <article key={r.title} className="reason">
              <div className="reason-photo">
                <img src={photo(r.image, 1000, 700)} alt={r.alt} loading="lazy" width="1000" height="700" />
              </div>
              <div className="reason-copy">
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
