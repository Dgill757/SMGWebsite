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
  <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-20 bg-summit-midnight py-14 text-white sm:py-16 lg:py-[84px]">
    <div className="mx-auto max-w-[1200px] px-5">
      <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-cyan">How it works</p>
      <h2 id="how-heading" className="mt-3 max-w-[720px] font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
        Audit. Build. Optimize.
      </h2>
      <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-white/75">
        Three steps. Most clients are onboarded and live within 48 to 72 hours, remotely. You do not need to learn new software.
      </p>

      <ol className="mt-10 grid gap-5 md:grid-cols-3">
        {STEPS.map(({ n, title, body, icon: Icon }) => (
          <li key={n} className="rounded-2xl border border-white/12 bg-summit-midnight-2 p-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-summit-cyan">Step {n}</span>
              <Icon size={22} className="text-white/70" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/75">{body}</p>
          </li>
        ))}
      </ol>

    </div>
  </section>
);

export default HowItWorks;
