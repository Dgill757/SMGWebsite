// Loads every industry's copy for the prerender through the same loaders the site uses,
// so the crawler-visible HTML can never drift from what the page shows.
import { INDUSTRY_LOADERS } from '../src/data/industries';

export async function loadAllIndustries() {
  const out: Record<string, unknown> = {};
  for (const [slug, load] of Object.entries(INDUSTRY_LOADERS)) out[slug] = (await load()).default;
  return out;
}
