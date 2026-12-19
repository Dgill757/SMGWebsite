import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Wrench, Home, Building2, Scale, Car, Calculator, Scissors, Headphones } from 'lucide-react';
import { SectionHeader } from '@/components/layout/Section';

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

/** Industries as one bento on navy. Home services leads because it is the core. */
const HomeIndustries: React.FC = () => (
  <section
    id="industries-home"
    aria-labelledby="industries-home-heading"
    className="relative scroll-mt-20 border-t border-white/[0.06] bg-summit-midnight-2 py-[var(--section-y)] text-white"
  >
    <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
      <SectionHeader
        tone="dark"
        eyebrow="Who it is built for"
        id="industries-home-heading"
        title="Built first |for roofers."
        lede="Proven wherever the phone is the business."
      />
      <div className="mt-[var(--header-gap)] grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Link
          to="/industries/roofing"
          className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.14] p-7 text-white transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan col-span-2 lg:row-span-2"
          style={{
            background: 'linear-gradient(160deg, #0B2F8A 0%, #0A4BD6 100%)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.14), 0 24px 48px -28px rgba(0,0,0,0.7)',
          }}
        >
          <div className="relative">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.12] text-white">
              <Wrench size={24} aria-hidden="true" />
            </span>
            <p className="t-eyebrow mt-6 text-white/85">Where we started</p>
            <h3 className="t-stat mt-3 text-white">Roofing</h3>
            <p className="t-body mt-3 max-w-[420px] text-white/85">
              You are on a roof, the phone rings, and the next contractor gets the job. About 48% of calls to home service businesses are not answered by a person (Invoca, 2026). At a $9,500 average job, that adds up fast. This is the problem we solve every day.
            </p>
          </div>
          <span className="relative mt-8 inline-flex items-center gap-2 font-display text-[15px] font-bold text-white">
            See how it works for roofers <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>

        {SMALL.map(({ icon: Icon, title, text, to }) => (
          <Link
            key={to}
            to={to}
            className="card-dark group flex flex-col !bg-summit-midnight !p-4 sm:!p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-summit-cyan">
              <Icon size={20} aria-hidden="true" />
            </span>
            <h3 className="t-body mt-4 font-display font-bold text-white">{title}</h3>
            <p className="t-small mt-1 hidden text-[#C2CCDD] sm:block">{text}</p>
          </Link>
        ))}

        <Link
          to="/industries"
          className="group flex flex-col justify-center rounded-[20px] bg-summit-blue p-5 text-white transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#0058DD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan col-span-2 lg:col-span-3"
        >
          <span className="t-body font-display font-extrabold text-white">See all industries</span>
          <span className="t-small mt-2 inline-flex items-center gap-2 font-semibold text-white">
            Find yours <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </div>
  </section>
);

export default HomeIndustries;
