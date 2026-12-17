import React from 'react';
import { Play } from 'lucide-react';
import { Section, SectionHeader, CTARow } from '@/components/layout/Section';

// ── Video data, swap sources when new demos are ready ───────────────────────
const VIDEOS = [
  { src: '/Demo-videos/Roofing-Demo-compressed.mp4', poster: '/Demo-videos/Roofing-Demo-poster.jpg', title: 'AI Roofing Demo', tag: 'Home Services' },
  { src: '/Demo-videos/Deck-Landscaping-demo-compressed.mp4', poster: '/Demo-videos/Deck-Landscaping-demo-poster.jpg', title: 'AI Deck & Landscaping Demo', tag: 'Home Services' },
  { src: '/Demo-videos/Pool-Demo-compressed.mp4', poster: '/Demo-videos/Pool-Demo-poster.jpg', title: 'AI Pool Demo', tag: 'Home Services' },
  { src: '/Demo-videos/Real-Estate-Demo-compressed.mp4', poster: '/Demo-videos/Real-Estate-Demo-poster.jpg', title: 'AI Realtor Demo', tag: 'Real Estate' },
];

/** Props shared by the legacy sections. Pages that already end in a closing CTA can turn the inline one off. */
interface CtaProps {
  cta?: boolean;
}

const DemoCallsSection: React.FC<CtaProps> = ({ cta = true }) => (
  <Section id="demo-calls" tone="white" labelledBy="demo-calls-heading">
    <SectionHeader
      align="center"
      eyebrow="Real Demos"
      id="demo-calls-heading"
      title={
        <>
          Summit Voice AI <span className="text-summit-blue">Demo Calls</span>
        </>
      }
      lede="Hear Ava in real conversations, handling calls, qualifying leads, and booking appointments across industries."
    />

    {/*
      Posters show immediately. preload="none" means none of the four large files is
      fetched until someone presses play, so the page stays light and nothing is hidden.
    */}
    <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:gap-7">
      {VIDEOS.map((v) => (
        <li
          key={v.title}
          className="group overflow-hidden rounded-3xl border border-summit-line bg-white shadow-[0_8px_28px_rgba(11,20,38,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-summit-blue/40 hover:shadow-[0_16px_40px_rgba(0,102,255,0.14)]"
        >
          <div className="relative aspect-video bg-summit-midnight">
            <video
              src={`${v.src}#t=0.1`}
              poster={v.poster}
              title={v.title}
              aria-label={`${v.title}, demo call video`}
              controls
              preload="none"
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-summit-line bg-summit-platinum px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-summit-blue">{v.tag}</p>
              <h3 className="mt-1 font-display text-[17px] font-bold tracking-tight text-summit-ink">{v.title}</h3>
            </div>
            <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-summit-blue/10 text-summit-blue">
              <Play size={15} fill="currentColor" strokeWidth={0} />
            </span>
          </div>
        </li>
      ))}
    </ul>

    {cta && <CTARow className="mt-10 flex justify-center lg:mt-12" />}
  </Section>
);

export default DemoCallsSection;
