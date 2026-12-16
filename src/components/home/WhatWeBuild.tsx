import React from 'react';
import { Link } from 'react-router-dom';
import { Headset, ScanSearch, PhoneMissed, Workflow, Cpu, Search, LayoutTemplate, Star, Calculator, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/services';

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
  <section id="what-we-build" aria-labelledby="build-heading" className="scroll-mt-20 bg-white py-14 text-summit-ink sm:py-16 lg:py-[84px]">
    <div className="mx-auto max-w-[1200px] px-5">
      <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-blue">What we build</p>
      <h2 id="build-heading" className="mt-3 max-w-[820px] font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
        One system from the first ring to the finished job.
      </h2>
      <p className="mt-4 max-w-[700px] text-lg leading-relaxed text-summit-slate">
        Summit Voice AI, a division of Summit Systems, audits, builds and optimizes the systems behind a roofing or home service company. What goes live
        for you is defined in a written Order Form. Anything not listed is not included.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => {
          const Icon = ICONS[s.slug] ?? Cpu;
          return (
            <li key={s.slug}>
              <Link
                to={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-summit-line bg-summit-platinum p-6 transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:border-summit-blue/40 hover:shadow-[0_16px_40px_rgba(11,20,38,0.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-summit-blue/10 text-summit-blue">
                  <Icon size={22} aria-hidden={true} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-summit-ink">{s.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-summit-slate">{s.short}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 font-display text-sm font-bold text-summit-blue">
                  Learn more
                  <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden={true} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-12 grid gap-4 rounded-2xl bg-summit-midnight p-6 text-white sm:grid-cols-3 sm:p-8">
        {DIVISIONS.map((d) => (
          <div key={d.name}>
            <p className="font-display text-base font-bold text-summit-cyan">{d.name}</p>
            <p className="mt-1 text-[14.5px] text-white/75">{d.body}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-[15px] leading-relaxed text-summit-slate">
        Based in Germantown and Frederick, Maryland. We serve the DC and Baltimore area and contractors nationwide.
      </p>
    </div>
  </section>
);

export default WhatWeBuild;
