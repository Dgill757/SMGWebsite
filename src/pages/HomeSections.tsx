import React from 'react';
import JourneyRail from '@/components/home/JourneyRail';
import SignalStory from '@/components/home/SignalStory';
import HowWeHelp from '@/components/home/HowWeHelp';
import HomeResults from '@/components/home/HomeResults';
import HomeIndustries from '@/components/home/HomeIndustries';
import GuidedJourney from '@/components/home/GuidedJourney';
import FAQSection from '@/components/FAQSection';

/**
 * The home page walks one path, the missed call revenue journey:
 * 1 hear Ava (hero orb, rendered by Index), 2 count the cost (calculator, right under the hero),
 * 3 see the fix (audit, build, optimize), 4 check the proof (Teo Roofing), then who it is built for, FAQ and the final CTA (App).
 * Dark rhythm throughout, one saturated blue band for the proof.
 */
const HomeSections: React.FC = () => (
  <>
    <JourneyRail />
    <SignalStory />
    <GuidedJourney
      tone="dark"
      calculatorAlias
      eyebrow="Step 2. Count the cost"
      title="What are your missed calls |costing you?"
      lede="Six quick questions. Watch your summit change as you answer, then see what we would fix first and what the missed calls cost you each year."
    />
    <HowWeHelp />
    <HomeResults />
    <HomeIndustries />
    <FAQSection />
  </>
);

export default HomeSections;
