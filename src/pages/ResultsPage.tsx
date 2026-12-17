import React from 'react';
import { SEO, getBreadcrumbSchema } from '@/lib/seo';
import PageHero from '@/components/layout/PageHero';
import { Section, SectionHeader, PageCTA } from '@/components/layout/Section';
import { CounterTiles, TeoBento, OtherCaseTiles } from '@/components/results/StatTiles';
import Testimonials from '@/components/results/Testimonials';
import { RoofingTestimonials } from '@/components/RoofingTestimonials';
import ResultsNav, { type ResultsNavItem } from '@/components/results/ResultsNav';
import MoreProof from '@/components/results/MoreProof';
import { CASE_STUDIES, SECONDARY_FACTS } from '@/data/proof';

/** In-page sub-nav. Each id is a section on this page. */
const NAV: ResultsNavItem[] = [
  { id: 'track-record', label: 'By the numbers' },
  { id: 'case-studies', label: 'Case study' },
  { id: 'more-case-studies', label: 'More case studies' },
  { id: 'owner-testimonials', label: 'Owners' },
  { id: 'more-results', label: 'Before and after' },
];

const ResultsPage: React.FC = () => {
  const teo = CASE_STUDIES.find((c) => c.id === 'teo-roofing');
  return (
    <>
      <SEO
        title="Results and Case Studies | Summit Voice AI"
        description="Real companies, real numbers. Teo Roofing booked 582 appointments in 12 months at a 55% close rate. See the case studies, client results and track record behind Summit Voice AI."
        canonical="/results"
        schema={[getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Results', path: '/results' }])]}
      />
      {/* Sections sit under the 68px header plus the 52px sub-nav, so anchor jumps clear both. */}
      <main id="main" className="[&_section]:scroll-mt-[124px]">
        <PageHero
          eyebrow="Results"
          title="Real companies. Real numbers."
          lede="Case studies, client results and the track record behind the system. Every number on this page is one we can show you."
        />

        <ResultsNav items={NAV} />

        <Section tone="white" id="track-record" labelledBy="by-numbers-heading">
          {/* Old anchors from before the numbers were merged into one set. */}
          <span id="results-at-a-glance" className="absolute -top-28" aria-hidden="true" />
          <span id="cumulative-track-record" className="absolute -top-28" aria-hidden="true" />
          <SectionHeader
            eyebrow="4 years of documented results"
            id="by-numbers-heading"
            title="By the numbers."
            lede="Every client, every call, every year since 2022. Not projections, documented results."
          />
          <div className="mt-8">
            <CounterTiles />
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {SECONDARY_FACTS.map((f) => (
              <div key={f.label} className="flex flex-col rounded-2xl border border-summit-line bg-summit-platinum px-4 py-4 text-center">
                <dt className="order-2 mt-2 text-[13px] leading-snug text-summit-slate">{f.label}</dt>
                <dd className="font-display text-[24px] font-extrabold leading-none tabular-nums text-summit-blue sm:text-[28px]">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 max-w-[760px] text-[13px] leading-relaxed text-summit-slate">
            Revenue figures based on client-reported close rates and average job values across live deployments since 2022.
          </p>
        </Section>

        <Section tone="platinum" id="case-studies" labelledBy="teo-heading">
          <SectionHeader eyebrow="Featured case study" id="teo-heading" title="Teo Roofing: 582 appointments in 12 months." />
          <div className="mt-8">
            <TeoBento />
          </div>
          {teo?.quote && (
            <figure className="mt-6 rounded-2xl border border-summit-line bg-white p-6 sm:p-8">
              <blockquote className="font-display text-[19px] font-semibold leading-snug text-summit-ink sm:text-[22px]">&ldquo;{teo.quote}&rdquo;</blockquote>
              <figcaption className="mt-3 text-sm text-summit-slate">{teo.quoteBy}</figcaption>
            </figure>
          )}
          <p className="mt-6 max-w-[760px] text-[15px] leading-relaxed text-summit-ink sm:text-base">
            <strong>Teo Roofing</strong>, 582 appointments booked in 12 months via Ava. At a 55% close rate averaging $13,100 a job, that is{' '}
            <strong className="text-summit-blue">$4,190,400+ in recovered revenue</strong> from one AI receptionist, now replicated across 42+ companies.
          </p>
        </Section>

        <Section tone="white" id="more-case-studies" labelledBy="more-cases-heading">
          <SectionHeader eyebrow="More case studies" id="more-cases-heading" title="Same system, different jobs to do." />
          <div className="mt-8">
            <OtherCaseTiles />
          </div>
        </Section>

        <Section tone="platinum" id="owner-testimonials" labelledBy="owners-heading">
          <SectionHeader eyebrow="Testimonials" id="owners-heading" title="What owners say." />
          <div className="mt-2">
            <Testimonials />
          </div>
          <div className="mt-12 border-t border-summit-line pt-12 lg:mt-14 lg:pt-14">
            <RoofingTestimonials embedded />
          </div>
        </Section>

        <MoreProof />
        <PageCTA />
      </main>
    </>
  );
};

export default ResultsPage;
