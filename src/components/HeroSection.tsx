import React, { useCallback, useEffect, useRef } from 'react';
import { Phone } from 'lucide-react';
import VoiceOrb from '@/components/VoiceOrb';
import type { OrbState } from '@/components/SummitWidget';
import { BOOKING_LINKS, COMPANY } from '@/data/company';
import { prefersReducedMotion } from '@/lib/capability';
import './hero/hero-art.css';

/** How brightly the summit beacon burns for each call state: calm at rest, fully lit while Ava is speaking. */
const STATE_LIT: Record<OrbState, number> = { idle: 0.35, unavailable: 0.35, connecting: 0.55, listening: 0.8, speaking: 1 };

const STATS: [string, string][] = [
  ['$84M+', 'client revenue recovered annually'],
  ['21,000+', 'appointments booked'],
  ['< 1 sec', 'to answer, 24/7'],
];

/** A 1x1 transparent GIF. The hero images load through a media-matched <source>, so the screen that hides one never fetches it. */
const BLANK_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

const clamp1 = (v: number) => Math.max(-1, Math.min(1, v));

/**
 * Hero: the headline on the left, the live voice orb (mic plus orbiting CRMs) on the right, and a photographed
 * summit behind the orb. The summit's light trail ends in a beacon on the peak, directly above the orb.
 *
 * Depth comes from three layers that answer the pointer at different rates: the mountain drifts one way, the mist
 * a little further, the orb the other way. Copy never moves. One rAF throttled pointermove listener feeds
 * --mx / --my (-1..1) to the section; everything else is CSS transforms. Touch and reduced motion get the still.
 */
