import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import Field from '../components/Field.jsx';
import FormStatus from '../components/FormStatus.jsx';
import { SITE, isPlaceholder } from '../config/site.js';
import { postForm } from '../lib/api.js';

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '', consent: false, website: '' };

function Value({ value }) {
  return isPlaceholder(value) ? <span className="placeholder-tag">{value}</span> : <span>{value}</span>;
}

export default function ContactPage() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message }
  const [sending, setSending] = useState(false);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    const res = await postForm('/api/forms/contact', form);
    setSending(false);
    if (res.ok) {
      setForm(EMPTY);
      setErrors({});
      setStatus({ type: 'success', message: res.message });
    } else {
      setErrors(res.errors || {});
      setStatus({ type: 'error', message: res.message });
    }
  };

  return (
    <>
      <Seo
        path="/contact"
        title="Contact"
        description="Contact Swami Narayan Mission Society Charitable Homoeopathic Hospital in Sheeshamjhadi, Muni Ki Reti, Rishikesh. Send an enquiry or use WhatsApp."
      />
      <PageHero
        eyebrow="Contact"
        title="Contact us"
        intro="Send an enquiry using the form, or reach the hospital by phone or WhatsApp."
        crumbs={[{ label: 'Contact', to: '/contact' }]}
      />

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Visit or call</h2>
            <p>
              N.G.D. Homoeopathic Pharmacy College and Hospital<br />
              Nirmal Block-A, Aam Bag (Gali No. 02),<br />
              Shivaji Nagar, Rishikesh, Uttarakhand, India
            </p>
            <ul className="plain-list">
              <li>Phone: <Value value={SITE.phone} /></li>
              <li>Email: <Value value={SITE.email} /></li>
              <li>Opening hours: <Value value={SITE.hours} /></li>
            </ul>
            <p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the address in Google Maps (new tab)
              </a>
            </p>
            <p className="small muted">
              Replace the bracketed placeholders by setting the VITE_ values in the project .env file.
            </p>
          </div>

          <form className="form" onSubmit={onSubmit} noValidate aria-describedby="contact-status">
            <h2>Send an enquiry</h2>
            <Field id="name" name="name" label="Full name" required autoComplete="name" value={form.name} onChange={onChange} error={errors.name} maxLength={100} />
            <Field id="email" name="email" label="Email address" type="email" required autoComplete="email" value={form.email} onChange={onChange} error={errors.email} maxLength={254} />
            <Field id="phone" name="phone" label="Phone number (optional)" type="tel" autoComplete="tel" value={form.phone} onChange={onChange} error={errors.phone} hint="Include the country code if outside India." maxLength={20} />
            <Field id="subject" name="subject" label="Subject" required value={form.subject} onChange={onChange} error={errors.subject} maxLength={150} />
            <Field id="message" name="message" label="Message" as="textarea" required rows={6} value={form.message} onChange={onChange} error={errors.message} maxLength={2000} hint="Please do not include medical records or sensitive health details in this form." />

            <div className={`checkbox-field ${errors.consent ? 'has-error' : ''}`}>
              <input id="consent" name="consent" type="checkbox" checked={form.consent} onChange={onChange} required aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'consent-error' : undefined} />
              <label htmlFor="consent">I agree that the hospital may use my details to reply to this enquiry. <a href="/privacy-policy">Privacy Policy</a></label>
              {errors.consent && <p id="consent-error" className="field-error">{errors.consent}</p>}
            </div>

            {/* Honeypot: hidden from people and screen readers; bots tend to fill it. */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="website">Website (leave blank)</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
            </div>

            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? 'Sending...' : 'Send enquiry'}
            </button>
            <div id="contact-status">
              <FormStatus status={status?.type} message={status?.message} />
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
