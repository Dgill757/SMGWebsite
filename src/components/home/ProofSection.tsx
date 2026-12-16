import React, { useEffect, useRef, useState } from 'react';
import { Quote, Star, ChevronDown } from 'lucide-react';
import { BOOKING_LINKS } from '@/data/company';
import {
  CASE_STUDIES,
  CLIENT_TESTIMONIALS,
  COMPANY_TESTIMONIALS,
  COUNTER_STATS,
  SECONDARY_FACTS,
  type CounterStat,
} from '@/data/proof';

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

function Counter({ stat }: { stat: CounterStat }) {
  const [ref, seen] = useInView<HTMLElement>();
  const [val, setVal] = useState(stat.end); // final value is the default, so no JS still reads correctly
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    setVal(0);
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(stat.end * e));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, stat.end]);
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="flex flex-col rounded-2xl border border-summit-line bg-white p-6">
      <dd className="order-1 font-display text-4xl font-extrabold tracking-tight text-summit-blue tabular-nums sm:text-[44px]">
        {stat.prefix}
        {val.toLocaleString('en-US')}
        {stat.suffix}
      </dd>
      <dt className="order-2 mt-2 font-display text-[15px] font-bold leading-snug text-summit-ink">{stat.label}</dt>
      <dd className="order-3 mt-1 text-[13px] text-summit-slate">{stat.sub}</dd>
    </div>
  );
}

const Stars: React.FC<{ n: number }> = ({ n }) => (
  <span className="flex gap-0.5 text-summit-blue" role="img" aria-label={`${n} out of 5 stars`}>
    {Array.from({ length: n }).map((_, i) => (
      <Star key={i} size={14} fill="currentColor" aria-hidden="true" />
    ))}
  </span>
);

