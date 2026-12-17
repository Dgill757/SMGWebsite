// Build-time entry bundled by scripts/prerender.mjs with esbuild. Never imported by the app.
export { COMPANY, PROOF, IMPLEMENTATION_GUARANTEE, BOOKING_LINKS } from '../src/data/company';
export { SERVICES } from '../src/data/services';
export { articles } from '../src/data/articles';
export * from '../src/data/seoRoutes';
export * from '../src/lib/seo';
