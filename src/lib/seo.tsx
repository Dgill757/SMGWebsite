import React from 'react';
import { Helmet } from 'react-helmet-async';
import { COMPANY, PROOF } from '@/data/company';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
  noIndex?: boolean;
  schema?: object | object[];
}

const siteUrl = COMPANY.site;

const defaultTitle = 'Summit Voice AI | AI Receptionist and Revenue Recovery for Roofers';
const defaultDescription = `We find where roofing and home service companies lose calls, leads and cash, fix it, and keep it fixed. Voice AI answers every call 24/7 and books the job. Built from work with ${PROOF.companies} roofing and service companies.`;
const defaultKeywords = [
  'ai receptionist for roofing companies',
  'voice ai roofing',
  'missed call recovery roofing',
  'ai call answering roofing',
  'roofing lead follow up automation',
  'summit voice ai',
  'summit systems',
  'roofing crm automation',
  '24/7 roofing receptionist',
];
const defaultOgImage = '/brand/og-summit-voice-ai.png';

// Business profiles only. No personal pages.
export const SAME_AS = [
  'https://www.linkedin.com/company/summitmarketing-business-growth',
  'https://www.instagram.com/summit_marketing_group_/',
  'https://x.com/SMG_Biz_Growth',
];

export const SEO: React.FC<SEOProps> = ({
  title = defaultTitle,
  description = defaultDescription,
  keywords = defaultKeywords,
  ogImage = defaultOgImage,
  canonical = '',
  noIndex = false,
  schema,
}) => {
  const metaOgImage = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`;
  const canonicalUrl = canonical ? `${siteUrl}${canonical.startsWith('/') ? '' : '/'}${canonical}` : siteUrl;
  const schemaArray = schema ? (Array.isArray(schema) ? schema : [schema]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={metaOgImage} />
      <meta property="og:image:alt" content="Summit Systems. Summit Voice AI answers every call and books the job." />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="Summit Voice AI" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={metaOgImage} />

      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {schemaArray.map((schemaObj, index) => (
        <script key={`schema-${index}`} type="application/ld+json">
          {JSON.stringify(schemaObj)}
        </script>
      ))}
    </Helmet>
  );
};

const address = {
  '@type': 'PostalAddress',
  streetAddress: COMPANY.address.street,
  addressLocality: COMPANY.address.city,
  addressRegion: COMPANY.address.state,
  postalCode: COMPANY.address.zip,
  addressCountry: 'US',
};

// Organization schema. legalName is the existing legal entity. No price, rating or review data.
export const getOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: COMPANY.brand,
  legalName: COMPANY.legalName,
  url: siteUrl,
  logo: `${siteUrl}/brand/summit-systems-lockup-light.png`,
  email: COMPANY.email,
  telephone: COMPANY.phoneE164,
  address,
  sameAs: SAME_AS,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: COMPANY.phoneE164,
    email: COMPANY.email,
    contactType: 'sales',
    availableLanguage: ['English'],
  },
  brand: { '@type': 'Brand', name: COMPANY.division },
  department: [
    { '@type': 'Organization', name: 'Summit Voice AI', url: siteUrl },
    { '@type': 'Organization', name: 'Summit Marketing Group' },
    { '@type': 'Organization', name: 'Summit Estimates' },
  ],
  description: `${COMPANY.divisionLine}. We find where roofing and home service companies lose calls, leads and cash, fix it, and keep it fixed.`,
});

export const getWebsiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: COMPANY.division,
  url: siteUrl,
  publisher: { '@id': `${siteUrl}/#organization` },
});

// Service schema generator for industry pages
export const getServiceSchema = (industryName: string, description: string, areaName = 'United States') => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: `AI voice receptionist for ${industryName}`,
  name: `Summit Voice AI for ${industryName}`,
  description,
  provider: { '@type': 'Organization', name: COMPANY.brand, url: siteUrl },
  url: `${siteUrl}/industries/${industryName.toLowerCase().replace(/\s+/g, '-')}`,
  areaServed: { '@type': 'Country', name: areaName },
});

export const getFAQSchema = (faqs: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

export default SEO;
