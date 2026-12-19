import React from 'react';
import { ClipboardCheck, Wrench, LineChart } from 'lucide-react';

const STEPS = [
  {
    n: '1',
    title: 'Audit',
    icon: ClipboardCheck,
    body: 'We look at how calls, leads and estimates move through your company today. We find where each one drops out and what it costs you.',
  },
  {
    n: '2',
    title: 'Build',
    icon: Wrench,
    body: 'We build the fix inside the tools you already use. Phones, texting, follow-up, CRM and calendar, wired as one system.',
  },
  {
    n: '3',
    title: 'Optimize',
    icon: LineChart,
    body: 'We watch what happens, tune what is not working, and keep the leaks closed as your volume grows.',
  },
];

const HowItWorks: React.FC = () => (
  <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-20 border-t border-white/[0.06] bg-[#070D1A] py-[var(--section-y)] text-white">
    <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
      <p className="t-eyebrow text-[color:var(--on-dark-muted)]">How it works</p>
      <h2 id="how-heading" className="t-h2 mt-3 text-white">
        Audit. Build. <span className="t-dim">Optimize.</span>
      </h2>
      <p className="t-lede mt-4 text-[color:var(--on-dark-body)]">
        Three steps. Most clients are onboarded and live within 48 to 72 hours, remotely. You do not need to learn new software.
      </p>

      <ol className="mt-10 grid gap-5 md:grid-cols-3">
        {STEPS.map(({ n, title, body, icon: Icon }) => (
          <li key={n} className="rounded-2xl border border-white/[0.08] bg-[#101C33] p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] text-summit-cyan">Step {n}</span>
              <Icon size={22} className="text-[color:var(--on-dark-muted)]" aria-hidden="true" />
            </div>
            <h3 className="t-h3 mt-4 text-white">{title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[color:var(--on-dark-body)]">{body}</p>
          </li>
        ))}
      </ol>

    </div>
  </section>
);

export default HowItWorks;
