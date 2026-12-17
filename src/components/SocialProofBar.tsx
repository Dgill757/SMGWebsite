import React from 'react';

const stats = [
  { value: '$84M+', label: 'Client Revenue Recovered' },
  { value: '42+', label: 'Active Roofing & Service Companies' },
  { value: '582', label: 'Appointments Booked - 1 Client, 1 Year' },
  { value: '100%', label: 'Call Answer Rate, 24/7/365' },
];

/** A thin proof strip. Static numbers, always visible. */
export function SocialProofBar() {
  return (
    <div className="border-y border-summit-blue/20 bg-summit-blue/[0.04]">
      <dl className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-6 px-5 py-8 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col">
            <dt className="order-2 mt-1 text-[13px] font-medium leading-snug tracking-wide text-summit-slate">{stat.label}</dt>
            <dd className="font-display text-[28px] font-extrabold leading-none tracking-tight tabular-nums text-summit-blue sm:text-[32px]">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
