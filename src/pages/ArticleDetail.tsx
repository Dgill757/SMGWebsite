import React, { use } from 'react';
import { createPortal } from 'react-dom';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SEO, getFAQSchema, getBreadcrumbSchema } from '@/lib/seo';
import { COMPANY } from '@/data/company';
import type { Article } from '@/data/articles';
import { articleIndex } from '@/data/articleIndex';
import { loadArticles, peekArticles } from '@/data/articleLoader';
import { categoryFor, formatArticleDate, readingTime, relatedArticles } from '@/data/articleCategories';
import RawHtmlBlock from '@/components/RawHtmlBlock';
import { Section, SectionHeader } from '@/components/layout/Section';
import {
  ArticleCard,
  InlineCTA,
  ReadingProgress,
  TableOfContents,
  slugifyHeading,
  useStickyFix,
} from '@/components/articles/ArticleBits';
import type { TocItem } from '@/components/articles/ArticleBits';

/**
 * Looks the article up first, so the view below can use hooks without any early return before them.
 * Article bodies live in their own chunk, so the /articles listing stays small. The route preloader
 * (src/routeChunks.tsx) fetches that chunk together with this page, so it is normally here already.
 * If it is not, use() suspends to the route fallback instead of painting a half page that would jump.
 */
const ArticleDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const known = !!slug && articleIndex.some((a) => a.slug === slug);
  const data = known ? peekArticles() ?? use(loadArticles()) : undefined;
  const article = data && slug ? data.getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <>
        <SEO title="Article not found | Summit Voice AI" description="We could not find that article." noIndex />
        <main id="main" className="mx-auto flex min-h-[60vh] max-w-[720px] flex-col items-center justify-center px-5 pt-28 pb-20 text-center">
          <h1 className="font-display text-3xl font-extrabold text-summit-ink">Article not found</h1>
          <p className="mt-3 text-summit-slate">That article does not exist or has moved.</p>
          <Link to="/articles" className="mt-6 inline-flex rounded-xl bg-summit-blue px-6 py-3 font-display font-bold text-white">
            See all articles
          </Link>
        </main>
      </>
    );
  }
  return <ArticleView key={article.slug} article={article} />;
};

