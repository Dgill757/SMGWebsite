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
  /** Decorative layer (e.g. TechBackdrop) rendered behind the content. Turns on isolate and overflow-hidden. */
  backdrop?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * One rhythm for the whole site: same container, same gutters, same vertical padding.
 * Light and dark bands alternate on purpose, so nothing looks pieced together.
 */
export const Section: React.FC<SectionProps> = ({ id, tone = 'platinum', labelledBy, className = '', width = 'wide', backdrop, children }) => (
  <section
    id={id}
    aria-labelledby={labelledBy}
    className={`relative scroll-mt-20 py-[var(--section-y)] ${backdrop ? 'isolate overflow-clip' : ''} ${TONES[tone]} ${className}`}
  >
    {backdrop}
    <div className={`${backdrop ? 'relative z-10 ' : ''}mx-auto px-5 sm:px-6 lg:px-8 ${width === 'narrow' ? 'max-w-[900px]' : 'max-w-[1200px]'}`}>{children}</div>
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

/** A string title may mark its quieter half with a bar: "582 appointments |booked in 12 months." */
export function twoTone(title: React.ReactNode): React.ReactNode {
  if (typeof title !== 'string' || !title.includes('|')) return title;
  const [lead, rest] = title.split('|');
  return <>{lead}<span className="t-dim">{rest}</span></>;
}

export const SectionHeader: React.FC<HeaderProps> = ({ eyebrow, title, lede, id, tone = 'light', align = 'left', as: H = 'h2' }) => {
  const dark = tone === 'dark';
  return (
    <header className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-[760px]`}>
      <p className={`t-eyebrow ${dark ? 'text-[color:var(--on-dark-muted)]' : 'text-summit-slate'}`}>{eyebrow}</p>
      <H id={id} className={`t-h2 mt-3 ${align === 'center' ? 'mx-auto' : ''} ${dark ? 'text-white' : 'text-summit-ink'}`}>
        {twoTone(title)}
      </H>
      {lede && <p className={`t-lede mt-4 ${align === 'center' ? 'mx-auto' : ''} ${dark ? 'text-[color:var(--on-dark-body)]' : 'text-summit-slate'}`}>{lede}</p>}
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
      <a href={BOOKING_LINKS.book} className="btn-1">
        Book a 30 minute call
      </a>
      <a href={COMPANY.phoneHref} className={`btn-2 ${tone === 'dark' ? '' : 'on-light'}`}>
        <Phone size={17} aria-hidden="true" />
        Or call it now: {COMPANY.phone}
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
      <h2 id="page-cta-heading" className="t-h2 mx-auto text-white">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-[600px] text-[17px] leading-relaxed text-white/75">{lede}</p>
      <div className="mt-7 flex justify-center">
        <CTARow tone="dark" />
      </div>
    </div>
  </Section>
);
