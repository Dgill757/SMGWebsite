import React from 'react';
import { Phone } from 'lucide-react';
import SceneLayer from '@/components/three/SceneLayer';
import StaticSummit from '@/components/three/StaticSummit';
import VoiceOrb from '@/components/VoiceOrb';
import { BOOKING_LINKS, COMPANY } from '@/data/company';

/**
 * Hero: the headline on the left, the live voice orb (mic plus orbiting CRMs) on the right,
 * and the summit terrain behind the orb, following the pointer.
 */
const HeroSection: React.FC = () => {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-summit-midnight text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_70%_at_74%_52%,rgba(0,102,255,0.22),transparent_70%)]" />

      {/* Live terrain behind the orb on desktop. Phones and low power devices get the still poster. */}
      <SceneLayer
        mode="hero"
        offsetX={-0.3}
        className="absolute inset-0 -z-10 hidden opacity-[0.42] [mask-image:radial-gradient(ellipse_75%_80%_at_66%_52%,#000_30%,transparent_82%)] md:block"
        fallback={
          <StaticSummit
            leak={0.6}
            fill={0.7}
            labels={false}
            scrub
            className="pointer-events-none absolute bottom-0 right-0 -z-10 hidden h-[88%] w-[64%] md:block"
          />
        }
      />
      <StaticSummit
        leak={0.6}
        fill={0.7}
        labels={false}
        className="pointer-events-none absolute bottom-0 left-0 -z-10 h-auto w-full opacity-60 md:hidden"
      />

      {/* A soft scrim only behind the copy so the headline reads over the lattice */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,14,30,0.92)_0%,rgba(8,14,30,0.6)_34%,rgba(8,14,30,0)_58%),linear-gradient(180deg,rgba(8,14,30,0)_75%,rgba(8,14,30,0.85)_100%)]"
      />

      <div className="mx-auto grid min-h-[min(100svh,860px)] max-w-[1240px] items-center gap-6 px-5 pb-12 pt-[88px] sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:grid-rows-[auto_auto] lg:content-center lg:gap-x-10 lg:gap-y-0 lg:px-8 lg:pb-12 lg:pt-[104px]">
        <div className="max-w-[600px] lg:col-start-1 lg:row-start-1 lg:self-end">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-summit-cyan">
            Summit Voice AI, a division of Summit Systems
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[clamp(2.25rem,4.6vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white"
          >
            Stop losing jobs to missed calls.
          </h1>

          <p className="mt-5 max-w-[520px] text-[clamp(1.0625rem,1.35vw,1.25rem)] leading-[1.55] text-white/80">
            Ava is a voice AI receptionist for roofers and contractors. She answers every call, books the inspection and follows up on every lead.
          </p>

          <div className="mt-8 hidden flex-col gap-3 sm:flex-row md:flex">
            <a
              href={BOOKING_LINKS.book}
              className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-7 py-4 font-display text-base font-bold text-white shadow-[0_10px_30px_rgba(0,102,255,0.35)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book a 30 minute call
            </a>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-7 py-4 font-display text-base font-semibold text-white transition-colors hover:border-summit-cyan hover:text-summit-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone size={18} aria-hidden="true" />
              {COMPANY.phone}
            </a>
          </div>
        </div>

        {/* The orb. Click it and talk to Ava from the browser. */}
        <div className="flex flex-col items-center justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <p className="mb-1 text-center font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
            Talk to Ava right now, from your browser
          </p>
          <VoiceOrb />
          <p className="mt-1 text-center text-[13px] text-white/65">Uses your microphone. Nothing to download.</p>
        </div>

        <dl className="order-last mt-2 grid max-w-[520px] lg:col-start-1 lg:row-start-2 lg:mt-9 grid-cols-3 gap-4 border-t border-white/12 pt-5">
            {[
              ['$84M+', 'client revenue recovered annually'],
              ['21,000+', 'appointments booked'],
              ['< 1 sec', 'to answer, 24/7'],
            ].map(([v, l]) => (
              <div key={l} className="flex flex-col">
                <dd className="order-1 font-display text-[clamp(1.375rem,2vw,1.75rem)] font-bold tracking-[-0.01em] text-white">{v}</dd>
                <dt className="order-2 mt-1 text-[12.5px] leading-snug text-white/65">{l}</dt>
              </div>
            ))}
        </dl>
      </div>
    </section>
  );
};

export default HeroSection;
