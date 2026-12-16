import React from 'react';
import { CTARow } from './Section';

interface Props {
  eyebrow: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  children?: React.ReactNode;
  id?: string;
}

/** Compact dark intro band for the inner pages. Same palette as the home hero, none of the weight. */
const PageHero: React.FC<Props> = ({ eyebrow, title, lede, children, id = 'page-hero' }) => (
  <section aria-labelledby={id} className="relative isolate overflow-hidden bg-summit-midnight pb-12 pt-[104px] text-white sm:pb-14 sm:pt-[120px]">
    <img
      src="/brand/mountain-banner.jpg"
      alt=""
      width={1600}
      height={233}
      decoding="async"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-auto w-full select-none object-cover opacity-40"
    />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_80%_at_85%_0%,rgba(0,102,255,0.28),transparent_70%)]" />
    <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
      <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-summit-cyan">{eyebrow}</p>
      <h1 id={id} className="mt-3 max-w-[820px] font-display text-[34px] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[54px]">
        {title}
      </h1>
      <p className="mt-4 max-w-[640px] text-[17px] leading-relaxed text-white/80 sm:text-lg">{lede}</p>
      <CTARow tone="dark" className="mt-7" />
      {children}
    </div>
  </section>
);

export default PageHero;
