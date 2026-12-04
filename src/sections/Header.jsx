import { useEffect, useState } from 'react';
import { nav, contact } from '../content.js';
import { MenuIcon, CloseIcon, WhatsAppIcon, PhoneIcon } from './Icons.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-row">
        <a href="#top" className="brand-link" aria-label="Trio Vision Trading, back to top">
          <img src="/brand/logo-header.png" alt="Trio Vision Trading" width="1538" height="421" />
        </a>

        <nav className="main-nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-phone" href={contact.phoneHref}>
            <PhoneIcon width="18" height="18" />
            <span>{contact.phoneDisplay}</span>
          </a>
          <a className="btn btn-teal btn-sm" href="#contact">Contact us</a>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`mobile-nav${open ? ' is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
        <div className="mobile-nav-actions">
          <a className="btn btn-teal" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon width="20" height="20" /> Message on WhatsApp
          </a>
          <a className="btn btn-outline" href={contact.phoneHref}>
            <PhoneIcon width="18" height="18" /> Call {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  );
}
