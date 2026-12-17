import React from 'react';
import HowWeHelp from '@/components/home/HowWeHelp';
import HomeResults from '@/components/home/HomeResults';
import HomeIndustries from '@/components/home/HomeIndustries';
import GuidedJourney from '@/components/home/GuidedJourney';
import FAQSection from '@/components/FAQSection';

/**
 * The home page is one short conversion path. The page is dark, with one light band and one saturated blue band:
 * hero (dark, rendered by Index), how we help (midnight), guided journey and calculator (the only light band),
 * results (blue), industries (navy), FAQ (midnight), final CTA (abyss, rendered by App).
 */
const HomeSections: React.FC = () => (
  <>
    <HowWeHelp />
    <GuidedJourney tone="platinum" calculatorAlias />
    <HomeResults />
    <HomeIndustries />
    <FAQSection />
  </>
);

export default HomeSections;
