import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { BOOKING_LINKS, COMPANY } from '@/data/company';
import { categoryFor, type ArticleLite, formatArticleDate, readingTime } from '@/data/articleCategories';

/** Inline call to action, used mid-article and at the end. No price, no promise, just the two actions. */
export const InlineCTA: React.FC<{ variant?: 'mid' | 'end'; bookHref?: string }> = ({ variant = 'mid', bookHref = BOOKING_LINKS.book }) => {
  const end = variant === 'end';
  return (
    <aside
      aria-label="Next step"
      className={`not-prose my-10 overflow-hidden rounded-2xl p-6 sm:p-8 ${
        end ? 'bg-summit-midnight text-white shadow-[0_24px_60px_rgba(11,20,38,0.25)]' : 'border border-summit-blue/25 bg-summit-blue/[0.06] text-summit-ink'
      }`}
    >
      <p className={`font-display text-[12px] font-bold uppercase tracking-[0.16em] ${end ? 'text-summit-cyan' : 'text-summit-blue'}`}>
        {end ? 'Your next step' : 'Want this fixed, not just explained?'}
      </p>
      <p className={`mt-2 font-display text-[22px] font-extrabold leading-tight tracking-tight sm:text-[28px] ${end ? 'text-white' : 'text-summit-ink'}`}>
        {end ? 'Find out where you are losing jobs.' : 'How many of your calls get answered today?'}
      </p>
      <p className={`mt-2 max-w-[56ch] text-[16px] leading-relaxed ${end ? 'text-white/75' : 'text-summit-slate'}`}>
        Book a 30 minute call. We look at how your calls and leads are handled today and tell you what we would fix first. Or hear it live right now.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <a
          href={bookHref}
          className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-6 py-3.5 font-display text-[15px] font-bold text-white shadow-[0_8px_24px_rgba(0,102,255,0.3)] transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
        >
          Book a 30 minute call
        </a>
        <a
          href={COMPANY.phoneHref}
          className={`inline-flex items-center justify-center gap-2 rounded-xl border-2 px-6 py-[12px] font-display text-[15px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
            end
              ? 'border-summit-cyan text-summit-cyan hover:bg-summit-cyan hover:text-summit-midnight focus-visible:outline-white'
              : 'border-summit-blue text-summit-blue hover:bg-summit-blue hover:text-white focus-visible:outline-summit-blue'
          }`}
        >
          <Phone size={17} aria-hidden="true" />
          Hear it live: {COMPANY.phone}
        </a>
      </div>
    </aside>
  );
};

const COVERS = [
  'from-[#0B1426] via-[#12306b] to-[#0066FF]',
  'from-[#0B1426] via-[#0e3a5c] to-[#00B8D4]',
  'from-[#101C33] via-[#1539E8] to-[#00D9F5]',
  'from-[#0B1426] via-[#1b2a52] to-[#4F6BED]',
];

/** Deterministic brand gradient per article, so every card has a cover without needing an image file. */
export const coverFor = (slug: string): string => {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return COVERS[h % COVERS.length];
};

/** A small ridge line on a gradient. Decorative only. */
export const ArticleCover: React.FC<{ slug: string; category: string; className?: string }> = ({ slug, category, className = 'h-32' }) => (
  <div aria-hidden="true" className={`relative overflow-hidden bg-gradient-to-br ${coverFor(slug)} ${className}`}>
    <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-3/5 w-full">
      <path d="M0 120 L0 84 L60 52 L110 76 L170 28 L230 70 L280 44 L340 80 L400 56 L400 120 Z" fill="rgba(255,255,255,0.10)" />
      <path d="M0 120 L0 100 L80 78 L140 96 L210 62 L290 92 L360 74 L400 90 L400 120 Z" fill="rgba(255,255,255,0.08)" />
    </svg>
    <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">{category}</span>
  </div>
);

