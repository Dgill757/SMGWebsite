import React from 'react';
import { Phone } from 'lucide-react';
import { BOOKING_LINKS, COMPANY, IMPLEMENTATION_GUARANTEE } from '@/data/company';

export const FinalCTA: React.FC = () => (
  <section aria-labelledby="final-cta-heading" className="relative overflow-hidden bg-summit-midnight py-24 text-white">
    <img
      src="/brand/mountain-banner.jpg"
      alt=""
      width={1600}
      height={233}
      loading="lazy"
      decoding="async"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full select-none object-cover opacity-50"
    />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,20,38,0.6),rgba(11,20,38,0.1)_60%,rgba(11,20,38,0.7))]" />

    <div className="relative mx-auto max-w-[820px] px-5 text-center">
      <h2 id="final-cta-heading" className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        Find out where you are losing jobs.
      </h2>
      <p className="mx-auto mt-5 max-w-[600px] text-lg leading-relaxed text-white/80">
        Book a 30 minute call. We will look at how your calls and leads are handled today and tell you what we would fix first.
      </p>

      <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <a
          href={BOOKING_LINKS.book}
          className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-7 py-4 font-display text-base font-bold text-white shadow-[0_10px_30px_rgba(0,102,255,0.4)] transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Book a 30 minute call
        </a>
        <a
          href={COMPANY.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-summit-cyan px-7 py-4 font-display text-base font-bold text-summit-midnight transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Phone size={18} aria-hidden="true" />
          Hear it live: {COMPANY.phone}
        </a>
      </div>

      <p className="mx-auto mt-8 max-w-[600px] text-sm leading-relaxed text-white/70">{IMPLEMENTATION_GUARANTEE}</p>
    </div>
  </section>
);

export default FinalCTA;
