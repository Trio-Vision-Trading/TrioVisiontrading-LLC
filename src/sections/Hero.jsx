import { hero, contact, photo, tagline } from '../content.js';
import { WhatsAppIcon } from './Icons.jsx';

// The gold orbit is taken from the TVT logo. Three stops on it mark the
// growth plan: UAE now, GCC next, international later.
// Positions are points on an ellipse (rx 290, ry 110) rotated -18deg in a 600x600 box.
const stops = [
  { x: 13, y: 71.7 },
  { x: 77.9, y: 57.6 },
  { x: 89.3, y: 29.1 },
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>
            {hero.title.split('. ').map((line, i, all) => (
              <span key={line} className="h1-line">
                {line}
                {i < all.length - 1 ? '.' : ''}{' '}
              </span>
            ))}
          </h1>
          <p className="lead">{hero.body}</p>
          <div className="hero-actions">
            <a className="btn btn-navy" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon width="20" height="20" /> Talk to the partners
            </a>
            <a className="btn btn-outline" href="#trading">See what we do</a>
          </div>
          <p className="hero-tagline">{tagline}</p>
        </div>

        <div className="hero-visual">
          <svg className="orbit orbit-back" viewBox="0 0 600 600" aria-hidden="true">
            <defs>
              <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#B06F12" />
                <stop offset="0.55" stopColor="#F0BE55" />
                <stop offset="1" stopColor="#C98A1B" />
              </linearGradient>
            </defs>
            <g transform="rotate(-18 300 300)">
              <path className="orbit-path" pathLength="1" d="M590 300 A290 110 0 0 0 10 300" />
            </g>
          </svg>

          <div className="hero-photo">
            <img
              src={photo(hero.image, 900, 900)}
              alt={hero.imageAlt}
              width="900"
              height="900"
              fetchPriority="high"
            />
          </div>

          <svg className="orbit orbit-front" viewBox="0 0 600 600" aria-hidden="true">
            <g transform="rotate(-18 300 300)">
              <path className="orbit-path orbit-path-front" pathLength="1" d="M10 300 A290 110 0 0 0 590 300" />
            </g>
          </svg>

          <ol className="orbit-stops" aria-label="Where we are growing">
            {hero.orbit.map((o, i) => (
              <li
                key={o.label}
                className={`orbit-stop stop-${i + 1}`}
                style={{ left: `${stops[i].x}%`, top: `${stops[i].y}%` }}
              >
                <span className="stop-dot" aria-hidden="true" />
                <span className="stop-label">
                  <strong>{o.label}</strong>
                  <span>{o.note}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
