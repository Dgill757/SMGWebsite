import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SceneLayer from '@/components/three/SceneLayer';
import StaticSummit from '@/components/three/StaticSummit';
import { CHECKPOINTS, type SceneParams } from '@/components/three/SummitScene';
import { getSceneMode } from '@/lib/capability';
import { sound } from '@/lib/sound';
import { BOOKING_LINKS } from '@/data/company';

/**
 * Five beats, one per checkpoint on the trail. Second person on purpose: the owner is the one on the roof.
 * Every number here already appears elsewhere on the site (hero, results, case studies).
 */
const STEPS = [
  {
    rail: 'Audit',
    kicker: '1. Audit',
    title: 'How many calls did you miss today?',
    stat: '48%',
    statLabel: 'of home service calls are not answered by a person',
    body: 'You are on a roof. The phone rings. The homeowner calls the next roofer. At a $9,500 average job, every one of those calls is a number. We audit your calls, follow-up, estimates and CRM and show you exactly where the money leaves.',
  },
  {
    rail: 'Answer',
    kicker: '2. Answer',
    title: 'Who answers when you are on a roof?',
    stat: '24/7',
    statLabel: 'answered in under a second, nights and weekends included',
    body: 'A voice AI receptionist picks up every call, asks the right questions and books the inspection while you work. The homeowner never reaches voicemail, so they never reach your competitor.',
  },
  {
    rail: 'Follow up',
    kicker: '3. Follow up',
    title: 'What happens to the estimate you sent Friday?',
    stat: '21,000+',
    statLabel: 'appointments booked by systems like it',
    body: 'Follow-up, CRM and calendar are wired as one system, so every lead and every open estimate gets chased without you. Most clients are live within 48 to 72 hours of onboarding, remotely, with no on-site visit.',
  },
  {
    rail: 'Prove',
    kicker: '4. Prove it',
    title: 'Would a new neighbor find you, and trust you?',
    stat: '582',
    statLabel: 'appointments Teo Roofing booked in 12 months',
    body: 'Teo Roofing booked 582 appointments in 12 months, more than $4.19M in recovered revenue. Reviews and reputation compound the same way, one finished job at a time.',
  },
  {
    rail: 'Optimize',
    kicker: '5. Optimize',
    title: 'What does the summit of your business look like?',
    stat: '$84M+',
    statLabel: 'client revenue recovered annually',
    body: 'We keep watching the numbers, tune what is slow and keep the leaks closed as volume grows. You stay on the roof. The system keeps climbing.',
  },
] as const;

const N = STEPS.length;

const LABELS = [
  { text: 'Calls answered', t: CHECKPOINTS[0] },
  { text: 'Leads followed up', t: CHECKPOINTS[1] },
  { text: 'Estimates won', t: CHECKPOINTS[2] },
  { text: 'Reviews collected', t: CHECKPOINTS[3] },
  { text: 'Cash collected', t: CHECKPOINTS[4] },
  { text: 'Summit', t: 1 },
];

const POSTER_FILL = [0.06, 0.3, 0.52, 0.74, 0.95];
const POSTER_PEAK = [0.9, 0.97, 1.03, 1.09, 1.16];

const cue = (i: number) => sound.cue(i === 1 ? 'answer' : i === N - 1 ? 'chime' : 'tick');

const wantPinned = () =>
  typeof window !== 'undefined' && window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches;

/** position: sticky does not work inside an overflow-x: hidden ancestor, so while the story is on a phone those become clip. */
function useClipAncestors(ref: React.RefObject<HTMLElement>, on: boolean) {
  useEffect(() => {
    if (!on) return;
    const changed: { el: HTMLElement; prev: string }[] = [];
    let node: HTMLElement | null = ref.current?.parentElement ?? null;
    while (node && node !== document.documentElement) {
      if (getComputedStyle(node).overflowX === 'hidden') {
        changed.push({ el: node, prev: node.style.overflowX });
        node.style.overflowX = 'clip';
      }
      node = node.parentElement;
    }
    return () => changed.forEach(({ el, prev }) => (el.style.overflowX = prev));
  }, [ref, on]);
}

/**
 * The mountain is the business. Missed calls are amber pits in the ridge, the voice AI fills them, the trail lights up
 * checkpoint by checkpoint and the ridge climbs to the summit.
 *
 * Wide screens: the section pins and the camera flies up the trail as you scroll, one shot per beat.
 * Phones and reduced motion: no pinning. A poster of the same mountain stays under the nav and re-frames as each beat
 * scrolls into view (reduced motion gets the same poster without any scrubbing).
 * The layout is decided before first paint, so nothing jumps when the animation library arrives.
 */
