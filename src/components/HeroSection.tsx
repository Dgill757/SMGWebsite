import React from 'react';
import { Phone } from 'lucide-react';
import { AvaWaveform } from '@/components/AvaWaveform';
import { CallCard } from '@/components/home/CallDemo';
import { BOOKING_LINKS, COMPANY, PROOF } from '@/data/company';

const HeroSection: React.FC = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-summit-midnight text-white"
    >
      <AvaWaveform centerY={0.9} />

      {/* Brand mountain art sits low and quiet behind the copy */}
      <img
        src="/brand/mountain-banner.jpg"
        alt=""
        width={1600}
        height={233}
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full select-none object-cover opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,20,38,0.0)_55%,rgba(11,20,38,0.85)_100%)]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-20 pt-[104px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pb-28 lg:pt-[132px]">
        <div>
          <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-cyan">
            {COMPANY.divisionLine}
          </p>

          <h1
            id="hero-heading"
            className="mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]"
          >
            We find where you lose calls, leads and cash. Then we fix it and keep it fixed.
          </h1>

          <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-white/80 sm:text-lg">
            We audit your phones, follow-up and CRM. We build the system that closes the leaks. Voice AI answers every
            call 24/7 and books the job while you are on the roof.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={BOOKING_LINKS.book}
              className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-6 py-4 font-display text-base font-bold text-white shadow-[0_10px_30px_rgba(0,102,255,0.35)] transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book a 30 minute call
            </a>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-summit-cyan px-6 py-[14px] font-display text-base font-bold text-summit-cyan transition-colors hover:bg-summit-cyan hover:text-summit-midnight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone size={18} aria-hidden="true" />
              Hear it live: call {COMPANY.phone}
            </a>
          </div>

          <p className="mt-6 max-w-[520px] text-sm leading-relaxed text-white/70">
            Built from work with {PROOF.companies} roofing and service companies.{' '}
            <span className="text-white/90">Remote setup. No on-site visit.</span>
          </p>
        </div>

        <div className="lg:justify-self-end lg:w-full lg:max-w-[440px]">
          <CallCard />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
