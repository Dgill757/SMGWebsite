import React, { useEffect, useState } from 'react';
import { SEO, getBreadcrumbSchema } from '@/lib/seo';
import PageHero from '@/components/layout/PageHero';
import HomeResults from '@/components/home/HomeResults';
import GuidedJourney from '@/components/home/GuidedJourney';
import { CalculatorSection } from '@/components/ROICalculator';

const CalculatorPage: React.FC = () => {
  // The calculator reads the journey answers when it mounts. When the journey finishes (it fires 'svai:journey'), remount it so it picks them up.
  const [calcKey, setCalcKey] = useState(0);
  useEffect(() => {
    const bump = () => setCalcKey((k) => k + 1);
    window.addEventListener('svai:journey-done', bump);
    return () => window.removeEventListener('svai:journey-done', bump);
  }, []);
  return (
  <>
    <SEO
      title="Free Missed Call Calculator for Contractors | Summit Voice AI"
      description="How much are your missed calls costing you? Enter your calls per day, your average job and your close rate, then watch the numbers move the mountain."
      canonical="/calculator"
      schema={[getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Missed call calculator', path: '/calculator' }])]}
    />
    <main id="main" className="[&_#journey]:!pb-10 [&_#journey]:!pt-12 [&_#roi-calculator]:!pt-12 lg:[&_#journey]:!pt-14 lg:[&_#roi-calculator]:!pt-14">
      <PageHero
        eyebrow="Free calculator"
        title="Your numbers. Your mountain."
        lede="Your call volume, your job value, no email needed. Watch the leaks open, then watch the summit climb."
      />
      <GuidedJourney tone="platinum" id="journey" eyebrow="Start here" title="Six questions, then fine tune." lede="Tap through and the calculator below fills in for you. Or skip straight to it." />
      <CalculatorSection key={calcKey} tone="white" />
      <HomeResults />
    </main>
  </>
  );
};

export default CalculatorPage;
