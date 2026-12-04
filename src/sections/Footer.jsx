import { nav, contact } from '../content.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/brand/logo-full-light.png" alt="Trio Vision Trading. From Sourcing to Brands, for Everyday Living." width="1555" height="488" loading="lazy" />
        </div>

        <nav aria-label="Footer">
          <h2>Company</h2>
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href}>{n.label}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={contact.phoneHref}>{contact.phoneDisplay}</a></li>
            <li><a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href={contact.emailHref}>{contact.email}</a></li>
            <li>{contact.location}</li>
          </ul>
        </div>
      </div>
      <div className="container footer-base">
        <p>© {year} Trio Vision Trading. All rights reserved.</p>
        <p>Photos: Unsplash</p>
      </div>
    </footer>
  );
}