const ProofSection: React.FC = () => {
  const [showMore, setShowMore] = useState(false);
  const featured = CASE_STUDIES.find((c) => c.featured)!;
  const others = CASE_STUDIES.filter((c) => !c.featured);

  return (
    <section id="results" aria-labelledby="results-heading" className="scroll-mt-20 bg-summit-platinum py-20 text-summit-ink sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5">
        <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-blue">Results and case studies</p>
        <h2 id="results-heading" className="mt-3 max-w-[800px] font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          Real companies. Real numbers.
        </h2>

        <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COUNTER_STATS.map((s) => (
            <Counter key={s.label} stat={s} />
          ))}
        </dl>

        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SECONDARY_FACTS.map((f) => (
            <li key={f.label} className="flex items-baseline gap-3 rounded-xl border border-summit-line bg-white px-5 py-4">
              <span className="font-display text-2xl font-extrabold text-summit-ink">{f.value}</span>
              <span className="text-[13.5px] leading-snug text-summit-slate">{f.label}</span>
            </li>
          ))}
        </ul>

        {/* Featured case study: Teo Roofing */}
        <article
          aria-labelledby="case-teo"
          className="mt-14 overflow-hidden rounded-3xl bg-summit-midnight text-white shadow-[0_24px_60px_rgba(11,20,38,0.25)]"
        >
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-7 sm:p-10">
              <p className="inline-flex rounded-full border border-summit-cyan/40 px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-summit-cyan">
                {featured.tag}
              </p>
              <h3 id="case-teo" className="mt-4 font-display text-2xl font-extrabold leading-tight sm:text-4xl">
                {featured.company}: {featured.headline}
              </h3>
              <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-white/75">{featured.summary}</p>

              {featured.steps && (
                <ol className="mt-6 space-y-2.5">
                  {featured.steps.map((s, i) => (
                    <li key={s} className="flex items-start gap-3 text-[15px] text-white/85">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-summit-cyan/15 font-display text-xs font-bold text-summit-cyan">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              )}

              {featured.quote && (
                <figure className="mt-8 rounded-2xl border border-white/12 bg-white/5 p-5">
                  <Quote size={20} className="text-summit-cyan" aria-hidden="true" />
                  <blockquote className="mt-2 text-[15.5px] leading-relaxed text-white/90">{featured.quote}</blockquote>
                  <figcaption className="mt-3 text-sm font-semibold text-summit-cyan">{featured.quoteBy}</figcaption>
                </figure>
              )}
            </div>

            <dl className="grid grid-cols-2 content-center gap-px bg-white/10 lg:border-l lg:border-white/10">
              {featured.metrics.map((m) => (
                <div key={m.label} className="flex flex-col bg-summit-midnight-2 p-6 sm:p-8">
                  <dd className="order-1 font-display text-3xl font-extrabold tracking-tight text-white sm:text-[40px]">{m.value}</dd>
                  <dt className="order-2 mt-1.5 text-[13.5px] leading-snug text-white/65">{m.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </article>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {others.map((c) => (
            <article key={c.id} className="flex flex-col rounded-2xl border border-summit-line bg-white p-6">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-summit-blue">{c.tag}</p>
              <h3 className="mt-2 font-display text-xl font-extrabold leading-snug">{c.headline}</h3>
              <p className="mt-1 text-sm font-semibold text-summit-slate">{c.company}</p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-summit-slate">{c.summary}</p>
              <dl className="mt-auto grid grid-cols-1 gap-2 pt-5">
                {c.metrics.map((m) => (
                  <div key={m.label} className="flex items-baseline justify-between gap-3 border-t border-summit-line pt-2">
                    <dt className="text-[13px] text-summit-slate">{m.label}</dt>
                    <dd className="font-display text-lg font-extrabold text-summit-ink">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        {/* Testimonials */}
        <h3 className="mt-16 font-display text-2xl font-extrabold sm:text-3xl">What owners say</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COMPANY_TESTIMONIALS.map((t) => (
            <li key={t.company} className="flex flex-col rounded-2xl border border-summit-line bg-white p-6">
              <span
                className="inline-flex w-fit rounded-full px-3 py-1 font-display text-[12px] font-bold text-summit-midnight"
                style={{ backgroundColor: `${t.color}26` }}
              >
                {t.metric}
              </span>
              <blockquote className="mt-4 text-[15px] leading-relaxed text-summit-ink">{t.quote}</blockquote>
              <div className="mt-auto flex items-center gap-3 pt-5">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full font-display text-sm font-bold text-summit-midnight"
                  style={{ backgroundColor: `${t.color}33` }}
                  aria-hidden="true"
                >
                  {t.initials}
                </span>
                <div>
                  <p className="font-display text-sm font-bold">{t.company}</p>
                  <p className="text-[13px] text-summit-slate">{t.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => setShowMore((v) => !v)}
            aria-expanded={showMore}
            aria-controls="more-results"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-summit-blue px-5 py-3 font-display text-[15px] font-bold text-summit-blue transition-colors hover:bg-summit-blue hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
          >
            {showMore ? 'Show fewer client results' : `See ${CLIENT_TESTIMONIALS.length} more client results`}
            <ChevronDown size={18} className={`transition-transform ${showMore ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        </div>

        <div id="more-results" hidden={!showMore}>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CLIENT_TESTIMONIALS.map((t) => (
              <li key={t.name} className="flex flex-col rounded-2xl border border-summit-line bg-white p-6">
                <div className="flex items-center justify-between gap-3">
                  <Stars n={t.stars} />
                  <span className="rounded-full bg-summit-platinum px-2.5 py-1 text-[11px] font-semibold text-summit-slate">{t.industry}</span>
                </div>
                <blockquote className="mt-3 text-[14.5px] leading-relaxed text-summit-ink">{t.quote}</blockquote>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {t.metrics.map((m) => (
                    <li key={m.label} className="rounded-lg bg-summit-platinum px-2.5 py-1.5 text-[12px] text-summit-slate">
                      <span className="font-display font-bold text-summit-ink">{m.value}</span> {m.label}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center gap-3 pt-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-summit-blue/12 font-display text-xs font-bold text-summit-blue" aria-hidden="true">
                    {t.avatar}
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold">{t.name}</p>
                    <p className="text-[12.5px] text-summit-slate">{t.role}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-summit-line bg-white p-6 sm:flex-row sm:items-center">
          <p className="max-w-[560px] font-display text-lg font-bold leading-snug">Want numbers like these for your company? Start with a 30 minute call.</p>
          <a
            href={BOOKING_LINKS.book}
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-summit-blue px-6 py-3.5 font-display text-base font-bold text-white transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
          >
            Book a 30 minute call
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProofSection;
