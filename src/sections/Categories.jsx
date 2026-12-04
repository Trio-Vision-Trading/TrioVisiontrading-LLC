import { categories, photo } from '../content.js';

export default function Categories() {
  return (
    <section className="section categories" id="categories" aria-labelledby="cat-title">
      <div className="container">
        <div className="section-head">
          <h2 id="cat-title">{categories.title}</h2>
          <p>{categories.body}</p>
        </div>
        <ul className="cat-grid">
          {categories.items.map((c) => (
            <li key={c.name} className="cat">
              <div className="cat-photo">
                <img src={photo(c.image, 640, 520)} alt={c.alt} loading="lazy" width="640" height="520" />
              </div>
              <h3>{c.name}</h3>
            </li>
          ))}
        </ul>
        <p className="cat-note">
          {categories.note} <a href="#contact">Ask about a category</a>
        </p>
      </div>
    </section>
  );
}
