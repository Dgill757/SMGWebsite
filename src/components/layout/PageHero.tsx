import React from 'react';
import { CTARow, twoTone } from './Section';

interface Props {
  eyebrow: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  children?: React.ReactNode;
  id?: string;
}

/** Compact dark intro band for the inner pages. Same palette and type tokens as the home hero, none of the weight. No photo. */
const PageHero: React.FC<Props> = ({ eyebrow, title, lede, children, id = 'page-hero' }) => (
  <section
    aria-labelledby={id}
    className="relative isolate overflow-hidden pb-12 pt-[104px] text-white sm:pb-14 sm:pt-[120px]"
    style={{
      background:
        'radial-gradient(60% 80% at 85% 0%, rgba(0,102,255,0.26), transparent 70%), linear-gradient(180deg, #070D1A 0%, #0B1426 100%)',
    }}
  >
    <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
      <p className="t-eyebrow text-[color:var(--on-dark-muted)]">{eyebrow}</p>
      <h1 id={id} className="t-h1 mt-3 text-white" style={{ maxWidth: 'min(100%, 820px)' }}>
        {twoTone(title)}
      </h1>
      <p className="t-lede mt-5 text-[color:var(--on-dark-body)]">{lede}</p>
      <CTARow tone="dark" className="mt-8" />
      {children}
    </div>
  </section>
);

export default PageHero;
