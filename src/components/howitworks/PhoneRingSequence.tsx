import React from 'react';
import { PhoneCall, Mic, MessageSquareText, CalendarCheck, MessageCircle, DatabaseZap } from 'lucide-react';
import { Section, SectionHeader } from '@/components/layout/Section';
import '@/components/layout/motion.css';

const STEPS = [
  {
    icon: PhoneCall,
    when: 'Your phone rings',
    title: 'It is after hours, or you are on a roof, or you are on another call.',
    body: 'A homeowner needs help and is already dialing the next company on the list. Today that call goes to voicemail. Here, it goes to your number and your system.',
  },
  {
    icon: Mic,
    when: 'It is answered',
    title: 'In under a second, in your company\'s voice.',
    body: '100% of calls answered. Day, night, weekends and storm surges. No voicemail, no hold music, no menu. It is built to sound like a good office manager.',
  },
  {
    icon: MessageSquareText,
    when: 'It qualifies',
    title: 'It asks what you would ask.',
    body: 'The address, the problem and how urgent it is. It knows the difference between a leak tonight and a quote for next spring.',
  },
  {
    icon: CalendarCheck,
    when: 'It books',
    title: 'The inspection or estimate lands on your calendar.',
    body: 'A real slot, on your real calendar, with the details your crew needs to show up prepared.',
  },
  {
    icon: MessageCircle,
    when: 'They get a text',
    title: 'The homeowner gets a confirmation text.',
    body: 'Time, address and who is coming, plus a reminder before the visit. No one is left wondering if the call worked.',
  },
  {
    icon: DatabaseZap,
    when: 'Your CRM updates',
    title: 'Every call, note and appointment lands where your team works.',
    body: 'When you come down off the roof, the whole conversation is already waiting for you. Nothing to type in, nothing to remember.',
  },
];

/**
 * One call, start to finish. Replaces the four generic "what voice AI does" cards with the sequence a caller actually experiences.
 * Pure CSS: the ring pulse on step one stops for reduced motion (see motion.css).
 */
const PhoneRingSequence: React.FC = () => (
  <Section id="phone-rings" tone="dark" className="!bg-[#070D1A] border-t border-white/[0.06]" labelledBy="phone-rings-heading">
    <SectionHeader
      tone="dark"
      eyebrow="One call, start to finish"
      id="phone-rings-heading"
      title="What happens |when my phone rings?"
      lede="Voice AI is the part of the system your callers hear. It is built to sound like a good office manager, not a menu. Here is a single call, step by step."
    />
    <ol className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
      {STEPS.map(({ icon: Icon, when, title, body }, i) => (
        <li key={when} className="relative flex flex-col rounded-2xl border border-white/[0.08] bg-[#101C33] p-6">
          <div className="flex items-center justify-between">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-summit-cyan/20 bg-summit-cyan/10 text-summit-cyan">
              {i === 0 && <span aria-hidden="true" className="sv-ring absolute inset-0 rounded-xl border-2 border-summit-cyan/40" />}
              <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="font-mono text-[12px] uppercase tracking-[0.14em] tabular-nums text-[color:var(--on-dark-muted)]">Step {i + 1}</span>
          </div>
          <p className="mt-4 font-display text-[13px] font-medium uppercase tracking-[0.12em] text-summit-cyan">{when}</p>
          <h3 className="t-h3 mt-1 text-white">{title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[color:var(--on-dark-body)]">{body}</p>
        </li>
      ))}
    </ol>
  </Section>
);

export default PhoneRingSequence;
