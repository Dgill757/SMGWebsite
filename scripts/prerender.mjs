// Postbuild prerender (npm "postbuild"). For every route it writes dist/<route>/index.html by
// templating dist/index.html with route-specific head tags, JSON-LD and a crawler-readable body.
//
// Why: Googlebot renders JavaScript unreliably and most AI crawlers (GPTBot, ClaudeBot, PerplexityBot)
// do not run it at all, so a client-side React app looks empty to them. This gives every route real HTML
// while the SPA still mounts normally for people (React replaces the static block inside #root).
//
// Design notes:
//   - Pure Node, no headless Chrome. esbuild (already a Vite dependency) loads the real data files.
//   - Per-route head tags carry data-rh="true", the attribute react-helmet-async uses, so when React
//     mounts it replaces them instead of duplicating them.
//   - vercel.json has no SPA catch-all rewrite, so these files ARE the routes: dist/how-it-works/index.html
//     answers /how-it-works, and a URL with no file gets dist/404.html with a real 404 status.
//   - That makes a failure here fatal. Without the prerendered files every inner page would 404, so the
//     script exits 1 and the build fails. On Vercel a failed build leaves the previous deployment live.
//     PRERENDER_STRICT=1 (used by `npm run seo:check`) additionally fails on warnings.
import fs from 'node:fs';
import path from 'node:path';
import { loadData, loadIndustries } from './seo/load.mjs';
import { buildRoutes } from './seo/routes.mjs';
import { buildBody, renderStaticPage, STATIC_CSS } from './seo/content.mjs';
import { esc, jsonForScript } from './seo/html.mjs';

const root = process.cwd();
const dist = path.join(root, 'dist');
const strict = process.env.PRERENDER_STRICT === '1';

const attr = (o) =>
  Object.entries(o)
    .map(([k, v]) => `${k}="${esc(v)}"`)
    .join(' ');

function renderHead(route, c) {
  const tags = c.buildSeoTags({
    title: route.title,
    description: route.description,
    keywords: route.keywords,
    canonical: route.path,
    type: route.ogType,
    publishedTime: route.publishedTime,
  });
  const lines = [`<title>${esc(tags.title)}</title>`];
  // Industry pages still use raw Helmet (src/pages/IndustryPage.tsx) and never emit canonical or
  // Open Graph tags, so those stay without data-rh and survive hydration. Description and keywords
  // keep data-rh because that page does emit its own description.
  const keep = (m) => route.kind === 'industry' && !['description', 'keywords'].includes(m.name);
  for (const m of tags.meta) lines.push(`<meta${keep(m) ? '' : ' data-rh="true"'} ${attr(m.name ? { name: m.name } : { property: m.property })} content="${esc(m.content)}" />`);
  for (const l of tags.links) lines.push(`<link${route.kind === 'industry' ? '' : ' data-rh="true"'} ${attr({ rel: l.rel, href: l.href })} />`);
  lines.push('<meta name="author" content="Dan Gill III, Summit Voice AI, a division of Summit Systems" />');
  lines.push(`<style id="seo-static-css">${STATIC_CSS}</style>`);
  return `<!--seo:head-start-->\n    ${lines.join('\n    ')}\n    <!--seo:head-end-->`;
}

function renderJsonLd(route, c) {
  const graph = c.getSiteGraphSchemas().map(({ '@context': _ctx, ...node }) => node);
  const out = [`<script type="application/ld+json">${jsonForScript({ '@context': 'https://schema.org', '@graph': graph })}</script>`];
  for (const node of route.jsonld || []) out.push(`<script data-rh="true" type="application/ld+json">${jsonForScript(node)}</script>`);
  return `<!--seo:jsonld-start-->\n    ${out.join('\n    ')}\n    <!--seo:jsonld-end-->`;
}

