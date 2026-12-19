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
  <Section id="demo-calls" tone="dark" labelledBy="demo-calls-heading" className="!bg-[#101C33] border-t border-white/[0.06]">
    <SectionHeader
      tone="dark"
      align="center"
      eyebrow="Real Demos"
      id="demo-calls-heading"
      title={
        <>
          Summit Voice AI <span className="t-dim">Demo Calls</span>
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
          className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0B1426] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-summit-cyan/35"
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
          <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-white/[0.04] px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="t-eyebrow text-summit-cyan">{v.tag}</p>
              <h3 className="t-h3 mt-1.5 text-white">{v.title}</h3>
            </div>
            <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-summit-cyan/20 bg-summit-cyan/10 text-summit-cyan">
              <Play size={15} fill="currentColor" strokeWidth={0} />
            </span>
          </div>
        </li>
      ))}
    </ul>

    {cta && <CTARow tone="dark" className="mt-10 flex justify-center lg:mt-12" />}
  </Section>
);

export default DemoCallsSection;
