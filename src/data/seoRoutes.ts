// SEO route table. Lightweight on purpose: this file is imported by src/lib/seo.tsx at runtime
// and by scripts/prerender.mjs at build time. Do not import article bodies or components here.
//
// What lives here:
//   - STATIC_ROUTES   the fixed pages (sitemap priority, changefreq, lastmod)
//   - INDUSTRY_SLUGS  the /industries/:slug pages (their copy lives in src/data/industries/<slug>.tsx)
//   - ROUTE_META      the title (<= 60 chars) and meta description (<= 155 chars) for every route
// Service and article routes are enumerated from src/data/services.ts and src/data/articles.ts
// at build time, so adding an article or service adds it to the sitemap and the prerender.
// If an article has no ROUTE_META entry the build falls back to its own title and meta_description
// and warns. Keep titles and descriptions free of em dashes and prices.

export const SITE_URL = 'https://www.summitvoiceai.com';

export interface RouteMeta {
  title?: string;
  description?: string;
}

export type ChangeFreq = 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface StaticRoute {
  path: string;
  kind: 'home' | 'page' | 'hub' | 'legal';
  priority: number;
  changefreq: ChangeFreq;
  lastmod: string;
}

// Update lastmod only when the page content really changes.
export const CONTENT_LASTMOD = '2026-12-17';

export const STATIC_ROUTES: StaticRoute[] = [
  { path: '/', kind: 'home', priority: 1.0, changefreq: 'weekly', lastmod: CONTENT_LASTMOD },
  { path: '/how-it-works', kind: 'page', priority: 0.9, changefreq: 'monthly', lastmod: CONTENT_LASTMOD },
  { path: '/results', kind: 'page', priority: 0.9, changefreq: 'monthly', lastmod: CONTENT_LASTMOD },
  { path: '/voice-demos', kind: 'page', priority: 0.9, changefreq: 'monthly', lastmod: CONTENT_LASTMOD },
  { path: '/what-we-build', kind: 'hub', priority: 0.9, changefreq: 'monthly', lastmod: CONTENT_LASTMOD },
  { path: '/calculator', kind: 'page', priority: 0.8, changefreq: 'monthly', lastmod: CONTENT_LASTMOD },
  { path: '/industries', kind: 'hub', priority: 0.7, changefreq: 'monthly', lastmod: CONTENT_LASTMOD },
  { path: '/articles', kind: 'hub', priority: 0.8, changefreq: 'weekly', lastmod: CONTENT_LASTMOD },
  { path: '/terms-of-service', kind: 'legal', priority: 0.2, changefreq: 'yearly', lastmod: '2026-12-16' },
  { path: '/privacy-policy', kind: 'legal', priority: 0.2, changefreq: 'yearly', lastmod: '2026-12-16' },
  { path: '/cookie-policy', kind: 'legal', priority: 0.2, changefreq: 'yearly', lastmod: '2026-12-16' },
  { path: '/gdpr-compliance', kind: 'legal', priority: 0.2, changefreq: 'yearly', lastmod: '2026-12-16' },
];

// Static HTML files that live in public/ and are not part of the React app.
export const PUBLIC_PAGES: { path: string; priority: number; changefreq: ChangeFreq; lastmod: string }[] = [
  { path: '/book', priority: 0.8, changefreq: 'monthly', lastmod: CONTENT_LASTMOD },
];

// home-services is the core ICP. The rest are secondary and carry a lower sitemap priority.
export const INDUSTRY_SLUGS = [
  'roofing',
  'home-services',
  'real-estate',
  'healthcare',
  'legal',
  'automotive',
  'professional-services',
  'landscaping',
  'customer-service',
] as const;

// Slugs that the SEO scripts only publish (sitemap, llms files, prerender) once their copy exists in
// src/pages/IndustryPage.tsx. This lets /industries/roofing be added by the UI work without a second SEO change.
export const OPTIONAL_INDUSTRY_SLUGS = [] as const;

// Articles that stay live but are kept out of the sitemap and llms files. Empty: all articles are listed.
export const SITEMAP_EXCLUDED_ARTICLES: string[] = [];