// Which code-split page a route needs (mirrors loaderFor in src/routeChunks.tsx). The home page is not split.
function pageChunkName(p) {
  if (p === '/industries') return 'Industries';
  if (p.startsWith('/industries/')) return 'IndustryPage';
  if (p.startsWith('/services/')) return 'ServicePage';
  if (p === '/articles') return 'Articles';
  if (p.startsWith('/articles/')) return 'ArticleDetail';
  return { '/how-it-works': 'HowItWorksPage', '/results': 'ResultsPage', '/voice-demos': 'VoiceDemosPage', '/what-we-build': 'WhatWeBuildPage', '/calculator': 'CalculatorPage', '/terms-of-service': 'TermsOfService', '/privacy-policy': 'PrivacyPolicy', '/cookie-policy': 'CookiePolicy', '/gdpr-compliance': 'GDPRCompliance' }[p];
}

// <link rel="modulepreload"> for the route's page code and the files it imports, so the browser downloads them
// alongside the main bundle instead of discovering them only after the main bundle has run.
function makePreloader() {
  const dir = path.join(dist, 'assets');
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
  const cache = new Map();
  // An industry page also needs that industry's copy, which is its own chunk (src/data/industries/<slug>.tsx).
  const industryData = (routePath) => {
    const slug = routePath.startsWith('/industries/') ? routePath.slice('/industries/'.length) : '';
    if (!slug) return '';
    const file = files.find((f) => new RegExp(`^${slug}-[\\w-]{6,12}\\.js$`).test(f));
    if (!file) {
      console.warn(`[prerender] warning: no built chunk found for industry copy "${slug}", skipping its preload`);
      return '';
    }
    return `\n    <link rel="modulepreload" crossorigin href="/assets/${file}" />`;
  };
  // An article page also needs the article bodies, one shared chunk (src/data/articles.ts).
  const articleData = (routePath) => {
    if (!routePath.startsWith('/articles/')) return '';
    const file = files.find((f) => /^articles-[\w-]{6,12}\.js$/.test(f));
    if (!file) {
      console.warn('[prerender] warning: no built chunk found for the article bodies, skipping its preload');
      return '';
    }
    return `\n    <link rel="modulepreload" crossorigin href="/assets/${file}" />`;
  };
  const pageCode = (routePath) => {
    const name = pageChunkName(routePath);
    if (!name) return '';
    if (!cache.has(name)) {
      const entry = files.find((f) => f.startsWith(`${name}-`) && f.endsWith('.js'));
      const out = [];
      if (entry) {
        out.push(entry);
        const src = fs.readFileSync(path.join(dir, entry), 'utf8');
        for (const m of src.matchAll(/(?:from|import)\s*"\.\/([\w.-]+\.js)"/g)) {
          if (!m[1].startsWith('index-') && files.includes(m[1]) && !out.includes(m[1])) out.push(m[1]);
        }
      } else {
        console.warn(`[prerender] warning: no built chunk found for ${name}, skipping its preload`);
      }
      cache.set(name, out.map((f) => `<link rel="modulepreload" crossorigin href="/assets/${f}" />`).join('\n    '));
    }
    return cache.get(name);
  };
  return (routePath) => pageCode(routePath) + industryData(routePath) + articleData(routePath);
}

