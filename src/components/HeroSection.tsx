import React from 'react';
import { Phone } from 'lucide-react';
import SceneLayer from '@/components/three/SceneLayer';
import { BOOKING_LINKS, COMPANY } from '@/data/company';

const HeroSection: React.FC = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-summit-midnight text-white"
    >
      {/* Static brand art. Always rendered, so phones and low power devices still get a finished hero. */}
      <img
        src="/brand/mountain-banner.jpg"
        alt=""
        width={1600}
        height={233}
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-auto w-full select-none object-cover opacity-60"
      />

      {/* Interactive 3D summit. Lazy loaded on capable screens only. */}
      <SceneLayer offsetX={-0.34} progress={0.88} className="absolute inset-0 -z-10 hidden md:block" />

      {/* Scrim only behind the copy, so the headline stays readable over the lattice */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,20,38,0.92)_0%,rgba(11,20,38,0.7)_38%,rgba(11,20,38,0)_68%),linear-gradient(180deg,rgba(11,20,38,0)_60%,rgba(11,20,38,0.9)_100%)]"
      />

      <div className="mx-auto flex min-h-[max(640px,88svh)] max-w-[1200px] flex-col justify-center px-5 pb-24 pt-[112px] lg:pt-[136px]">
        <div className="max-w-[660px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-summit-cyan">
            Summit Voice AI, a division of Summit Systems
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[36px] font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[60px]"
          >
            Stop losing jobs to missed calls. A voice AI receptionist that answers every one.
          </h1>

          <p className="mt-6 max-w-[580px] text-[17px] leading-relaxed text-white/80 sm:text-lg">
            Ava answers every call 24/7, books the inspection and follows up on every lead, so the roofing and home service companies we work with, nationwide, stop handing jobs to whoever picks up first. We also audit your company for revenue leaks and build the automation, SEO and smart websites that keep it fixed.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={BOOKING_LINKS.book}
              className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-7 py-4 font-display text-base font-bold text-white shadow-[0_10px_30px_rgba(0,102,255,0.35)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book a 30 minute call
            </a>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-summit-cyan px-7 py-[14px] font-display text-base font-bold text-summit-cyan transition-colors hover:bg-summit-cyan hover:text-summit-midnight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone size={18} aria-hidden="true" />
              Hear it live: call {COMPANY.phone}
            </a>
          </div>

          <dl className="mt-10 grid max-w-[560px] grid-cols-3 gap-4 border-t border-white/12 pt-6">
            {[
              ['$84M+', 'client revenue recovered annually'],
              ['21,000+', 'appointments booked'],
              ['100%', 'of calls answered, under 1 second'],
            ].map(([v, l]) => (
              <div key={l} className="flex flex-col">
                <dd className="order-1 font-display text-2xl font-extrabold text-white sm:text-[28px]">{v}</dd>
                <dt className="order-2 mt-1 text-[12.5px] leading-snug text-white/65">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
