import React from 'react';
import { COMPANY } from '@/data/company';
import { Link } from 'react-router-dom';
import { Headset, ScanSearch, PhoneMissed, Workflow, Cpu, Search, LayoutTemplate, Star, Calculator, ArrowUpRight } from 'lucide-react';
import { SERVICE_LINKS } from '@/data/serviceLinks';

const ICONS: Record<string, React.ComponentType<{ size?: number; 'aria-hidden'?: boolean }>> = {
  'voice-ai-receptionist': Headset,
  'revenue-leak-audit': ScanSearch,
  'missed-call-recovery': PhoneMissed,
  'crm-follow-up-automation': Workflow,
  'ai-automations': Cpu,
  seo: Search,
  'smart-websites': LayoutTemplate,
  'review-automation': Star,
  'estimating-software': Calculator,
};

const DIVISIONS = [
  { name: 'Summit Voice AI', body: 'Voice AI receptionists and missed call recovery.' },
  { name: 'Summit Marketing Group', body: 'SEO and smart websites.' },
  { name: 'Summit Estimates', body: 'Estimating software.' },
];

const WhatWeBuild: React.FC = () => (
  <section id="what-we-build" aria-labelledby="build-heading" className="scroll-mt-20 border-t border-white/[0.06] bg-[#070D1A] py-[var(--section-y)] text-white">
    <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
      <p className="t-eyebrow text-[color:var(--on-dark-muted)]">What we build</p>
      <h2 id="build-heading" className="t-h2 mt-3 max-w-[820px] text-white">
        One system from the first ring <span className="t-dim">to the finished job.</span>
      </h2>
      <p className="t-lede mt-4 max-w-[700px] text-[color:var(--on-dark-body)]">
        Summit Voice AI, a division of Summit Systems, audits, builds and optimizes the systems behind a roofing or home service company. What goes live
        for you is defined in a written Order Form. Anything not listed is not included.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICE_LINKS.map((s) => {
          const Icon = ICONS[s.slug] ?? Cpu;
          return (
            <li key={s.slug}>
              <Link
                to={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#101C33] p-6 transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:border-summit-cyan/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-summit-cyan/20 bg-summit-cyan/10 text-summit-cyan">
                  <Icon size={22} aria-hidden={true} />
                </span>
                <h3 className="t-h3 mt-4 text-white">{s.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[color:var(--on-dark-body)]">{s.short}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 font-display text-sm font-medium text-summit-cyan">
                  Learn more
                  <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden={true} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-12 grid gap-4 rounded-2xl border border-white/[0.08] bg-[#101C33] p-6 text-white sm:grid-cols-3 sm:p-8">
        {DIVISIONS.map((d) => (
          <div key={d.name}>
            <p className="font-display text-base font-medium text-summit-cyan">{d.name}</p>
            <p className="mt-1 text-[14.5px] text-[color:var(--on-dark-body)]">{d.body}</p>
          </div>
        ))}
      </div>

      {COMPANY.sites.systems && (
        <p className="mt-5 text-[15px] leading-relaxed text-[color:var(--on-dark-body)]">
          All three are divisions of {COMPANY.parent}. Not sure where the leak is yet?{' '}
          <a
            href={COMPANY.sites.systems}
            className="inline-flex min-h-[44px] items-center gap-1 font-medium text-summit-cyan underline decoration-summit-cyan/40 underline-offset-4 hover:decoration-summit-cyan"
          >
            Start with the free 30 minute diagnostic at {COMPANY.parent}
            <ArrowUpRight size={16} aria-hidden={true} />
          </a>
        </p>
      )}

      <p className="mt-6 text-[15px] leading-relaxed text-[color:var(--on-dark-muted)]">
        Based in Germantown and Frederick, Maryland. We serve the DC and Baltimore area and contractors nationwide.
      </p>
    </div>
  </section>
);

export default WhatWeBuild;
