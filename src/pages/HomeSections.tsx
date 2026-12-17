import React from 'react';
import ScrollStory from '@/components/home/ScrollStory';
import HearItLive from '@/components/home/HearItLive';
import HomeResults from '@/components/home/HomeResults';
import HomeIndustries from '@/components/home/HomeIndustries';
import GuidedJourney from '@/components/home/GuidedJourney';
import FAQSection from '@/components/FAQSection';

/**
 * The home page is one short conversion path, eight bands:
 * hero (dark), hear it live, the guided journey (questions, calculator math), the summit story (dark), results (dark),
 * industries, FAQ, final CTA (dark, rendered by App). Everything else lives on its own page.
 */
const HomeSections: React.FC = () => (
  <>
    <HearItLive tone="white" />
    <GuidedJourney tone="platinum" calculatorAlias />
    <ScrollStory />
    <HomeResults />
    <HomeIndustries />
    <FAQSection />
  </>
);

export default HomeSections;
