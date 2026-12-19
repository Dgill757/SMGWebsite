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
      className="rounded-2xl border border-white/[0.08] bg-[#101C33] px-5 py-7 text-center transition-[border-color] duration-300 hover:border-summit-cyan/35 sm:px-6"
    >
      <p className="font-display text-[34px] font-medium leading-none tracking-tight text-white sm:text-[40px] lg:text-[44px]">
        <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} seen={seen} />
      </p>
      <p className="mt-3 font-display text-[15px] font-medium text-[#DDE4F0]">{stat.label}</p>
      {stat.subLabel && <p className="mt-1 text-[13px] leading-snug text-[color:var(--on-dark-muted)]">{stat.subLabel}</p>}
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
        tone="dark"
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

      <div className="mt-6 flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#101C33] p-5 sm:items-center sm:p-6 lg:mt-8">
        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-summit-cyan/20 bg-summit-cyan/10 text-summit-cyan">
          <Trophy size={20} strokeWidth={1.9} />
        </span>
        <p className="text-[15px] leading-relaxed text-[color:var(--on-dark-body)] sm:text-base">
          <strong className="font-medium text-[#DDE4F0]">Teo Roofing</strong>, 582 appointments booked in 12 months via Ava. At a 55% close rate averaging $13,100/job, that&apos;s{' '}
          <strong className="font-medium text-summit-cyan">$4,190,400+ in recovered revenue</strong>. From one AI receptionist. Now replicated across 42+ companies.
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
    <Section tone="dark" labelledBy="results-at-a-glance-heading">
      {body}
      <CTARow tone="dark" className="mt-10 flex justify-center lg:mt-12" />
    </Section>
  );
}
