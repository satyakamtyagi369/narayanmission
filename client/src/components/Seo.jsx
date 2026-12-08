import { Helmet } from 'react-helmet-async';
import { SITE } from '../config/site.js';

export default function Seo({ title, description, path = '/' }) {
  const fullTitle = title ? `${title} | ${SITE.shortName}` : SITE.name;
  const canonical = `${SITE.url}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
}
