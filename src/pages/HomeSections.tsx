import React from 'react';
import { IntegrationMarquee } from '@/components/IntegrationMarquee';
import { AvaComparison } from '@/components/AvaComparison';
import ScrollStory from '@/components/home/ScrollStory';
import { AnimatedStats } from '@/components/AnimatedStats';
import { TrackRecord } from '@/components/TrackRecord';
import ProofSection from '@/components/home/ProofSection';
import Widget from '@/components/Widget';
import RevenueSection from '@/components/RevenueSection';
import HowItWorks from '@/components/HowItWorks';
import UseCases from '@/components/UseCases';
import HowAvaWorks from '@/components/HowAvaWorks';
import DemoCallsSection from '@/components/DemoCallsSection';
import { RoofingTestimonials } from '@/components/RoofingTestimonials';
import TestimonialsSection from '@/components/TestimonialsSection';
import WhatWeBuild from '@/components/home/WhatWeBuild';
import MissedCallCalculator from '@/components/ROICalculator';
import { SocialProofBar } from '@/components/SocialProofBar';
import HearItLive from '@/components/home/HearItLive';
import FAQSection from '@/components/FAQSection';

/**
 * Everything below the hero, loaded as its own chunk. Every section of the original site is here, re-skinned to the
 * Midnight / Blue / Cyan / Platinum system. Light and dark bands alternate so
 * the page has rhythm and text always sits on a background it can be read on.
 */
const Light: React.FC<{ children: React.ReactNode; tone?: 'platinum' | 'white'; id?: string }> = ({
  children,
  tone = 'platinum',
  id,
}) => (
  <div id={id} className={`${tone === 'white' ? 'bg-white' : 'bg-summit-platinum'} text-summit-ink`}>
    {children}
  </div>
);

const Dark: React.FC<{ children: React.ReactNode; id?: string }> = ({ children, id }) => (
  <div id={id} className="bg-summit-midnight text-white">
    {children}
  </div>
);

const HomeSections: React.FC = () => (
  <>
    <Light tone="white">
      <IntegrationMarquee />
    </Light>
    <Light>
      <AvaComparison />
    </Light>
    <ScrollStory />
    <Light tone="white">
      <AnimatedStats />
    </Light>
    <Dark>
      <TrackRecord />
    </Dark>
    <ProofSection />
    <Widget />
    <Light tone="white" id="features-wrap">
      <RevenueSection />
    </Light>
    <HowItWorks />
    <Light id="use-cases-wrap">
      <UseCases />
    </Light>
    <Dark>
      <HowAvaWorks />
    </Dark>
    <Light tone="white">
      <DemoCallsSection />
    </Light>
    <Light>
      <RoofingTestimonials />
    </Light>
    <Light tone="white">
      <TestimonialsSection />
    </Light>
    <WhatWeBuild />
    <Light>
      <MissedCallCalculator />
    </Light>
    <Light tone="white">
      <SocialProofBar />
    </Light>
    <HearItLive />
    <FAQSection />
  </>
);

export default HomeSections;
