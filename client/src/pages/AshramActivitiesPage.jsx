import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import { ASHRAM_DAILY, ASHRAM_ANNUAL } from '../data/content.js';

export default function AshramActivitiesPage() {
  return (
    <>
      <Seo
        path="/ashram-spiritual-activities"
        title="Ashram & Spiritual Activities"
        description="Worship, aarti, bhog, prasad, kirtan and festivals recorded in the history of Swami Narayan Mission Society's Rishikesh ashram. Verify current schedules before visiting."
      />
      <PageHero
        eyebrow="Ashram"
        title="Ashram & Spiritual Activities"
        intro="The Society's ashram in Muni Ki Reti is a place of daily worship and seasonal celebration, open to people of all faiths."
        crumbs={[{ label: 'Ashram & Spiritual Activities', to: '/ashram-spiritual-activities' }]}
      />

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Daily worship</h2>
            <ul className="check-list">
              {ASHRAM_DAILY.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>
          <div>
            <h2>Festivals and gatherings</h2>
            <ul className="check-list">
              {ASHRAM_ANNUAL.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container narrow">
          <h2>Community participation</h2>
          <p>
            The historical record says that people of many faiths, including Hindu, Muslim, Sikh, Christian and Buddhist
            communities, take part in the Society's festivals and services. The Society's teaching is that service to
            people is worship of God.
          </p>

        </div>
      </section>
    </>
  );
}
