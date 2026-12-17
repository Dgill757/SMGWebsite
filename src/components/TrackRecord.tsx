import React from 'react';
import { Section, SectionHeader, CTARow } from '@/components/layout/Section';
import { useSeen } from '@/components/layout/useSeen';
import { CountUp } from '@/components/results/StatTiles';
import { TrackRecordParticles } from '@/components/TrackRecordParticles';

const items = [
  { end: 240, prefix: '$', suffix: 'M+', label: 'Total Revenue Recovered', sub: 'Across all clients, 4 years' },
  { end: 21000, prefix: '', suffix: '+', label: 'Total Appointments Booked', sub: 'By AI - zero human effort' },
  { end: 42, prefix: '', suffix: '+', label: 'Active Companies', sub: 'Roofing, home services & more' },
  { end: 4, prefix: '', suffix: ' Years', label: 'Proven Track Record', sub: 'Documented results since 2022' },
];

const Cell: React.FC<{ item: (typeof items)[number] }> = ({ item }) => {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className="bg-summit-midnight-2 px-5 py-8 text-center sm:px-6 sm:py-10">
      <p className="font-display text-[32px] font-extrabold leading-none tracking-tight text-summit-cyan sm:text-[40px] lg:text-[48px]">
        <CountUp end={item.end} prefix={item.prefix} suffix={item.suffix} seen={seen} />
      </p>
      <p className="mt-3 font-display text-[15px] font-bold text-white">{item.label}</p>
      <p className="mt-1 text-[13px] text-white/75">{item.sub}</p>
    </div>
  );
};

interface Props {
  /** Render as a dark card inside another band (tabs). No Section wrapper, no CTA. */
  embedded?: boolean;
}

export function TrackRecord({ embedded = false }: Props) {
  const content = (
    <>
      {/* Particles fill the band. The wrapper is the canvas's measured parent. */}
      <div aria-hidden="true" className="absolute inset-0">
        <TrackRecordParticles />
      </div>

      <div className="relative">
        <SectionHeader
          tone="dark"
          align="center"
          eyebrow="4 Years of Documented Results"
          id="cumulative-track-record-heading"
          title="The Cumulative Track Record"
          lede="Every client, every call, every year since 2022. Not projections - documented results."
        />

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.35)] lg:mt-12">
          <div className="grid grid-cols-2 gap-px lg:grid-cols-4">
            {items.map((item) => (
              <Cell key={item.label} item={item} />
            ))}
          </div>
        </div>

        <p className="mx-auto mt-5 max-w-[640px] text-center text-[13px] leading-relaxed text-white/70">
          Revenue figures based on client-reported close rates and average job values across live deployments since 2022.
        </p>

        {!embedded && <CTARow tone="dark" className="mt-8 flex justify-center lg:mt-10" />}
      </div>
    </>
  );

  if (embedded) {
    return (
      <div
        id="cumulative-track-record"
        role="region"
        aria-labelledby="cumulative-track-record-heading"
        className="relative scroll-mt-[124px] overflow-hidden rounded-3xl bg-summit-midnight px-5 py-10 text-white sm:px-8 sm:py-14 lg:px-12"
      >
        {content}
      </div>
    );
  }
  return (
    <Section id="cumulative-track-record" tone="dark" labelledBy="cumulative-track-record-heading" className="overflow-hidden">
      {content}
    </Section>
  );
}
