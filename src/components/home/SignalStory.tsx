import React, { useEffect, useRef } from 'react';
import { CalendarCheck, PhoneIncoming } from 'lucide-react';
import { Section, SectionHeader } from '@/components/layout/Section';
import TechBackdrop from '@/components/fx/TechBackdrop';
import './signal-story.css';

/**
 * "Signal to Summit": the missed call, rewound, in three film frames.
 * Real photography-style stills (generated once, shipped as small webp), real DOM text, and motion that is
 * transform/opacity only, started by an IntersectionObserver and switched off for reduced motion.
 * No video, no per-frame JS, no pinned scroll: on phones it is a native swipe strip.
 */

const BARS = [0.35, 0.7, 0.5, 1, 0.65, 0.9, 0.45, 0.8, 0.6, 1, 0.55, 0.75, 0.4, 0.95, 0.6, 0.85, 0.5, 0.7];

const Frame: React.FC<{
  img: string;
  pos?: string;
  chip: React.ReactNode;
  title: string;
  body: string;
  children?: React.ReactNode;
}> = ({ img, pos = '50% 50%', chip, title, body, children }) => (
  <li className="story-frame" data-in="false">
    <img
      className="story-img"
      src={`/story/${img}-900.webp`}
      srcSet={`/story/${img}-900.webp 900w, /story/${img}-1920.webp 1920w`}
      sizes="(max-width: 899px) 84vw, 400px"
      width={1920}
      height={1084}
      alt=""
      loading="lazy"
      decoding="async"
      style={{ objectPosition: pos }}
    />
    <div className="story-scrim" aria-hidden="true" />
    <div className="story-chip">{chip}</div>
    <div className="story-detail">{children}</div>
    <div className="story-copy">
      <h3 className="text-[22px] font-extrabold leading-[1.1] tracking-[-0.01em] text-white sm:text-[24px]" style={{ fontFamily: "'Cabinet Grotesk', 'Switzer', system-ui, sans-serif" }}>
        {title}
      </h3>
      <p className="mt-2 text-[14.5px] leading-[1.5] text-[#C9D3E4]">{body}</p>
    </div>
  </li>
);

const SignalStory: React.FC = () => {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;
    const frames = Array.from(root.querySelectorAll<HTMLElement>('.story-frame'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) (e.target as HTMLElement).dataset.in = e.isIntersecting ? 'true' : 'false';
      },
      { threshold: 0.45 },
    );
    frames.forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, []);

  return (
    <Section
      tone="dark"
      id="missed-call-story"
      labelledBy="story-heading"
      className="border-t border-white/[0.06]"
      backdrop={<TechBackdrop variant="radar" intensity="low" />}
    >
      <SectionHeader
        tone="dark"
        eyebrow="The missed call, rewound"
        id="story-heading"
        title="From missed call |to booked inspection"
        lede="Same phone call. Same roof. Same homeowner. Watch what changes when somebody picks up."
      />

      <ol ref={ref} className="story-reel mt-[var(--header-gap)]" aria-label="Three moments of one phone call">
        <Frame
          img="rooftop-call"
          pos="52% 50%"
          chip={<><span className="story-dot" aria-hidden="true" />7:42 PM · On the roof</>}
          title="The phone rings. You are thirty feet up."
          body="A homeowner with a leak is calling. You cannot answer. Many will not leave a voicemail. They call the next roofer."
        >
          <div className="story-call">
            <span className="story-ring" aria-hidden="true" />
            <span className="story-ring story-ring-2" aria-hidden="true" />
            <span className="story-call-chip">
              <PhoneIncoming size={14} aria-hidden="true" /> Incoming call · Roof leak
            </span>
          </div>
        </Frame>

        <Frame
          img="ava-answers"
          pos="62% 50%"
          chip={<><span className="story-dot story-dot-cyan" aria-hidden="true" />Ava answers</>}
          title="Ava picks up on the first ring."
          body="She sounds like your office, asks the right questions and gets the address, the damage and the best time."
        >
          <div className="story-wave" aria-hidden="true">
            {BARS.map((h, i) => (
              <span key={i} className="story-bar" style={{ ['--i' as string]: i, ['--h' as string]: h }} />
            ))}
          </div>
          <div className="story-talk" aria-label="Example call">
            <p className="story-line story-line-1"><b>Caller</b> Water is coming through my ceiling.</p>
            <p className="story-line story-line-2"><b>Ava</b> I can get an inspection on the calendar. Is Thursday morning good?</p>
            <p className="story-line story-line-3"><b>Caller</b> Yes, that works.</p>
          </div>
        </Frame>

        <Frame
          img="job-booked"
          pos="40% 50%"
          chip={<><span className="story-dot story-dot-green" aria-hidden="true" />Booked</>}
          title="The inspection is on your calendar."
          body="You finish the roof. The lead, the notes and the appointment are already in your CRM, ready for the next job."
        >
          <div className="story-booked">
            <span className="story-booked-icon"><CalendarCheck size={18} aria-hidden="true" /></span>
            <span className="story-booked-text">
              <b>Thu 9:00 AM · Roof inspection</b>
              <i>Confirmed · The average roofing job is $9,500</i>
            </span>
          </div>
        </Frame>
      </ol>

      <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
        <a href="#hero-heading" className="btn-1 justify-center">Hear Ava live</a>
        <a href="#calculator" className="btn-2 justify-center">Count what missed calls cost you</a>
      </div>
    </Section>
  );
};

export default SignalStory;
