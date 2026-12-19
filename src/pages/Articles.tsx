import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/lib/seo';
import { articleIndex } from '@/data/articleIndex';
import { categoriesOf, categoryFor, formatArticleDate, readingTime } from '@/data/articleCategories';
import PageHero from '@/components/layout/PageHero';
import { PageCTA, Section } from '@/components/layout/Section';
import { ArticleCard } from '@/components/articles/ArticleBits';

const ALL = 'All';

const Articles: React.FC = () => {
  const [category, setCategory] = useState<string>(ALL);

  const sorted = useMemo(
    () => [...articleIndex].sort((a, b) => b.published_at.localeCompare(a.published_at)),
    [],
  );
  const categories = useMemo(() => categoriesOf(sorted), [sorted]);

  const featured = sorted[0];
  const visible = useMemo(() => {
    const rest = category === ALL ? sorted.slice(1) : sorted.filter((a) => categoryFor(a) === category);
    return rest;
  }, [sorted, category]);

  return (
    <>
      <SEO
        title="Articles | Summit Voice AI, a division of Summit Systems"
        description="Plain-language articles for roofing and home service owners on missed calls, voice AI receptionists, follow-up, reviews, SEO, websites and estimating."
        canonical="/articles"
        keywords={['voice ai articles', 'industry reports', 'service business insights', 'AI statistics', 'lead generation']}
      />

      <main id="main">
        <PageHero
          eyebrow="Articles"
          title="Plain-language reads for people who run crews, not computers."
          lede="Missed calls, follow-up and leads that go cold. Short, practical, written for roofing and home service owners."
        />

        <Section tone="dark" labelledBy="articles-heading" className="!bg-[#070D1A] border-t border-white/[0.06]">
          <h2 id="articles-heading" className="sr-only">
            All articles
          </h2>

          {featured && category === ALL && (
            <Link
              to={`/articles/${featured.slug}`}
              className="group relative mb-10 block overflow-hidden rounded-3xl border border-white/[0.08] border-t-summit-cyan/60 bg-[#101C33] p-6 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_24px_48px_-28px_rgba(0,0,0,0.7)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-summit-cyan sm:p-10 lg:p-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_100%_0%,rgba(0,102,255,0.22),transparent_70%)]"
              />
              <div className="relative max-w-[760px]">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="rounded-full bg-summit-cyan px-3 py-1 font-display text-[11.5px] font-semibold uppercase tracking-[0.12em] text-summit-midnight">
                    Latest
                  </span>
                  <span className="t-eyebrow text-summit-cyan">{categoryFor(featured)}</span>
                </div>
                <h3 className="t-h2 mt-4 !max-w-none text-white">
                  {featured.title}
                </h3>
                <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-[color:var(--on-dark-body)]">{featured.excerpt}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-[color:var(--on-dark-muted)]">
                  <span className="tabular-nums">
                    {formatArticleDate(featured.published_at)} &middot; {readingTime(featured)} min read
                  </span>
                  <span className="inline-flex items-center gap-2 font-display font-medium text-summit-cyan">
                    Read the article
                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div role="group" aria-label="Filter articles by category" className="-mx-5 mb-8 overflow-x-auto px-5 pb-2 sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0">
            <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
              {[{ name: ALL, count: sorted.length }, ...categories].map((c) => {
                const active = category === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setCategory(c.name)}
                    aria-pressed={active}
                    className={`min-h-[44px] shrink-0 rounded-full border px-4 font-display text-[14px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      active
                        ? 'border-white bg-white text-[#0B1426]'
                        : 'border-white/10 bg-white/[0.04] text-[color:var(--on-dark-body)] hover:border-summit-cyan/40 hover:text-white'
                    }`}
                  >
                    {c.name} <span className={active ? 'text-[#0B1426]' : 'text-[color:var(--on-dark-muted)]'}>{c.count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {visible.length === 0 ? (
            <p className="rounded-2xl border border-white/[0.08] bg-[#101C33] p-6 text-[color:var(--on-dark-body)]">No articles in this category yet.</p>
          ) : (
            <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((a) => (
                <li key={a.slug} className="min-w-0">
                  <ArticleCard article={a} tone="dark" />
                </li>
              ))}
            </ul>
          )}
        </Section>

        <PageCTA />
      </main>
    </>
  );
};

export default Articles;
