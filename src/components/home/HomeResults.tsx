import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section, SectionHeader, CTARow } from '@/components/layout/Section';
import { TeoBento } from '@/components/results/StatTiles';
import { CASE_STUDIES } from '@/data/proof';

/** Home proof band. Teo Roofing first, one quote, the same two CTAs, a door to the full results page. */
const HomeResults: React.FC = () => {
  const teo = CASE_STUDIES.find((c) => c.id === 'teo-roofing');
  return (
    <Section tone="dark" id="results" labelledBy="results-heading">
      <SectionHeader
        tone="dark"
        eyebrow="Real company, real numbers"
        id="results-heading"
        title="582 appointments booked in 12 months."
        lede="Teo Roofing let the system answer every call. Here is what that looked like."
      />
      <div className="mt-8">
        <TeoBento />
      </div>
      {teo?.quote && (
        <figure className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <blockquote className="font-display text-[19px] font-semibold leading-snug text-white sm:text-[22px]">
            &ldquo;{teo.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-3 text-sm text-white/60">{teo.quoteBy}</figcaption>
        </figure>
      )}
      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <CTARow tone="dark" />
        <Link
          to="/results"
          className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-summit-cyan underline-offset-4 hover:underline"
        >
          See every case study and client result <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
};

export default HomeResults;
