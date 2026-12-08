import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import { SERVICES, DISEASES } from '../data/content.js';

export default function HospitalServicesPage() {
  return (
    <>
      <Seo
        path="/hospital-services"
        title="Best Homoeopathic & Dental Hospital in Rishikesh | N.G.D. Hospital"
        description="Established in 2025 at Aam Bagh, Rishikesh, N.G.D. Homoeopathic Pharmacy College and Hospital offers advanced homoeopathic care alongside Rishikesh's first dedicated specialized dental hospital services."
      />
      <PageHero
        eyebrow="Hospital & Services"
        title="Pioneering Advanced Healthcare & Dental Care in Rishikesh"
        intro="Established in 2025 at Nirmal Block-A, Aam Bag (Gali No. 02), Shivaji Nagar, Rishikesh, N.G.D. Homoeopathic Pharmacy College and Hospital proudly introduces Rishikesh's very first and only dedicated specialized dental hospital, alongside our trusted advanced homoeopathic consultations and charitable healthcare services."
        className="[&>p]:text-justify"
        crumbs={[{ label: 'Hospital & Services', to: '/hospital-services' }]}
      />

      <section className="section section-alt">
        <div className="container">
          <h2>Services</h2>
          <div className="card-grid">
            {SERVICES.map((s) => (
              <article className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>

              </article>
            ))}
          </div>
        </div>
      </section>



      <section className="section">
        <div className="container">
          <h2>Diseases</h2>
          <ul className="disease-grid condition-list">
            {DISEASES.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
