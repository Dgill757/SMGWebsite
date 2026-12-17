import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SceneLayer from '@/components/three/SceneLayer';
import StaticSummit from '@/components/three/StaticSummit';
import { CHECKPOINTS, type SceneParams } from '@/components/three/SummitScene';
import { getSceneMode } from '@/lib/capability';
import { BOOKING_LINKS } from '@/data/company';

const STEPS = [
  {
    kicker: 'Step 1. Audit',
    title: 'Every missed call is a leak.',
    stat: '67%',
    statLabel: 'of calls to small businesses go unanswered',
    body: 'You are on a roof. The phone rings. The homeowner calls the next roofer. At a $9,500 average job, every one of those calls is a number. We audit your calls, follow-up, estimates and CRM and show you exactly where the money leaves.',
  },
  {
    kicker: 'Step 2. Build',
    title: 'We fill the leaks.',
    stat: '21,000+',
    statLabel: 'appointments booked by systems like it',
    body: 'A voice AI receptionist answers every call, 24/7, in under a second. Follow-up, CRM and calendar are wired as one system. Most clients are live within 48 to 72 hours of onboarding, remotely, with no on-site visit.',
  },
  {
    kicker: 'Step 3. Optimize',
    title: 'The revenue climbs.',
    stat: '$84M+',
    statLabel: 'client revenue recovered annually',
    body: 'Teo Roofing booked 582 appointments in 12 months, more than $4.19M in recovered revenue. We keep watching the numbers, tune what is slow and keep the leaks closed as volume grows.',
  },
];

const LABELS = [
  { text: 'Calls answered', t: CHECKPOINTS[0] },
  { text: 'Leads followed up', t: CHECKPOINTS[1] },
  { text: 'Estimates won', t: CHECKPOINTS[2] },
  { text: 'Reviews collected', t: CHECKPOINTS[3] },
  { text: 'Cash collected', t: CHECKPOINTS[4] },
  { text: 'Summit', t: 1 },
];

/**
 * The mountain is the business. Missed calls are amber pits in the ridge, the voice AI fills them, the trail
 * lights up checkpoint by checkpoint and the ridge climbs to the summit. On desktop the section pins and the
 * camera flies up the trail as you scroll. On phones, with reduced motion, or without JavaScript, the steps stack
 * under a still illustration of the same mountain.
 */
const ScrollStory: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const paramsRef = useRef<Partial<SceneParams>>({ progress: 0 });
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
          end: '+=260%',
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            paramsRef.current.progress = self.progress;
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
      paramsRef.current.progress = 0;
      setActive(0);
    };
  }, [enhanced]);

  return (
    <section ref={rootRef} id="story" aria-labelledby="story-heading" className="relative bg-summit-midnight text-white">
      <div
        ref={pinRef}
        className={enhanced ? 'relative flex min-h-[100svh] items-center overflow-hidden' : 'relative py-14 sm:py-16'}
      >
        {enhanced && (
          <>
            <SceneLayer
              mode="story"
              paramsRef={paramsRef}
              offsetX={-0.36}
              labels={LABELS}
              className="absolute inset-0"
              fallback={<div className="absolute inset-0" />}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,20,38,0.97)_0%,rgba(11,20,38,0.9)_34%,rgba(11,20,38,0.55)_50%,rgba(11,20,38,0)_68%),radial-gradient(ellipse_70%_60%_at_75%_55%,rgba(0,102,255,0.14),transparent_70%)]"
            />
          </>
        )}

        <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-summit-cyan">The Summit method</p>
          <h2 id="story-heading" className="mt-3 max-w-[640px] font-display text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[38px] lg:text-[46px]">
            See what the summit of your business looks like.
          </h2>
          <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed text-white/75">From first ring to finished job, one system.{enhanced ? " Scroll to climb it." : ""}</p>

          {!enhanced && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-summit-midnight-2/60 p-2 sm:p-4">
              <StaticSummit fill={0.92} leak={1} peak={1.1} labels className="h-auto w-full" />
            </div>
          )}

          <ol className={enhanced ? 'relative mt-8 h-[310px] max-w-[500px]' : 'mt-8 grid gap-4 md:grid-cols-3'}>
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
                <h3 className="mt-2 font-display text-2xl font-extrabold sm:text-[30px]">{s.title}</h3>
                <p className="mt-4 font-display text-5xl font-extrabold tracking-tight text-white sm:text-[56px]">{s.stat}</p>
                <p className="mt-1 text-sm font-semibold text-summit-cyan">{s.statLabel}</p>
                <p className="mt-4 text-[15.5px] leading-relaxed text-white/75">{s.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={BOOKING_LINKS.book}
              className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-6 py-3.5 font-display text-[15px] font-bold text-white transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book a 30 minute call
            </a>
            <a href="#calculator" className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-[13px] font-display text-[15px] font-bold text-white transition-colors hover:bg-white/10">
              See what your leaks cost
            </a>
            <Link to="/how-it-works" className="py-2 text-[15px] font-semibold text-summit-cyan underline-offset-4 hover:underline">
              How it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollStory;
