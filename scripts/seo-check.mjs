// Verifies the built site in dist/: every route has static HTML with one title, description and
// canonical, parseable JSON-LD, a single h1, real body text, working internal links and no em dashes.
// Run: npm run build && npm run seo:check
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

const read = (f) => fs.readFileSync(f, 'utf8');
if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(1);
}

const sitemap = read(path.join(dist, 'sitemap.xml'));
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const site = 'https://www.summitvoiceai.com';
const pathsFromSitemap = locs.map((l) => l.replace(site, '') || '/');
const publicPages = new Set(['/book']);

// Every html file under dist that the prerender wrote
const prerendered = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else if (e.name === 'index.html') prerendered.push(f);
  }
};
walk(dist);
const routeOf = (f) => {
  const rel = path.relative(dist, path.dirname(f)).replace(/\\/g, '/');
  return rel ? `/${rel}` : '/';
};
const known = new Set(prerendered.map(routeOf));
const redirects = new Set(JSON.parse(read(path.join(root, 'vercel.json'))).redirects.map((r) => r.source));

for (const p of pathsFromSitemap) {
  if (!known.has(p)) err(`sitemap lists ${p} but dist has no ${p}/index.html`);
}

const one = (html, re, label, route) => {
  const n = (html.match(re) || []).length;
  if (n !== 1) err(`${route}: expected 1 ${label}, found ${n}`);
};

let checked = 0;
for (const f of prerendered) {
  const route = routeOf(f);
  const html = read(f);
  if (!html.includes('data-prerendered="true"')) {
    if (publicPages.has(route) || route === '/booked') continue; // plain static pages from public/
    err(`${route}: not prerendered`);
    continue;
  }
  checked += 1;
  one(html, /<title>[^<]+<\/title>/g, '<title>', route);
  one(html, /<meta[^>]+name="description"/g, 'meta description', route);
  one(html, /<link[^>]+rel="canonical"/g, 'canonical', route);
  one(html, /<meta[^>]+property="og:title"/g, 'og:title', route);
  one(html, /<h1>/g, '<h1>', route);
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
  const desc = (html.match(/name="description" content="([^"]*)"/) || [])[1] || '';
  const canon = (html.match(/rel="canonical" href="([^"]*)"/) || [])[1] || '';
  if (title.length > 60) err(`${route}: title ${title.length} chars`);
  if (desc.length > 155) err(`${route}: description ${desc.length} chars`);
  const expectCanon = route === '/' ? `${site}/` : `${site}${route}`;
  if (canon !== expectCanon) err(`${route}: canonical ${canon} (expected ${expectCanon})`);

  // JSON-LD must parse
  const ld = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)];
  if (ld.length < 3) err(`${route}: only ${ld.length} JSON-LD blocks`);
  for (const m of ld) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      err(`${route}: invalid JSON-LD (${e.message})`);
    }
  }
  if (/aggregateRating|"Review"|reviewRating|"offers"|priceRange|"price"/.test(html.replace(/<style[\s\S]*?<\/style>/g, ''))) err(`${route}: rating, review or price markup present`);

  // body text depth
  const body = (html.match(/<div id="root">([\s\S]*?)<\/body>/) || [])[1] || '';
  const text = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = text.split(' ').length;
  if (words < 150) warn(`${route}: only ${words} words of static body text`);

  // internal links resolve
  for (const m of body.matchAll(/href="(\/[^"#?]*)/g)) {
    const href = m[1].length > 1 ? m[1].replace(/\/$/, '') : m[1];
    if (!known.has(href) && !publicPages.has(href) && !redirects.has(href)) err(`${route}: broken internal link ${href}`);
  }

  // style rules
  const visible = html.replace(/<style[\s\S]*?<\/style>/g, '');
  if (/[\u2014\u2013]|&mdash;|&ndash;/.test(visible)) err(`${route}: em or en dash found`);
  if (/Reisterstown/i.test(visible)) err(`${route}: Reisterstown found`);
  if (/Summit Marketing Group LLC/.test(visible) && !/^\/(terms-of-service|privacy-policy|cookie-policy|gdpr-compliance)$/.test(route)) {
    // allowed only inside JSON-LD legalName
    const noLd = visible.replace(/<script[\s\S]*?<\/script>/g, '');
    if (/Summit Marketing Group LLC/.test(noLd)) err(`${route}: legal entity name in visible HTML`);
  }
}

// public text files
for (const name of ['llms.txt', 'llms-full.txt', 'robots.txt', 'sitemap.xml']) {
  const f = path.join(dist, name);
  if (!fs.existsSync(f)) {
    err(`dist/${name} missing`);
    continue;
  }
  const t = read(f);
  if (/[\u2014\u2013]/.test(t)) err(`${name}: em or en dash found`);
  if (/Summit Marketing Group LLC/.test(t)) err(`${name}: legal entity name present`);
  if (/Reisterstown/i.test(t)) err(`${name}: Reisterstown found`);
}
const robots = read(path.join(dist, 'robots.txt'));
if (!/Sitemap: https:\/\/www\.summitvoiceai\.com\/sitemap\.xml/.test(robots)) err('robots.txt missing Sitemap line');
for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'CCBot']) if (!robots.includes(bot)) err(`robots.txt does not mention ${bot}`);

console.log(`[seo:check] ${checked} prerendered routes, ${locs.length} sitemap urls.`);
warns.forEach((w) => console.warn(`  warn: ${w}`));
if (errors.length) {
  errors.forEach((e) => console.error(`  ERROR: ${e}`));
  console.error(`[seo:check] ${errors.length} error(s).`);
  process.exit(1);
}
console.log('[seo:check] OK');
