// The copy for each /industries/:slug page lives in its own file in this folder and is loaded on demand,
// so opening one industry page does not download the other eight.
//
// To add an industry: add <slug>.tsx here with the same shape, add a line to INDUSTRY_LOADERS, and add the slug
// to INDUSTRY_SLUGS and ROUTE_META in src/data/seoRoutes.ts. The build prerenders it from the same file.
import type healthcare from './healthcare';

/** The full shape. Costs and the testimonial are optional: roofing shows the Teo Roofing case study instead. */
type FullEntry = typeof healthcare;
export type IndustryEntry = Omit<FullEntry, 'costs' | 'testimonial'> & {
  costs?: FullEntry['costs'];
  testimonial?: FullEntry['testimonial'];
};

type Loader = () => Promise<{ default: IndustryEntry }>;

export const INDUSTRY_LOADERS: Record<string, Loader> = {
  roofing: () => import('./roofing'),
  'home-services': () => import('./home-services'),
  healthcare: () => import('./healthcare'),
  'real-estate': () => import('./real-estate'),
  legal: () => import('./legal'),
  automotive: () => import('./automotive'),
  'professional-services': () => import('./professional-services'),
  landscaping: () => import('./landscaping'),
  'customer-service': () => import('./customer-service'),
};

const ready = new Map<string, IndustryEntry>();
const pending = new Map<string, Promise<IndustryEntry>>();

export const hasIndustry = (slug: string): boolean => Object.prototype.hasOwnProperty.call(INDUSTRY_LOADERS, slug);

/** The industry's copy if it has already arrived, without waiting. */
export const peekIndustry = (slug: string): IndustryEntry | undefined => ready.get(slug);

/** Starts (or joins) the download of one industry's copy. Undefined for a slug that does not exist. */
export function loadIndustry(slug: string): Promise<IndustryEntry> | undefined {
  if (!hasIndustry(slug)) return undefined;
  let p = pending.get(slug);
  if (!p) {
    p = INDUSTRY_LOADERS[slug]().then(
      (m) => {
        ready.set(slug, m.default);
        return m.default;
      },
      (err) => {
        pending.delete(slug); // let a later visit try again
        throw err;
      },
    );
    pending.set(slug, p);
  }
  return p;
}