const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const onOrbState = useCallback((s: OrbState) => {
    heroRef.current?.style.setProperty('--lit', String(STATE_LIT[s]));
  }, []);

  // Pointer depth: no tracking at all for reduced motion or touch screens.
  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;

    let raf = 0;
    let tx = 0, ty = 0; // target, -1..1 across the hero
    let cx = 0, cy = 0; // eased value written to the section
    let px = 0, py = 0; // last pointer position, client px
    let inside = false;

    const tick = () => {
      raf = 0;
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      hero.style.setProperty('--mx', cx.toFixed(3));
      hero.style.setProperty('--my', cy.toFixed(3));
      const s = stage.getBoundingClientRect();
      const over = inside && px >= s.left && px <= s.right && py >= s.top && py <= s.bottom;
      stage.style.setProperty('--lx', (px - s.left).toFixed(1));
      stage.style.setProperty('--ly', (py - s.top).toFixed(1));
      stage.style.setProperty('--lo', over ? '1' : '0');
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = hero.getBoundingClientRect();
      tx = clamp1(((e.clientX - r.left) / r.width - 0.5) * 2);
      ty = clamp1(((e.clientY - r.top) / r.height - 0.5) * 2);
      px = e.clientX; py = e.clientY; inside = true;
      kick();
    };
    const onLeave = () => { tx = 0; ty = 0; inside = false; kick(); };

    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Off screen, nothing in the hero animates: the orbit, the orb and the beacon pause until it comes back into view.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => { hero.dataset.animOffscreen = e.isIntersecting ? 'false' : 'true'; });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={heroRef} aria-labelledby="hero-heading" className="hero relative isolate overflow-hidden bg-[#070D1A] text-white">
      {/* Desktop: the summit, anchored so its peak stands on the orb's axis at every width. */}
      <div aria-hidden="true" className="hero-art hidden lg:block">
        <div className="hero-art__push">
          {/* The source only matches on desktop, so a phone never downloads this file. */}
          <picture className="contents">
            <source media="(min-width: 1024px)" srcSet="/hero/summit-1280.webp 1280w, /hero/summit-1920.webp 1920w" sizes="125vw" />
            <img
              src={BLANK_PIXEL}
              width={1920}
              height={1084}
              alt=""
              decoding="async"
              fetchPriority="high"
              className="hero-art__img"
            />
          </picture>
          <span className="hero-art__beacon" />
        </div>
      </div>
      <div aria-hidden="true" className="hero-mist hidden lg:block" />

      {/* Keeps the headline readable and lets the mountain's base dissolve into the stat ledger. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] hidden bg-[linear-gradient(90deg,#070D1A_0%,rgba(7,13,26,0.86)_26%,rgba(7,13,26,0.35)_46%,rgba(7,13,26,0)_60%)] lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[240px] bg-[linear-gradient(180deg,rgba(7,13,26,0),#070D1A_88%)]" />

      <div className="mx-auto flex min-h-[min(100svh,920px)] max-w-[1240px] flex-col px-5 pb-8 pt-[84px] sm:px-6 lg:px-8 lg:pb-12 lg:pt-[104px]">
        <div className="grid flex-1 content-center items-center gap-6 lg:grid-cols-[minmax(0,1fr)_520px] lg:gap-x-10">
          <div className="max-w-[600px] lg:col-start-1">
            <p className="t-eyebrow text-[color:var(--on-dark-muted)]">
              <span>Summit Voice AI<span className="hidden sm:inline">, a division of Summit Systems</span></span>
            </p>

            <h1 id="hero-heading" className="t-display scroll-mt-28 mt-4 text-white lg:mt-5">
              Stop losing jobs <span className="t-dim">to missed calls.</span>
            </h1>

            <p className="t-lede mt-4 text-[color:var(--on-dark-body)] lg:mt-5 lg:max-w-[470px]">
              <span className="sm:hidden">Voice AI that answers every call, books the inspection and follows up on every lead.</span>
              <span className="hidden sm:inline">Ava is a voice AI receptionist for roofers and contractors. She answers every call, books the inspection and follows up on every lead.</span>
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8">
              <a href={BOOKING_LINKS.book} className="btn-1 w-full sm:w-auto">
                Book a 30 minute call
              </a>
              <a href={COMPANY.phoneHref} className="btn-2 hidden sm:inline-flex">
                <Phone size={17} aria-hidden="true" />
                {COMPANY.phone}
              </a>
            </div>
          </div>

          {/* The stage: caption, the orb (click it and talk to Ava from the browser) and the mic note. */}
          <div ref={stageRef} className="relative flex flex-col items-center justify-center lg:col-start-2">
            {/* Pointer light, desktop only, inside the stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 hidden h-[480px] w-[480px] rounded-full opacity-[var(--lo,0)] mix-blend-screen transition-opacity duration-300 [background:radial-gradient(circle,rgba(0,217,245,0.10),transparent_68%)] lg:block"
              style={{ transform: 'translate3d(calc(var(--lx, 240) * 1px - 240px), calc(var(--ly, 240) * 1px - 240px), 0)' }}
            />

            {/* Phones and tablets: the same summit, cropped on the peak, rises behind the orb. */}
            <div aria-hidden="true" className="hero-art-m lg:hidden">
              {/* The source only matches below desktop, so a desktop never downloads this file. */}
              <picture className="contents">
                <source media="(max-width: 1023.98px)" srcSet="/hero/summit-m-860.webp" />
                <img src={BLANK_PIXEL} width={860} height={1000} alt="" decoding="async" className="hero-art-m__img" />
              </picture>
              <span className="hero-art__beacon" />
            </div>

            <p className="t-small relative text-center text-white/60">
              <span className="sm:hidden">Tap the orb. Talk to Ava.</span>
              <span className="hidden sm:inline">Talk to Ava right now, from your browser</span>
            </p>
            <div className="hero-orb relative">
              <VoiceOrb compact well onStateChange={onOrbState} />
            </div>
            <p className="t-small relative mx-auto mt-5 w-fit rounded-full bg-[rgba(7,13,26,0.6)] px-4 py-1.5 text-center text-white/60">Uses your microphone. Nothing to download.</p>
          </div>
        </div>

        {/* Stat ledger: the base of the scene */}
        <dl className="mt-6 grid grid-cols-3 border-t border-white/[0.10] lg:mt-8">
          {STATS.map(([v, l], i) => (
            <div key={l} className={`flex flex-col pb-1 pt-4 lg:pt-5 ${i ? 'border-l border-white/[0.10] pl-3 sm:pl-6' : 'pr-2'}`}>
              <dt className="t-small order-2 mt-1.5 text-[color:var(--on-dark-muted)]">{l}</dt>
              <dd className="t-stat order-1 text-white" style={{ fontSize: 'clamp(1.375rem, 0.95rem + 1.5vw, 2.125rem)' }}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default HeroSection;
