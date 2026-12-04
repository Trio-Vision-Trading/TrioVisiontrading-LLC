import { products, brands, contact, photo } from '../content.js';
import { WhatsAppIcon } from './Icons.jsx';

export default function Products() {
  // The list is repeated once so the strip can loop without a gap.
  const loop = [...brands.items, ...brands.items];

  return (
    <section className="section products" id="products" aria-labelledby="products-title">
      <div className="container products-grid">
        <div className="products-copy">
          <h2 id="products-title">{products.title}</h2>
          <p>{products.body}</p>
          <div className="requirement">
            <p>{products.prompt}</p>
            <a className="btn btn-teal" href={contact.whatsappRequirementHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon width="20" height="20" /> Send your requirement on WhatsApp
            </a>
          </div>
        </div>
        <div className="products-photo">
          <img src={photo(products.image, 900, 760)} alt={products.imageAlt} loading="lazy" width="900" height="760" />
        </div>
      </div>

      <div className="brands" aria-labelledby="brands-title">
        <div className="container brands-head">
          <h3 id="brands-title">{brands.title}</h3>
          <p>{brands.body}</p>
        </div>

        <ul className="brand-list-static">
          {brands.items.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <div className="brand-strip" aria-hidden="true">
          <ul className="brand-track">
            {loop.map((b, i) => (
              <li key={`${b}-${i}`}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
