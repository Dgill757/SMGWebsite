// Builds the full route list (static pages, services, industries, articles) with resolved meta,
// JSON-LD and sitemap settings. Used by the prerender, the sitemap and the llms generators.
import { textOf, trimToLength } from './html.mjs';

const stripBrand = (t) => t.replace(/ \| Summit (Voice AI|Estimates)$/, '');

export function buildRoutes(c, industries) {
  const warnings = [];
  const listed = c.articles.filter((a) => a.show_in_listing);
  c.listedArticles = [...listed].sort((a, b) => b.published_at.localeCompare(a.published_at));
  c.industries = industries;
  // Optional industry pages (for example roofing) only publish once their copy exists in IndustryPage.tsx.
  c.INDUSTRY_SLUGS = [...c.INDUSTRY_SLUGS].filter((s) => !(c.OPTIONAL_INDUSTRY_SLUGS || []).includes(s) || industries[s]?.title);

  const meta = (path, fallbackTitle, fallbackDesc) => {
    const m = c.ROUTE_META[path] || {};
    if (!m.title && !fallbackTitle) warnings.push(`no title for ${path}`);
    return {
      title: m.title || fallbackTitle,
      description: m.description || fallbackDesc,
    };
  };

  const routes = [];

  // Static pages
  for (const r of c.STATIC_ROUTES) {
    const m = meta(r.path);
    const slugKind = r.kind === 'home' ? 'home' : r.kind === 'legal' ? 'legal' : r.path.slice(1);
    const kind = ['how-it-works', 'results', 'voice-demos', 'what-we-build', 'calculator', 'industries', 'articles'].includes(slugKind) ? slugKind : slugKind;
    const route = { ...r, kind, ...m, keywords: undefined, ogType: 'website' };
    const name = r.path === '/' ? 'Home' : stripBrand(m.title);
    const nodes = [];
    const crumb = (extra) => c.getBreadcrumbSchema([{ name: 'Home', path: '/' }, ...extra]);
    if (r.path === '/') {
      nodes.push(c.getWebPageSchema({ path: '/', name: m.title, description: m.description }));
      if (c.FAQS) nodes.push(c.getFAQSchema(c.FAQS));
    } else if (r.path === '/what-we-build') {
      nodes.push(c.getWebPageSchema({ path: r.path, name, description: m.description, type: 'CollectionPage' }), crumb([{ name: 'What we build', path: r.path }]));
      nodes.push(c.getItemListSchema('Summit Voice AI services', c.SERVICES.map((s) => ({ name: s.title, path: `/services/${s.slug}` }))));
    } else if (r.path === '/industries') {
      nodes.push(c.getWebPageSchema({ path: r.path, name, description: m.description, type: 'CollectionPage' }), crumb([{ name: 'Who we serve', path: r.path }]));
      nodes.push(c.getItemListSchema('Industries served', c.INDUSTRY_SLUGS.map((s) => ({ name: stripBrand(c.ROUTE_META[`/industries/${s}`].title), path: `/industries/${s}` }))));
    } else if (r.path === '/articles') {
      nodes.push(c.getWebPageSchema({ path: r.path, name, description: m.description, type: 'CollectionPage' }), crumb([{ name: 'Articles', path: r.path }]));
      nodes.push(c.getItemListSchema('Summit Voice AI articles', c.listedArticles.map((a) => ({ name: a.title, path: `/articles/${a.slug}` }))));
    } else if (r.path === '/calculator') {
      nodes.push(c.getWebPageSchema({ path: r.path, name, description: m.description }), crumb([{ name: 'Missed call calculator', path: r.path }]));
      nodes.push({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Missed call calculator for contractors',
        url: `${c.SITE_URL}/calculator`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        description: m.description,
        provider: { '@id': c.ID.org },
      });
    } else {
      const crumbName = { '/how-it-works': 'How it works', '/results': 'Results', '/voice-demos': 'Voice demos' }[r.path] || name;
      nodes.push(c.getWebPageSchema({ path: r.path, name, description: m.description }), crumb([{ name: crumbName, path: r.path }]));
    }
    route.jsonld = nodes;
    routes.push(route);
  }

  // Services
  for (const s of c.SERVICES) {
    const path = `/services/${s.slug}`;
    const m = meta(path, s.metaTitle, s.metaDescription);
    routes.push({
      path,
      kind: 'service',
      service: s,
      ...m,
      keywords: s.keywords,
      ogType: 'website',
      priority: ['voice-ai-receptionist', 'missed-call-recovery', 'revenue-leak-audit'].includes(s.slug) ? 0.9 : 0.8,
      changefreq: 'monthly',
      lastmod: c.CONTENT_LASTMOD,
      jsonld: [
        c.getSystemsServiceSchema(s.slug, s.title, m.description, s.keywords[0], s.division),
        c.getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/what-we-build' }, { name: s.title, path }]),
        ...(s.faqs.length ? [c.getFAQSchema(s.faqs)] : []),
      ],
    });
  }

  // Industries
  for (const slug of c.INDUSTRY_SLUGS) {
    const path = `/industries/${slug}`;
    const ind = industries[slug];
    const m = meta(path, ind?.title, ind?.subheading);
    const display = stripBrand(m.title);
    routes.push({
      path,
      kind: 'industry',
      industry: ind,
      ...m,
      keywords: [`voice AI receptionist for ${slug.replace(/-/g, ' ')}`, 'AI receptionist', 'voice AI', 'Summit Voice AI'],
      ogType: 'website',
      priority: slug === 'roofing' ? 0.8 : slug === 'home-services' ? 0.7 : 0.5,
      changefreq: 'monthly',
      lastmod: c.CONTENT_LASTMOD,
      jsonld: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${c.SITE_URL}${path}#service`,
          name: display,
          serviceType: 'Voice AI receptionist',
          description: m.description,
          url: `${c.SITE_URL}${path}`,
          provider: { '@id': c.ID.org },
          areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'State', name: 'Maryland' }],
        },
        c.getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Who we serve', path: '/industries' }, { name: display, path }]),
        ...(ind?.faqs?.length ? [c.getFAQSchema(ind.faqs)] : []),
      ],
    });
  }

  // Articles (all live articles are prerendered; excluded ones stay out of sitemap and llms files)
  for (const a of listed) {
    const path = `/articles/${a.slug}`;
    const hasMeta = !!c.ROUTE_META[path];
    if (!hasMeta) warnings.push(`article ${a.slug} has no ROUTE_META entry (using its own title)`);
    const desc = a.meta_description || a.excerpt;
    const m = meta(path, `${a.title} | Summit Voice AI`, desc);
    const excluded = c.SITEMAP_EXCLUDED_ARTICLES.includes(a.slug);
    const art = excluded ? { ...a, excerptOnly: true } : a;
    const words = excluded ? undefined : textOf(a.content_html).split(' ').length;
    routes.push({
      path,
      kind: 'article',
      article: art,
      title: m.title,
      description: m.description || desc,
      keywords: a.tags,
      ogType: 'article',
      publishedTime: a.published_at,
      priority: 0.6,
      changefreq: 'monthly',
      lastmod: a.published_at,
      excluded,
      jsonld: [
        c.getArticleSchema({ slug: a.slug, title: a.title, description: m.description || desc, published_at: a.published_at, tags: a.tags, category: a.category, thumbnail: a.thumbnail, wordCount: words }),
        c.getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Articles', path: '/articles' }, { name: a.title, path }]),
        ...(a.faqs && a.faqs.length ? [c.getFAQSchema(a.faqs)] : []),
      ],
    });
  }

  for (const r of routes) {
    if (r.title && r.title.length > 60) warnings.push(`title over 60 chars (${r.title.length}): ${r.path}`);
    if (r.description && r.description.length > 155) warnings.push(`description over 155 chars (${r.description.length}): ${r.path}`);
    if (/[\u2014\u2013]/.test(`${r.title} ${r.description}`)) warnings.push(`dash in meta: ${r.path}`);
  }
  return { routes, warnings };
}

export const sitemapXml = (routes, c) => {
  const entries = [
    ...routes.filter((r) => !r.excluded).map((r) => ({ path: r.path, lastmod: r.lastmod, changefreq: r.changefreq, priority: r.priority })),
    ...c.PUBLIC_PAGES,
  ];
  const urls = entries
    .map((e) => `  <url>\n    <loc>${c.SITE_URL}${e.path === '/' ? '/' : e.path}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority.toFixed(1)}</priority>\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

export { trimToLength };
