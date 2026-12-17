import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Phone } from 'lucide-react';
import SceneLayer from '@/components/three/SceneLayer';
import StaticSummit from '@/components/three/StaticSummit';
import type { SceneParams } from '@/components/three/SummitScene';
import VoiceOrb from '@/components/VoiceOrb';
import type { OrbState } from '@/components/SummitWidget';
import { BOOKING_LINKS, COMPANY } from '@/data/company';
import { prefersReducedMotion } from '@/lib/capability';

/** How lit the mountain is for each call state: idle is a calm ridge, a live call lights the trail up to the summit. */
const STATE_SCENE: Record<OrbState, { fill: number; peak: number }> = {
  idle: { fill: 0.7, peak: 1.0 },
  unavailable: { fill: 0.7, peak: 1.0 },
  connecting: { fill: 0.8, peak: 1.0 },
  listening: { fill: 0.9, peak: 1.04 },
  speaking: { fill: 1.0, peak: 1.1 },
};

const STATS: [string, string][] = [
  ['$84M+', 'client revenue recovered annually'],
  ['21,000+', 'appointments booked'],
  ['< 1 sec', 'to answer, 24/7'],
];

// The desktop stage column is 520px wide at the right edge of a 1240px container with 32px gutters. This is where the
// summit has to sit on screen so the peak lands behind the orb: it is the clip space shift for a viewport of this width.
const FALLBACK_PEAK_OFFSET = -0.46;
function peakOffsetFor(vw: number): number {
  if (vw < 1024) return FALLBACK_PEAK_OFFSET;
  return Math.round(((584 - Math.min(vw, 1240)) / vw) * 100) / 100;
}

const clamp1 = (v: number) => Math.max(-1, Math.min(1, v));

/**
 * Hero: the headline on the left, the live voice orb (mic plus orbiting CRMs) on the right,
 * and the summit terrain behind the orb, following the pointer.
 *
 * Three depth layers: the mountain turns with the pointer (inside the scene), the orb drifts against it, and the
 * ring plane tilts. Copy never moves. One rAF throttled pointermove listener feeds --mx / --my (-1..1) to the stage.
 */
