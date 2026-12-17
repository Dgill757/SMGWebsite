import React from 'react';
import { Phone } from 'lucide-react';
import { BOOKING_LINKS, COMPANY, IMPLEMENTATION_GUARANTEE } from '@/data/company';
import TechBackdrop from '@/components/fx/TechBackdrop';

export const FinalCTA: React.FC = () => (
  <section
    aria-labelledby="final-cta-heading"
    className="noise-overlay relative overflow-hidden py-[var(--section-y)] text-white"
    style={{ background: 'radial-gradient(60% 80% at 50% 110%, rgba(0,102,255,0.45), transparent 70%), #070D1A' }}
  >
    <TechBackdrop variant="radar" intensity="low" />
    <div className="relative z-[1] mx-auto max-w-[820px] px-5 text-center">
      <h2 id="final-cta-heading" className="t-h2 mx-auto text-white">
        Find out where you are losing jobs.
      </h2>
      <p className="t-lede mx-auto mt-5 max-w-[600px] text-[#C2CCDD]">
        Book a 30 minute call. We will look at how your calls and leads are handled today and tell you what we would fix first.
      </p>

      <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <a href={BOOKING_LINKS.book} className="btn-1">
          Book a 30 minute call
        </a>
        <a href={COMPANY.phoneHref} className="btn-2">
          <Phone size={18} aria-hidden="true" />
          Hear it live: {COMPANY.phone}
        </a>
      </div>

      <p className="t-small mx-auto mt-8 max-w-[600px] text-[#C2CCDD]">{IMPLEMENTATION_GUARANTEE}</p>
    </div>
  </section>
);

export default FinalCTA;