const ArticleView: React.FC<{ article: Article }> = ({ article }) => {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const [toc, setToc] = React.useState<TocItem[]>([]);
  const [midSlot, setMidSlot] = React.useState<HTMLElement | null>(null);

  useStickyFix(rootRef);

  // Rich legacy article (its own styles and charts) gets the full width, plain articles get a 72ch reading column.
  const rich = /<script|<style/i.test(article.content_html);

  // Build the table of contents from the rendered headings (RawHtmlBlock fills the body in its own layout
  // effect, which runs before this one). Both run before the first paint, so the contents list and the
  // mid-article block are already in place when the page appears and nothing jumps afterwards.
  React.useLayoutEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const used = new Set<string>();
    const heads = Array.from(body.querySelectorAll<HTMLElement>('h2'));
    const items: TocItem[] = heads.map((h) => {
      if (!h.id) h.id = slugifyHeading(h.textContent || '', used);
      return { id: h.id, text: (h.textContent || '').trim() };
    });
    // Only one h1 per page: the title above. Keep any h1 inside the article text as a visual heading but announce it as h2.
    body.querySelectorAll('h1').forEach((h) => {
      h.setAttribute('role', 'heading');
      h.setAttribute('aria-level', '2');
    });
    setToc(items);
    if (heads.length >= 3) {
      const slot = document.createElement('div');
      slot.setAttribute('data-article-cta-slot', '');
      heads[Math.floor(heads.length / 2)].before(slot);
      setMidSlot(slot);
    }
    return () => {
      body.querySelectorAll('[data-article-cta-slot]').forEach((n) => n.remove());
      setMidSlot(null);
    };
  }, [article.slug]);

  React.useEffect(() => {
    // Only the older article with its own canvases needs Chart.js. Every other article loads nothing.
    if (!/<canvas/i.test(article.content_html)) return;
    // Load Chart.js and initialize all charts
    const loadChartJS = () => {
      return new Promise((resolve, reject) => {
        if (typeof (window as any).Chart !== 'undefined') {
          resolve((window as any).Chart);
          return;
        }

        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.js';
        script.async = true;
        script.integrity = 'sha384-FcQlsUOd0TJjROrBxhJdUhXTUgNJQxTMcxZe6nHbaEfFL1zjQ+bq/uRoBQxb0KMo';
        script.crossOrigin = 'anonymous';
        script.onload = () => {
          if (typeof (window as any).Chart !== 'undefined') {
            resolve((window as any).Chart);
          } else {
            reject(new Error('Chart.js failed to load'));
          }
        };
        script.onerror = () => reject(new Error('Chart.js script failed to load'));
        document.head.appendChild(script);
      });
    };

    const initializeAllCharts = async () => {
      try {
        const Chart = await loadChartJS();
        
        // Chart colors for consistency
        const chartColors = {
          primary: '#d45087',
          secondary: '#ff7c43', 
          dark: '#003f5c',
          light: '#f0f4f8',
          accent1: '#665191',
          accent2: '#ffa600'
        };

        // Helper function to safely get element
        const $ = (id: string) => document.getElementById(id);

        // Initialize missed calls chart (pie chart)
        const missedCallsElement = $('missedCallsChart') as HTMLCanvasElement;
        if (missedCallsElement) {
          new (Chart as any)(missedCallsElement, {
            type: 'doughnut',
            data: {
              labels: ['Calls Answered', 'Calls Missed'],
              datasets: [{
                data: [38, 62],
                backgroundColor: [chartColors.accent1, chartColors.primary],
                borderColor: '#ffffff',
                borderWidth: 4
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              cutout: '70%',
              plugins: {
                legend: { 
                  position: 'bottom',
                  labels: { usePointStyle: true, padding: 20 }
                }
              }
            }
          });
        }

        // Initialize voicemail abandonment chart (pie chart) 
        const voicemailElement = $('voicemailAbandonmentChart') as HTMLCanvasElement;
        if (voicemailElement) {
          new (Chart as any)(voicemailElement, {
            type: 'doughnut',
            data: {
              labels: ['Left Voicemail', 'Hung Up'],
              datasets: [{
                data: [15, 85],
                backgroundColor: [chartColors.accent2, chartColors.secondary],
                borderColor: '#ffffff',
                borderWidth: 4
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              cutout: '70%',
              plugins: {
                legend: { 
                  position: 'bottom',
                  labels: { usePointStyle: true, padding: 20 }
                }
              }
            }
          });
        }

        // Initialize speed to lead chart (line chart)
        const speedElement = $('speedToLeadChart') as HTMLCanvasElement;
        if (speedElement) {
          new (Chart as any)(speedElement, {
            type: 'line',
            data: {
              labels: ['< 1 min', '< 5 min', '< 1 hr', '< 24 hrs', '> 24 hrs'],
              datasets: [{
                label: 'Conversion Likelihood',
                data: [100, 95, 40, 15, 5],
                borderColor: chartColors.primary,
                backgroundColor: 'rgba(212, 80, 135, 0.2)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: chartColors.primary,
                pointBorderColor: '#fff',
                pointHoverRadius: 7,
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: chartColors.primary,
                pointRadius: 5,
                pointBorderWidth: 2
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              scales: {
                y: {
                  beginAtZero: true,
                  max: 100,
                  ticks: {
                    callback: function(value) { return value + '%' }
                  },
                  grid: { color: 'rgba(0,0,0,0.1)' }
                },
                x: {
                  grid: { color: 'rgba(0,0,0,0.1)' }
                }
              },
              plugins: {
                legend: { display: false }
              }
            }
          });
        }

        // Initialize comparison chart (horizontal bar chart)
        const comparisonElement = $('comparisonChart') as HTMLCanvasElement;
        if (comparisonElement) {
          new (Chart as any)(comparisonElement, {
            type: 'bar',
            data: {
              labels: ['Call Answer Rate', '24/7 Availability', 'Scalability'],
              datasets: [
                {
                  label: 'Voice AI',
                  data: [92, 100, 100],
                  backgroundColor: chartColors.accent1,
                  borderRadius: 4
                },
                {
                  label: 'Traditional Front Desk',
                  data: [65, 33, 10],
                  backgroundColor: chartColors.secondary,
                  borderRadius: 4
                }
              ]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              indexAxis: 'y',
              scales: {
                x: {
                  beginAtZero: true,
                  max: 100,
                  ticks: {
                    callback: function(value) { return value + '%' }
                  },
                  grid: { color: 'rgba(0,0,0,0.1)' }
                },
                y: {
                  grid: { display: false }
                }
              },
              plugins: {
                legend: { 
                  position: 'bottom',
                  labels: { usePointStyle: true, padding: 20 }
                }
              }
            }
          });
        }
      } catch (error) {
        console.error('Failed to initialize charts:', error);
      }
    };

    // Start initialization with proper timing
    const timer = setTimeout(initializeAllCharts, 100);
    
    return () => clearTimeout(timer);
  }, [article.content_html]);

  const related = relatedArticles(article, articleIndex, 3);
  const category = categoryFor(article);
  const byline = article.division === 'Summit Voice AI' || !article.division ? COMPANY.divisionLine : `${article.division}, a division of Summit Systems`;

  return (
    <>
      <SEO
        title={`${article.title} | Summit Voice AI`}
        description={article.meta_description || article.excerpt}
        keywords={article.tags}
        canonical={`/articles/${article.slug}`}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.meta_description || article.excerpt,
            datePublished: article.published_at,
            dateModified: article.published_at,
            mainEntityOfPage: `${COMPANY.site}/articles/${article.slug}`,
            author: { '@type': 'Person', name: COMPANY.founder, jobTitle: COMPANY.founderTitle, url: COMPANY.founderLinkedIn, sameAs: [COMPANY.founderLinkedIn] },
            publisher: { '@type': 'Organization', name: COMPANY.brand, url: COMPANY.site, logo: { '@type': 'ImageObject', url: `${COMPANY.site}/brand/icon-512.png` } },
            about: categoryFor(article),
          },
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Articles', path: '/articles' },
            { name: article.title, path: `/articles/${article.slug}` },
          ]),
          ...(article.faqs && article.faqs.length ? [getFAQSchema(article.faqs)] : []),
        ]}
      />

      <ReadingProgress targetId="article-body" />

      <main id="main" ref={rootRef as React.RefObject<HTMLElement>}>
        <header className="relative isolate overflow-hidden bg-summit-midnight pb-10 pt-[104px] text-white sm:pb-14 sm:pt-[120px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_80%_at_85%_0%,rgba(0,102,255,0.28),transparent_70%)]" />
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-[13px] text-white/70">
                <li>
                  <Link to="/" className="hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-summit-cyan">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight size={14} />
                </li>
                <li>
                  <Link to="/articles" className="hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-summit-cyan">
                    Articles
                  </Link>
                </li>
              </ol>
            </nav>
            <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-summit-cyan">{category}</p>
            <h1 className="mt-3 max-w-[900px] font-display text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[42px] lg:text-[52px]">
              {article.title}
            </h1>
            <p className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-white/80 sm:text-lg">{article.excerpt}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-white/70">
              <span className="basis-full sm:basis-auto">
                By{' '}
                <a href={COMPANY.founderLinkedIn} target="_blank" rel="author noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  {COMPANY.founder}
                </a>
                , {byline}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">&middot;</span>
              <time dateTime={article.published_at}>{formatArticleDate(article.published_at)}</time>
              <span aria-hidden="true">&middot;</span>
              <span>{readingTime(article)} min read</span>
            </p>
          </div>
        </header>

        <div className="bg-white">
          <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-12">
              <aside className="lg:self-start lg:sticky lg:top-[96px] lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto">
                <TableOfContents items={toc} />
              </aside>

              <article id="article-body" className="min-w-0">
                <div className={`svai-article ${rich ? 'svai-article-rich' : ''}`}>
                  <div ref={bodyRef}>
                    <RawHtmlBlock html={article.content_html} className="article-content svai-prose" />
                  </div>
                  {midSlot && createPortal(<InlineCTA variant="mid" bookHref={article.cta_booking_url} />, midSlot)}
                </div>

                <InlineCTA variant="end" bookHref={article.cta_booking_url} />

                <nav aria-label="Where to go next" className="mt-10 border-t border-summit-line pt-6">
                  <p className="t-eyebrow text-summit-slate">Where to go next</p>
                  <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[15px] font-medium">
                    {[
                      ['/industries/roofing', 'Voice AI receptionist for roofing companies'],
                      ['/results', 'Results and case studies'],
                      ['/calculator', 'Missed call calculator'],
                      ['/voice-demos', 'Hear it answer a call'],
                    ].map(([to, label]) => (
                      <li key={to}>
                        <Link to={to} className="inline-flex min-h-[44px] items-center text-[#1539E8] underline decoration-[#1539E8]/30 underline-offset-4 hover:decoration-[#1539E8]">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </article>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <Section tone="platinum" labelledBy="related-heading">
            <SectionHeader id="related-heading" eyebrow="Keep reading" title="More for your business" />
            <ul className="mt-8 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug} className="min-w-0">
                  <ArticleCard article={r} />
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section id="roi-calculator" tone="white" labelledBy="roi-summary-heading" className="!py-10 sm:!py-12">
          <div className="rounded-2xl border border-summit-line bg-summit-platinum p-6 sm:p-8">
            <h2 id="roi-summary-heading" className="font-display text-[22px] font-extrabold leading-tight tracking-tight text-summit-ink sm:text-[28px]">
              Run the numbers on your own business
            </h2>
            <p className="mt-2 max-w-[60ch] text-[16px] leading-relaxed text-summit-slate">
              Our free calculator takes your calls per day, your average job and your close rate, and shows what your missed calls are costing you. It is arithmetic from your own numbers, not a promise.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/calculator"
                className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-6 py-3.5 font-display text-[15px] font-bold text-white shadow-[0_8px_24px_rgba(0,102,255,0.3)] transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
              >
                Open the free calculator
              </Link>
              <a
                href={article.cta_booking_url}
                className="inline-flex items-center justify-center rounded-xl border-2 border-summit-blue px-6 py-[12px] font-display text-[15px] font-bold text-summit-blue transition-colors hover:bg-summit-blue hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
              >
                Book a 30 minute call
              </a>
            </div>
          </div>
        </Section>
      </main>

      <style>{`
        /* Reading column. Scoped under .svai-article so it beats the inline styles some articles ship with. */
        .svai-article .article-content {
          background: transparent !important;
          padding: 0 !important;
          margin: 0 !important;
          font-family: inherit;
          color: #1A2233;
          font-size: 1.0625rem;
          line-height: 1.7;
          max-width: 72ch;
          overflow-wrap: break-word;
        }
        .svai-article.svai-article-rich .article-content { max-width: none; font-size: 1.0625rem; }
        @media (min-width: 768px) { .svai-article .article-content { font-size: 1.125rem; } }

        .svai-article .article-content h2:not([class]) {
          font-family: 'Cabinet Grotesk', Switzer, system-ui, sans-serif;
          font-size: 1.625rem;
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: -0.01em;
          color: #1A2233;
          margin: 2.75rem 0 1rem;
          scroll-margin-top: 140px;
        }
        .svai-article .article-content h3:not([class]) {
          font-family: 'Cabinet Grotesk', Switzer, system-ui, sans-serif;
          font-size: 1.25rem;
          line-height: 1.3;
          font-weight: 700;
          color: #1A2233;
          margin: 2rem 0 0.75rem;
        }
        .svai-article .article-content h2[id] { scroll-margin-top: 140px; }
        @media (min-width: 768px) {
          .svai-article .article-content h2:not([class]) { font-size: 2rem; }
          .svai-article .article-content h3:not([class]) { font-size: 1.375rem; }
        }
        .svai-article .article-content > :first-child { margin-top: 0; }

        .svai-article .article-content p:not([class]) { margin: 0 0 1.25rem; color: #1A2233; font-size: inherit; line-height: 1.7; }
        .svai-article .article-content a:not([class]) { color: #0066FF; text-decoration: underline; text-underline-offset: 3px; }
        .svai-article .article-content a:not([class]):hover { color: #0058dd; }
        .svai-article .article-content strong { font-weight: 700; }

        .svai-article .article-content ul:not([class]),
        .svai-article .article-content ol:not([class]) { margin: 0 0 1.5rem; padding-left: 1.5rem; }
        .svai-article .article-content ul:not([class]) { list-style: disc; }
        .svai-article .article-content ol:not([class]) { list-style: decimal; }
        .svai-article .article-content li:not([class]) { margin: 0 0 0.5rem; padding-left: 0.25rem; color: #1A2233; }
        .svai-article .article-content li::marker { color: #0066FF; font-weight: 700; }

        .svai-article .article-content blockquote {
          margin: 2rem 0;
          padding: 0.25rem 0 0.25rem 1.25rem;
          border-left: 4px solid #0066FF;
          color: #5A6577;
          font-size: 1.1875rem;
          line-height: 1.6;
        }
        .svai-article .article-content blockquote p { color: inherit !important; margin: 0; }

        .svai-article .article-content table {
          display: block;
          width: 100%;
          max-width: 100%;
          overflow-x: auto;
          margin: 0 0 1.75rem;
          border-collapse: collapse;
          font-size: 0.9375rem;
          line-height: 1.5;
          -webkit-overflow-scrolling: touch;
        }
        .svai-article .article-content th,
        .svai-article .article-content td { padding: 0.65rem 0.85rem; border: 1px solid #DCE3EE; text-align: left; vertical-align: top; min-width: 7rem; }
        .svai-article .article-content th { background: #F5F7FA; font-weight: 700; color: #1A2233; }

        .svai-article .article-content img { max-width: 100%; height: auto; border-radius: 1rem; margin: 2rem 0; display: block; }
        .svai-article .article-content canvas { max-width: 100% !important; }
        .svai-article .article-content hr { border: 0; border-top: 1px solid #DCE3EE; margin: 2.5rem 0; }
        .svai-article .article-content section { margin: 2rem 0; }
        .svai-article .article-content .chart-container {
          margin: 2rem auto;
          padding: 1rem;
          background: #fff;
          border-radius: 1rem;
          border: 1px solid #DCE3EE;
        }
        .svai-article .article-content .chart-container canvas { display: block !important; visibility: visible !important; opacity: 1 !important; }
        .svai-article .article-content .chart-container:empty::after {
          content: 'Loading chart...';
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: #5A6577;
          font-style: italic;
        }
        @media (max-width: 768px) {
          .svai-article .article-content canvas { height: 250px !important; }
          .svai-article .article-content .chart-container { height: 280px !important; }
        }
      `}</style>
    </>
  );
};

export default ArticleDetail;
