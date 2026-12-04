// All site copy, contact details and photo choices live here.
// Edit this file to change words, phone numbers or images without touching the layout.

export const contact = {
  phoneDisplay: '+971 52 258 3261',
  phoneHref: 'tel:+971522583261',
  whatsappHref:
    'https://wa.me/971522583261?text=' +
    encodeURIComponent('Hello Trio Vision Trading, I would like to discuss a trading opportunity.'),
  location: 'United Arab Emirates',
};

// Free photos from Unsplash (unsplash.com/license). Swap the id for your own photo URL later.
export const photo = (id, w = 1200, h) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=75`;

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#trading', label: 'Trading' },
  { href: '#brands', label: 'Brands' },
  { href: '#categories', label: 'Categories' },
  { href: '#reach', label: 'Retail reach' },
  { href: '#vision', label: 'Vision' },
];

export const hero = {
  title: 'Three partners. One vision. Global brands.',
  body:
    'Trio Vision Trading sources and distributes everyday FMCG products across the UAE, and is building consumer brands of its own. We bring a combined 30 years of FMCG experience and working relationships with Modern Trade and Traditional Trade retailers.',
  image: 'photo-1604719312566-8912e9227c6a',
  imageAlt: 'A supermarket aisle with fully stocked shelves',
  orbit: [
    { label: 'UAE', note: 'Where we trade today' },
    { label: 'GCC', note: 'Our next markets' },
    { label: 'International', note: 'Where our brands are headed' },
  ],
};

export const about = {
  title: 'We built brands for others. Now we are building our own.',
  paragraphs: [
    'The three of us have worked together in FMCG, building products and brands from the ground up. Between us we bring a combined 30 years of experience in how products reach shelves, how strong brands are made and how lasting businesses grow.',
    'Trio Vision Trading puts that experience to work for ourselves: a trading business that connects manufacturers with UAE retail today, and a portfolio of brands we own for tomorrow.',
  ],
  points: [
    'A combined 30 years in the FMCG industry',
    'Relationships across Modern Trade and Traditional Trade',
    'Based in the UAE, with the GCC as our next step',
  ],
  image: 'photo-1672552226380-486fe900b322',
  imageAlt: 'A warehouse with stacked boxes and pallets',
};

export const pillars = [
  {
    id: 'trading',
    name: 'Trading',
    title: 'Wholesale trading and distribution',
    icon: 'box',
    body:
      'We source, import and distribute quality FMCG products, connecting manufacturers and suppliers with retailers, supermarkets, wholesalers and other business customers.',
    doList: [
      'Reliable sourcing from manufacturers and suppliers',
      'Competitive pricing for every channel',
      'Efficient supply into Modern Trade and Traditional Trade',
      'Long-term partnerships, not one-off orders',
    ],
    whoTitle: 'Who we work with',
    who: [
      'Supermarket and hypermarket groups',
      'Modern Trade retail chains',
      'Groceries and independent stores',
      'Mini marts and convenience stores',
      'Wholesalers and FMCG distributors',
      'Food service and institutional buyers',
      'Manufacturers seeking UAE market access',
    ],
    image: 'photo-1645736315000-6f788915923b',
    imageAlt: 'A forklift moving pallets through a warehouse',
  },
  {
    id: 'brands',
    name: 'Brands',
    title: 'Building brands we own',
    icon: 'leaf',
    body:
      'We are developing our own consumer brands: finding gaps in the market, understanding what shoppers need, and working with manufacturing partners to make products people choose every day.',
    doList: [
      'Spotting market opportunities early',
      'Developing quality products around real consumer needs',
      'Working with trusted manufacturing partners',
      'Building the right route to market from day one',
    ],
    whoTitle: 'Who we build with',
    who: [
      'FMCG distributors and importers',
      'Regional and international retail chains',
      'Modern Trade and Traditional Trade partners',
      'Regional distribution partners',
      'Shoppers looking for quality everyday products',
    ],
    image: 'photo-1757801752791-8bcd63cec878',
    imageAlt: 'Store shelves stocked with spices and seasonings',
  },
];

export const categories = {
  title: 'Everyday categories we trade',
  body:
    'We focus on the products UAE households buy every week, sourced from reliable suppliers and priced for each retail channel.',
  items: [
    { name: 'Rice, grains and staples', image: 'photo-1586201375761-83865001e31c', alt: 'Raw white rice grains' },
    { name: 'Spices and condiments', image: 'photo-1596040033229-a9821ebd058d', alt: 'A selection of ground and whole spices' },
    { name: 'Beverages', image: 'photo-1779721064963-f6d01f20f27e', alt: 'A chilled display case filled with drinks' },
    { name: 'Snacks and biscuits', image: 'photo-1599490659213-e2b9527bd087', alt: 'Round cookies stacked together' },
    { name: 'Dairy and chilled', image: 'photo-1550583724-b2692b85b150', alt: 'Milk being poured into a glass' },
    { name: 'Home and personal care', image: 'photo-1759846866217-e627e4478f82', alt: 'Cleaning supplies arranged on a counter' },
  ],
  note: 'Looking for a category that is not listed? Ask us. Our sourcing follows what retailers need.',
};

export const reach = {
  title: 'From the manufacturer to the right shelf',
  body:
    'Our relationships across both retail channels let us place a product where it will sell, and give our partners a clear route into the UAE market.',
  source: { title: 'Manufacturers and suppliers', note: 'Local and international' },
  channels: [
    {
      name: 'Modern Trade',
      items: ['Hypermarkets and supermarkets', 'Retail chains'],
    },
    {
      name: 'Traditional Trade',
      items: ['Groceries and independent stores', 'Mini marts and convenience stores'],
    },
    {
      name: 'Wholesale and food service',
      items: ['Wholesalers and distributors', 'Restaurants, caterers and institutions'],
    },
  ],
};

export const reasons = [
  {
    title: 'We already know the UAE shelf',
    body:
      'Years of working with Modern Trade and Traditional Trade retailers mean we understand listing requirements, pricing and what moves in each channel.',
    image: 'photo-1770392171407-28f7de0aa258',
    alt: 'Shoppers in a brightly lit supermarket aisle',
  },
  {
    title: 'Sourcing you can rely on',
    body:
      'We work with dependable suppliers, keep quality consistent and price competitively, so retailers can plan their shelves with confidence.',
    image: 'photo-1749244768351-2726dc23d26c',
    alt: 'Warehouse shelving filled with boxed goods',
  },
  {
    title: 'A route to market for manufacturers',
    body:
      'If you make a product and want it in UAE stores, we connect it with the right retail channels and look after supply from there.',
    image: 'photo-1616432043562-3671ea2e5242',
    alt: 'A white freight truck on the road',
  },
];

export const steps = {
  title: 'How we bring a new product to UAE shelves',
  items: [
    { title: 'Tell us about your product', body: 'Share your range, pack sizes and pricing. We reply with an honest view of where it fits.' },
    { title: 'We match it to channels', body: 'We pick the retailers and channels where your product has the best chance to sell.' },
    { title: 'We import and supply', body: 'We handle sourcing, import and dependable supply into the market.' },
    { title: 'We grow it together', body: 'We keep products on shelf and build volume with you over the long term.' },
  ],
};

export const values = {
  title: 'What we hold ourselves to',
  items: [
    { name: 'Integrity', body: 'Building relationships through honesty, transparency and trust.' },
    { name: 'Quality', body: 'High standards across products, suppliers and customer experience.' },
    { name: 'Partnership', body: 'Growing together with manufacturers, distributors, retailers and customers.' },
    { name: 'Reliability', body: 'Delivering on commitments and building dependable supply.' },
    { name: 'Innovation', body: 'Reading changing consumer needs and developing better products.' },
    { name: 'Ownership', body: 'Taking responsibility for the products, brands and businesses we build.' },
    { name: 'Long-term thinking', body: 'Sustainable growth and lasting relationships over short-term gains.' },
  ],
};

export const vision = {
  ambition: 'From building brands for others to building brands of our own.',
  mission:
    'To connect quality products with the right markets and create consumer brands that people trust, enjoy and choose every day.',
  vision:
    'To build Trio Vision into a recognised international FMCG company with a strong trading and distribution network, deep retail partnerships and a portfolio of successful brands we own.',
  phases: [
    { name: 'Phase 1', place: 'United Arab Emirates', body: 'Trading and distribution across the UAE retail landscape.' },
    { name: 'Phase 2', place: 'GCC', body: 'Saudi Arabia, Oman, Qatar, Bahrain and Kuwait.' },
    { name: 'Long term', place: 'International', body: 'Our own brands in selected international markets.' },
  ],
  image: 'photo-1512453979798-5ea266f8880c',
};

export const cta = {
  title: 'Have a product for the UAE, or shelves to fill?',
  body: 'Talk to the partners directly. We reply on WhatsApp and phone.',
  image: 'photo-1521791136064-7986c2920216',
  alt: 'Two people shaking hands',
};

export const tagline = 'From Sourcing to Brands, for Everyday Living.';
