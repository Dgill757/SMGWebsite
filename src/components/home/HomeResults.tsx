import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeader, CTARow } from '@/components/layout/Section';
import { TeoBento } from '@/components/results/StatTiles';
import { CASE_STUDIES } from '@/data/proof';

/** The one saturated band on the home page: the proof. White text, cyan only on the big numerals inside the tiles. */
const BLUE_BAND =
  'radial-gradient(70% 90% at 85% 0%, rgba(0,217,245,0.16), transparent 60%), linear-gradient(160deg, #0B1E4A 0%, #0B2F8A 55%, #0A4BD6 100%)';

/** Home proof band. Teo Roofing first, one quote, the same two CTAs, a door to the full results page. */
const HomeResults: React.FC = () => {
  const teo = CASE_STUDIES.find((c) => c.id === 'teo-roofing');
  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="noise-overlay relative scroll-mt-20 overflow-hidden py-[var(--section-y)] text-white"
      style={{ background: BLUE_BAND }}
    >
      <div className="relative z-[1] mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <SectionHeader
          tone="dark"
          eyebrow="Step 4. Check the proof"
          id="results-heading"
          title="582 appointments |booked in 12 months."
          lede="Teo Roofing let the system answer every call. Here is what that looked like."
        />
        <div className="mt-[var(--header-gap)]">
          <TeoBento />
        </div>
        {teo?.quote && (
          <figure
            className="card-glass mt-5 p-6 sm:p-8"
            style={{ background: 'rgba(7,13,26,0.35)', borderColor: 'rgba(255,255,255,0.16)' }}
          >
            <blockquote className="t-h3 text-white">&ldquo;{teo.quote}&rdquo;</blockquote>
            <figcaption className="t-small mt-3 text-white/75">{teo.quoteBy}</figcaption>
          </figure>
        )}
        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <CTARow tone="dark" />
          <Link
            to="/results"
            className="inline-flex min-h-[44px] items-center gap-2 font-display text-[15px] font-medium text-white underline-offset-4 hover:underline"
          >
            See every case study and client result <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeResults;
