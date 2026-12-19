// Regenerates the files in public/ that must stay in sync with the site data:
// sitemap.xml, llms.txt and llms-full.txt. Runs before `vite build` (npm prebuild) and by hand with
// `npm run seo:generate`. A failure only warns, so it can never block a deploy.
import fs from 'node:fs';
import path from 'node:path';
import { loadData, loadIndustries } from './seo/load.mjs';
import { buildRoutes, sitemapXml } from './seo/routes.mjs';
import { buildLlmsTxt, buildLlmsFull } from './seo/llms.mjs';

const root = process.cwd();
const strict = process.env.SEO_STRICT === '1';

try {
  const c = await loadData(root);
  const industries = await loadIndustries(root, [...c.INDUSTRY_SLUGS]);
  const { routes, warnings } = buildRoutes(c, industries);
  warnings.forEach((w) => console.warn(`[seo] warning: ${w}`));
  const out = (name, text) => fs.writeFileSync(path.join(root, 'public', name), text, 'utf8');
  out('sitemap.xml', sitemapXml(routes, c));
  out('llms.txt', buildLlmsTxt(c, routes));
  out('llms-full.txt', buildLlmsFull(c, routes));
  console.log(`[seo] generated sitemap.xml (${routes.filter((r) => !r.excluded).length + c.PUBLIC_PAGES.length} urls), llms.txt, llms-full.txt`);
  if (strict && warnings.length) process.exit(1);
} catch (err) {
  console.warn(`[seo] generate failed, keeping the committed files: ${err.stack || err.message}`);
  if (strict) process.exit(1);
}
