import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import { OUTREACH_AREAS } from '../data/content.js';

export default function CommunityOutreachPage() {
  return (
    <>
      <Seo
        path="/community-outreach"
        title="Community Outreach"
        description="Community outreach by Swami Narayan Mission Society: rural health camps, public health awareness, environmental awareness, tree planting and social welfare objectives."
      />
      <PageHero
        eyebrow="Community"
        title="Community Outreach"
        intro="The Society's historical record describes health camps, awareness work and environmental activities."
        crumbs={[{ label: 'Community Outreach', to: '/community-outreach' }]}
      />

      <section className="section">
        <div className="container">
          <div className="card-grid">
            {OUTREACH_AREAS.map((a) => (
              <article className="card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>


    </>
  );
}
