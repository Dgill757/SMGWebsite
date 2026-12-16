import React from 'react';
import { Helmet } from 'react-helmet-async';
import { COMPANY } from '@/data/company';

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

const defaultTitle = 'Summit Voice AI | Voice AI Receptionist and Missed Call Recovery for Contractors';
const defaultDescription =
  'Summit Voice AI, a division of Summit Systems. A voice AI receptionist that answers every call 24/7 and books the job for roofers and contractors nationwide. Revenue leak audits, missed call recovery and business automation.';
const defaultKeywords = [
  'voice AI receptionist',
  'AI receptionist for contractors',
  'AI receptionist for roofers',
  'business systems builder',
  'revenue leak audit',
  'automation specialist',
  'missed call recovery',
  'smart website builder',
  'SEO for roofers',
  'estimating software for roofers',
  'CRM and follow-up automation',
  'Summit Voice AI',
  'Summit Systems',
  'Germantown Maryland',
  'Frederick Maryland',
];
const defaultOgImage = '/brand/og-summit-voice-ai.png';

// Business profiles only. No personal pages.
export const SAME_AS = [
  'https://www.linkedin.com/company/summitsystemshq/',
  'https://www.instagram.com/summitsystemshq/',
  'https://www.facebook.com/summitsystemshq',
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
      <meta property="og:image:alt" content="Summit Voice AI, a division of Summit Systems. Voice AI receptionist, missed call recovery and automation for contractors." />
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

export const AREA_SERVED = [
  { '@type': 'Country', name: 'United States' },
  { '@type': 'State', name: 'Maryland' },
  { '@type': 'City', name: 'Frederick, Maryland' },
  { '@type': 'City', name: 'Germantown, Maryland' },
  { '@type': 'AdministrativeArea', name: 'Washington DC and Baltimore metro area' },
];

// Organization schema. legalName is the existing legal entity. No price, rating or review data.
export const getOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${siteUrl}/#organization`,
  name: COMPANY.brand,
  alternateName: COMPANY.divisionLine,
  legalName: COMPANY.legalName,
  parentOrganization: { '@type': 'Organization', name: COMPANY.parent, url: siteUrl },
  url: siteUrl,
  logo: `${siteUrl}/brand/summit-systems-lockup-light.png`,
  image: `${siteUrl}/brand/og-summit-voice-ai.png`,
  email: COMPANY.email,
  telephone: COMPANY.phoneE164,
  address,
  areaServed: AREA_SERVED,
  sameAs: SAME_AS,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: COMPANY.phoneE164,
    email: COMPANY.email,
    contactType: 'sales',
    areaServed: 'US',
    availableLanguage: ['English'],
  },
  brand: { '@type': 'Brand', name: COMPANY.brand },
  knowsAbout: [
    'Voice AI receptionists',
    'Revenue leak audits',
    'Missed call recovery',
    'CRM and follow-up automation',
    'AI automations',
    'SEO for contractors',
    'Smart website design',
    'Review automation',
    'Estimating software',
  ],
  department: [
    { '@type': 'Organization', name: 'Summit Marketing Group', description: 'Sister division of Summit Systems. SEO, smart websites and marketing for contractors and service companies.' },
    { '@type': 'Organization', name: 'Summit Estimates', description: 'Sister division of Summit Systems. Roof estimating and estimating software for roofing and home service companies.' },
  ],
  description:
    'Summit Voice AI, a division of Summit Systems, builds voice AI receptionists that answer every call 24/7 and book the job for roofers and home service companies nationwide. We also run revenue leak audits and build missed call recovery, CRM follow-up, AI automations, SEO and smart websites. Based in Germantown and Frederick, Maryland.',
});

export const getWebsiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: COMPANY.brand,
  alternateName: [COMPANY.divisionLine, 'Summit Systems'],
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
  provider: { '@id': `${siteUrl}/#organization` },
  url: `${siteUrl}/industries/${industryName.toLowerCase().replace(/\s+/g, '-')}`,
  areaServed: [{ '@type': 'Country', name: areaName }, { '@type': 'State', name: 'Maryland' }],
});

// Service schema for the /services pages
export const getSystemsServiceSchema = (slug: string, name: string, description: string, serviceType: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType,
  description,
  url: `${siteUrl}/services/${slug}`,
  provider: { '@id': `${siteUrl}/#organization` },
  areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'State', name: 'Maryland' }],
  audience: { '@type': 'Audience', audienceType: 'Roofing, home service and other contractor companies' },
});

export const getBreadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${siteUrl}${it.path}`,
  })),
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
