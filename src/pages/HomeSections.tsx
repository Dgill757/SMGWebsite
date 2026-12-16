import React from 'react';
import ScrollStory from '@/components/home/ScrollStory';
import HearItLive from '@/components/home/HearItLive';
import HomeResults from '@/components/home/HomeResults';
import HomeIndustries from '@/components/home/HomeIndustries';
import { CalculatorSection } from '@/components/ROICalculator';
import FAQSection from '@/components/FAQSection';

/**
 * The home page is one short conversion path, eight bands:
 * hero (dark), hear it live, the summit story (dark), calculator, results (dark),
 * industries, FAQ, final CTA (dark, rendered by App). Everything else lives on its own page.
 */
const HomeSections: React.FC = () => (
  <>
    <HearItLive tone="white" />
    <ScrollStory />
    <CalculatorSection tone="platinum" />
    <HomeResults />
    <HomeIndustries />
    <FAQSection />
  </>
);

export default HomeSections;
