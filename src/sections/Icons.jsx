import { contact } from '../content.js';

const base = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true };

export const BoxIcon = (p) => (
  <svg {...base} {...p} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
    <path d="M12 2.8 20.5 7v10L12 21.2 3.5 17V7z" />
    <path d="M3.5 7 12 11.2 20.5 7M12 11.2v10M7.8 4.9l8.4 4.2" />
  </svg>
);

export const LeafIcon = (p) => (
  <svg {...base} {...p} fill="currentColor">
    <path d="M11.3 20.6C6 20 3 16.4 3.4 10.8 8.6 10.6 11.9 14 11.3 20.6Z" />
    <path d="M12.7 20.6c-.6-7.5 2.7-12.6 8.9-14.2.9 7.3-2.4 12.8-8.9 14.2Z" />
  </svg>
);

export const PhoneIcon = (p) => (
  <svg {...base} {...p} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 3.5h3.2l1.6 4.2-2 1.3a11 11 0 0 0 7.2 7.2l1.3-2 4.2 1.6V19a1.6 1.6 0 0 1-1.7 1.6A16.6 16.6 0 0 1 3.4 5.2 1.6 1.6 0 0 1 5 3.5Z" />
  </svg>
);

export const WhatsAppIcon = (p) => (
  <svg {...base} {...p} fill="currentColor">
    <path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 5 5 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);

export const MenuIcon = (p) => (
  <svg {...base} {...p} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = (p) => (
  <svg {...base} {...p} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const PinIcon = (p) => (
  <svg {...base} {...p} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
);

export const MailIcon = (p) => (
  <svg {...base} {...p} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m3.8 6.5 8.2 6.3 8.2-6.3" />
  </svg>
);

export function WhatsAppFloat() {
  return (
    <a className="wa-float" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
      <WhatsAppIcon width="28" height="28" />
    </a>
  );
}
