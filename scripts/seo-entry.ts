// Build-time entry bundled by scripts/prerender.mjs with esbuild. Never imported by the app.
export { COMPANY, PROOF, SOURCES, IMPLEMENTATION_GUARANTEE, BOOKING_LINKS } from '../src/data/company';
export { COUNTER_STATS, SECONDARY_FACTS, CASE_STUDIES, CLIENT_TESTIMONIALS, COMPANY_TESTIMONIALS } from '../src/data/proof';
export { SERVICES } from '../src/data/services';
export { SERVICE_LINKS } from '../src/data/serviceLinks';
export { articles } from '../src/data/articles';
export * from '../src/data/seoRoutes';
export * from '../src/lib/seo';
export { TRACKING, trackingHead } from '../src/data/tracking';
