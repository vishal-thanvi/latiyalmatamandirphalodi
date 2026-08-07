import React from 'react';
import { Helmet } from 'react-helmet-async';

const DEFAULT_TITLE = "श्री लटियाल माता मंदिर, फलोदी (राजस्थान) | Shri Latiyal Mata Mandir, Phalodi";
const DEFAULT_DESCRIPTION = "श्री लटियाल माता मंदिर, फलोदी (राजस्थान) की आधिकारिक वेबसाइट। खेजड़लेरी राय भवानी कुलदेवी के दर्शन, आरती का समय, इतिहास, समाचार, उत्सव एवं दान संबंधी जानकारी।";
const DEFAULT_KEYWORDS = "श्री लटियाल माता मंदिर, लटियाल माता, लटियाल माता मंदिर, लटियाल माता फलोदी, फलोदी मंदिर, खेजड़लेरी राय भवानी, कुलदेवी, Shri Latiyal Mata Mandir, Latiyal Mata, Latiyal Mata Mandir, Latiyal Mata Temple, Latiyal Mata Phalodi, Khejhadleri Rai Bhawani, Phalodi Temple, Rajasthan Temple";
const SITE_URL = "https://vishal-thanvi.github.io/latiyalmatamandirphalodi";

/**
 * Reusable SEO Component for managing Meta Tags, OpenGraph, Twitter Cards, Canonical URLs & Schema.org JSON-LD scripts
 */
const SEO = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  canonical = "/",
  image = "/assets/hero/background.jpg",
  type = "website",
  schema = null,
}) => {
  const fullCanonicalUrl = canonical.startsWith('http')
    ? canonical
    : `${SITE_URL}${canonical.startsWith('/') ? canonical : `/${canonical}`}`;

  const fullImageUrl = image.startsWith('http')
    ? image
    : `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={fullCanonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="श्री लटियाल माता मंदिर, फलोदी" />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImageUrl} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullCanonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImageUrl} />

      {/* JSON-LD Schema.org Structured Data */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
