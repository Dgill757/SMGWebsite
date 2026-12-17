import React from 'react';
import TechBackdrop, { TechBackdropVariant } from './TechBackdrop';

export type BandTone = 'abyss' | 'midnight' | 'navy' | 'platinum';

const TONES: Record<BandTone, string> = {
  abyss: 'bg-[#070D1A] text-white border-t border-white/[0.06]',
  midnight: 'bg-[#0B1426] text-white border-t border-white/[0.06]',
  navy: 'bg-[#101C33] text-white border-t border-white/[0.06]',
  platinum: 'bg-summit-platinum text-summit-ink',
};

interface BandProps {
  id?: string;
  tone?: BandTone;
  labelledBy?: string;
  fx?: TechBackdropVariant;
  fxIntensity?: 'low' | 'med';
  fxMirror?: boolean;
  className?: string;
  children: React.ReactNode;
}

/** A full-width section band: tone, optional tech backdrop underneath, content above it. */
const Band: React.FC<BandProps> = ({ id, tone = 'midnight', labelledBy, fx, fxIntensity = 'med', fxMirror = false, className = '', children }) => (
  <section id={id} aria-labelledby={labelledBy} className={`relative isolate scroll-mt-20 overflow-hidden py-[var(--section-y)] ${TONES[tone]} ${className}`}>
    {fx && <TechBackdrop variant={fx} intensity={fxIntensity} mirror={fxMirror} />}
    {tone === 'platinum' && <div className="fx-lightgrid" aria-hidden="true" />}
    <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">{children}</div>
  </section>
);

export default Band;
