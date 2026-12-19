import React from 'react';
import { PROOF } from '@/data/company';

const STATS = [
  { value: PROOF.companies, label: 'roofing and service companies we have worked with' },
  { value: PROOF.revenueRecovered, label: 'in client revenue recovered annually' },
  { value: PROOF.unanswered, label: PROOF.unansweredLabel },
  { value: PROOF.averageJob, label: 'average roof replacement, per call you miss' },
];

const NumbersSection: React.FC = () => (
  <section id="numbers" aria-labelledby="numbers-heading" className="scroll-mt-20 bg-white py-20 text-summit-ink sm:py-24">
    <div className="mx-auto max-w-[1200px] px-5">
      <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-blue">The numbers</p>
      <h2 id="numbers-heading" className="mt-3 max-w-[720px] font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
        Experience you can lean on.
      </h2>

      <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col rounded-2xl border border-summit-line bg-summit-platinum p-6">
            <dd className="order-1 font-display text-4xl font-extrabold tracking-tight text-summit-blue sm:text-[42px]">{s.value}</dd>
            <dt className="order-2 mt-2 text-[15px] leading-snug text-summit-ink">{s.label}</dt>
          </div>
        ))}
      </dl>

      <p className="mt-6 max-w-[760px] text-sm leading-relaxed text-summit-slate">
        {PROOF.basis} The 48% figure is from Invoca's 2026 home services benchmark report. $9,500 is Angi's 2026 national average roof replacement, rounded. Your results depend on your
        call volume, your offer and how quickly your team follows up.
      </p>
    </div>
  </section>
);

export default NumbersSection;
