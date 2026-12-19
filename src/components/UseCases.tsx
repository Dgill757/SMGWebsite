import React, { useState } from 'react';
import { Wrench, Home, Stethoscope, Scale, Car, Briefcase, Star } from 'lucide-react';
import { Section, SectionHeader, CTARow } from '@/components/layout/Section';
import '@/components/layout/motion.css';

type IconType = React.ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean; className?: string }>;

interface Industry {
  id: string;
  Icon: IconType;
  name: string;
  tag: string;
  description: string;
  benefits: { title: string; desc: string }[];
  testimonial: { quote: string; author: string; company: string };
  metrics: string[];
}

const INDUSTRIES: Industry[] = [
  {
    id: 'home-services', Icon: Wrench, name: 'Home Services',
    tag: 'Plumbers · HVAC · Electricians · Landscapers',
    description: 'Home service pros miss 30-40% of calls during busy seasons. Ava captures every lead, qualifies the job scope, and books your techs, even at 2am on a Sunday.',
    benefits: [
      { title: 'Emergency Call Capture', desc: 'Never lose a burst pipe or no-heat call to voicemail again.' },
      { title: 'Tech Scheduling', desc: 'Schedule by location to minimize drive time and maximize jobs per day.' },
      { title: 'Pre-Visit Intel', desc: 'Collect issue details before arrival so techs show up prepared.' },
    ],
    testimonial: { quote: 'We were missing 5 calls a day after hours. Ava answers every one. Revenue up 40% in two months.', author: 'Michael J.', company: 'Comfort Air Systems' },
    metrics: ['↑ 40% Revenue', '0 Missed Calls', '$8,500/mo Saved'],
  },
  {
    id: 'real-estate', Icon: Home, name: 'Real Estate',
    tag: 'Agents · Brokers · Property Managers',
    description: 'Buyers expect instant responses. Ava pre-qualifies every inquiry, auto-schedules showings, and sends listing details, so you only meet serious buyers.',
    benefits: [
      { title: 'Instant Inquiry Response', desc: 'Every showing request answered before your competitor wakes up.' },
      { title: 'Buyer Pre-Qualification', desc: 'Ava screens for budget, timeline, and financing first.' },
      { title: 'Listing Details on Demand', desc: 'Auto-send MLS links and virtual tours during the call.' },
    ],
    testimonial: { quote: "Ava pre-qualifies prospects and only sends me serious buyers. I've saved 15 hours a week.", author: 'Sarah L.', company: 'Premier Properties' },
    metrics: ['3x More Showings', '15 hrs/wk Saved', '↑ 52% Close Rate'],
  },
  {
    id: 'healthcare', Icon: Stethoscope, name: 'Healthcare',
    tag: 'Medical · Dental · Wellness · Clinics',
    description: 'Overwhelmed front desks lose patients to competitors who answer faster. Ava schedules appointments and reduces no-shows with automated reminders.',
    benefits: [
      { title: 'After-Hours Scheduling', desc: 'Patients book at 11pm. No staff required, no lost opportunity.' },
      { title: 'Insurance Pre-Screening', desc: 'Collect insurance info to eliminate billing delays.' },
      { title: 'No-Show Reduction', desc: 'Automated reminder sequences cut no-shows by up to 60%.' },
    ],
    testimonial: { quote: 'We reduced front desk staffing 50% while patient satisfaction scores went up.', author: 'Dr. Amanda R.', company: 'Bright Smile Dental' },
    metrics: ['↓ 60% No-Shows', '50% Fewer Staff Costs', '↑ 4.9★ Reviews'],
  },
  {
    id: 'legal', Icon: Scale, name: 'Legal Services',
    tag: 'Law Firms · Solo Practitioners',
    description: 'Every missed call from a potential client is revenue walking to your competition. Ava conducts initial intake and fills your consultation calendar automatically.',
    benefits: [
      { title: 'Case Intake Automation', desc: 'Collect incident details before the first consultation.' },
      { title: 'Practice Area Routing', desc: 'Route callers to the right attorney based on case type.' },
      { title: 'Retainer Follow-Up', desc: 'Automated sequences nurture undecided prospects.' },
    ],
    testimonial: { quote: 'Ava qualifies leads and schedules consultations so I can focus on actual legal work.', author: 'James W., Esq.', company: 'West Law Partners' },
    metrics: ['↑ 68% Consultations', '$127K Annual Value', '0 Intake Delays'],
  },
  {
    id: 'automotive', Icon: Car, name: 'Automotive',
    tag: 'Dealerships · Repair Shops · Detailers',
    description: 'Ava handles appointment booking, captures vehicle info upfront, and sends automated status updates, so your advisors focus on cars, not calls.',
    benefits: [
      { title: 'Service Appointment Booking', desc: 'Capture vehicle make, model, mileage, and issue at time of booking.' },
      { title: 'Recall & Warranty Reminders', desc: 'Automated outreach fills your schedule months in advance.' },
      { title: 'Repair Status Updates', desc: 'Customers get proactive SMS, zero "is my car ready?" calls.' },
    ],
    testimonial: { quote: 'Appointment bookings up 35%, no-shows virtually eliminated. The ROI is incredible.', author: 'Robert T.', company: 'Precision Auto Care' },
    metrics: ['↑ 35% Bookings', '↓ 90% No-Shows', '↑ 215% After-Hours Rev.'],
  },
  {
    id: 'professional', Icon: Briefcase, name: 'Professional Services',
    tag: 'Consultants · Financial · Marketing',
    description: 'Chasing unqualified leads is the biggest time drain. Ava pre-screens every prospect against your ideal client profile before they reach your calendar.',
    benefits: [
      { title: 'ICP Screening', desc: 'Define your ideal client; Ava only books calls that match.' },
      { title: 'Discovery Call Prep', desc: 'Ava collects goals, budget, and challenges before the first meeting.' },
      { title: 'Proposal Follow-Up', desc: 'Automated nudges on sent proposals improve close rates 30%+.' },
    ],
    testimonial: { quote: 'Ava prescreens and only books meetings with clients matching our ideal profile. Game changer.', author: 'Lisa M.', company: 'Digital Growth Partners' },
    metrics: ['↑ 82% Qualified Leads', '↓ 70% Wasted Calls', '↑ 30% Close Rate'],
  },
];

