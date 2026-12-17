import React from 'react';
import { SEO, getBreadcrumbSchema } from '@/lib/seo';
import PageHero from '@/components/layout/PageHero';
import HomeResults from '@/components/home/HomeResults';
import GuidedJourney from '@/components/home/GuidedJourney';
import { CalculatorSection } from '@/components/ROICalculator';

const CalculatorPage: React.FC = () => (
  <>
    <SEO
      title="Free Missed Call Calculator for Contractors | Summit Voice AI"
      description="How much are your missed calls costing you? Enter your calls per day, your average job and your close rate, then watch the numbers move the mountain."
      canonical="/calculator"
      schema={[getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Missed call calculator', path: '/calculator' }])]}
    />
    <main id="main">
      <PageHero
        eyebrow="Free calculator"
        title="Your numbers. Your mountain."
        lede="Four quick steps with your own call volume and job value. No email needed. Watch the leaks open, then watch the summit climb."
      />
      <GuidedJourney tone="platinum" id="journey" eyebrow="Start here" title="Answer six questions, then fine tune." lede="Tap through six questions and we pre-fill the calculator below with your answers. Skip ahead any time." />
      <CalculatorSection tone="white" />
      <HomeResults />
    </main>
  </>
);

export default CalculatorPage;
