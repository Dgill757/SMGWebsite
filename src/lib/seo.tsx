import React from 'react';
import { Helmet } from 'react-helmet-async';
import { COMPANY } from '@/data/company';
import { getRouteMeta } from '@/data/seoRoutes';

// This module has two consumers:
//   1. The browser: the <SEO /> component renders head tags with react-helmet-async.
//   2. The build: scripts/prerender.mjs bundles this file for Node and calls the pure functions
//      (buildSeoTags and the get...Schema helpers) to write static HTML for every route.
// Keep the pure functions free of browser APIs so both sides emit identical tags.

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
  noIndex?: boolean;
  schema?: object | object[];
  type?: 'website' | 'article';
  publishedTime?: string;
}

const siteUrl = COMPANY.site;

const defaultTitle = 'Voice AI Receptionist for Contractors | Summit Voice AI';
const defaultDescription =
  'Summit Voice AI answers every call 24/7 and books the job for roofers and contractors nationwide. Missed call recovery, revenue leak audits and automation.';
export const DEFAULT_KEYWORDS = [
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
const OG_IMAGE_ALT = 'Summit Voice AI, a division of Summit Systems. Voice AI receptionist, missed call recovery and automation for contractors.';

// Business profiles only. No personal pages.
export const SAME_AS = [
  'https://www.linkedin.com/company/summitsystemshq/',
  'https://www.instagram.com/summitsystemshq/',
  'https://www.facebook.com/summitsystemshq',
];

type MetaTag = { name?: string; property?: string; content: string };
type LinkTag = { rel: string; href: string };
export interface SeoTags {
  title: string;
  meta: MetaTag[];
  links: LinkTag[];
}

const absolute = (url: string) => (url.startsWith('http') ? url : `${siteUrl}${url.startsWith('/') ? '' : '/'}${url}`);

// Resolves a page's SEO props into a flat list of head tags. A route entry in
// src/data/seoRoutes.ts (title and description) wins over what a page passes in, so the
// runtime head always matches the prerendered head.
export const buildSeoTags = (props: SEOProps): SeoTags => {
  const canonical = props.canonical ?? '';
  const routeMeta = getRouteMeta(canonical || '/');
  const title = routeMeta?.title ?? props.title ?? defaultTitle;
  const description = routeMeta?.description ?? props.description ?? defaultDescription;
  const keywords = props.keywords ?? DEFAULT_KEYWORDS;
  const ogImage = absolute(props.ogImage ?? defaultOgImage);
  const canonicalUrl = canonical ? absolute(canonical) : siteUrl;
  const isDefaultImage = ogImage.endsWith(defaultOgImage);
  const ogType = props.type ?? (canonical.startsWith('/articles/') ? 'article' : 'website');

  const meta: MetaTag[] = [
    { name: 'description', content: description },
    { name: 'keywords', content: keywords.join(', ') },
    { property: 'og:type', content: ogType },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:alt', content: OG_IMAGE_ALT },
    ...(isDefaultImage
      ? [
          { property: 'og:image:width', content: '1200' },
          { property: 'og:image:height', content: '630' },
        ]
      : []),
    { property: 'og:url', content: canonicalUrl },
    { property: 'og:site_name', content: COMPANY.brand },
    { property: 'og:locale', content: 'en_US' },
    ...(ogType === 'article' && props.publishedTime
      ? [
          { property: 'article:published_time', content: props.publishedTime },
          { property: 'article:author', content: COMPANY.founder },
        ]
      : []),
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: ogImage },
    { name: 'twitter:image:alt', content: OG_IMAGE_ALT },
    ...(props.noIndex ? [{ name: 'robots', content: 'noindex, nofollow' }] : []),
  ];

  return { title, meta, links: [{ rel: 'canonical', href: canonicalUrl }] };
};

export const SEO: React.FC<SEOProps> = (props) => {
  const { title, meta, links } = buildSeoTags(props);
  const schemaArray = props.schema ? (Array.isArray(props.schema) ? props.schema : [props.schema]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      {meta.map((m) => (
        <meta key={m.name ?? m.property} {...(m.name ? { name: m.name } : { property: m.property })} content={m.content} />
      ))}
      {links.map((l) => (
        <link key={l.rel} rel={l.rel} href={l.href} />
      ))}
      {schemaArray.map((schemaObj, index) => (
        <script key={`schema-${index}`} type="application/ld+json">
          {JSON.stringify(schemaObj)}
        </script>
      ))}
    </Helmet>
  );
};

// ---------------------------------------------------------------------------
// Structured data (schema.org JSON-LD). No price, rating or review markup anywhere.
// ---------------------------------------------------------------------------

