import { Helmet } from 'react-helmet-async';
import { SITE } from '../config/site.js';

// Only details confirmed in the source or supplied by the hospital are included.
// Telephone, email and opening hours are added only once they are configured.
export default function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE.url,
    logo: `${SITE.url}/assets/images/swami-narayan-mission-logo.jpg`,
    description:
      'Charitable homoeopathic hospital run by Swami Narayan Mission Society in Rishikesh, Uttarakhand.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.addressLocality,
      addressRegion: SITE.address.addressRegion,
      addressCountry: SITE.address.addressCountry,
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}
