import { useMemo, useState } from 'react';
import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import { GALLERY, GALLERY_CATEGORIES } from '../data/content.js';

export default function GalleryPage() {
  const [active, setActive] = useState('all');

  const items = useMemo(
    () => (active === 'all' ? GALLERY : GALLERY.filter((g) => g.category === active)),
    [active]
  );

  return (
    <>
      <Seo
        path="/gallery"
        title="Gallery"
        description="Photographs of the hospital, founder, ashram and community activities of Swami Narayan Mission Society, Rishikesh."
      />
      <PageHero
        eyebrow="Gallery"
        title="Gallery"
        intro="Photographs of the hospital, the founder, ashram life and community activities."
        crumbs={[{ label: 'Gallery', to: '/gallery' }]}
      />

      <section className="section">
        <div className="container">
          <div className="filter-row" role="group" aria-label="Filter gallery by category">
            {GALLERY_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`filter-btn ${active === c.id ? 'is-active' : ''}`}
                aria-pressed={active === c.id}
                onClick={() => setActive(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <ul className="gallery-grid">
            {items.map((g) => (
              <li key={g.src}>
                <figure>
                  <img src={g.src} alt={g.alt} width="1200" height="800" loading="lazy" />
                  <figcaption>{g.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>


        </div>
      </section>
    </>
  );
}