/** One consistent article card, used on the listing and in "Keep reading". tone="dark" is for the dark index page; the article page keeps the light default. */
export const ArticleCard: React.FC<{ article: ArticleLite; tone?: 'light' | 'dark' }> = ({ article, tone = 'light' }) => {
  const dark = tone === 'dark';
  return (
    <Link
      to={`/articles/${article.slug}`}
      className={
        dark
          ? 'card-dark group flex h-full flex-col overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan'
          : 'group flex h-full flex-col overflow-hidden rounded-2xl border border-summit-line bg-white shadow-[0_1px_2px_rgba(11,20,38,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-summit-blue/40 hover:shadow-[0_16px_40px_rgba(0,102,255,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue'
      }
    >
      <ArticleCover slug={article.slug} category={categoryFor(article)} />
      <div className="flex flex-1 flex-col p-6">
        <h3
          className={
            dark
              ? 'font-display text-[19px] font-medium leading-snug tracking-tight text-white'
              : 'font-display text-[19px] font-extrabold leading-snug tracking-tight text-summit-ink transition-colors group-hover:text-summit-blue'
          }
        >
          {article.title}
        </h3>
        <p className={`mt-2 line-clamp-3 text-[15px] leading-relaxed ${dark ? 'text-[color:var(--on-dark-body)]' : 'text-summit-slate'}`}>{article.excerpt}</p>
        <div className={`mt-auto flex items-center justify-between gap-3 pt-5 text-[13px] ${dark ? 'text-[color:var(--on-dark-muted)]' : 'text-summit-slate'}`}>
          <span className="tabular-nums">
            {formatArticleDate(article.published_at)} &middot; {readingTime(article)} min read
          </span>
          <ArrowRight size={16} className={`shrink-0 transition-transform group-hover:translate-x-1 ${dark ? 'text-summit-cyan' : 'text-summit-blue'}`} aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
};

/** Thin reading progress bar under the 68px header. transform only, rAF throttled, hidden from assistive tech. */
export const ReadingProgress: React.FC<{ targetId: string }> = ({ targetId }) => {
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = document.getElementById(targetId);
      const bar = barRef.current;
      if (!el || !bar) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const done = Math.min(1, Math.max(0, total > 0 ? -rect.top / total : 0));
      bar.style.transform = `scaleX(${done})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [targetId]);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-[68px] z-40 h-[3px] bg-transparent">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-summit-blue to-summit-cyan will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};

export interface TocItem {
  id: string;
  text: string;
}

/** Sticky sidebar on lg, collapsible block on mobile. Highlights the section being read. */
export const TableOfContents: React.FC<{ items: TocItem[] }> = ({ items }) => {
  const [active, setActive] = useState<string>('');
  useEffect(() => {
    if (!items.length || typeof IntersectionObserver === 'undefined') return;
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const first = items.find((i) => seen.get(i.id));
        if (first) setActive(first.id);
      },
      { rootMargin: '-120px 0px -65% 0px' },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  const list = (
    <ol className="m-0 list-none space-y-1 p-0">
      {items.map((i) => (
        <li key={i.id}>
          <a
            href={`#${i.id}`}
            aria-current={active === i.id ? 'location' : undefined}
            className={`block rounded-lg px-3 py-2 text-[14px] leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-summit-blue ${
              active === i.id ? 'bg-summit-blue/10 font-semibold text-summit-blue' : 'text-summit-slate hover:bg-summit-platinum hover:text-summit-ink'
            }`}
          >
            {i.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="group mb-8 rounded-2xl border border-summit-line bg-white lg:hidden">
        <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between px-4 font-display text-[14px] font-bold text-summit-ink [&::-webkit-details-marker]:hidden">
          On this page
          <span aria-hidden="true" className="text-summit-blue transition-transform group-open:rotate-180">
            &#9662;
          </span>
        </summary>
        <nav aria-label="On this page" className="border-t border-summit-line p-2">
          {list}
        </nav>
      </details>
      <nav aria-label="On this page" className="hidden lg:block">
        <p className="mb-3 px-3 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-summit-slate">On this page</p>
        {list}
      </nav>
    </>
  );
};

/**
 * App.tsx wraps the page in overflow-x-hidden, which turns that wrapper into a scroll container and breaks position: sticky.
 * While an article is open, switch such ancestors to overflow-x: clip (same clipping, no scroll container). Restored on leave.
 */
export const useStickyFix = (ref: React.RefObject<HTMLElement>) => {
  useEffect(() => {
    const changed: { el: HTMLElement; prev: string }[] = [];
    let node: HTMLElement | null = ref.current?.parentElement ?? null;
    while (node && node !== document.documentElement) {
      if (getComputedStyle(node).overflowX === 'hidden') {
        changed.push({ el: node, prev: node.style.overflowX });
        node.style.overflowX = 'clip';
      }
      node = node.parentElement;
    }
    return () => changed.forEach(({ el, prev }) => (el.style.overflowX = prev));
  }, [ref]);
};

/** Turns the heading text into a url-safe id, unique within the page. */
export const slugifyHeading = (text: string, used: Set<string>): string => {
  const base = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'section';
  let id = base;
  let n = 2;
  while (used.has(id) || document.getElementById(id)) {
    id = `${base}-${n++}`;
  }
  used.add(id);
  return id;
};
