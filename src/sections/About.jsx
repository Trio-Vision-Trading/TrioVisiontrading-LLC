import { about, photo } from '../content.js';

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-media">
          <img src={photo(about.image, 1000, 1150)} alt={about.imageAlt} loading="lazy" width="1000" height="1150" />
          <img className="about-mark" src="/brand/mark.png" alt="" width="530" height="382" />
        </div>
        <div className="about-copy">
          <h2 id="about-title">{about.title}</h2>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <ul className="point-list">
            {about.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
