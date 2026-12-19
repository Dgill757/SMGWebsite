import React, { useEffect } from 'react';
import { Section, CTARow } from '@/components/layout/Section';
import { AvaComparison } from '@/components/AvaComparison';

/**
 * The before and after comparison. The headline numbers ($240M+, $84M+, 21,000+, 42+, 100%, 4 years)
 * now live once, at the top of the page, so this band only keeps what is not a repeat.
 * Old links to #ava-comparison and #comparison still land here. Old links to #results-at-a-glance
 * and #cumulative-track-record land on the numbers section at the top (see ResultsPage).
 */
export const MoreProof: React.FC = () => {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id === 'comparison' || id === 'ava-comparison') {
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 30);
    }
  }, []);

  return (
    <Section id="more-results" tone="dark" labelledBy="more-results-heading" className="!bg-[#101C33] border-t border-white/[0.06]">
      <h2 id="more-results-heading" className="sr-only">
        Before and after Ava
      </h2>
      <div id="comparison">
        <AvaComparison embedded />
      </div>
      <CTARow tone="dark" className="mt-10 flex justify-center lg:mt-12" />
    </Section>
  );
};

export default MoreProof;
