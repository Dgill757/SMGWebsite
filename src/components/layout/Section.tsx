import React from 'react';
import { Phone } from 'lucide-react';
import { BOOKING_LINKS, COMPANY } from '@/data/company';

type Tone = 'platinum' | 'white' | 'dark';

const TONES: Record<Tone, string> = {
  platinum: 'bg-summit-platinum text-summit-ink',
  white: 'bg-white text-summit-ink',
  dark: 'bg-summit-midnight text-white',
};

interface SectionProps {
  id?: string;
  tone?: Tone;
  labelledBy?: string;
  className?: string;
  /** Inner width. wide = 1200, narrow = 860 */
  width?: 'wide' | 'narrow';
  children: React.ReactNode;
}

/**
 * One rhythm for the whole site: same container, same gutters, same vertical padding.
 * Light and dark bands alternate on purpose, so nothing looks pieced together.
 */
export const Section: React.FC<SectionProps> = ({ id, tone = 'platinum', labelledBy, className = '', width = 'wide', children }) => (
  <section
    id={id}
    aria-labelledby={labelledBy}
    className={`relative scroll-mt-20 py-14 sm:py-16 lg:py-[84px] ${TONES[tone]} ${className}`}
  >
    <div className={`mx-auto px-5 sm:px-6 lg:px-8 ${width === 'narrow' ? 'max-w-[900px]' : 'max-w-[1200px]'}`}>{children}</div>
  </section>
);

interface HeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  id?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
}

export const SectionHeader: React.FC<HeaderProps> = ({ eyebrow, title, lede, id, tone = 'light', align = 'left', as: H = 'h2' }) => {
  const dark = tone === 'dark';
  return (
    <header className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-[760px]`}>
      <p className={`font-display text-[12px] font-bold uppercase tracking-[0.16em] ${dark ? 'text-summit-cyan' : 'text-summit-blue'}`}>{eyebrow}</p>
      <H id={id} className={`mt-3 font-display text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[38px] lg:text-[44px] ${dark ? 'text-white' : 'text-summit-ink'}`}>
        {title}
      </H>
      {lede && <p className={`mt-4 text-[17px] leading-relaxed sm:text-lg ${dark ? 'text-white/75' : 'text-summit-slate'}`}>{lede}</p>}
    </header>
  );
};

interface CTAProps {
  tone?: 'light' | 'dark';
  className?: string;
  /** Optional proof line shown next to the buttons */
  proof?: string;
}

/** The same two actions everywhere: book the call, or hear it live. */
export const CTARow: React.FC<CTAProps> = ({ tone = 'light', className = '', proof }) => (
  <div className={className}>
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <a
        href={BOOKING_LINKS.book}
        className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-6 py-3.5 font-display text-[15px] font-bold text-white shadow-[0_8px_24px_rgba(0,102,255,0.3)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
      >
        Book a 30 minute call
      </a>
      <a
        href={COMPANY.phoneHref}
        className={`inline-flex items-center justify-center gap-2 rounded-xl border-2 px-6 py-[12px] font-display text-[15px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
          tone === 'dark'
            ? 'border-summit-cyan text-summit-cyan hover:bg-summit-cyan hover:text-summit-midnight focus-visible:outline-white'
            : 'border-summit-blue text-summit-blue hover:bg-summit-blue hover:text-white focus-visible:outline-summit-blue'
        }`}
      >
        <Phone size={17} aria-hidden="true" />
        Hear it live: {COMPANY.phone}
      </a>
    </div>
    {proof && <p className={`mt-3 text-[13px] ${tone === 'dark' ? 'text-white/60' : 'text-summit-slate'}`}>{proof}</p>}
  </div>
);

interface PageCTAProps {
  title?: string;
  lede?: string;
}

/** Closing band for the inner pages (the home page has the FinalCTA). */
export const PageCTA: React.FC<PageCTAProps> = ({
  title = 'Find out where you are losing jobs.',
  lede = 'Book a 30 minute call. We will look at how your calls and leads are handled today and tell you what we would fix first.',
}) => (
  <Section tone="dark" labelledBy="page-cta-heading" width="narrow">
    <div className="text-center">
      <h2 id="page-cta-heading" className="font-display text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[40px]">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-[600px] text-[17px] leading-relaxed text-white/75">{lede}</p>
      <div className="mt-7 flex justify-center">
        <CTARow tone="dark" />
      </div>
    </div>
  </Section>
);
