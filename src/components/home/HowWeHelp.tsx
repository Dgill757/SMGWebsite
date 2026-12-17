import React from 'react';
import { ClipboardCheck, Wrench, LineChart } from 'lucide-react';
import { Section, SectionHeader } from '@/components/layout/Section';
import TechBackdrop from '@/components/fx/TechBackdrop';

/**
 * Home "how it works" band. Not pinned, no scene: three solid cards in a row.
 * Wording comes from the existing HowItWorks data and the old ScrollStory beats, so nothing here is new.
 */
const STEPS = [
  {
    n: '01',
    title: 'Audit',
    icon: ClipboardCheck,
    body: 'We look at how calls, leads and estimates move through your company today, find where each one drops out and show you what it costs.',
  },
  {
    n: '02',
    title: 'Build',
    icon: Wrench,
    body: 'We build the fix inside the tools you already use. Phones, texting, follow-up, CRM and calendar, wired as one system.',
  },
  {
    n: '03',
    title: 'Optimize',
    icon: LineChart,
    body: 'We watch the numbers, tune what is slow and keep the leaks closed as your volume grows. You stay on the roof.',
  },
] as const;

const HowWeHelp: React.FC = () => (
  <Section tone="dark" id="how-we-help" labelledBy="how-we-help-heading" className="border-t border-white/[0.06]" backdrop={<TechBackdrop variant="tracers" intensity="low" />}>
    <SectionHeader
      tone="dark"
      eyebrow="Step 3. See the fix"
      id="how-we-help-heading"
      title="Audit. Build. Optimize."
      lede="You run the crew. We find where the jobs slip away, fix it, and keep it fixed. Most clients go live in 48 to 72 hours, remotely, with no site visit."
    />
    <ol className="mt-[var(--header-gap)] grid gap-4 md:grid-cols-3 md:gap-5">
      {STEPS.map(({ n, title, body, icon: Icon }) => (
        <li key={n} className="card-dark flex flex-col p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="t-eyebrow text-summit-cyan">{n}</span>
            <Icon size={22} className="text-white/60" aria-hidden="true" />
          </div>
          <h3 className="t-h3 mt-6 text-white">{title}</h3>
          <p className="t-body mt-2 text-[#C2CCDD]">{body}</p>
        </li>
      ))}
    </ol>
  </Section>
);

export default HowWeHelp;
