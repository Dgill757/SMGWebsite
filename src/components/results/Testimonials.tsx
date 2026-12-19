import React, { useState } from 'react';
import { Star, ChevronDown } from 'lucide-react';
import { CLIENT_TESTIMONIALS, COMPANY_TESTIMONIALS } from '@/data/proof';

const Stars: React.FC<{ n: number }> = ({ n }) => (
  <span className="flex gap-0.5 text-summit-cyan" role="img" aria-label={`${n} out of 5 stars`}>
    {Array.from({ length: n }).map((_, i) => (
      <Star key={i} size={14} fill="currentColor" aria-hidden="true" />
    ))}
  </span>
);

/** What owners say. Six company quotes up front, the rest of the client results one click away. */
const Testimonials: React.FC = () => {
  const [showMore, setShowMore] = useState(false);
  return (
    <div>
        {/* Testimonials */}
        
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COMPANY_TESTIMONIALS.map((t) => (
            <li key={t.company} className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#101C33] p-6">
              <span
                className="inline-flex w-fit rounded-full border px-3 py-1 font-display text-[12px] font-medium text-white"
                style={{ backgroundColor: `${t.color}26`, borderColor: `${t.color}4D` }}
              >
                {t.metric}
              </span>
              <blockquote className="mt-4 text-[15px] leading-relaxed text-[#DDE4F0]">{t.quote}</blockquote>
              <div className="mt-auto flex items-center gap-3 pt-5">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full border font-display text-sm font-medium text-white"
                  style={{ backgroundColor: `${t.color}33`, borderColor: `${t.color}4D` }}
                  aria-hidden="true"
                >
                  {t.initials}
                </span>
                <div>
                  <p className="font-display text-sm font-medium text-white">{t.company}</p>
                  <p className="text-[13px] text-[color:var(--on-dark-muted)]">{t.role}</p>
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
            className="inline-flex items-center gap-2 rounded-xl border border-summit-cyan/40 px-5 py-3 font-display text-[15px] font-medium text-summit-cyan transition-colors hover:bg-summit-cyan/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan"
          >
            {showMore ? 'Show fewer client results' : `See ${CLIENT_TESTIMONIALS.length} more client results`}
            <ChevronDown size={18} className={`transition-transform ${showMore ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        </div>

        <div id="more-results" hidden={!showMore}>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CLIENT_TESTIMONIALS.map((t) => (
              <li key={t.name} className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#101C33] p-6">
                <div className="flex items-center justify-between gap-3">
                  <Stars n={t.stars} />
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[color:var(--on-dark-muted)]">{t.industry}</span>
                </div>
                <blockquote className="mt-3 text-[14.5px] leading-relaxed text-[#DDE4F0]">{t.quote}</blockquote>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {t.metrics.map((m) => (
                    <li key={m.label} className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[12px] text-[color:var(--on-dark-muted)]">
                      <span className="font-display font-medium text-white">{m.value}</span> {m.label}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center gap-3 pt-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-summit-cyan/20 bg-summit-cyan/10 font-display text-xs font-medium text-summit-cyan" aria-hidden="true">
                    {t.avatar}
                  </span>
                  <div>
                    <p className="font-display text-sm font-medium text-white">{t.name}</p>
                    <p className="text-[12.5px] text-[color:var(--on-dark-muted)]">{t.role}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>


    </div>
  );
};

export default Testimonials;
