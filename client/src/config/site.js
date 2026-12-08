// Central site configuration. Values marked [CONFIGURE ...] are placeholders
// and must be set in the project-root .env file (VITE_* keys) before publishing.
// Do not replace them with guessed values.

const env = import.meta.env;

export const SITE = {
  name: 'Nritygopal dass Homoeopathic Pharmacy College and Hospital',
  shortName: 'N.G.D. Homoeopathic Pharmacy College and Hospital',
  founderName: 'Dr. Swami Narayan Das Ji Maharaj',
  url: (env.VITE_SITE_URL || 'https://YOUR-DOMAIN.example').replace(/\/$/, ''),
  address: {
    streetAddress: 'Nirmal Block-A, Aam Bag (Gali No. 02), Shivaji Nagar',
    addressLocality: 'Rishikesh',
    addressRegion: 'Uttarakhand',
    addressCountry: 'IN',
  },
  phone: env.VITE_PHONE || '+91 9412933655',
  email: env.VITE_EMAIL || 'drnarayandass@gmail.com',
  hours: env.VITE_HOURS || 'Monday – Saturday: 10:00 AM – 1:00 PM and 4:00 PM – 7:00 PM',
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER || '+91 9412933655').replace(/\D/g, ''),
  mapsQuery: 'Nirmal Block-A, Aam Bag (Gali No. 02), Shivaji Nagar, Rishikesh, Dehradun, Uttarakhand - 249203, India',
};

export function isPlaceholder(value) {
  return typeof value === 'string' && value.startsWith('[CONFIGURE');
}
