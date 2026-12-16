import React, { useEffect, useRef, useState } from 'react';
import SceneLayer from '@/components/three/SceneLayer';
import { getSceneMode } from '@/lib/capability';
import { BOOKING_LINKS } from '@/data/company';

const STEPS = [
  {
    kicker: 'Step 1. Audit',
    title: 'We find the leak.',
    stat: '67%',
    statLabel: 'of calls to small businesses go unanswered',
    body: 'You are on a roof. The phone rings. The homeowner calls the next roofer. At a $9,500 average job, every one of those calls is a number. We audit your calls, follow-up, estimates and CRM and show you exactly where the money leaves.',
  },
  {
    kicker: 'Step 2. Build',
    title: 'We build the system.',
    stat: '21,000+',
    statLabel: 'appointments booked by systems like it',
    body: 'A voice AI receptionist answers every call, 24/7, in under a second. Follow-up, CRM and calendar are wired as one system. Most clients are live within 48 to 72 hours of onboarding, remotely, with no on-site visit.',
  },
  {
    kicker: 'Step 3. Optimize',
    title: 'The revenue comes back.',
    stat: '$84M+',
    statLabel: 'client revenue recovered annually',
    body: 'Teo Roofing booked 582 appointments in 12 months, more than $4.19M in recovered revenue. We keep watching the numbers, tune what is slow and keep the leaks closed as volume grows.',
  },
];

/**
 * Leak found, system built, revenue recovered.
 * On desktop the section pins and the 3D summit changes state as you scroll.
 * On phones, with reduced motion, or without JavaScript the three steps simply stack.
 */
const ScrollStory: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const update = () => setEnhanced(mq.matches && getSceneMode() === 'live');
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enhanced || !rootRef.current || !pinRef.current) return;
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled || !rootRef.current || !pinRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      let last = -1;
      ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: pinRef.current,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            const i = self.progress < 0.34 ? 0 : self.progress < 0.67 ? 1 : 2;
            if (i !== last) { last = i; setActive(i); }
          },
        });
      }, rootRef);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
      progressRef.current = 0;
      setActive(0);
    };
  }, [enhanced]);

  return (
    <section
      ref={rootRef}
      id="story"
      aria-labelledby="story-heading"
      className="relative bg-summit-midnight text-white"
    >
      <div
        ref={pinRef}
        className={enhanced ? 'relative flex min-h-[100svh] items-center overflow-hidden' : 'relative py-20 sm:py-24'}
      >
        {enhanced && (
          <SceneLayer progressRef={progressRef} dolly offsetX={-0.34} className="absolute inset-0" />
        )}
        {enhanced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,20,38,0.92)_0%,rgba(11,20,38,0.7)_38%,rgba(11,20,38,0)_66%)]"
          />
        )}

        <div className="relative mx-auto w-full max-w-[1200px] px-5">
          <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-cyan">The Summit method</p>
          <h2 id="story-heading" className="mt-3 max-w-[720px] font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            From leak to recovered revenue.
          </h2>

          <ol className={enhanced ? 'relative mt-10 h-[340px] max-w-[560px]' : 'mt-10 grid gap-5 md:grid-cols-3'}>
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                data-active={enhanced ? i === active : undefined}
                className={
                  enhanced
                    ? 'absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] data-[active=false]:pointer-events-none data-[active=false]:translate-y-4 data-[active=false]:opacity-0 data-[active=true]:translate-y-0 data-[active=true]:opacity-100'
                    : 'rounded-2xl border border-white/12 bg-summit-midnight-2 p-6'
                }
              >
                <p className="font-display text-sm font-bold text-summit-cyan">{s.kicker}</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">{s.title}</h3>
                <p className="mt-4 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">{s.stat}</p>
                <p className="mt-1 text-sm font-semibold text-summit-cyan">{s.statLabel}</p>
                <p className="mt-4 text-[15.5px] leading-relaxed text-white/75">{s.body}</p>
              </li>
            ))}
          </ol>

          <div className={enhanced ? 'mt-4' : 'mt-10'}>
            <a
              href={BOOKING_LINKS.book}
              className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-6 py-3.5 font-display text-base font-bold text-white transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book a 30 minute call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollStory;
