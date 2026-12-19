// The short list of services: what the footer and the home page need to link to them.
// The full copy for each service page lives in ./services.ts and loads only with that page.
// The build fails if this list and services.ts disagree (see scripts/prerender.mjs).
export interface ServiceLink { slug: string; title: string; short: string }

export const SERVICE_LINKS: ServiceLink[] = [
  { slug: 'voice-ai-receptionist', title: 'Voice AI receptionist for contractors', short: 'Answers every call 24/7, asks the right questions and books the job.' },
  { slug: 'revenue-leak-audit', title: 'Revenue leak audit', short: 'We look at your calls, follow-up and CRM and find where the money leaks out.' },
  { slug: 'missed-call-recovery', title: 'Missed call recovery', short: 'Turn calls that go to voicemail into booked jobs.' },
  { slug: 'crm-follow-up-automation', title: 'CRM and follow-up automation', short: 'Speed to lead, estimate rescue and database reactivation that run themselves.' },
  { slug: 'ai-automations', title: 'Business systems builder and AI automations', short: 'Custom automations that tie your phones, CRM, calendar and reporting together.' },
  { slug: 'seo', title: 'SEO for roofing and home service companies', short: 'Local search work that gets the right homeowners to find you first.' },
  { slug: 'smart-websites', title: 'Smart website builder', short: 'New websites built to turn visitors into calls and booked jobs.' },
  { slug: 'review-automation', title: 'Review automation', short: 'Ask happy customers for a Google review right after the job.' },
  { slug: 'estimating-software', title: 'Estimating software (Summit Estimates)', short: 'Faster, more consistent estimates for roofing and home service companies.' },
];