const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneParams = useRef<Partial<SceneParams>>({ ...STATE_SCENE.idle });
  const [poster, setPoster] = useState(STATE_SCENE.idle);
  const [peakOffset, setPeakOffset] = useState(() => (typeof window === 'undefined' ? FALLBACK_PEAK_OFFSET : peakOffsetFor(window.innerWidth)));

  const onOrbState = useCallback((s: OrbState) => {
    const next = STATE_SCENE[s];
    sceneParams.current = { ...next };
    setPoster((prev) => (prev.fill === next.fill && prev.peak === next.peak ? prev : next));
  }, []);

  // Keep the peak on the orb axis as the viewport changes. Debounced, and the scene reads it every frame (no rebuild).
  useEffect(() => {
    let t = 0;
    const onResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => setPeakOffset(peakOffsetFor(window.innerWidth)), 120);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Pointer depth: no tracking at all for reduced motion or touch screens.
  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;

    let raf = 0;
    let tx = 0, ty = 0; // target, -1..1 across the hero
    let cx = 0, cy = 0; // eased value written to the stage
    let px = 0, py = 0; // last pointer position, client px
    let inside = false;

    const tick = () => {
      raf = 0;
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      stage.style.setProperty('--mx', cx.toFixed(3));
      stage.style.setProperty('--my', cy.toFixed(3));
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

  return (
    <section ref={heroRef} aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-summit-midnight text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_70%_at_74%_52%,rgba(0,102,255,0.22),transparent_70%)]" />

      {/* Live terrain behind the orb on desktop. Phones and low power devices get the still poster. */}
      <SceneLayer
        mode="hero"
        paramsRef={sceneParams}
        offsetX={peakOffset}
        className="absolute inset-0 -z-10 hidden md:block"
        fallback={
          <StaticSummit
            leak={0.6}
            fill={poster.fill}
            peak={poster.peak}
            labels={false}
            scrub
            className="pointer-events-none absolute bottom-0 right-0 -z-10 hidden h-[88%] w-[64%] md:block"
          />
        }
      />

      {/* Keeps the headline readable over the lattice, and lets the mountain's base dissolve into the stat ledger. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[5] hidden bg-[linear-gradient(90deg,rgba(7,13,26,0.92)_0%,rgba(7,13,26,0.6)_34%,rgba(7,13,26,0)_56%)] md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[220px] bg-[linear-gradient(180deg,rgba(7,13,26,0),rgba(7,13,26,0.9))]"
      />

      <div className="mx-auto flex min-h-[min(100svh,920px)] max-w-[1240px] flex-col px-5 pb-8 pt-[84px] sm:px-6 lg:px-8 lg:pb-12 lg:pt-[104px]">
        <div className="grid flex-1 content-center items-center gap-5 lg:grid-cols-[minmax(0,1fr)_520px] lg:gap-x-10">
          <div className="max-w-[600px] lg:col-start-1">
            <p className="t-eyebrow text-summit-cyan">
              <span>Summit Voice AI<span className="hidden sm:inline">, a division of Summit Systems</span></span>
            </p>

            <h1 id="hero-heading" className="t-display mt-4 text-white lg:mt-5">
              Stop losing jobs to missed calls.
            </h1>

            <p className="t-lede mt-4 text-[color:var(--on-dark-body)] lg:mt-5 lg:max-w-[520px]">
              <span className="sm:hidden">Voice AI that answers every call, books the inspection and follows up on every lead.</span>
              <span className="hidden sm:inline">Ava is a voice AI receptionist for roofers and contractors. She answers every call, books the inspection and follows up on every lead.</span>
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8">
              <a href={BOOKING_LINKS.book} className="btn-1 w-full sm:w-auto sm:!h-14">
                Book a 30 minute call
              </a>
              <a href={COMPANY.phoneHref} className="btn-2 hidden sm:inline-flex sm:!h-14">
                <Phone size={18} aria-hidden="true" />
                {COMPANY.phone}
              </a>
            </div>
          </div>

          {/* The stage: caption, the orb (click it and talk to Ava from the browser) and the mic note. */}
          <div ref={stageRef} className="relative flex flex-col items-center justify-center lg:col-start-2">
            {/* Pointer light, desktop only, inside the stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 hidden h-[480px] w-[480px] rounded-full opacity-[var(--lo,0)] mix-blend-screen transition-opacity duration-300 [background:radial-gradient(circle,rgba(0,217,245,0.10),transparent_68%)] md:block"
              style={{ transform: 'translate3d(calc(var(--lx, 240) * 1px - 240px), calc(var(--ly, 240) * 1px - 240px), 0)' }}
            />

            {/* Phones: the poster rises behind the orb, peak on the orb axis */}
            <StaticSummit
              leak={0.6}
              fill={poster.fill}
              peak={poster.peak}
              labels={false}
              scrub
              className="pointer-events-none absolute -bottom-2 left-1/2 -z-10 h-auto w-[calc(100%+2.5rem)] max-w-none -translate-x-1/2 opacity-50 md:hidden"
            />

            <p className="t-eyebrow relative justify-center text-center text-white/70">
              <span className="sm:hidden">Tap the orb. Talk to Ava.</span>
              <span className="hidden sm:inline">Talk to Ava right now, from your browser</span>
            </p>
            <div
              className="relative"
              style={{ transform: 'translate3d(calc(var(--mx, 0) * -10px), calc(var(--my, 0) * -8px), 0)', willChange: 'transform' }}
            >
              <VoiceOrb compact well onStateChange={onOrbState} />
            </div>
            <p className="t-small relative mx-auto mt-5 w-fit rounded-full bg-[rgba(7,13,26,0.72)] px-4 py-1.5 text-center text-white/80">Uses your microphone. Nothing to download.</p>
          </div>
        </div>

        {/* Stat ledger: the base of the scene */}
        <dl className="mt-6 grid grid-cols-3 border-t border-white/[0.12] lg:mt-8">
          {STATS.map(([v, l]) => (
            <div key={l} className="flex flex-col border-l border-white/[0.12] pb-1 pl-3 pt-4 sm:pl-6 lg:pt-6">
              <dt className="t-small order-2 mt-2 text-[color:var(--on-dark-muted)]">{l}</dt>
              <dd className="t-stat order-1 text-white" style={{ fontSize: 'clamp(1.625rem, 0.9rem + 2.2vw, 2.75rem)' }}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default HeroSection;