async function main() {
  const shellPath = path.join(dist, 'index.html');
  if (!fs.existsSync(shellPath)) throw new Error('dist/index.html not found. Run vite build first.');
  const shell = fs.readFileSync(shellPath, 'utf8');
  if (!shell.includes('<!--seo:head-start') || !shell.includes('<!--seo:jsonld-start') || !shell.includes('<div id="root"></div>')) {
    throw new Error('dist/index.html is missing the seo markers or the empty #root div.');
  }

  const c = await loadData(root);
  // The footer and home page link to services from a short list. It must match the full service data.
  const short = JSON.stringify(c.SERVICE_LINKS);
  const full = JSON.stringify(c.SERVICES.map(({ slug, title, short: s }) => ({ slug, title, short: s })));
  if (short !== full) throw new Error('src/data/serviceLinks.ts is out of step with src/data/services.ts (slug, title, short and order must match)');
  const industries = await loadIndustries(root, [...c.INDUSTRY_SLUGS]);
  const { routes, warnings } = buildRoutes(c, industries);
  warnings.forEach((w) => console.warn(`[prerender] warning: ${w}`));

  const preloadsFor = makePreloader();

  // Render everything in memory first so a failure cannot leave dist half-written.
  const pages = routes.map((route) => {
    const body = renderStaticPage(buildBody(route, c), c);
    const html = shell
      .replace(/<!--seo:head-start[\s\S]*?<!--seo:head-end-->/, () => renderHead(route, c))
      .replace(/<!--seo:jsonld-start-->[\s\S]*?<!--seo:jsonld-end-->/, () => renderJsonLd(route, c))
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
      .replace('</head>', () => { const links = preloadsFor(route.path); return links ? `  ${links}\n  </head>` : '</head>'; });
    return { route, html };
  });

  for (const { route, html } of pages) {
    const file = route.path === '/' ? shellPath : path.join(dist, route.path.slice(1), 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html, 'utf8');
  }
  // Unknown URLs. The host serves dist/404.html with a real 404 status, so a mistyped link is no longer a
  // copy of the home page. It is the same app shell, so the React "page not found" screen takes over.
  const notFoundBody = renderStaticPage(
    {
      h1: 'That page is not here',
      lead: 'The link may be old or mistyped. Here is where most people were headed.',
      crumbs: [],
      html: `<ul><li><a href="/">Home</a></li><li><a href="/calculator">Missed call calculator</a></li><li><a href="/how-it-works">How it works</a></li><li><a href="/results">Results</a></li><li><a href="/industries">Industries</a></li><li><a href="/book">Book a 30 minute call</a></li></ul>`,
    },
    c,
  );
  const notFound = shell
    .replace(
      /<!--seo:head-start[\s\S]*?<!--seo:head-end-->/,
      () => `<!--seo:head-start-->\n    <title>Page not found | Summit Voice AI</title>\n    <meta data-rh="true" name="robots" content="noindex, follow" />\n    <style id="seo-static-css">${STATIC_CSS}</style>\n    <!--seo:head-end-->`,
    )
    .replace(/<!--seo:jsonld-start-->[\s\S]*?<!--seo:jsonld-end-->/, () => '<!--seo:jsonld-start--><!--seo:jsonld-end-->')
    // The shell's own "index, follow" tag would contradict the noindex above.
    .replace(/\s*<meta name="robots" content="index, follow[^"]*" \/>/, '')
    .replace('<div id="root"></div>', () => `<div id="root">${notFoundBody}</div>`);
  fs.writeFileSync(path.join(dist, '404.html'), notFound, 'utf8');

  // The two static pages are copied from public/ as they are, so they get the analytics snippet here.
  // (No verification tags: those only need to be on the home page.)
  const staticHead = c.trackingHead({ verification: false });
  if (staticHead) {
    for (const rel of ['book/index.html', 'booked/index.html']) {
      const file = path.join(dist, rel);
      const page = fs.readFileSync(file, 'utf8');
      if (!page.includes('</head>')) throw new Error(`no </head> in dist/${rel}`);
      if (!page.includes('<!--tracking-->')) fs.writeFileSync(file, page.replace('</head>', `${staticHead}</head>`), 'utf8');
    }
  }

  console.log(`[prerender] wrote ${pages.length} routes to dist/ (${pages.map((p) => p.route.path).slice(0, 3).join(', ')} ...)`);
  if (strict && warnings.length) process.exit(1);
}

main().catch((err) => {
  console.error(`[prerender] FAILED, failing the build because inner routes have no file to serve without it: ${err.stack || err.message}`);
  process.exit(1);
});
