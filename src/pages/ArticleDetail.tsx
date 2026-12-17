import React from 'react';
import { createPortal } from 'react-dom';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SEO, getFAQSchema, getBreadcrumbSchema } from '@/lib/seo';
import { COMPANY } from '@/data/company';
import { getArticleBySlug, getAllArticles } from '@/data/articles';
import type { Article } from '@/data/articles';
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

/** Looks the article up first, so the view below can use hooks without any early return before them. */
const ArticleDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;
  if (!article) {
    return <Navigate to="/articles" replace />;
  }
  return <ArticleView key={article.slug} article={article} />;
};

const ArticleView: React.FC<{ article: Article }> = ({ article }) => {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const roiRef = React.useRef<HTMLDetailsElement>(null);
  const [toc, setToc] = React.useState<TocItem[]>([]);
  const [midSlot, setMidSlot] = React.useState<HTMLElement | null>(null);

  useStickyFix(rootRef);

  // Rich legacy article (its own styles and charts) gets the full width, plain articles get a 72ch reading column.
  const rich = /<script|<style/i.test(article.content_html);

  // Build the table of contents from the rendered headings (RawHtmlBlock fills the body in its own effect, which runs before this one).
  React.useEffect(() => {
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

  // Open the calculator when someone arrives on #roi-calculator.
  React.useEffect(() => {
    if (window.location.hash === '#roi-calculator' && roiRef.current) roiRef.current.open = true;
  }, []);

  React.useEffect(() => {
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

        // Initialize ROI Calculator
        initROICalculator();

      } catch (error) {
        console.error('Failed to initialize charts:', error);
        // Fallback: still try to initialize ROI calculator
        setTimeout(initROICalculator, 1000);
      }
    };

    const initROICalculator = () => {
      const $ = (id: string) => document.getElementById(id);

      const avgClientValue = $('avgClientValue') as HTMLInputElement;
      const missedCalls = $('missedCalls') as HTMLInputElement;
      const closeRate = $('closeRate') as HTMLInputElement;
      const webLeads = $('webLeads') as HTMLInputElement;
      const afterHoursCalls = $('afterHoursCalls') as HTMLInputElement;
      const missAfterHours = $('missAfterHours') as HTMLInputElement;
      const receptionistCost = $('receptionistCost') as HTMLInputElement;
      const dormantLeads = $('dormantLeads') as HTMLInputElement;
      const reactivationRate = $('reactivationRate') as HTMLInputElement;
      const calcBtn = $('calcBtn');

      if (!avgClientValue || !calcBtn) return;

      const fmt = (n: number) => n.toLocaleString(undefined, { style:'currency', currency:'USD', maximumFractionDigits:0 });
      const pct = (n: number) => `${n.toFixed(0)}%`;

      const PLAN_PRICE = 997;
      const WIDGET_UPLIFT_RATE = 0.25;
      const ANSWER_RATE_WITH_AI = 0.92;
      const AFTER_HOURS_MISS_RATE = 0.85;
      const RECEPTIONIST_OFFSET_FACTOR = 0.35;

      let chart: any;
      
      const ensureChart = () => {
        const ctx = $('roiChart') as HTMLCanvasElement;
        if (!ctx || typeof (window as any).Chart === 'undefined') return null;
        if (chart) return chart;
        
        const Chart = (window as any).Chart;
        chart = new (Chart as any)(ctx, {
          type: 'bar',
          data: {
            labels: ['Missed Calls', 'Web Uplift', 'DB Reactivation', 'Recpt. Savings', 'AI Cost'],
            datasets: [
              {
                label: 'Current (Loss/Cost)',
                data: [0, 0, 0, 0, -PLAN_PRICE],
                backgroundColor: '#ef4444',
                borderRadius: 6
              },
              {
                label: 'With Summit Voice AI (Gain)',
                data: [0, 0, 0, 0, 0],
                backgroundColor: '#0066FF',
                borderRadius: 6
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
              y: {
                ticks: { callback: (v: any) => '$' + Number(v).toLocaleString() },
                beginAtZero: true
              }
            }
          }
        });
        return chart;
      };

      const calculate = () => {
        const v = Number(avgClientValue.value || 0);
        const m = Number(missedCalls.value || 0);
        const cr = Math.min(100, Math.max(0, Number(closeRate.value || 0))) / 100;
        const wl = Number(webLeads.value || 0);
        const ah = Number(afterHoursCalls.value || 0);
        const missAH = missAfterHours.checked ? AFTER_HOURS_MISS_RATE : 0;
        const recCost = Number(receptionistCost.value || 0);
        const db = Number(dormantLeads.value || 0);
        const rr = Math.min(100, Math.max(0, Number(reactivationRate.value || 0))) / 100;

        const missedNowRevenue = m * cr * v;
        const afterHoursLostNow = ah * missAH * cr * v;
        const totalMissedCount = m + (missAH * ah);
        const recoveredMissedRevenue = totalMissedCount * ANSWER_RATE_WITH_AI * cr * v;
        const webUpliftRevenue = wl * WIDGET_UPLIFT_RATE * cr * v;
        const reactivatedPerMonth = (db * rr) / 12;
        const dbReactivationRevenue = reactivatedPerMonth * cr * v;
        const receptionistSavings = recCost * RECEPTIONIST_OFFSET_FACTOR;
        const totalGainBeforePlan = recoveredMissedRevenue + webUpliftRevenue + dbReactivationRevenue + receptionistSavings;
        const net = totalGainBeforePlan - PLAN_PRICE;

        // Update UI elements
        const updates = [
          ['kpiMissedLoss', fmt(missedNowRevenue + afterHoursLostNow)],
          ['kpiWebUplift', fmt(webUpliftRevenue)],
          ['kpiReactivation', fmt(dbReactivationRevenue)],
          ['kpiSavings', fmt(receptionistSavings)],
          ['outRecoveredMissed', fmt(recoveredMissedRevenue)],
          ['outWebUplift', fmt(webUpliftRevenue)],
          ['outReactivation', fmt(dbReactivationRevenue)],
          ['outSavings', fmt(receptionistSavings)],
          ['outGain', fmt(totalGainBeforePlan)],
          ['outPlanCost', fmt(PLAN_PRICE)],
          ['outNetRoi', fmt(net)]
        ];

        updates.forEach(([id, value]) => {
          const el = $(id);
          if (el) el.textContent = value;
        });

        const roiMultiple = PLAN_PRICE > 0 ? totalGainBeforePlan / PLAN_PRICE : 0;
        const roiPercent = PLAN_PRICE > 0 ? ((totalGainBeforePlan - PLAN_PRICE) / PLAN_PRICE) * 100 : 0;
        
        const multipleEl = $('outRoiMultiple');
        const percentEl = $('outRoiPercent');
        if (multipleEl) multipleEl.textContent = `${roiMultiple.toFixed(1)}×`;
        if (percentEl) percentEl.textContent = pct(roiPercent);

        const roiBlurb = $('roiBlurb');
        if (roiBlurb) {
          roiBlurb.textContent = `Based on ${m} missed calls/month, an average client value of ${fmt(v)}, and a ${pct(cr*100)} close rate, you are potentially leaving ${fmt(missedNowRevenue + afterHoursLostNow)} on the table every month from missed and after-hours calls. Implementing Voice AI recovers an estimated ${fmt(recoveredMissedRevenue)} from calls alone, adds ${fmt(webUpliftRevenue)} from website conversations, revives ${fmt(dbReactivationRevenue)} from dormant leads, and offsets about ${fmt(receptionistSavings)} in receptionist workload, for an estimated monthly net ROI of ${fmt(net)} after a $${PLAN_PRICE} plan.`;
        }

        const sixMo = Math.max(0, net) * 6;
        const twelve = Math.max(0, net) * 12;
        const outlook = $('outlook');
        if (outlook) {
          outlook.textContent = `If you implement now, the conservative projected impact is approximately ${fmt(sixMo)} over the next 6 months and ${fmt(twelve)} over the next 12 months. Early adopters capture more market share while AI handles the front desk, follow-up, and reactivation.`;
        }

        const c = ensureChart();
        if (c) {
          c.data.datasets[0].data = [-(missedNowRevenue + afterHoursLostNow), 0, 0, -recCost, -PLAN_PRICE];
          c.data.datasets[1].data = [recoveredMissedRevenue, webUpliftRevenue, dbReactivationRevenue, receptionistSavings, 0];
          c.update();
        }
      };

      calcBtn.addEventListener('click', calculate);
      calculate(); // Initial calculation
    };

    // Start initialization with proper timing
    const timer = setTimeout(initializeAllCharts, 100);
    
    return () => clearTimeout(timer);
  }, []);

  const related = relatedArticles(article, getAllArticles(), 3);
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
            author: { '@type': 'Person', name: COMPANY.founder, jobTitle: COMPANY.founderTitle },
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

      <main id="main-content" ref={rootRef as React.RefObject<HTMLElement>}>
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
              <span>{byline}</span>
              <span aria-hidden="true">&middot;</span>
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

        <Section tone="white" labelledBy="roi-summary-heading" className="!py-10 sm:!py-12">
          <details ref={roiRef} className="group rounded-2xl border border-summit-line bg-summit-platinum">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-display text-[17px] font-bold text-summit-ink [&::-webkit-details-marker]:hidden">
              <span id="roi-summary-heading">Run the numbers on your own business</span>
              <span aria-hidden="true" className="text-summit-blue transition-transform group-open:rotate-180">&#9662;</span>
            </summary>
            <div className="px-3 pb-5 sm:px-5">
          {/* ROI Calculator */}
          <section id="roi-calculator" className="my-4">
            <style>
              {`
                /* --- INPUT UX PATCH --- */
                /* Remove any browser decoration containers that can overlay digits */
                input::-webkit-textfield-decoration-container { display: none !important; }
                input::-webkit-contacts-auto-fill-button,
                input::-webkit-credentials-auto-fill-button { visibility: hidden; display: none !important; pointer-events: none; height: 0; width: 0; margin: 0; }

                /* Spinner kill if any number inputs slip in */
                input[type=number]::-webkit-outer-spin-button,
                input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
                input[type=number] { -moz-appearance: textfield; }

                /* Unified, bigger inputs */
                .svai-input {
                  height: 3.25rem;                   /* taller = more digits visible */
                  padding: 0 1rem;                   /* comfortable padding */
                  font-size: 1.125rem;               /* text-lg */
                  line-height: 1.2;
                  border-radius: 0.75rem;
                  caret-color: #0066FF;              /* visible caret */
                  font-variant-numeric: tabular-nums;
                }
                .svai-input:focus {
                  outline: none;
                  box-shadow: 0 0 0 3px rgba(0,102,255,.7);  /* clear purple focus ring */
                }
                
                /* Ensure chart containers have proper height and Chart.js can render */
                .chart-container canvas {
                  max-height: 100% !important;
                  width: 100% !important;
                }
                
                /* Force chart visibility */
                canvas {
                  display: block !important;
                  visibility: visible !important;
                }
              `}
            </style>

            <div className="bg-card/95 backdrop-blur rounded-3xl shadow-2xl p-8 md:p-12 border border-border/50">
              <div className="mb-8 text-center">
                <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                  ROI Calculator, Summit Voice AI
                </h2>
                <p className="mt-3 text-muted-foreground max-w-3xl mx-auto">
                  Plug in your numbers to see how much revenue you're leaving on the table from missed calls, slow follow-up, and silent web visitors, and what flips when AI answers <em>every</em> call, follows up instantly, and reactivates dormant leads.
                </p>
              </div>

              {/* Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left column */}
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-foreground">Average Client Value ($)</label>
                    <input 
                      id="avgClientValue" 
                      inputMode="decimal" 
                      autoComplete="off" 
                      enterKeyHint="done"
                      type="text" 
                      defaultValue="2500"
                      className="svai-input mt-1 w-full border border-input bg-background text-foreground focus:ring-0" 
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground">Missed Calls / Month</label>
                    <input 
                      id="missedCalls" 
                      inputMode="decimal" 
                      autoComplete="off" 
                      enterKeyHint="done"
                      type="text" 
                      defaultValue="30"
                      className="svai-input mt-1 w-full border border-input bg-background text-foreground focus:ring-0" 
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground">Close Rate on Calls (%)</label>
                    <input 
                      id="closeRate" 
                      inputMode="decimal" 
                      autoComplete="off" 
                      enterKeyHint="done"
                      type="text" 
                      defaultValue="35"
                      className="svai-input mt-1 w-full border border-input bg-background text-foreground focus:ring-0" 
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground">Website Leads / Month</label>
                    <input 
                      id="webLeads" 
                      inputMode="decimal" 
                      autoComplete="off" 
                      enterKeyHint="done"
                      type="text" 
                      defaultValue="60"
                      className="svai-input mt-1 w-full border border-input bg-background text-foreground focus:ring-0" 
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      We'll apply a default widget uplift of <span className="font-semibold">+25%</span> to turn more visitors into live conversations.
                    </p>
                  </div>
                </div>

                {/* Right column */}
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-foreground">After-Hours Calls / Month</label>
                    <input 
                      id="afterHoursCalls" 
                      inputMode="decimal" 
                      autoComplete="off" 
                      enterKeyHint="done"
                      type="text" 
                      defaultValue="18"
                      className="svai-input mt-1 w-full border border-input bg-background text-foreground focus:ring-0" 
                    />
                    <div className="flex items-center mt-2">
                      <input 
                        id="missAfterHours" 
                        type="checkbox"
                        defaultChecked
                        className="rounded border-input text-primary focus:ring-primary" 
                      />
                      <label htmlFor="missAfterHours" className="ml-2 text-sm text-muted-foreground">
                        We currently miss most after-hours calls
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground">Receptionist Cost / Month ($)</label>
                    <input 
                      id="receptionistCost" 
                      inputMode="decimal" 
                      autoComplete="off" 
                      enterKeyHint="done"
                      type="text" 
                      defaultValue="3500"
                      className="svai-input mt-1 w-full border border-input bg-background text-foreground focus:ring-0" 
                    />
                    <p className="text-xs text-muted-foreground mt-1">If you don't have one, set to 0, AI handles overflow & after-hours regardless.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground">Dormant Leads in CRM</label>
                      <input 
                        id="dormantLeads" 
                        inputMode="decimal" 
                        autoComplete="off" 
                        enterKeyHint="done"
                        type="text" 
                        defaultValue="2000"
                        className="svai-input mt-1 w-full border border-input bg-background text-foreground focus:ring-0" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground">Reactivation Rate (%)</label>
                      <input 
                        id="reactivationRate" 
                        inputMode="decimal" 
                        autoComplete="off" 
                        enterKeyHint="done"
                        type="text" 
                        defaultValue="8"
                        className="svai-input mt-1 w-full border border-input bg-background text-foreground focus:ring-0" 
                      />
                      <p className="text-xs text-muted-foreground mt-1">Typical 6-10% response with smart AI campaigns.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* KPIs */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-10">
                <div className="rounded-xl p-5 bg-summit-midnight text-white">
                  <div className="text-xs uppercase tracking-wide opacity-80">Missed-Call Loss / Mo</div>
                  <div id="kpiMissedLoss" className="text-2xl font-black mt-1">$0</div>
                </div>
                <div className="rounded-xl p-5 bg-summit-indigo text-white">
                  <div className="text-xs uppercase tracking-wide opacity-80">Website Uplift Revenue</div>
                  <div id="kpiWebUplift" className="text-2xl font-black mt-1">$0</div>
                </div>
                <div className="rounded-xl p-5 bg-summit-blue text-white">
                  <div className="text-xs uppercase tracking-wide opacity-80">DB Reactivation / Mo</div>
                  <div id="kpiReactivation" className="text-2xl font-black mt-1">$0</div>
                </div>
                <div className="rounded-xl p-5 bg-summit-cyan text-summit-midnight">
                  <div className="text-xs uppercase tracking-wide opacity-80">Receptionist Savings</div>
                  <div id="kpiSavings" className="text-2xl font-black mt-1">$0</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-8">
                <button 
                  id="calcBtn"
                  className="w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 rounded-lg text-white font-semibold bg-summit-blue hover:bg-[#0058dd] shadow hover:shadow-lg transform hover:-translate-y-0.5 transition"
                >
                  Calculate ROI
                </button>
                <a 
                  href={article.cta_booking_url} 
                  target="_blank" 
                  rel="noopener"
                  className="w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 rounded-lg font-semibold border border-border text-foreground hover:border-foreground"
                >
                  Book a 30-Minute ROI Review
                </a>
              </div>

              {/* Chart + Summary */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
                <div className="bg-muted rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">Monthly Projection</h3>
                  <div className="relative h-72">
                    <canvas id="roiChart"></canvas>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">
                    Projection compares your <span className="font-semibold">current status</span> vs <span className="font-semibold">with Summit Voice AI</span> across recovered missed calls, website uplift, database reactivation, and net savings.
                  </p>
                </div>

                <div className="bg-muted rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">Your ROI Snapshot</h3>
                  <ul className="space-y-2 text-sm text-foreground">
                    <li>Recovered revenue from missed + after-hours calls: <span id="outRecoveredMissed" className="font-semibold">$0</span></li>
                    <li>Incremental revenue from website widget uplift (+25% default): <span id="outWebUplift" className="font-semibold">$0</span></li>
                    <li>Reactivated revenue from dormant leads: <span id="outReactivation" className="font-semibold">$0</span></li>
                    <li>Estimated receptionist savings / overflow coverage value: <span id="outSavings" className="font-semibold">$0</span></li>
                    <li className="mt-2">Total monthly gain (before AI plan): <span id="outGain" className="font-semibold">$0</span></li>
                    <li>AI plan cost (locked): <span id="outPlanCost" className="font-semibold">$997</span></li>
                    <li className="text-foreground font-semibold">Net ROI (monthly): <span id="outNetRoi" className="font-black">$0</span></li>
                    <li className="text-foreground font-semibold">ROI Multiple: <span id="outRoiMultiple" className="font-black">0×</span> &nbsp;|&nbsp; ROI %: <span id="outRoiPercent" className="font-black">0%</span></li>
                  </ul>

                  <div className="mt-5 rounded-lg bg-card border p-4">
                    <p id="roiBlurb" className="text-sm text-foreground leading-6">
                      Enter your numbers and click "Calculate ROI" to see what you're leaving on the table, and what flips when every call is answered and every lead is followed up.
                    </p>
                  </div>
                </div>
              </div>

              {/* 6-12 Month Outlook */}
              <div className="mt-10 bg-summit-midnight text-white rounded-xl p-6">
                <h3 className="text-lg font-bold mb-2">6-12 Month Outlook</h3>
                <p id="outlook" className="text-sm opacity-95">
                  Once calculated, you'll see conservative projections for the next 6 and 12 months based on your inputs.
                </p>
              </div>
            </div>

            <script>
              {`
                (function(){
                  const $ = id => document.getElementById(id);

                  // Grab inputs (text-based now)
                  const avgClientValue   = $('avgClientValue');
                  const missedCalls      = $('missedCalls');
                  const closeRate        = $('closeRate');
                  const webLeads         = $('webLeads');
                  const afterHoursCalls  = $('afterHoursCalls');
                  const missAfterHours   = $('missAfterHours');
                  const receptionistCost = $('receptionistCost');
                  const dormantLeads     = $('dormantLeads');
                  const reactivationRate = $('reactivationRate');
                  const calcBtn          = $('calcBtn');

                  // Prevent scroll wheel from changing values or blurring
                  [avgClientValue, missedCalls, closeRate, webLeads, afterHoursCalls, receptionistCost, dormantLeads, reactivationRate]
                    .forEach(inp => {
                      if (inp) inp.addEventListener('wheel', e => e.preventDefault(), { passive:false });
                    });

                  // Sanitize to number (keeps user typing visible)
                  const num = (el) => {
                    if (!el) return 0;
                    const v = (el.value || '').toString().replace(/[^0-9.]/g, '');
                    return Number(v || 0);
                  };

                  // KPIs / outputs
                  const kpiMissedLoss    = $('kpiMissedLoss');
                  const kpiWebUplift     = $('kpiWebUplift');
                  const kpiReactivation  = $('kpiReactivation');
                  const kpiSavings       = $('kpiSavings');

                  const outRecoveredMissed = $('outRecoveredMissed');
                  const outWebUplift       = $('outWebUplift');
                  const outReactivation    = $('outReactivation');
                  const outSavings         = $('outSavings');
                  const outGain            = $('outGain');
                  const outPlanCost        = $('outPlanCost');
                  const outNetRoi          = $('outNetRoi');
                  const outRoiMultiple     = $('outRoiMultiple');
                  const outRoiPercent      = $('outRoiPercent');
                  const roiBlurb           = $('roiBlurb');
                  const outlook            = $('outlook');

                  const fmt = (n) => n.toLocaleString(undefined, { style:'currency', currency:'USD', maximumFractionDigits:0 });
                  const pct = (n) => Math.max(0, Math.min(100, n)).toFixed(0) + '%';

                  // Assumptions
                  const PLAN_PRICE = 997;            // locked
                  const WIDGET_UPLIFT_RATE = 0.25;   // +25% more website leads → convos
                  const ANSWER_RATE_WITH_AI = 0.92;  // recovered share of missed totals
                  const AFTER_HOURS_MISS_RATE = 0.85;// currently missed share if box checked
                  const RECEPTIONIST_OFFSET_FACTOR = 0.35;

                  // Chart
                  let chart;
                  function ensureChart(){
                    const ctx = $('roiChart');
                    if (!ctx || typeof Chart === 'undefined') return null;
                    if (chart) return chart;
                    chart = new Chart(ctx, {
                      type: 'bar',
                      data: {
                        labels: ['Missed Calls', 'Web Uplift', 'DB Reactivation', 'Recpt. Savings', 'AI Cost'],
                        datasets: [
                          { label: 'Current (Loss/Cost)', backgroundColor: '#ff7c43', borderRadius: 6, data: [0,0,0,0,-PLAN_PRICE] },
                          { label: 'With Summit Voice AI (Gain)', backgroundColor: '#665191', borderRadius: 6, data: [0,0,0,0,0] }
                        ]
                      },
                      options: {
                        responsive: true, maintainAspectRatio: false,
                        plugins: { legend: { position: 'bottom' } },
                        scales: { y: { beginAtZero: true, ticks: { callback:v=>'$'+Number(v).toLocaleString() } } }
                      }
                    });
                    return chart;
                  }

                  function calculate(){
                    const v  = num(avgClientValue);
                    const m  = num(missedCalls);
                    const cr = Math.min(100, Math.max(0, num(closeRate))) / 100;
                    const wl = num(webLeads);
                    const ah = num(afterHoursCalls);
                    const missAH = missAfterHours && missAfterHours.checked ? AFTER_HOURS_MISS_RATE : 0;
                    const recCost = num(receptionistCost);
                    const db = num(dormantLeads);
                    const rr = Math.min(100, Math.max(0, num(reactivationRate))) / 100;

                    // Current losses
                    const missedNowRevenue = m * cr * v;
                    const afterHoursLostNow = ah * missAH * cr * v;

                    // Recovered with AI
                    const totalMissedCount = m + (missAH * ah);
                    const recoveredMissedRevenue = totalMissedCount * ANSWER_RATE_WITH_AI * cr * v;

                    // Website uplift
                    const webUpliftRevenue = wl * WIDGET_UPLIFT_RATE * cr * v;

                    // DB reactivation (monthly from annual pool)
                    const reactivatedPerMonth = (db * rr) / 12;
                    const dbReactivationRevenue = reactivatedPerMonth * cr * v;

                    // Receptionist savings
                    const receptionistSavings = recCost * RECEPTIONIST_OFFSET_FACTOR;

                    // Totals
                    const totalGainBeforePlan = recoveredMissedRevenue + webUpliftRevenue + dbReactivationRevenue + receptionistSavings;
                    const net = totalGainBeforePlan - PLAN_PRICE;

                    // KPIs
                    if (kpiMissedLoss) kpiMissedLoss.textContent = fmt(missedNowRevenue + afterHoursLostNow);
                    if (kpiWebUplift) kpiWebUplift.textContent = fmt(webUpliftRevenue);
                    if (kpiReactivation) kpiReactivation.textContent = fmt(dbReactivationRevenue);
                    if (kpiSavings) kpiSavings.textContent = fmt(receptionistSavings);

                    if (outRecoveredMissed) outRecoveredMissed.textContent = fmt(recoveredMissedRevenue);
                    if (outWebUplift) outWebUplift.textContent = fmt(webUpliftRevenue);
                    if (outReactivation) outReactivation.textContent = fmt(dbReactivationRevenue);
                    if (outSavings) outSavings.textContent = fmt(receptionistSavings);
                    if (outGain) outGain.textContent = fmt(totalGainBeforePlan);
                    if (outPlanCost) outPlanCost.textContent = fmt(PLAN_PRICE);
                    if (outNetRoi) outNetRoi.textContent = fmt(net);

                    const roiMultiple = PLAN_PRICE > 0 ? totalGainBeforePlan / PLAN_PRICE : 0;
                    const roiPercent  = PLAN_PRICE > 0 ? ((totalGainBeforePlan - PLAN_PRICE) / PLAN_PRICE) * 100 : 0;
                    if (outRoiMultiple) outRoiMultiple.textContent = roiMultiple.toFixed(1) + '×';
                    if (outRoiPercent) outRoiPercent.textContent = pct(roiPercent);

                    // Narrative blurb
                    if (roiBlurb) {
                      roiBlurb.textContent =
                        'Based on ' + m + ' missed calls/month, an average client value of ' + fmt(v) + ', and a ' + pct(cr*100) + ' close rate, you\'re potentially leaving ' + fmt(missedNowRevenue + afterHoursLostNow) + ' on the table every month from missed and after-hours calls that often drive straight to competitors. Implementing Voice AI now recovers an estimated ' + fmt(recoveredMissedRevenue) + ' from calls alone, adds ' + fmt(webUpliftRevenue) + ' from website conversations, revives ' + fmt(dbReactivationRevenue) + ' from dormant leads, and offsets about ' + fmt(receptionistSavings) + ' in receptionist workload, for an estimated monthly net ROI of ' + fmt(net) + ' after a $' + PLAN_PRICE + ' plan.';
                    }

                    // 6-12 month outlook
                    const sixMo  = Math.max(0, net) * 6;
                    const twelve = Math.max(0, net) * 12;
                    if (outlook) {
                      outlook.textContent =
                        'If you implement now, the conservative projected impact is approximately ' + fmt(sixMo) + ' over the next 6 months and ' + fmt(twelve) + ' over the next 12 months (based on your inputs). Early adopters capture more market share, spend less time on the phone, and focus on higher-value work while AI handles the front desk, follow-up, and reactivation.';
                    }

                    // Chart
                    const c = ensureChart();
                    if (c){
                      c.data.datasets[0].data = [
                        -(missedNowRevenue + afterHoursLostNow), 0, 0, -recCost, -PLAN_PRICE
                      ];
                      c.data.datasets[1].data = [
                        recoveredMissedRevenue, webUpliftRevenue, dbReactivationRevenue, receptionistSavings, 0
                      ];
                      c.update();
                    }
                  }

                  // Calculate on button
                  if (calcBtn) calcBtn.addEventListener('click', calculate);

                  // First render with defaults
                  calculate();
                })();
              `}
            </script>
          </section>
            </div>
          </details>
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
          font-family: 'Montserrat', Inter, sans-serif;
          font-size: 1.625rem;
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: -0.01em;
          color: #1A2233;
          margin: 2.75rem 0 1rem;
          scroll-margin-top: 140px;
        }
        .svai-article .article-content h3:not([class]) {
          font-family: 'Montserrat', Inter, sans-serif;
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
