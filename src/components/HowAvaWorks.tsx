import React, { useState } from 'react';
import { Phone, Users, Calendar, RefreshCw, CreditCard } from 'lucide-react';
import { Section, SectionHeader, CTARow } from '@/components/layout/Section';
import '@/components/layout/motion.css';

// ── Step definitions ─────────────────────────────────────────────────────────
type Line = { from: 'caller' | 'ava'; text: string };

interface Step {
  id: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>;
  label: string;
  /** Per-step accent. Dynamic, so it is applied with a few inline colors only. */
  accent: string;
  demo: { tag: string; title: string; lines: Line[] };
}

const STEPS: Step[] = [
  {
    id: 'calls',
    Icon: Phone,
    label: 'Handles Calls',
    accent: '#00D9F5',
    demo: {
      tag: 'Live Call',
      title: 'Ava Answers Instantly',
      lines: [
        { from: 'caller', text: 'Hi, I need a plumber as soon as possible, my basement is flooding.' },
        { from: 'ava', text: "I'm dispatching an emergency crew to your area right now. Can I get your address to confirm availability?" },
        { from: 'caller', text: '847 Maple Lane, Springfield.' },
        { from: 'ava', text: "Got it. A tech will be there within 45 minutes. You'll receive a confirmation text shortly." },
      ],
    },
  },
  {
    id: 'qualify',
    Icon: Users,
    label: 'Qualifies Leads',
    accent: '#0066FF',
    demo: {
      tag: 'Lead Scoring',
      title: 'Ava Qualifies in Real Time',
      lines: [
        { from: 'ava', text: "What's the approximate scope of work you're looking for?" },
        { from: 'caller', text: 'Full roof replacement, about 2,400 square feet.' },
        { from: 'ava', text: 'Have you had other estimates, or are you still in the early planning stage?' },
        { from: 'caller', text: 'Ready to move forward within the next two weeks.' },
      ],
    },
  },
  {
    id: 'book',
    Icon: Calendar,
    label: 'Books Appointments',
    accent: '#22C55E',
    demo: {
      tag: 'Scheduling',
      title: 'Calendar Booked Automatically',
      lines: [
        { from: 'ava', text: 'I have Thursday at 10 AM or Friday at 2 PM available. Which works best for you?' },
        { from: 'caller', text: 'Thursday at 10 works perfectly.' },
        { from: 'ava', text: "Done. You'll receive a calendar invite and reminder 24 hours before. Is there a best number to confirm on?" },
        { from: 'caller', text: 'Yes, 555-0142.' },
      ],
    },
  },
  {
    id: 'followup',
    Icon: RefreshCw,
    label: 'Handles Follow-up',
    accent: '#00D9F5',
    demo: {
      tag: 'Automated Follow-up',
      title: 'Zero Leads Fall Through the Cracks',
      lines: [
        { from: 'ava', text: 'Hi, this is Ava from Summit Services. Just checking in on the quote we sent Monday, any questions?' },
        { from: 'caller', text: 'Actually, yes, can you add gutter replacement to the estimate?' },
        { from: 'ava', text: "Absolutely. I'll flag that update for the team and have a revised quote to you by end of day." },
        { from: 'caller', text: 'Perfect, thank you.' },
      ],
    },
  },
  {
    id: 'payments',
    Icon: CreditCard,
    label: 'Handles Payments',
    accent: '#FBBF24',
    demo: {
      tag: 'Payment Processing',
      title: 'Frictionless Payment Collection',
      lines: [
        { from: 'ava', text: 'Your balance of $1,850 is due upon completion. Would you like to pay now by card, or on the day of service?' },
        { from: 'caller', text: "I'll pay now, it's easier." },
        { from: 'ava', text: "Great. I'll send a secure payment link to your phone right now. It takes less than a minute." },
        { from: 'caller', text: 'Got it, paying now.' },
      ],
    },
  },
];

const BAR_HEIGHTS = [0.4, 0.7, 1, 0.85, 0.6, 1, 0.75, 0.5, 0.9, 0.65, 1, 0.8, 0.55];

