import React from 'react';

/**
 * Thin rail under the hero that tells a visitor the path: hear it, count the cost, see the fix, check the proof.
 * Plain anchors, no scripts, so it costs nothing on a phone.
 */
const STEPS = [
  { n: '1', label: 'Hear Ava', href: '#hero-heading' },
  { n: '2', label: 'Count the cost', href: '#calculator' },
  { n: '3', label: 'See the fix', href: '#how-we-help' },
  { n: '4', label: 'Check the proof', href: '#results' },
] as const;

const JourneyRail: React.FC = () => (
  <nav aria-label="Your missed call journey" className="relative border-y border-white/[0.08] bg-[#070D1A]">
    <div className="mx-auto flex max-w-[1200px] items-center gap-6 px-5 sm:px-6 lg:px-8">
      <p className="t-eyebrow hidden shrink-0 text-white/55 lg:block">Your missed call journey</p>
      <ol className="grid flex-1 grid-cols-4">
        {STEPS.map(({ n, label, href }, i) => (
          <li key={n} className="relative">
            <a
              href={href}
              className="group flex flex-col items-start gap-1 px-1 py-3.5 text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-summit-cyan sm:flex-row sm:items-center sm:gap-3 sm:px-3 sm:py-4"
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-summit-cyan/50 font-mono text-[11px] font-semibold text-summit-cyan transition-colors group-hover:bg-summit-cyan group-hover:text-[#070D1A]">
                {n}
              </span>
              <span className="text-[12px] font-semibold leading-tight sm:text-[14px]">{label}</span>
            </a>
            {i < STEPS.length - 1 && (
              <span aria-hidden="true" className="absolute right-0 top-1/2 hidden h-px w-4 -translate-y-1/2 bg-white/20 sm:block" />
            )}
          </li>
        ))}
      </ol>
    </div>
  </nav>
);

export default JourneyRail;
