import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import { NEWS_ITEMS } from '../data/content.js';

export default function NewsPage() {
  const hasItems = NEWS_ITEMS.length > 0;

  return (
    <>
      <Seo
        path="/news-updates"
        title="News & Updates"
        description="Announcements and updates from N.G.D. Homoeopathic Pharmacy College and Hospital, Rishikesh."
      />
      <PageHero
        eyebrow="Updates"
        title="News & Updates"
        intro="Announcements from the hospital and the Society."
        crumbs={[{ label: 'News & Updates', to: '/news-updates' }]}
      />

      <section className="section">
        <div className="container">
          {hasItems ? (
            <div className="card-grid">
              {NEWS_ITEMS.map((n) => (
                <article className="card" key={n.title}>
                  <p className="card-kicker">{n.date}</p>
                  <h3>{n.title}</h3>
                  <p>{n.summary}</p>
                  {n.tag && <span className="badge">{n.tag}</span>}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No updates yet</h2>
              <p>There are no published updates at the moment. Please check back later.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}