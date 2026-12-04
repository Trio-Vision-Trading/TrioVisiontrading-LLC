import { cta, contact, photo } from '../content.js';
import { WhatsAppIcon, PhoneIcon, PinIcon, MailIcon } from './Icons.jsx';

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy">
          <h2 id="contact-title">{cta.title}</h2>
          <p>{cta.body}</p>
          <div className="contact-actions">
            <a className="btn btn-gold" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon width="20" height="20" /> Message on WhatsApp
            </a>
            <a className="btn btn-outline-light" href={contact.phoneHref}>
              <PhoneIcon width="18" height="18" /> Call {contact.phoneDisplay}
            </a>
          </div>
          <ul className="contact-lines">
            <li>
              <MailIcon width="18" height="18" />
              <a href={contact.emailHref}>{contact.email}</a>
            </li>
            <li>
              <PinIcon width="18" height="18" /> {contact.location}
            </li>
          </ul>
        </div>
        <div className="contact-photo">
          <img src={photo(cta.image, 900, 700)} alt={cta.alt} loading="lazy" width="900" height="700" />
        </div>
      </div>
    </section>
  );
}
