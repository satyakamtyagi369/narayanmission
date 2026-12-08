import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import { SITE, isPlaceholder } from '../config/site.js';

function Config({ value }) {
  return isPlaceholder(value) ? <span className="placeholder-tag">{value}</span> : <span>{value}</span>;
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <Seo
        path="/privacy-policy"
        title="Privacy Policy"
        description="How Swami Narayan Mission Society Charitable Homoeopathic Hospital handles details submitted through its contact and appointment forms."
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        intro="This page explains what the website's forms collect, why, and what happens to the information."
        crumbs={[{ label: 'Privacy Policy', to: '/privacy-policy' }]}
      />

      <section className="section">
        <div className="container narrow prose">
          <aside className="notice">
            <p>
              <strong>Draft for review.</strong> The retention period, data controller details and contact for privacy
              requests must be confirmed by the hospital before this policy is published.
            </p>
          </aside>

          <h2>What we collect</h2>
          <p>The website has two forms. Each sends the information you type into it, and nothing else is stored on the website:</p>
          <ul>
            <li><strong>Contact form:</strong> name, email address, phone number (optional), subject, message and your consent.</li>
            <li><strong>Appointment request:</strong> name, phone number, email address (optional), preferred date and time of day, a broad enquiry category (optional) and your consent.</li>
          </ul>
          <p>Please do not include detailed medical records or sensitive health information in the message fields.</p>

          <h2>Why we use it</h2>
          <p>
            We use these details only to reply to your enquiry or to contact you about an appointment request. A request
            made through the website is not a confirmed appointment; the hospital confirms it by contacting you.
          </p>

          <h2>How emails are handled</h2>
          <p>
            When you submit a form, the website sends an email to the hospital's enquiries inbox. The email is sent from
            a verified sender address controlled by the Society. Your email address is placed in the "reply-to" field so
            the hospital can reply to you directly. Your details are not added to any mailing list.
          </p>

          <h2>Storage and retention</h2>
          <p>
            The website does not keep a database of enquiries. Submissions exist as emails in the hospital's inbox.
            Retention in the inbox: <Config value="[CONFIGURE RETENTION PERIOD]" />.
          </p>
          <p>
            The web hosting provider may keep standard server logs, which can include your IP address and the time of
            your visit. The website's code is designed not to log the contents of form submissions.
          </p>

          <h2>Sharing</h2>
          <p>We do not sell your information. Details are shared only with people who need them to handle your enquiry.</p>

          <h2>Your choices</h2>
          <p>
            You may ask us to see, correct or delete the details you sent, and you may withdraw consent at any time. Contact
            the hospital using the details below.
          </p>

          <h2>Contact for privacy matters</h2>
          <ul className="plain-list">
            <li>Email: <Config value={SITE.email} /></li>
            <li>Phone: <Config value={SITE.phone} /></li>
            <li>Address: {SITE.address.streetAddress}, {SITE.address.addressLocality}, {SITE.address.addressRegion}, India</li>
          </ul>

          <p className="small muted">Last updated: <Config value="[CONFIGURE DATE]" /></p>
        </div>
      </section>
    </>
  );
}
