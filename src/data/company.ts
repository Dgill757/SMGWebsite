// Single source of truth for company facts shown on the site.
// Do not hard-code the phone number, address or email anywhere else.

export const COMPANY = {
  brand: 'Summit Voice AI',
  parent: 'Summit Systems',
  division: 'Summit Voice AI',
  divisionLine: 'Summit Voice AI, a division of Summit Systems',
  // Existing legal entity. Use in legal pages and JSON-LD legalName only.
  legalEntity: 'Summit Marketing Group LLC, doing business as Summit Systems',
  legalName: 'Summit Marketing Group LLC',
  founder: 'Dan Gill III',
  founderTitle: 'Founder, Summit Systems',
  founderLinkedIn: 'https://www.linkedin.com/in/dan-gill/',
  phone: '(240) 474-0668',
  phoneHref: 'tel:+12404740668',
  phoneE164: '+12404740668',
  email: 'dan@summitmktggroup.com',
  emailHref: 'mailto:dan@summitmktggroup.com',
  address: {
    street: '12410 Milestone Center Drive, Suite 600',
    city: 'Germantown',
    state: 'MD',
    zip: '20876',
    line: '12410 Milestone Center Drive, Suite 600, Germantown, MD 20876',
  },
  site: 'https://www.summitvoiceai.com',
  // The other Summit sites. Leave a value empty until that site is live: an empty value
  // renders the name as plain text and keeps it out of the schema, llms files and footer links.
  sites: {
    systems: 'https://summitprosystems.com',
    marketing: '', // summitmarketinggroup.co had no website on 2026-12-19
    estimates: '', // summitestimates.com was a parked page on 2026-12-19
  },
  effectiveDate: 'December 16, 2026',
} as const;

// Customers click these paths on our own domain. Redirects live in vercel.json.
export const BOOKING_LINKS = {
  book: '/book',
  demo: '/demo',
} as const;

// The exact guarantee wording. Use it as written wherever a guarantee is mentioned.
export const IMPLEMENTATION_GUARANTEE =
  'If we do not deploy the agreed system within 30 days of you completing onboarding, we keep working with no management fee until it is live.';

// Confirmed by Dan Gill III on 2026-12-16. Built from years of consulting work
// with roofing and service companies plus current clients.
export const PROOF = {
  companies: '42+',
  revenueRecovered: '$84M+',
  // The two industry figures below were checked against their sources on 2026-12-19 (see SOURCES).
  unanswered: '48%',
  unansweredLabel: 'of calls to home service businesses are not answered by a person',
  averageJob: '$9,500',
  basis: 'Built from years of consulting work with roofing and service companies, plus current clients.',
} as const;

/**
 * Where the two industry figures come from. Read on 2026-12-19.
 * - Invoca's report says "Across home services, 52% of calls are answered by a person." 48% is the remainder.
 *   (The older "67% of calls to small businesses go unanswered" line had no traceable source and was retired.)
 * - Angi's national average roof replacement cost is $9,613 across 32,999 projects. $9,500 is that figure rounded.
 */
export const SOURCES = {
  unanswered: {
    short: 'Invoca, 2026',
    label: 'Invoca, Home Services Lead Conversion Benchmarks Report, 2026',
    url: 'https://www.invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026',
  },
  averageJob: {
    short: 'Angi, 2026',
    label: 'Angi, national average roof replacement cost, 2026 ($9,613 across 32,999 projects)',
    url: 'https://www.angi.com/articles/how-much-does-roof-replacement-cost.htm',
  },
} as const;