/** Props shared by the legacy sections. Pages that already end in a closing CTA can turn the inline one off. */
interface CtaProps {
  cta?: boolean;
}

const UseCases: React.FC<CtaProps> = ({ cta = true }) => {
  const [active, setActive] = useState(0);
  const ind = INDUSTRIES[active];

  return (
    <Section id="use-cases" tone="dark" className="!bg-[#101C33] border-t border-white/[0.06]" labelledBy="use-cases-heading">
      <SectionHeader
        tone="dark"
        align="center"
        eyebrow="Industry Solutions"
        id="use-cases-heading"
        title={
          <>
            Built for <span className="t-dim">Your Industry</span>
          </>
        }
        lede="Ava is trained and customized for your specific industry, language, and workflows."
      />

      {/* Industry tabs: a scroll strip on phones, centered wrap from sm up */}
      <div
        role="tablist"
        aria-label="Industries"
        className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-6 lg:mx-0 lg:mt-10 lg:px-0"
      >
        {INDUSTRIES.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`use-case-tab-${item.id}`}
              aria-selected={on}
              aria-controls="use-case-panel"
              onClick={() => setActive(i)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[15px] transition-[background-color,border-color,color] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan ${
                on
                  ? 'border-summit-cyan/60 bg-summit-cyan/10 font-medium text-summit-cyan'
                  : 'border-white/10 bg-white/[0.04] font-medium text-[#DDE4F0] hover:border-summit-cyan/50'
              }`}
            >
              <item.Icon size={17} strokeWidth={1.9} aria-hidden={true} />
              {item.name}
            </button>
          );
        })}
      </div>

      <div
        key={ind.id}
        id="use-case-panel"
        role="tabpanel"
        aria-labelledby={`use-case-tab-${ind.id}`}
        className="sv-slide-up mt-8 grid gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6"
      >
        {/* Description */}
        <div className="rounded-3xl border border-summit-cyan/20 bg-[#0B1426] p-6 sm:p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-summit-cyan/20 bg-summit-cyan/10 text-summit-cyan">
            <ind.Icon size={24} strokeWidth={1.8} aria-hidden={true} />
          </span>
          <p className="mt-4 font-display text-[12px] font-medium uppercase tracking-[0.16em] text-summit-cyan">{ind.tag}</p>
          <h3 className="t-h3 mt-2 text-white">{ind.name}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--on-dark-body)]">{ind.description}</p>
          <ul className="mt-5 flex flex-col gap-2">
            {ind.metrics.map((m) => (
              <li key={m} className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[15px] font-medium tabular-nums text-white">
                {m}
              </li>
            ))}
          </ul>
        </div>

        {/* Benefits */}
        <div className="rounded-3xl border border-white/[0.08] bg-[#0B1426] p-6 sm:p-8">
          <p className="font-display text-[12px] font-medium uppercase tracking-[0.16em] text-[color:var(--on-dark-muted)]">Key Benefits</p>
          <ol className="mt-5 flex flex-col gap-6">
            {ind.benefits.map((b, i) => (
              <li key={b.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-summit-cyan/20 bg-summit-cyan/10 font-display text-[13px] font-medium tabular-nums text-summit-cyan">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4 className="font-display text-[15px] font-medium text-white">{b.title}</h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-[color:var(--on-dark-body)]">{b.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Testimonial */}
        <figure className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0B1426] p-6 sm:p-8 md:col-span-2 lg:col-span-1">
          <blockquote>
            <span aria-hidden="true" className="block font-serif text-[56px] leading-[0.7] text-summit-cyan/40">&ldquo;</span>
            <p className="mt-4 text-[17px] italic leading-relaxed text-[#DDE4F0]">{ind.testimonial.quote}</p>
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
            <span aria-hidden="true" className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-summit-blue to-summit-indigo font-display text-base font-bold text-white">
              {ind.testimonial.author[0]}
            </span>
            <span className="min-w-0">
              <span className="block font-display text-[15px] font-medium text-white">{ind.testimonial.author}</span>
              <span className="block text-[13px] text-[color:var(--on-dark-muted)]">{ind.testimonial.company}</span>
            </span>
            <span className="ml-auto flex gap-0.5 text-[#F59E0B]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} size={12} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
          </figcaption>
        </figure>
      </div>

      {cta && <CTARow tone="dark" className="mt-10 flex justify-center lg:mt-12" />}
    </Section>
  );
};

export default UseCases;