/** Decorative voice bars. Motion only, content is never hidden. */
const Waveform: React.FC<{ accent: string }> = ({ accent }) => (
  <div className="flex h-7 items-center gap-[3px]" aria-hidden="true">
    {BAR_HEIGHTS.map((h, i) => (
      <span
        key={i}
        className="sv-wave-bar block w-[3px] rounded-sm opacity-90"
        style={{ height: `${h * 100}%`, background: accent, animationDelay: `${(i * 0.08).toFixed(2)}s` }}
      />
    ))}
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────
/** Props shared by the legacy sections. Pages that already end in a closing CTA can turn the inline one off. */
interface CtaProps {
  cta?: boolean;
}

const HowAvaWorks: React.FC<CtaProps> = ({ cta = true }) => {
  const [activeId, setActiveId] = useState(STEPS[0].id);
  const active = STEPS.find((s) => s.id === activeId) ?? STEPS[0];

  return (
    <Section id="how-ava-works" tone="dark" labelledBy="how-ava-works-heading" className="overflow-hidden !bg-[#070D1A] border-t border-white/[0.06]">
      {/* Ambient glow that follows the active step */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[55%] top-[40%] h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 transition-[background] duration-700"
        style={{ background: `radial-gradient(ellipse, ${active.accent}12 0%, transparent 65%)` }}
      />

      <div className="relative">
        <SectionHeader
          tone="dark"
          align="center"
          eyebrow="How Your Smart AI Works"
          id="how-ava-works-heading"
          title={
            <>
              From First Ring to <span className="t-dim">Closed Deal</span> - Automatically
            </>
          }
          lede="Ava handles every stage of your sales process without missing a beat. Click a step to see her in action."
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-8">
          {/* Steps: a scroll strip on phones, a stacked list on desktop */}
          <div
            role="tablist"
            aria-label="Stages Ava handles"
            aria-orientation="vertical"
            className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {STEPS.map((step, i) => {
              const isActive = step.id === activeId;
              const { Icon } = step;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  id={`how-ava-tab-${step.id}`}
                  aria-selected={isActive}
                  aria-controls="how-ava-panel"
                  onClick={() => setActiveId(step.id)}
                  className={`flex shrink-0 snap-start items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-[background-color,border-color,transform] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan sm:px-5 sm:py-4 lg:w-full lg:gap-4 ${
                    isActive ? 'bg-white/[0.07] lg:translate-x-1' : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                  }`}
                  style={isActive ? { borderColor: `${step.accent}66`, boxShadow: `0 0 24px ${step.accent}20` } : undefined}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-semibold tabular-nums ${
                      isActive ? 'text-summit-midnight' : 'bg-white/[0.08] text-[color:var(--on-dark-body)]'
                    }`}
                    style={isActive ? { background: step.accent } : undefined}
                  >
                    {i + 1}
                  </span>
                  <span className={`shrink-0 ${isActive ? '' : 'text-[color:var(--on-dark-body)]'}`} style={isActive ? { color: step.accent } : undefined}>
                    <Icon size={20} strokeWidth={1.8} aria-hidden={true} />
                  </span>
                  <span className={`whitespace-nowrap font-display text-[15px] font-medium tracking-tight lg:whitespace-normal ${isActive ? 'text-white' : 'text-[color:var(--on-dark-body)]'}`}>
                    {step.label}
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="ml-auto hidden h-1.5 w-1.5 rounded-full lg:block"
                      style={{ background: step.accent, boxShadow: `0 0 8px ${step.accent}` }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Demo card */}
          <div
            key={active.id}
            id="how-ava-panel"
            role="tabpanel"
            aria-labelledby={`how-ava-tab-${active.id}`}
            className="sv-slide-up overflow-hidden rounded-3xl border bg-[#101C33] shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
            style={{ borderColor: `${active.accent}40` }}
          >
            <div
              className="flex items-center justify-between gap-3 border-b px-5 py-4 sm:px-7 sm:py-5"
              style={{ borderColor: `${active.accent}25`, background: `linear-gradient(135deg, ${active.accent}10, rgba(255,255,255,0.02))` }}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-[5px]" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
                </div>
                <Waveform accent={active.accent} />
              </div>
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="sv-dot h-[7px] w-[7px] rounded-full bg-[#22C55E] shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                <span className="font-display text-[12px] font-medium uppercase tracking-[0.12em] text-[color:var(--on-dark-body)]">{active.demo.tag}</span>
              </div>
            </div>

            <div className="border-b border-white/5 px-5 pb-3 pt-5 sm:px-7">
              <p className="font-display text-[12px] font-medium uppercase tracking-[0.16em]" style={{ color: active.accent }}>
                {active.label}
              </p>
              <h3 className="t-h3 mt-1 text-white">{active.demo.title}</h3>
            </div>

            <ul className="flex flex-col gap-3.5 px-5 py-5 sm:px-7">
              {active.demo.lines.map((line, i) => {
                const isAva = line.from === 'ava';
                return (
                  <li key={i} className={`flex gap-2.5 ${isAva ? '' : 'flex-row-reverse'}`}>
                    <span
                      aria-hidden="true"
                      className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full font-display text-[13px] font-bold text-white ${isAva ? '' : 'bg-white/[0.12]'}`}
                      style={isAva ? { background: `linear-gradient(135deg, ${active.accent}, #0066FF)` } : undefined}
                    >
                      {isAva ? 'A' : 'C'}
                    </span>
                    <p
                      className={`max-w-[82%] border px-3.5 py-2.5 text-[15px] leading-relaxed text-[#DDE4F0] sm:max-w-[78%] ${
                        isAva ? 'rounded-[4px_14px_14px_14px]' : 'rounded-[14px_4px_14px_14px] border-white/10 bg-white/[0.07]'
                      }`}
                      style={isAva ? { borderColor: `${active.accent}30`, background: `linear-gradient(135deg, ${active.accent}18, rgba(255,255,255,0.04))` } : undefined}
                    >
                      <span className="sr-only">{isAva ? 'Ava: ' : 'Caller: '}</span>
                      {line.text}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {cta && <CTARow tone="dark" className="mt-10 flex justify-center lg:mt-12" />}
      </div>
    </Section>
  );
};

export default HowAvaWorks;
