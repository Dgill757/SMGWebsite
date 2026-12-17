import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Wrench, Home, Building2, Scale, Car, Calculator, Scissors, Headphones } from 'lucide-react';
import { Section, SectionHeader } from '@/components/layout/Section';

const SMALL = [
  { icon: Wrench, title: 'Home services', text: 'HVAC, plumbing, electrical and remodeling calls answered while you are on a job.', to: '/industries/home-services' },
  { icon: Home, title: 'Real estate', text: 'Buyer and seller calls answered while you are with clients.', to: '/industries/real-estate' },
  { icon: Building2, title: 'Healthcare practices', text: 'Patient questions and scheduling without a phone tree.', to: '/industries/healthcare' },
  { icon: Scale, title: 'Law firms', text: 'Intake calls screened and consultations booked.', to: '/industries/legal' },
  { icon: Car, title: 'Automotive', text: 'Service appointments booked and common questions answered.', to: '/industries/automotive' },
  { icon: Calculator, title: 'Professional services', text: 'Client inquiries handled through busy season.', to: '/industries/professional-services' },
  { icon: Scissors, title: 'Landscaping and outdoor', text: 'Seasonal demand captured while you are on a job site.', to: '/industries/landscaping' },
  { icon: Headphones, title: 'Customer service', text: 'Routine calls handled so your agents take the hard ones.', to: '/industries/customer-service' },
];

/** Industries as one bento. Home services leads because it is the core. */
const HomeIndustries: React.FC = () => (
  <Section tone="platinum" id="industries-home" labelledBy="industries-home-heading">
    <SectionHeader
      eyebrow="Who it is built for"
      id="industries-home-heading"
      title="Built first for roofers. Proven wherever the phone is the business."
    />
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Link
        to="/industries/roofing"
        className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-summit-midnight p-7 text-white shadow-[0_20px_50px_rgba(11,20,38,0.22)] transition-transform duration-300 hover:-translate-y-1 sm:col-span-2 lg:row-span-2"
      >
        <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-summit-blue/30 blur-3xl" />
        <div className="relative">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-summit-blue/20 text-summit-cyan">
            <Wrench size={24} aria-hidden="true" />
          </span>
          <p className="mt-6 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-summit-cyan">Where we started</p>
          <h3 className="mt-2 font-display text-[28px] font-extrabold leading-tight tracking-tight sm:text-[32px]">Roofing</h3>
          <p className="mt-3 max-w-[420px] text-[16px] leading-relaxed text-white/75">
            You are on a roof, the phone rings, and the next contractor gets the job. About 67% of calls to small businesses go unanswered. At a $9,500 average job, that adds up fast. This is the problem we solve every day.
          </p>
        </div>
        <span className="relative mt-8 inline-flex items-center gap-2 font-display text-[15px] font-bold text-summit-cyan">
          See how it works for roofers <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>

      {SMALL.map(({ icon: Icon, title, text, to }) => (
        <Link
          key={to}
          to={to}
          className="group flex flex-col rounded-2xl border border-summit-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-summit-blue/40 hover:shadow-[0_14px_36px_rgba(0,102,255,0.12)]"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-summit-blue/10 text-summit-blue">
            <Icon size={20} aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-display text-[16px] font-bold text-summit-ink">{title}</h3>
          <p className="mt-1 text-[14px] leading-snug text-summit-slate">{text}</p>
        </Link>
      ))}

      <Link
        to="/industries"
        className="group flex flex-col justify-center rounded-2xl bg-summit-blue p-5 text-white lg:col-span-3 transition-transform duration-300 hover:-translate-y-1"
      >
        <h3 className="font-display text-[18px] font-extrabold leading-tight">See all industries</h3>
        <span className="mt-3 inline-flex items-center gap-2 text-[14px] font-semibold">
          Find yours <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    </div>
  </Section>
);

export default HomeIndustries;
