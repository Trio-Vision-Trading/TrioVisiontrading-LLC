import { pillars, photo } from '../content.js';
import { BoxIcon, LeafIcon } from './Icons.jsx';

const icons = { box: BoxIcon, leaf: LeafIcon };

export default function Pillars() {
  return (
    <section className="section pillars" aria-labelledby="pillars-title">
      <div className="container">
        <div className="section-head">
          <h2 id="pillars-title">One company. Two business pillars.</h2>
          <p>
            Trading is our commercial foundation today. Brands are our long-term ambition. Each one makes the other
            stronger.
          </p>
        </div>

        <div className="pillar-grid">
          {pillars.map((p) => {
            const Icon = icons[p.icon];
            return (
              <article key={p.id} id={p.id} className={`pillar pillar-${p.id}`} aria-labelledby={`${p.id}-title`}>
                <div className="pillar-photo">
                  <img src={photo(p.image, 1100, 640)} alt={p.imageAlt} loading="lazy" width="1100" height="640" />
                </div>
                <div className="pillar-body">
                  <p className="pillar-badge">
                    <Icon width="22" height="22" />
                    <span className="badge-rule" aria-hidden="true" />
                    <span>{p.name}</span>
                  </p>
                  <h3 id={`${p.id}-title`}>{p.title}</h3>
                  <p className="pillar-intro">{p.body}</p>
                  <ul className="pillar-do">
                    {p.doList.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <h4>{p.whoTitle}</h4>
                  <ul className="pillar-who">
                    {p.who.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
