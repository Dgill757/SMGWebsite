import React from 'react';
import { Trophy } from 'lucide-react';
import { Section, SectionHeader, CTARow } from '@/components/layout/Section';
import { useSeen } from '@/components/layout/useSeen';
import { CountUp } from '@/components/results/StatTiles';

interface StatItem {
  end: number;
  prefix?: string;
  suffix?: string;
  label: string;
  subLabel?: string;
}

const stats: StatItem[] = [
  { end: 84, prefix: '$', suffix: 'M+', label: 'Client Revenue Recovered', subLabel: 'In annual revenue across active clients' },
  { end: 582, suffix: '', label: 'Appointments Booked', subLabel: 'One client. One year. Teo Roofing.' },
  { end: 100, suffix: '%', label: 'Call Answer Rate', subLabel: '24/7/365, Ava never misses' },
  { end: 42, suffix: '+', label: 'Active Companies', subLabel: 'Roofing, home services & more' },
];

function StatCard({ stat }: { stat: StatItem }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4);
  return (
    <div
      ref={ref}
      className="rounded-2xl border border-summit-blue/20 bg-summit-blue/[0.04] px-5 py-7 text-center transition-[border-color,background-color] duration-300 hover:border-summit-blue/40 hover:bg-summit-blue/[0.08] sm:px-6"
    >
      <p className="font-display text-[34px] font-extrabold leading-none tracking-tight text-summit-blue sm:text-[40px] lg:text-[44px]">
        <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} seen={seen} />
      </p>
      <p className="mt-3 font-display text-[15px] font-bold text-summit-ink">{stat.label}</p>
      {stat.subLabel && <p className="mt-1 text-[13px] leading-snug text-summit-slate">{stat.subLabel}</p>}
    </div>
  );
}

interface Props {
  /** Render inside another band (tabs). No Section wrapper, no CTA. */
  embedded?: boolean;
}

export function AnimatedStats({ embedded = false }: Props) {
  const body = (
    <>
      <SectionHeader
        align="center"
        eyebrow="Real Results From Real Clients"
        id="results-at-a-glance-heading"
        title="What Happens When Roofing Companies Add Ava"
      />

      <div className="mt-10 grid grid-cols-2 gap-4 lg:mt-12 lg:grid-cols-4 lg:gap-5">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      <div className="mt-6 flex items-start gap-4 rounded-2xl border border-summit-blue/25 bg-summit-blue/[0.06] p-5 sm:items-center sm:p-6 lg:mt-8">
        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-summit-blue text-white">
          <Trophy size={20} strokeWidth={1.9} />
        </span>
        <p className="text-[15px] leading-relaxed text-summit-ink/85 sm:text-base">
          <strong className="text-summit-ink">Teo Roofing</strong>, 582 appointments booked in 12 months via Ava. At a 55% close rate averaging $13,100/job, that&apos;s{' '}
          <strong className="text-summit-blue">$4,190,400+ in recovered revenue</strong>. From one AI receptionist. Now replicated across 42+ companies.
        </p>
      </div>
    </>
  );

  if (embedded) {
    return (
      <div id="results-at-a-glance" aria-labelledby="results-at-a-glance-heading" role="region" className="scroll-mt-[124px]">
        {body}
      </div>
    );
  }
  return (
    <Section tone="platinum" labelledBy="results-at-a-glance-heading">
      {body}
      <CTARow className="mt-10 flex justify-center lg:mt-12" />
    </Section>
  );
}
