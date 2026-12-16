import React from 'react';
import { Headset, Zap, MessagesSquare, FileCheck2, DatabaseBackup, Star, Plug, BarChart3 } from 'lucide-react';

const ITEMS = [
  { icon: Headset, title: 'AI voice receptionist', body: 'Answers every inbound call 24/7, qualifies the caller and books the appointment.' },
  { icon: Zap, title: 'Speed to lead', body: 'New leads get a fast text and call-back, before they call the next roofer.' },
  { icon: MessagesSquare, title: 'Text and email follow-up', body: 'Leads who are not ready yet get steady, plain follow-up until they are.' },
  { icon: FileCheck2, title: 'Estimate rescue', body: 'Unsold estimates get chased automatically, so a quote does not just sit there.' },
  { icon: DatabaseBackup, title: 'Database reactivation', body: 'We wake up old leads and past customers already sitting in your CRM.' },
  { icon: Star, title: 'Review requests', body: 'Happy customers are asked for a Google review right after the job.' },
  { icon: Plug, title: 'CRM and calendar setup', body: 'Everything connects to the CRM and calendar you already use, or we set one up.' },
  { icon: BarChart3, title: 'A simple scorecard', body: 'A plain report of calls answered, jobs booked and where leaks remain.' },
];

const WhatWeBuild: React.FC = () => (
  <section id="what-we-build" aria-labelledby="build-heading" className="scroll-mt-20 bg-summit-platinum py-20 text-summit-ink sm:py-24">
    <div className="mx-auto max-w-[1200px] px-5">
      <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-blue">What we build</p>
      <h2 id="build-heading" className="mt-3 max-w-[760px] font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
        One system from the first ring to the finished job.
      </h2>
      <p className="mt-4 max-w-[660px] text-lg leading-relaxed text-summit-slate">
        What goes live for you is defined in a written Order Form. Anything not listed is not included.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, body }) => (
          <li key={title} className="rounded-xl border border-summit-line bg-white p-5 transition-shadow hover:shadow-[0_10px_30px_rgba(11,20,38,0.08)]">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-summit-blue/10 text-summit-blue">
              <Icon size={20} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-base font-bold text-summit-ink">{title}</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-summit-slate">{body}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default WhatWeBuild;
