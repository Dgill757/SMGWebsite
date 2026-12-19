import React from 'react';
import { Clock, DollarSign, Box, Phone, Calendar, Users, TrendingUp, Zap, Shield, Database, BarChart3, Globe } from 'lucide-react';
import { Section, SectionHeader, CTARow } from '@/components/layout/Section';
import { useSeen } from '@/components/layout/useSeen';
import { CountUp } from '@/components/results/StatTiles';

type IconType = React.ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>;

const STATS = [
  { end: 7, prefix: '', suffix: '', label: 'Calls Answered Per Day', sub: 'Per active client - every call, every time' },
  { end: 3, prefix: '', suffix: '', label: 'Appointments Booked Daily', sub: '~45% of answered calls convert to bookings' },
  { end: 11500, prefix: '$', suffix: '', label: 'Avg. Job Value Captured', sub: 'Based on roofing industry averages' },
  { end: 180, prefix: '$', suffix: '+/day', label: 'Cost of a Full-Time Receptionist', sub: 'Ava answers every call, around the clock, for far less' },
];

const FEATURES: { Icon: IconType; title: string; desc: string }[] = [
  { Icon: Clock, title: '24/7 Availability', desc: 'Ava never sleeps, never calls in sick. Every call is answered and every opportunity captured regardless of time or day.' },
  { Icon: DollarSign, title: 'Save $100K+ Annually', desc: 'Replace expensive reception staff while delivering superior service and capturing dramatically more revenue every month.' },
  { Icon: Box, title: 'Smart Learning AI', desc: 'Continuously adapts from every interaction-becoming more precise at converting leads and handling your specific business.' },
  { Icon: Phone, title: 'Perfect Call Handling', desc: 'Handle unlimited simultaneous calls with perfect consistency, professional tone, and zero hold times.' },
  { Icon: Calendar, title: 'Seamless Scheduling', desc: 'Auto-coordinate appointments, sync confirmations, and manage your calendar-zero manual intervention required.' },
  { Icon: Users, title: 'Lead Qualification', desc: 'Intelligently assess caller intent, budget, and timeline. Only high-value prospects reach your sales team.' },
  { Icon: TrendingUp, title: 'Revenue Growth +40%', desc: 'Increase conversion rates with instant response times and professional, consistent interactions on every single call.' },
  { Icon: Zap, title: 'Instant Deployment', desc: 'Live in minutes, not months. Pre-configured with industry knowledge and conversational abilities from day one.' },
  { Icon: Shield, title: 'No Training Needed', desc: 'Deploy instantly. Ava comes with pre-configured industry knowledge and improves autonomously over time.' },
  { Icon: Database, title: 'Database Reactivation', desc: 'Instantly revive old leads with automated SMS, calls, and follow-up sequences that book jobs from your existing list.' },
  { Icon: BarChart3, title: 'CRM + ROI Reporting', desc: 'Track every lead, call, booking, and closed job in one pipeline, with clear attribution and ROI reporting.' },
  {
    Icon: Globe,
    title: 'Smart Website',
    desc: 'Turn your website into a 24/7 voice-enabled assistant. Visitors can talk to your site, ask questions, get instant answers, and book appointments on the spot.',
  },
];

const StatCell: React.FC<{ stat: (typeof STATS)[number] }> = ({ stat }) => {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className="bg-[#101C33] px-5 py-7 text-center sm:px-6 sm:py-9">
      <p className="font-display text-[32px] font-medium leading-none tracking-tight text-white sm:text-[40px] lg:text-[44px]">
        <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} seen={seen} />
      </p>
      <p className="mt-3 font-display text-[15px] font-medium text-[#DDE4F0]">{stat.label}</p>
      <p className="mx-auto mt-1 max-w-[220px] text-[13px] leading-snug text-[color:var(--on-dark-muted)]">{stat.sub}</p>
    </div>
  );
};

/** Props shared by the legacy sections. Pages that already end in a closing CTA can turn the inline one off. */
interface CtaProps {
  cta?: boolean;
  /** Six lead cards, the rest folded into a "more" list. Nothing is removed. */
  compact?: boolean;
}

const PRIMARY = new Set(['24/7 Availability', 'Perfect Call Handling', 'Lead Qualification', 'Seamless Scheduling', 'Database Reactivation', 'CRM + ROI Reporting']);

const FeatureCard: React.FC<(typeof FEATURES)[number]> = ({ Icon, title, desc }) => (
  <li className="group rounded-2xl border border-white/[0.08] bg-[#101C33] p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-summit-cyan/35">
    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-summit-cyan/20 bg-summit-cyan/10 text-summit-cyan">
      <Icon size={22} strokeWidth={1.8} aria-hidden={true} />
    </span>
    <h3 className="t-h3 mt-4 text-white">{title}</h3>
    <p className="mt-2 text-[15px] leading-relaxed text-[color:var(--on-dark-body)]">{desc}</p>
  </li>
);

const RevenueSection: React.FC<CtaProps> = ({ cta = true, compact = false }) => (
  <Section id="features" tone="dark" className="border-t border-white/[0.06]" labelledBy="features-heading">
    <SectionHeader
      tone="dark"
      align="center"
      eyebrow="Why Summit Voice AI"
      id="features-heading"
      title={
        <>
          What Ava Does For Each Client, <span className="t-dim">Every Day</span>
        </>
      }
      lede="These are per-client daily averages across our 42+ active deployments. Not totals - what each individual company experiences."
    />

    <div className="mt-10 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] lg:mt-12">
      <div className="grid grid-cols-2 gap-px lg:grid-cols-4">
        {STATS.map((s) => (
          <StatCell key={s.label} stat={s} />
        ))}
      </div>
    </div>

    <ul className={`mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:gap-5 ${compact ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
      {FEATURES.filter((f) => !compact || PRIMARY.has(f.title)).map((f) => (
        <FeatureCard key={f.title} {...f} />
      ))}
    </ul>

    {compact && (
      <details className="group mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
        <summary className="cursor-pointer py-2.5 font-display text-[16px] font-medium text-white">More of what is included</summary>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {FEATURES.filter((f) => !PRIMARY.has(f.title)).map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </ul>
      </details>
    )}

    {cta && <CTARow tone="dark" className="mt-10 flex justify-center lg:mt-12" />}
  </Section>
);

export default RevenueSection;
