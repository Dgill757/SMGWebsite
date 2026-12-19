import React from 'react';
import { Phone } from 'lucide-react';
import { COMPANY, PROOF, SOURCES } from '@/data/company';

/** The missed-call stat as a thin strip under the hero, with its source. */
const HomeAlertBar: React.FC = () => (
  <div className="border-y border-white/[0.08] bg-[#101C33] text-[#DDE4F0]" role="note">
    <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-1 px-5 py-3.5 text-center sm:flex-row sm:gap-4">
      <p className="font-display text-[12.5px] font-medium uppercase tracking-[0.12em] sm:text-[13px]">
        {PROOF.unanswered} of home service calls never reach a person{' '}
        <a href={SOURCES.unanswered.url} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap normal-case tracking-normal opacity-70 underline-offset-4 hover:underline hover:opacity-100">
          ({SOURCES.unanswered.short})
        </a>
      </p>
      <a
        href={COMPANY.phoneHref}
        className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-medium text-summit-cyan underline-offset-4 hover:underline"
      >
        <Phone size={14} aria-hidden="true" /> Hear what it sounds like when every call is answered: {COMPANY.phone}
      </a>
    </div>
  </div>
);

export default HomeAlertBar;