const ScrollStory: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const railRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<{ start: number; end: number } | null>(null);
  const paramsRef = useRef<Partial<SceneParams>>({ progress: 0 });
  const lastActive = useRef(0);

  const [pinned, setPinned] = useState(wantPinned);
  const [pinFailed, setPinFailed] = useState(false);
  const [live] = useState(() => getSceneMode() === 'live');
  const [active, setActive] = useState(0);
  const [pfill, setPfill] = useState(0);

  const enhanced = pinned && !pinFailed;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const update = () => setPinned(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useClipAncestors(rootRef, !enhanced);

  const goTo = useCallback((i: number) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth';
    const t = triggerRef.current;
    if (enhanced && t) {
      window.scrollTo({ top: t.start + ((i + 0.5) / N) * (t.end - t.start), behavior });
    } else {
      cardRefs.current[i]?.scrollIntoView({ behavior, block: 'center' });
    }
  }, [enhanced]);

  // ---- wide screens: pin and scrub
  useEffect(() => {
    if (!enhanced || !rootRef.current || !pinRef.current) return;
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;
    (async () => {
      try {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
        if (cancelled || !rootRef.current || !pinRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          ScrollTrigger.create({
            trigger: pinRef.current,
            start: 'top top',
            end: '+=430%',
            pin: true,
            scrub: 0.6,
            onRefresh: (self) => { triggerRef.current = { start: self.start, end: self.end }; },
            onUpdate: (self) => {
              triggerRef.current = { start: self.start, end: self.end };
              paramsRef.current.progress = self.progress;
              const i = Math.min(N - 1, Math.floor(self.progress * N));
              if (i !== lastActive.current) { lastActive.current = i; setActive(i); cue(i); }
              const q = Math.round(self.progress * 25) / 25;
              setPfill((v) => (v === q ? v : q));
            },
          });
        }, rootRef);
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      } catch {
        if (!cancelled) setPinFailed(true); // fall back to the stacked layout rather than leave only the first beat
      }
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
      triggerRef.current = null;
      paramsRef.current.progress = 0;
      lastActive.current = 0;
      setActive(0);
      setPfill(0);
    };
  }, [enhanced]);

  // ---- phones and reduced motion: the card in the middle of the screen is the active beat
  useEffect(() => {
    if (enhanced) return;
    const els = cardRefs.current.filter(Boolean) as HTMLLIElement[];
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = els.indexOf(e.target as HTMLLIElement);
          if (i >= 0 && i !== lastActive.current) { lastActive.current = i; setActive(i); cue(i); }
        });
      },
      { rootMargin: '-48% 0px -42% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enhanced]);

  const onRailKey = (e: React.KeyboardEvent) => {
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = Math.min(N - 1, Math.max(0, active + dir));
    goTo(next);
    (railRef.current?.querySelectorAll('button')[next] as HTMLButtonElement | undefined)?.focus();
  };

  const posterFill = enhanced ? 0.08 + 0.87 * pfill : POSTER_FILL[active];
  const posterPeak = enhanced ? 0.9 + 0.26 * pfill : POSTER_PEAK[active];

  const rail = (
    <nav ref={railRef} aria-label="Story steps" onKeyDown={onRailKey} className="flex flex-wrap items-center gap-1.5">
      {STEPS.map((s, i) => (
        <button
          key={s.rail}
          type="button"
          onClick={() => goTo(i)}
          aria-current={i === active ? 'step' : undefined}
          aria-label={`Step ${i + 1} of ${N}: ${s.rail}`}
          className="group flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan"
        >
          <span
            className={`block h-1.5 rounded-full transition-all duration-500 ${
              i === active ? 'w-9 bg-summit-cyan' : i < active ? 'w-5 bg-summit-blue' : 'w-5 bg-white/25 group-hover:bg-white/45'
            }`}
          />
        </button>
      ))}
      <span className="ml-1 font-display text-[12px] font-bold tabular-nums text-white/60" aria-hidden="true">
        {active + 1} / {N}
      </span>
    </nav>
  );

  return (
    <>
      <style>{`
        @keyframes sv-title-in { from { transform: translateY(10px); filter: blur(4px); } to { transform: none; filter: none; } }
        .sv-title-in { animation: sv-title-in .55s cubic-bezier(.22,1,.36,1) both; }
        @media (prefers-reduced-motion: reduce) { .sv-title-in { animation: none; } }
      `}</style>
      <section ref={rootRef} id="story" aria-labelledby="story-heading" className="relative bg-summit-midnight text-white">
        <div
          ref={pinRef}
          className={enhanced ? 'relative flex min-h-[100svh] items-center overflow-hidden' : 'relative py-14 sm:py-16'}
        >
          {enhanced && (
            <>
              {live ? (
                <SceneLayer
                  mode="story"
                  paramsRef={paramsRef}
                  offsetX={-0.36}
                  labels={LABELS}
                  className="absolute inset-0"
                  fallback={<div className="absolute inset-0" />}
                />
              ) : (
                <div className="absolute inset-y-0 right-0 w-[64%]">
                  <StaticSummit fill={posterFill} leak={1} peak={posterPeak} labels className="absolute bottom-0 right-0 h-[84%] w-full" />
                </div>
              )}
              {/* Heavier scrim on the copy side, so the buttons and numbers never sit on the glowing trail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,20,38,0.98)_0%,rgba(11,20,38,0.93)_38%,rgba(11,20,38,0.6)_52%,rgba(11,20,38,0)_70%),linear-gradient(180deg,rgba(11,20,38,0.55),transparent_16%,transparent_84%,rgba(11,20,38,0.7)),radial-gradient(ellipse_70%_60%_at_75%_55%,rgba(0,102,255,0.14),transparent_70%)]"
              />
            </>
          )}

          <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">
            <div className={enhanced ? 'max-w-[520px] pt-16' : ''}>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-summit-cyan">The Summit method</p>
                <a
                  href="#story-end"
                  onClick={(e) => {
                    e.preventDefault();
                    const end = document.getElementById('story-end');
                    if (!end) return;
                    const y = end.getBoundingClientRect().top + window.scrollY;
                    window.scrollTo({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
                    end.focus({ preventScroll: true });
                  }}
                  className="inline-flex min-h-[44px] items-center text-[13px] font-semibold text-white/70 underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan"
                >
                  Skip the story
                </a>
              </div>

              {enhanced ? (
                <h2 id="story-heading" className="mt-1 font-display text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[34px] lg:min-h-[3.3em] lg:text-[40px]">
                  <span key={active} className="sv-title-in block">{STEPS[active].title}</span>
                </h2>
              ) : (
                <h2 id="story-heading" className="mt-1 max-w-[640px] font-display text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[38px]">
                  See what the summit of your business looks like.
                </h2>
              )}
              {!enhanced && <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed text-white/75">From first ring to finished job, one system.</p>}
            </div>

            {!enhanced && (
              <div className="sticky top-[68px] z-10 -mx-5 mt-5 bg-summit-midnight px-5 pb-2 pt-2 sm:-mx-6 sm:px-6">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-summit-midnight-2/60 p-2">
                  <StaticSummit scrub fill={posterFill} leak={1} peak={posterPeak} labels={false} className="h-[30svh] min-h-[170px] w-full" />
                </div>
                <div className="mt-1">{rail}</div>
              </div>
            )}

            {enhanced && (
              <div className="mt-3 max-w-[520px]">
                <ol className="relative h-[250px] lg:h-[270px]">
                  {STEPS.map((s, i) => (
                    <li
                      key={s.title}
                      aria-hidden={i === active ? undefined : true}
                      data-active={i === active}
                      className="absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] data-[active=false]:pointer-events-none data-[active=false]:translate-y-4 data-[active=false]:opacity-0 data-[active=true]:translate-y-0 data-[active=true]:opacity-100"
                    >
                      <p className="font-display text-sm font-bold text-summit-cyan">{s.kicker}</p>
                      <p className="mt-2 font-display text-5xl font-extrabold tracking-tight text-white tabular-nums sm:text-[52px]">{s.stat}</p>
                      <p className="mt-1 text-sm font-semibold text-summit-cyan">{s.statLabel}</p>
                      <p className="mt-3 text-[15.5px] leading-relaxed text-white/80">{s.body}</p>
                    </li>
                  ))}
                </ol>
                <div className="mt-2">{rail}</div>
              </div>
            )}

            {!enhanced && (
              <ol className="mt-4 space-y-4">
                {STEPS.map((s, i) => (
                  <li
                    key={s.title}
                    ref={(el) => { cardRefs.current[i] = el; }}
                    data-active={i === active}
                    className="scroll-mt-[300px] rounded-2xl border border-white/12 bg-summit-midnight-2 p-6 transition-colors duration-500 data-[active=true]:border-summit-cyan/50"
                  >
                    <p className="font-display text-sm font-bold text-summit-cyan">{s.kicker}</p>
                    <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight sm:text-[28px]">{s.title}</h3>
                    <p className="mt-4 font-display text-5xl font-extrabold tracking-tight text-white tabular-nums">{s.stat}</p>
                    <p className="mt-1 text-sm font-semibold text-summit-cyan">{s.statLabel}</p>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-white/75">{s.body}</p>
                  </li>
                ))}
              </ol>
            )}

            <div className={`mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center ${enhanced ? 'max-w-[520px]' : ''}`}>
              <a
                href={BOOKING_LINKS.book}
                className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-6 py-3.5 font-display text-[15px] font-bold text-white transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book a 30 minute call
              </a>
              <a href="#journey" className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-[13px] font-display text-[15px] font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                See what your leaks cost
              </a>
              <Link to="/how-it-works" className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-summit-cyan underline-offset-4 hover:underline">
                How it works
              </Link>
            </div>
          </div>
        </div>
      </section>
      <span id="story-end" tabIndex={-1} className="block h-0 outline-none" aria-hidden="true" />
    </>
  );
};

export default ScrollStory;