const ctx = 'https://schema.org';
export const ID = {
  org: `${siteUrl}/#organization`,
  parent: `${siteUrl}/#summit-systems`,
  marketing: `${siteUrl}/#summit-marketing-group`,
  estimates: `${siteUrl}/#summit-estimates`,
  founder: `${siteUrl}/#founder`,
  website: `${siteUrl}/#website`,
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

const SERVICE_CATALOG = [
  ['Voice AI receptionist for contractors', 'voice-ai-receptionist'],
  ['Revenue leak audit', 'revenue-leak-audit'],
  ['Missed call recovery', 'missed-call-recovery'],
  ['CRM and follow-up automation', 'crm-follow-up-automation'],
  ['Business systems builder and AI automations', 'ai-automations'],
  ['SEO for roofing and home service companies', 'seo'],
  ['Smart website builder', 'smart-websites'],
  ['Review automation', 'review-automation'],
  ['Estimating software', 'estimating-software'],
];

const DIVISION_IDS: Record<string, string> = {
  'Summit Voice AI': ID.org,
  'Summit Systems': ID.parent,
  'Summit Marketing Group': ID.marketing,
  'Summit Estimates': ID.estimates,
};

// The Summit Voice AI node. ProfessionalService is a LocalBusiness subtype, so this is also the
// local business entity for the Germantown address.
export const getOrganizationSchema = () => ({
  '@context': ctx,
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ID.org,
  name: COMPANY.brand,
  alternateName: COMPANY.divisionLine,
  legalName: COMPANY.legalName,
  parentOrganization: { '@id': ID.parent },
  url: siteUrl,
  logo: `${siteUrl}/brand/summit-systems-lockup-light.png`,
  image: `${siteUrl}/brand/og-summit-voice-ai.png`,
  slogan: 'Never miss another job. A voice AI receptionist for contractors.',
  email: COMPANY.email,
  telephone: COMPANY.phoneE164,
  address,
  geo: { '@type': 'GeoCoordinates', latitude: 39.1732, longitude: -77.2717 },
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
  founder: { '@id': ID.founder },
  knowsAbout: [
    'Voice AI receptionists',
    'AI receptionist for contractors',
    'Missed call recovery',
    'Revenue leak audits',
    'CRM and follow-up automation',
    'AI automations',
    'Business systems',
    'SEO for contractors',
    'Smart website design',
    'Review automation',
    'Estimating software',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Summit Voice AI services',
    itemListElement: SERVICE_CATALOG.map(([name, slug]) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name, url: `${siteUrl}/services/${slug}` },
    })),
  },
  description:
    'Summit Voice AI, a division of Summit Systems, builds voice AI receptionists that answer every call 24/7 and book the job for roofers and home service companies nationwide. We also run revenue leak audits and build missed call recovery, CRM follow-up, AI automations, SEO and smart websites. Based in Germantown and Frederick, Maryland.',
});

// Parent company and sister divisions, so the entity relationships are explicit.
export const getSummitSystemsSchema = () => ({
  '@context': ctx,
  '@type': 'Organization',
  '@id': ID.parent,
  name: COMPANY.parent,
  legalName: COMPANY.legalName,
  url: COMPANY.sites.systems || siteUrl,
  logo: `${siteUrl}/brand/summit-systems-lockup-light.png`,
  sameAs: COMPANY.sites.systems ? [COMPANY.sites.systems, ...SAME_AS] : SAME_AS,
  address,
  telephone: COMPANY.phoneE164,
  email: COMPANY.email,
  founder: { '@id': ID.founder },
  subOrganization: [{ '@id': ID.org }, { '@id': ID.marketing }, { '@id': ID.estimates }],
  description:
    'Summit Systems is the parent company of Summit Voice AI, Summit Marketing Group and Summit Estimates. It audits, builds and optimizes the systems behind roofing and home service companies.',
});

export const getSisterDivisionSchemas = () => [
  {
    '@context': ctx,
    '@type': 'Organization',
    '@id': ID.marketing,
    name: 'Summit Marketing Group',
    parentOrganization: { '@id': ID.parent },
    url: COMPANY.sites.marketing || siteUrl,
    description: 'Division of Summit Systems. SEO, smart websites and marketing for roofing, contractor and home service companies.',
  },
  {
    '@context': ctx,
    '@type': 'Organization',
    '@id': ID.estimates,
    name: 'Summit Estimates',
    parentOrganization: { '@id': ID.parent },
    url: COMPANY.sites.estimates || siteUrl,
    description: 'Division of Summit Systems. Roof estimating and estimating software for roofing and home service companies.',
  },
];

