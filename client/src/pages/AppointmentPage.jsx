import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import Field from '../components/Field.jsx';
import FormStatus from '../components/FormStatus.jsx';
import { postForm } from '../lib/api.js';

const EMPTY = {
  name: '',
  phone: '',
  email: '',
  preferredDate: '',
  preferredTime: '',
  enquiryCategory: '',
  consent: false,
  website: '',
};

const TIME_OPTIONS = [
  { value: '', label: 'Select a time of day' },
  { value: 'morning', label: 'Morning' },
  { value: 'afternoon', label: 'Afternoon' },
  { value: 'evening', label: 'Evening' },
  { value: 'no-preference', label: 'No preference' },
];

const CATEGORY_OPTIONS = [
  { value: '', label: 'Prefer not to say / not sure' },
  { value: 'general-enquiry', label: 'General enquiry' },
  { value: 'chronic-condition', label: 'Long-term condition' },
  { value: 'acute-illness', label: 'Recent illness' },
  { value: 'women-health', label: "Women's health" },
  { value: 'child-health', label: 'Child health' },
  { value: 'other', label: 'Other' },
];

function todayIso() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function AppointmentPage() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    const payload = { ...form, enquiryCategory: form.enquiryCategory || 'not-specified' };
    const res = await postForm('/api/forms/appointment', payload);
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
        path="/appointment-request"
        title="Appointment Request"
        description="Request an appointment at Swami Narayan Mission Society Charitable Homoeopathic Hospital, Rishikesh. A request is not a confirmed appointment; the hospital will contact you."
      />
      <PageHero
        eyebrow="Appointments"
        title="Appointment request"
        intro="Use this form to ask for an appointment. Submitting it is a request only, not a confirmed booking."
        crumbs={[{ label: 'Appointment Request', to: '/appointment-request' }]}
      />

      <section className="section">
        <div className="container narrow">


          <form className="form" onSubmit={onSubmit} noValidate aria-describedby="appointment-status">
            <Field id="a-name" name="name" label="Full name" required autoComplete="name" value={form.name} onChange={onChange} error={errors.name} maxLength={100} />
            <Field id="a-phone" name="phone" label="Phone number" type="tel" required autoComplete="tel" value={form.phone} onChange={onChange} error={errors.phone} hint="The team will use this number to confirm." maxLength={20} />
            <Field id="a-email" name="email" label="Email address (optional)" type="email" autoComplete="email" value={form.email} onChange={onChange} error={errors.email} maxLength={254} />
            <Field id="a-date" name="preferredDate" label="Preferred date" type="date" required min={todayIso()} value={form.preferredDate} onChange={onChange} error={errors.preferredDate} hint="Requests can be made up to 90 days ahead." />
            <Field id="a-time" name="preferredTime" label="Preferred time of day" as="select" required options={TIME_OPTIONS} value={form.preferredTime} onChange={onChange} error={errors.preferredTime} />
            <Field id="a-category" name="enquiryCategory" label="Broad enquiry category (optional)" as="select" options={CATEGORY_OPTIONS} value={form.enquiryCategory} onChange={onChange} error={errors.enquiryCategory} hint="A general choice only. Do not include detailed medical information." />

            <div className={`checkbox-field ${errors.consent ? 'has-error' : ''}`}>
              <input id="a-consent" name="consent" type="checkbox" checked={form.consent} onChange={onChange} required aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'a-consent-error' : undefined} />
              <label htmlFor="a-consent">
                I agree that the hospital may use these details to contact me about this request. <a href="/privacy-policy">Privacy Policy</a>
              </label>
              {errors.consent && <p id="a-consent-error" className="field-error">{errors.consent}</p>}
            </div>

            <div className="hp-field" aria-hidden="true">
              <label htmlFor="a-website">Website (leave blank)</label>
              <input id="a-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
            </div>

            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? 'Submitting...' : 'Submit request'}
            </button>
            <div id="appointment-status">
              <FormStatus status={status?.type} message={status?.message} />
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
