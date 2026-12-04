import { reach } from '../content.js';

export default function Reach() {
  return (
    <section className="section reach" id="reach" aria-labelledby="reach-title">
      <div className="container">
        <div className="section-head">
          <h2 id="reach-title">{reach.title}</h2>
          <p>{reach.body}</p>
        </div>

        <div className="reach-map">
          <div className="reach-source">
            <h3>{reach.source.title}</h3>
            <p>{reach.source.note}</p>
          </div>

          <div className="reach-hub" aria-label="Trio Vision Trading connects them">
            <img src="/brand/mark.png" alt="Trio Vision Trading" width="530" height="382" />
          </div>

          <ul className="reach-channels">
            {reach.channels.map((c) => (
              <li key={c.name}>
                <h3>{c.name}</h3>
                <ul>
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