export const ROUTE_META: Record<string, RouteMeta> = {
  // Static pages
  '/': {
    title: 'Voice AI Receptionist for Contractors | Summit Voice AI',
    description:
      'Summit Voice AI answers every call 24/7 and books the job for roofers and contractors nationwide. Missed call recovery, revenue leak audits and automation.',
  },
  '/how-it-works': {
    title: 'How It Works: Audit, Build, Optimize | Summit Voice AI',
    description:
      'How Summit Voice AI works: we audit your calls and leads for revenue leaks, build the system that closes them, then keep optimizing. Setup is remote.',
  },
  '/results': {
    title: 'Results and Case Studies | Summit Voice AI',
    description:
      'Teo Roofing booked 582 appointments in 12 months at a 55% close rate. See the case studies and track record behind Summit Voice AI.',
  },
  '/voice-demos': {
    title: 'Hear the Voice AI Receptionist Live | Summit Voice AI',
    description:
      'Talk to the voice AI receptionist yourself. Call (240) 474-0668 or listen to demo calls and hear how every call gets answered and booked.',
  },
  '/what-we-build': {
    title: 'Voice AI, Automation, CRM and SEO | Summit Voice AI',
    description:
      'Voice AI receptionist, AI automations, CRM follow-up, SEO, smart websites, review automation and estimating software for roofers and contractors.',
  },
  '/calculator': {
    title: 'Missed Call Calculator for Contractors | Summit Voice AI',
    description:
      'How much are missed calls costing you? Enter calls per day, average job and close rate to see the revenue walking out the door. Free, no email needed.',
  },
  '/industries': {
    title: 'Who We Serve: Roofers and Home Services | Summit Voice AI',
    description:
      'Summit Voice AI starts with roofing and home service companies. See how the same voice AI receptionist helps other businesses that run on inbound calls.',
  },
  '/articles': {
    title: 'Articles for Roofers and Contractors | Summit Voice AI',
    description:
      'Plain-language articles for roofers and home service owners on missed calls, voice AI receptionists, follow-up, reviews, SEO, websites and estimating.',
  },
  '/terms-of-service': {
    title: 'Terms of Service | Summit Voice AI',
    description: 'The terms that apply when you use the services of Summit Systems, including Summit Voice AI.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Summit Voice AI',
    description: 'What Summit Systems and Summit Voice AI collect, how we use it, who we share it with, and how to ask us to delete it.',
  },
  '/cookie-policy': {
    title: 'Cookie Policy | Summit Voice AI',
    description: 'How summitvoiceai.com uses cookies and similar storage, and how to control them.',
  },
  '/gdpr-compliance': {
    title: 'GDPR and Data Rights | Summit Voice AI',
    description: 'How people in the EU and UK can exercise data rights with Summit Systems and Summit Voice AI.',
  },

  // Services
  '/services/voice-ai-receptionist': {
    title: 'AI Receptionist for Contractors | Summit Voice AI',
    description:
      'A voice AI receptionist for roofers and home service contractors. Answers every call 24/7, qualifies the caller and books the job. Hear it live.',
  },
  '/services/revenue-leak-audit': {
    title: 'Revenue Leak Audit for Contractors | Summit Voice AI',
    description:
      'A revenue leak audit finds where your company loses calls, leads and cash: missed calls, slow follow-up, cold estimates and dead CRM contacts.',
  },
  '/services/missed-call-recovery': {
    title: 'Missed Call Recovery for Roofers | Summit Voice AI',
    description:
      'Missed call recovery for roofers and home service companies. About 48% of home service calls never reach a person. We answer, text back and book the job.',
  },
  '/services/crm-follow-up-automation': {
    title: 'CRM and Follow-Up Automation | Summit Voice AI',
    description:
      'CRM setup, speed to lead, estimate follow-up and database reactivation for roofers and home service companies. Built and kept running for you.',
  },
  '/services/ai-automations': {
    title: 'Business Systems and AI Automations | Summit Voice AI',
    description:
      'Business systems builder and automation specialist. AI automations that connect calls, leads, CRM, scheduling and reporting for contractors nationwide.',
  },
  '/services/seo': {
    title: 'SEO for Roofers and Home Services | Summit Voice AI',
    description:
      'SEO for roofing and home service companies from Summit Marketing Group. Local search, Google Business Profile and content that brings in homeowners.',
  },
  '/services/smart-websites': {
    title: 'Smart Website Builder for Contractors | Summit Voice AI',
    description:
      'Smart websites for roofing and home service companies with voice AI, online booking and CRM follow-up built in. New sites that turn visitors into calls.',
  },
  '/services/review-automation': {
    title: 'Review Automation for Contractors | Summit Voice AI',
    description:
      'Automated Google review requests for roofing and home service companies. Ask every customer right after the job and build the reviews that win calls.',
  },
  '/services/estimating-software': {
    title: 'Estimating Software for Roofers | Summit Estimates',
    description:
      'Summit Estimates, a Summit Systems division, builds estimating software that helps roofing and home service companies write faster, consistent estimates.',
  },

  // Industries
  '/industries/home-services': {
    title: 'AI Receptionist for Home Service Companies | Summit Voice AI',
    description:
      'Voice AI receptionist for roofing, HVAC, plumbing, electrical and remodeling companies. Answers every call 24/7, qualifies leads and books the job.',
  },
  '/industries/real-estate': {
    title: 'AI Receptionist for Real Estate | Summit Voice AI',
    description:
      'Voice AI for real estate agents and teams. Answers buyer and seller calls 24/7, qualifies leads and schedules showings while you are with clients.',
  },
  '/industries/healthcare': {
    title: 'AI Receptionist for Healthcare Practices | Summit Voice AI',
    description:
      'Voice AI receptionist for healthcare practices. Answers patient calls 24/7, schedules appointments and handles routine questions without phone trees.',
  },
  '/industries/roofing': {
    title: 'AI Receptionist for Roofing Companies | Summit Voice AI',
    description:
      'A voice AI receptionist for roofing companies. Answers every call 24/7, books the inspection or estimate and follows up on every lead.',
  },
  '/industries/legal': {
    title: 'AI Receptionist for Law Firms | Summit Voice AI',
    description:
      'Voice AI receptionist for law firms. Answers intake calls 24/7, screens potential clients and schedules consultations while you focus on casework.',
  },
  '/industries/automotive': {
    title: 'AI Receptionist for Auto Repair Shops | Summit Voice AI',
    description:
      'Voice AI for auto repair shops and dealerships. Answers calls, handles common questions and books service appointments so no job is missed.',
  },
  '/industries/professional-services': {
    title: 'AI Receptionist for Professional Services | Summit Voice AI',
    description:
      'Voice AI receptionist for accountants, consultants and other professional services. Answers every call, qualifies prospects and books meetings.',
  },
  '/industries/landscaping': {
    title: 'AI Receptionist for Landscaping Companies | Summit Voice AI',
    description:
      'Voice AI receptionist for landscaping and outdoor service companies. Answers every call in busy season and books estimates on your calendar.',
  },
  '/industries/customer-service': {
    title: 'AI Voice Assistant for Call Centers | Summit Voice AI',
    description:
      'Voice AI for customer service teams and call centers. Handles routine inquiries around the clock and routes the complex ones to your people.',
  },

  // Articles (description falls back to the article meta_description or excerpt)
  '/articles/missed-call-revenue-roofers': { title: 'What a Missed Call Costs a Roofing Company | Summit Voice AI' },
  '/articles/voice-ai-receptionist-for-roofers': { title: 'Voice AI Receptionist for Roofers | Summit Voice AI' },
  '/articles/answering-service-vs-ai-receptionist': { title: 'Answering Service vs AI Receptionist | Summit Voice AI' },
  '/articles/speed-to-lead-home-services': { title: 'Speed to Lead for Home Services | Summit Voice AI' },
  '/articles/estimate-follow-up-roofing': { title: 'Estimate Follow-Up for Roofers | Summit Voice AI' },
  '/articles/reactivate-old-leads-crm': {
    title: 'Reactivate Old Leads in Your CRM | Summit Voice AI',
    description:
      'Your CRM is full of people who once asked for a quote. Here is how database reactivation works and how to start waking those leads up.',
  },
  '/articles/review-automation-contractors': { title: 'Review Automation Guide for Contractors | Summit Voice AI' },
  '/articles/seo-for-roofers-basics': { title: 'SEO for Roofers: What Moves the Needle | Summit Voice AI' },
  '/articles/smart-website-for-contractors': { title: 'Smart Websites for Contractors | Summit Voice AI' },
  '/articles/crm-automation-for-contractors': { title: 'CRM Automation for Contractors | Summit Voice AI' },
  '/articles/revenue-leak-audit-checklist': { title: 'Revenue Leak Audit Checklist | Summit Voice AI' },
  '/articles/read-your-call-data': { title: 'Read Your Call Data and Find Lost Jobs | Summit Voice AI' },
  '/articles/after-hours-storm-season-calls': { title: 'After-Hours and Storm Season Calls | Summit Voice AI' },
  '/articles/voice-ai-for-hvac-plumbing': { title: 'Voice AI for HVAC, Plumbing, Electrical | Summit Voice AI' },
  '/articles/roof-estimating-software': { title: 'Roof Estimating Software Guide | Summit Voice AI' },
  '/articles/questions-before-hiring-voice-ai': { title: 'Questions to Ask a Voice AI Vendor | Summit Voice AI' },
  '/articles/voicemail-is-where-leads-die': { title: 'Why Voicemail Kills Roofing Leads | Summit Voice AI' },
  '/articles/book-roof-inspections-automatically': { title: 'Book Roof Inspections Automatically | Summit Voice AI' },
  '/articles/google-business-profile-for-contractors': { title: 'Google Business Profile for Contractors | Summit Voice AI' },
  '/articles/systems-not-a-tool-pile': { title: 'Build a System, Not a Pile of Tools | Summit Voice AI' },
  '/articles/voice-ai-revolution-roofing': { title: 'Voice AI for Roofing and Home Services | Summit Voice AI' },
  '/articles/roofers-recommended-by-chatgpt-google-ai': { title: 'How Roofers Get Found in AI Search | Summit Voice AI' },
  '/articles/summit-systems-summit-voice-ai-summit-marketing-group': { title: 'Summit Systems and Its Divisions | Summit Voice AI' },
  '/articles/first-72-hours-voice-ai-receptionist': { title: 'AI Receptionist Setup: The First 72 Hours | Summit Voice AI' },
};

export const getRouteMeta = (path?: string): RouteMeta | undefined => {
  if (!path) return undefined;
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return ROUTE_META[clean];
};
