import { Link } from 'react-router-dom';
import { SITE, isPlaceholder } from '../config/site.js';

function Value({ value }) {
  return isPlaceholder(value) ? <span className="placeholder-tag">{value}</span> : <span>{value}</span>;
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-title">{SITE.name}</p>
          <p className="footer-muted">
            {SITE.address.streetAddress}, {SITE.address.addressLocality}, {SITE.address.addressRegion}, India
          </p>
          <p className="footer-muted">Seva is worship. Care is offered without discrimination.</p>
        </div>
        <div>
          <p className="footer-title">Contact</p>
          <p>Phone: <Value value={SITE.phone} /></p>
          <p>
            Email:{" "}
            <a
              href={`mailto:${SITE.email}`}
              style={{ cursor: "pointer" }}
            >
              <Value value={SITE.email} />
            </a>
          </p>
          <p>Hours: <Value value={SITE.hours} /></p>
        </div>
        <div>
          <p className="footer-title">Explore</p>
          <ul className="footer-links">
            <li><Link to="/our-history">Our History</Link></li>
            <li><Link to="/hospital-services">Hospital &amp; Services</Link></li>
            <li><Link to="/appointment-request">Appointment Request</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">

        <p className="footer-muted">&copy; {year} N.G.D. Homoeopathic Pharmacy College and Hospital. All rights reserved.</p>
      </div>
    </footer>
  );
}
