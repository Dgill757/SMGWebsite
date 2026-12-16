import React from 'react';
import { PhoneCall, MessageSquareText, CalendarCheck, DatabaseZap, ClipboardCheck, Wrench, LineChart } from 'lucide-react';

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

const VOICE = [
  { icon: PhoneCall, title: 'Answers every call', body: '100% of calls answered in under a second. Day, night, weekends and storm surges. No voicemail, no hold music.' },
  { icon: MessageSquareText, title: 'Asks the right questions', body: 'Gets the address, the problem and how urgent it is, in your company\'s voice.' },
  { icon: CalendarCheck, title: 'Books the job', body: 'Puts the inspection or estimate on your calendar and texts the homeowner.' },
  { icon: DatabaseZap, title: 'Updates your CRM', body: 'Every call, note and appointment lands where your team already works.' },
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

      <div className="mt-14 rounded-2xl border border-white/12 bg-gradient-to-br from-summit-midnight-2 to-[#0E2142] p-6 sm:p-9">
        <h3 className="font-display text-2xl font-bold">What Voice AI does on your phones</h3>
        <p className="mt-2 max-w-[640px] text-white/75">
          Voice AI is the part of the system your callers hear. It is built to sound like a good office manager, not a menu.
        </p>
        <ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VOICE.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-summit-cyan/15 text-summit-cyan">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h4 className="mt-3 font-display text-base font-bold">{title}</h4>
              <p className="mt-1 text-[14.5px] leading-relaxed text-white/70">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default HowItWorks;
