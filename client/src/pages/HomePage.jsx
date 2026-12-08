import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import OrganizationJsonLd from '../components/OrganizationJsonLd.jsx';
import MedicalDisclaimer from '../components/MedicalDisclaimer.jsx';
import { SERVICES, TIMELINE, OUTREACH_AREAS } from '../data/content.js';

const HISTORY_HIGHLIGHTS = TIMELINE.filter((t) => ['March 1979', '1989', '1991'].includes(t.date));

export default function HomePage() {
  return (
    <>
      <Seo
        path="/"
        title="Homoeopathic Hospital in Rishikesh"
        description="N.G.D. Homoeopathic Pharmacy College and Hospital in • Nirmal Block-A, Aam Bag (Gali No. 02), Shivaji Nagar, Rishikesh a seva-centred homoeopathic hospital rooted in ashram tradition."
      />
      <OrganizationJsonLd />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Seva is worship</p>
            <h1>Healing rooted in an ashram tradition</h1>
            <p className="lead">
              N.G.D. Homoeopathic Pharmacy College and Hospital, Nirmal Block-A, Aam Bag (Gali No. 02), Shivaji Nagar, Rishikesh, Dehradun, Uttarakhand - 249203
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/appointment-request">Request an appointment</Link>
              <Link className="btn btn-outline" to="/our-history">Read our history</Link>
            </div>
            <p className="small">Submitting a request is not a confirmed appointment. The hospital will contact you to confirm.</p>
          </div>
          <figure className="hero-figure">
            <img
              src="/assets/images/hospital-building.jpg"
              alt="Exterior of the hospital building with white balconies and an ambulance parked at the entrance"
              width="960"
              height="1280"
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Our mission</h2>
            <p>
              The Society was founded on the principle that service to society is service to God. Its work brings
              charitable homoeopathic care, health awareness, environmental responsibility and social welfare together
              under one ashram tradition.
            </p>
            <p>
              <Link to="/about-mission">Read about the mission and its objectives</Link>
            </p>
          </div>
          <div>
            <h2>Founder</h2>
            <p>
              Dr. Swami Narayan Das Ji Maharaj began the charitable clinic in 1989, and the Society was established in
              1991, according to the historical source.
            </p>
            <p>
              <Link to="/founder">Learn about the founder</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2>History highlights</h2>
          <div className="card-grid">
            {HISTORY_HIGHLIGHTS.map((item) => (
              <article className="card" key={item.date}>
                <p className="card-kicker">{item.date}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="section-link"><Link to="/our-history">View the full timeline</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Hospital and services</h2>
          <p className="muted">Services are shown as pending verification. Please confirm details with the hospital.</p>
          <div className="card-grid">
            {SERVICES.map((s) => (
              <article className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="badge">{s.status}</span>
              </article>
            ))}
          </div>
          <p className="section-link"><Link to="/hospital-services">More about the hospital</Link></p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2>Community work</h2>
          <ul className="check-list">
            {OUTREACH_AREAS.slice(0, 3).map((a) => (
              <li key={a.title}><strong>{a.title}.</strong> {a.text}</li>
            ))}
          </ul>
          <p className="section-link"><Link to="/community-outreach">See community outreach</Link></p>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Want to speak with the hospital?</h2>
            <p>Send an enquiry, or request an appointment and the team will contact you to confirm.</p>
          </div>
          <div className="btn-row">
            <Link className="btn btn-gold" to="/contact">Contact us</Link>
            <Link className="btn btn-outline-light" to="/appointment-request">Appointment request</Link>
          </div>
        </div>
      </section>

      {/*<section className="section">
        <div className="container">
          <MedicalDisclaimer />
        </div>
      </section>*/}
    </>
  );
}