export const getFounderSchema = () => ({
  '@context': ctx,
  '@type': 'Person',
  '@id': ID.founder,
  name: COMPANY.founder,
  jobTitle: 'Founder',
  url: COMPANY.founderLinkedIn,
  sameAs: [COMPANY.founderLinkedIn],
  worksFor: { '@id': ID.parent },
});

export const getWebsiteSchema = () => ({
  '@context': ctx,
  '@type': 'WebSite',
  '@id': ID.website,
  name: COMPANY.brand,
  alternateName: [COMPANY.divisionLine, 'Summit Systems'],
  url: siteUrl,
  inLanguage: 'en-US',
  publisher: { '@id': ID.org },
});

// Entity graph emitted on every prerendered page.
export const getSiteGraphSchemas = () => [
  getOrganizationSchema(),
  getSummitSystemsSchema(),
  ...getSisterDivisionSchemas(),
  getFounderSchema(),
  getWebsiteSchema(),
];

// Service schema generator for industry pages
export const getServiceSchema = (industryName: string, description: string, areaName = 'United States') => ({
  '@context': ctx,
  '@type': 'Service',
  serviceType: `AI voice receptionist for ${industryName}`,
  name: `Summit Voice AI for ${industryName}`,
  description,
  provider: { '@id': ID.org },
  url: `${siteUrl}/industries/${industryName.toLowerCase().replace(/\s+/g, '-')}`,
  areaServed: [{ '@type': 'Country', name: areaName }, { '@type': 'State', name: 'Maryland' }],
});

// Service schema for the /services pages. The provider is the division that runs the service.
export const getSystemsServiceSchema = (slug: string, name: string, description: string, serviceType: string, division = 'Summit Voice AI') => ({
  '@context': ctx,
  '@type': 'Service',
  '@id': `${siteUrl}/services/${slug}#service`,
  name,
  serviceType,
  description,
  url: `${siteUrl}/services/${slug}`,
  provider: { '@id': DIVISION_IDS[division] ?? ID.org },
  areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'State', name: 'Maryland' }],
  audience: { '@type': 'Audience', audienceType: 'Roofing, home service and other contractor companies' },
});

export const getBreadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': ctx,
  '@type': 'BreadcrumbList',
  '@id': `${siteUrl}${items[items.length - 1]?.path ?? '/'}#breadcrumb`,
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${siteUrl}${it.path}`,
  })),
});

export const getFAQSchema = (faqs: { question: string; answer: string }[]) => ({
  '@context': ctx,
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

export const getWebPageSchema = (opts: {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';
}) => {
  const url = `${siteUrl}${opts.path === '/' ? '' : opts.path}`;
  return {
    '@context': ctx,
    '@type': opts.type ?? 'WebPage',
    '@id': `${opts.path === '/' ? `${siteUrl}/` : url}#webpage`,
    url: opts.path === '/' ? `${siteUrl}/` : url,
    name: opts.name,
    description: opts.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': ID.website },
    about: { '@id': ID.org },
    ...(opts.path === '/' ? {} : { breadcrumb: { '@id': `${url}#breadcrumb` } }),
  };
};

export const getItemListSchema = (name: string, items: { name: string; path: string }[]) => ({
  '@context': ctx,
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    url: `${siteUrl}${it.path}`,
  })),
});

export const getArticleSchema = (a: {
  slug: string;
  title: string;
  description: string;
  published_at: string;
  tags: string[];
  category?: string;
  thumbnail?: string;
  wordCount?: number;
}) => ({
  '@context': ctx,
  '@type': 'Article',
  '@id': `${siteUrl}/articles/${a.slug}#article`,
  headline: a.title,
  description: a.description,
  datePublished: a.published_at,
  dateModified: a.published_at,
  inLanguage: 'en-US',
  mainEntityOfPage: `${siteUrl}/articles/${a.slug}`,
  image: absolute(a.thumbnail || defaultOgImage),
  author: { '@type': 'Person', '@id': ID.founder, name: COMPANY.founder, jobTitle: COMPANY.founderTitle, url: COMPANY.founderLinkedIn, sameAs: [COMPANY.founderLinkedIn], worksFor: { '@id': ID.parent } },
  publisher: { '@id': ID.org },
  isPartOf: { '@id': ID.website },
  articleSection: a.category || a.tags[0],
  keywords: a.tags.join(', '),
  about: a.category || a.tags[0],
  ...(a.wordCount ? { wordCount: a.wordCount } : {}),
});

export default SEO;
