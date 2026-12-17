import React, { useEffect, useRef } from 'react';
import RawHtmlBlock from './RawHtmlBlock';
import SummitWidget from './SummitWidget';
import { Section, SectionHeader } from '@/components/layout/Section';

const STARS: number[][] = [
  [8, 15], [15, 70], [22, 40], [30, 85], [38, 25], [45, 60], [52, 10],
  [60, 90], [67, 35], [72, 65], [78, 20], [83, 80], [90, 45], [95, 15],
  [12, 50], [25, 95], [48, 75], [70, 5], [85, 55], [93, 30],
];

const WAVE_HEIGHTS = [0.6, 1, 1.4, 1, 0.7, 1.2, 0.9, 1.5, 0.8, 1.1, 0.6, 1.3];

const Widget: React.FC = () => {
  const mouseGlowRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const target = useRef({ x: 0.5, y: 0.5 });
  const current = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    setTimeout(() => {
      if (window.widgetLib && typeof window.widgetLib.scanWidgets === 'function') {
        window.widgetLib.scanWidgets();
        console.log('Thinkrr widget initialized');
      } else {
        console.log('Thinkrr widget library not available yet');
      }
    }, 150);
  }, []);

  // The soft light that follows the pointer. Desktop only, off for reduced motion.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasPointer = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !hasPointer) return;

    const section = document.getElementById('experience-ava');
    if (!section) return;

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      target.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };

    const tick = () => {
      const lerp = 0.055;
      current.current.x += (target.current.x - current.current.x) * lerp;
      current.current.y += (target.current.y - current.current.y) * lerp;

      if (mouseGlowRef.current) {
        const px = current.current.x * 100;
        const py = current.current.y * 100;
        mouseGlowRef.current.style.background =
          `radial-gradient(ellipse 55% 45% at ${px}% ${py}%, rgba(0,217,245,0.10) 0%, rgba(0,102,255,0.06) 45%, transparent 70%)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    section.addEventListener('mousemove', onMove, { passive: true });
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      section.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <Section id="experience-ava" tone="dark" labelledBy="experience-ava-heading" className="overflow-hidden">
      {/* Backdrop: stars, breathing glow, pointer light, voice bars. All decorative. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {STARS.map(([left, top], i) => (
          <span
            key={i}
            className={`absolute rounded-full bg-white/30 ${i % 3 === 0 ? 'h-0.5 w-0.5' : 'h-px w-px'}`}
            style={{ left: `${left}%`, top: `${top}%`, animation: `summit-star-twinkle ${2 + (i % 3)}s ease-in-out ${((i * 0.3) % 3).toFixed(1)}s infinite` }}
          />
        ))}
        <div
          className="absolute left-1/2 top-1/2 h-[560px] w-[800px] max-w-none -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(0,217,245,0.09)_0%,rgba(0,102,255,0.06)_40%,transparent_70%)]"
          style={{ animation: 'widgetGlowBreath 7s ease-in-out infinite' }}
        />
      </div>
      <div ref={mouseGlowRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-12 left-1/2 flex -translate-x-1/2 items-center gap-[3px]">
        {WAVE_HEIGHTS.map((h, i) => (
          <span
            key={i}
            className="w-[3px] rounded-full bg-summit-cyan"
            style={{ height: `${h * 14}px`, animation: `wave ${(0.9 + i * 0.07).toFixed(2)}s ease-in-out ${(i * 0.08).toFixed(2)}s infinite` }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-[980px]">
        <SectionHeader
          tone="dark"
          align="center"
          eyebrow="Live demo, talk to Ava now"
          id="experience-ava-heading"
          title={
            <>
              Experience Ava <span className="text-summit-cyan">First-Hand</span>
            </>
          }
          lede="Click below and have a real conversation with our AI voice agent. No sign-up required."
        />

        <div className="relative mt-10 flex justify-center">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.06)_0%,rgba(0,102,255,0.04)_40%,transparent_70%)] blur-[40px]" />

          <div id="widget-container" className="relative z-[2]">
            <SummitWidget />
            <RawHtmlBlock
              html='<div data-widget-key="8ba094ef-bcf2-4aec-bcef-ee65c95b0492"></div>'
              id="pure-widget-container"
            />
          </div>
        </div>

        <p className="mt-8 text-center text-[13px] text-white/75">Powered by Summit Voice AI. Uses your microphone. Nothing to download.</p>
      </div>

      <style>{`
        [data-widget-key="8ba094ef-bcf2-4aec-bcef-ee65c95b0492"] {
          position: fixed !important;
          bottom: -9999px !important;
          left: -9999px !important;
          opacity: 0 !important;
          pointer-events: none !important;
          z-index: -1 !important;
        }
        [data-widget-key="8ba094ef-bcf2-4aec-bcef-ee65c95b0492"] * {
          pointer-events: auto !important;
          visibility: visible !important;
        }
        @keyframes summit-star-twinkle {
          0%,100% { opacity: 0.2; }
          50%      { opacity: 0.8; }
        }
        @keyframes widgetGlowBreath {
          0%, 100% { opacity: 0.7; transform: translate(-50%, -50%) scale(1); }
          50%      { opacity: 1;   transform: translate(-50%, -50%) scale(1.07); }
        }
      `}</style>
    </Section>
  );
};

export default Widget;
