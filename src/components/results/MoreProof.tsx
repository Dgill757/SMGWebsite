import React, { useCallback, useEffect, useState } from 'react';
import { Section, CTARow } from '@/components/layout/Section';
import { AnimatedStats } from '@/components/AnimatedStats';
import { TrackRecord } from '@/components/TrackRecord';
import { AvaComparison } from '@/components/AvaComparison';

type TabKey = 'glance' | 'record' | 'compare';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'glance', label: 'Results at a glance' },
  { key: 'record', label: 'Cumulative record' },
  { key: 'compare', label: 'Before and after Ava' },
];

/**
 * Three secondary proof blocks share one band so /results is not a mile long.
 * Every panel stays in the DOM (inactive ones are only `hidden`), so nothing is removed,
 * and links to #results-at-a-glance, #cumulative-track-record, #ava-comparison or #comparison
 * open the right tab and scroll to it.
 */
export const MoreProof: React.FC = () => {
  const [active, setActive] = useState<TabKey>('glance');

  const openFromHash = useCallback(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    const key = el?.closest<HTMLElement>('[data-proof-tab]')?.dataset.proofTab as TabKey | undefined;
    if (!el || !key) return;
    setActive(key);
    // Wait for the panel to un-hide before measuring.
    window.setTimeout(() => el.scrollIntoView({ block: 'start' }), 30);
  }, []);

  useEffect(() => {
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [openFromHash]);

  return (
    <Section id="more-results" tone="white" labelledBy="more-results-heading">
      <h2 id="more-results-heading" className="sr-only">
        More proof
      </h2>
      <div
        role="tablist"
        aria-label="More proof"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-6 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-6 lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {TABS.map((t) => {
          const on = t.key === active;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              id={`proof-tab-${t.key}`}
              aria-selected={on}
              aria-controls={`proof-panel-${t.key}`}
              onClick={() => setActive(t.key)}
              className={`inline-flex shrink-0 items-center rounded-full border px-5 py-2.5 font-display text-[14px] font-bold transition-[background-color,border-color,color] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue ${
                on ? 'border-summit-blue bg-summit-blue/10 text-summit-blue' : 'border-summit-line bg-white text-summit-ink/85 hover:border-summit-blue/50'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 lg:mt-10">
        <div role="tabpanel" id="proof-panel-glance" data-proof-tab="glance" aria-labelledby="proof-tab-glance" hidden={active !== 'glance'}>
          <AnimatedStats embedded />
        </div>
        <div role="tabpanel" id="proof-panel-record" data-proof-tab="record" aria-labelledby="proof-tab-record" hidden={active !== 'record'}>
          <TrackRecord embedded />
        </div>
        <div role="tabpanel" id="comparison" data-proof-tab="compare" aria-labelledby="proof-tab-compare" hidden={active !== 'compare'}>
          <AvaComparison embedded />
        </div>
      </div>

      <CTARow className="mt-10 flex justify-center lg:mt-12" />
    </Section>
  );
};

export default MoreProof;
