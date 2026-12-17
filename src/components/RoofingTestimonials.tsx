import React from 'react';
import { BarChart3 } from 'lucide-react';
import { Section, SectionHeader } from '@/components/layout/Section';
import '@/components/layout/motion.css';

interface Testimonial {
  company: string;
  name: string;
  role: string;
  quote: string;
  metric: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    company: 'Teo Roofing',
    name: 'Teo',
    role: 'Owner',
    quote: "We booked 582 appointments in 12 months. Ava answers calls we used to miss completely. That's over $4 million in revenue we would have left on the table.",
    metric: '582 Appointments / Year',
    initials: 'TR',
  },
  {
    company: 'Stonewall Roofing',
    name: 'Owner',
    role: 'Founder',
    quote: "Before Ava, half our after-hours leads never called back. Now every call gets answered, every lead gets booked. It's like having a full office team at 3am.",
    metric: '100% After-Hours Coverage',
    initials: 'SR',
  },
  {
    company: 'Black Label Roofing',
    name: 'Owner',
    role: 'CEO',
    quote: 'I was skeptical an AI could represent my brand. Within the first week Ava booked 11 appointments I would have missed. The ROI was immediate.',
    metric: '11 Appts - Week 1',
    initials: 'BL',
  },
  {
    company: 'Impact Roofing',
    name: 'Owner',
    role: 'General Manager',
    quote: "Our crews are booked out 3 weeks. Ava handles the intake, qualifies every lead, and syncs it straight into our CRM. We've never been more efficient.",
    metric: 'Booked 3 Weeks Out',
    initials: 'IR',
  },
  {
    company: 'Proof Roofing',
    name: 'Owner',
    role: 'Owner/Operator',
    quote: 'We went from missing 60% of our leads to capturing 100% of them. The math is simple - at $15,000 per job, every saved call is a massive win.',
    metric: '60% -> 100% Lead Capture',
    initials: 'PR',
  },
  {
    company: 'Summit Client',
    name: 'Healthcare Director',
    role: 'Medical Practice',
    quote: 'Ava handles our after-hours patient inquiries flawlessly. Appointment booking, triage routing, follow-up - all automated. Our staff finally gets to focus on care.',
    metric: '40% Admin Time Saved',
    initials: 'HC',
  },
];

const doubled = [...testimonials, ...testimonials];

function TestimonialCard({ t, hidden }: { t: Testimonial; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="mx-2.5 flex w-[300px] shrink-0 flex-col gap-4 rounded-2xl border border-summit-line bg-white p-6 shadow-[0_1px_2px_rgba(11,20,38,0.04)] transition-[border-color] duration-300 hover:border-summit-blue/40 sm:w-[340px]"
    >
      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-summit-blue/30 bg-summit-blue/10 font-display text-[13px] font-extrabold text-summit-blue"
        >
          {t.initials}
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[15px] font-bold text-summit-ink">{t.company}</span>
          <span className="block text-[13px] text-summit-slate">
            {t.name} · {t.role}
          </span>
        </span>
      </figcaption>
      <blockquote className="text-[15px] italic leading-relaxed text-summit-ink/85">&ldquo;{t.quote}&rdquo;</blockquote>
      <p className="inline-flex items-center gap-1.5 self-start rounded-full border border-summit-blue/25 bg-summit-blue/10 px-3 py-1.5 text-[13px] font-bold tabular-nums tracking-wide text-summit-blue">
        <BarChart3 size={14} strokeWidth={2} aria-hidden={true} />
        {t.metric}
      </p>
    </figure>
  );
}

interface Props {
  /** Render inside another band: no Section wrapper, smaller sub-heading. */
  embedded?: boolean;
}

export function RoofingTestimonials({ embedded = false }: Props) {
  const marquee = (
    <div
      className="sv-marquee-wrap -mx-5 overflow-hidden sm:-mx-6 lg:mx-0 lg:rounded-2xl [-webkit-mask-image:linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)] [mask-image:linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)]"
      role="group"
      aria-label="Client testimonials, scrolling"
    >
      <div className="sv-marquee flex w-max py-1 [--sv-copies:2] [--sv-dur:50s]">
        {doubled.map((t, i) => (
          <TestimonialCard key={i} t={t} hidden={i >= testimonials.length} />
        ))}
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div id="roofing-owners" className="scroll-mt-[124px]">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-summit-blue">What roofing business owners are saying</p>
          <h3 className="mt-3 font-display text-[26px] font-extrabold leading-[1.15] tracking-tight text-summit-ink sm:text-[30px]">42+ Businesses. Millions Recovered.</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-summit-slate">Real results from roofing companies that stopped losing leads after hours.</p>
        </div>
        <div className="mt-8">{marquee}</div>
      </div>
    );
  }

  return (
    <Section id="roofing-owners" tone="white" labelledBy="roofing-owners-heading" className="overflow-hidden">
      <SectionHeader
        align="center"
        eyebrow="What roofing business owners are saying"
        id="roofing-owners-heading"
        title="42+ Businesses. Millions Recovered."
        lede="Real results from roofing companies that stopped losing leads after hours."
      />
      <div className="mt-10">{marquee}</div>
    </Section>
  );
}
