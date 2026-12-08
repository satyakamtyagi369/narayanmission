import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import { MISSION_OBJECTIVES, VALUES } from '../data/content.js';

export default function AboutMissionPage() {
  return (
    <>
      <Seo
        path="/about-mission"
        title="About the Mission"
        description="The mission, objectives and values of Swami Narayan Mission Society, based on its historical record: charitable healthcare, awareness and social welfare."
      />
      <PageHero
        eyebrow="Our purpose"
        title="About the Mission"
        intro="The Society's work is built on service to people of every background, with healthcare as its central activity."
        crumbs={[{ label: 'About the Mission', to: '/about-mission' }]}
      />

      <section className="section">
        <div className="container narrow">
          <h2>Background</h2>
          <p>
            Swami Narayan Mission Society (Charitable Homoeopathic Hospital) is located at Sheeshamjhadi, Dayanand Nagar,
            in the Muni Ki Reti area of Rishikesh. According to its historical record, the Society was established in 1991
            by the founder, after he began charitable homoeopathic care at the ancient Shri Hanuman Temple in 1989.
          </p>
          <p>
            Its historical record also describes the Society's work in rural areas, environmental awareness and tree
            planting, and the ashram's religious life. These are historical claims from the Society's own document.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2>Mission objectives</h2>
          <ol className="numbered-list">
            {MISSION_OBJECTIVES.map((o) => <li key={o}>{o}</li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Values</h2>
          <div className="card-grid">
            {VALUES.map((v) => (
              <article className="card" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
