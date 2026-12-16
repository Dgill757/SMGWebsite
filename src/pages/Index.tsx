import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '@/components/HeroSection';
import ProblemMath from '@/components/home/ProblemMath';
import HowItWorks from '@/components/HowItWorks';
import WhatWeBuild from '@/components/home/WhatWeBuild';
import HearItLive from '@/components/home/HearItLive';
import ScrollStory from '@/components/home/ScrollStory';
import ProofSection from '@/components/home/ProofSection';
import FAQSection, { FAQS } from '@/components/FAQSection';
import { SEO, getFAQSchema } from '@/lib/seo';

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }
    const t = window.setTimeout(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash]);

  return (
    <>
      <SEO canonical="/" schema={[getFAQSchema(FAQS)]} />
      <main id="main">
        <HeroSection />
        <ProblemMath />
        <ScrollStory />
        <ProofSection />
        <HowItWorks />
        <WhatWeBuild />
        <HearItLive />
        <FAQSection />
      </main>
    </>
  );
};

export default Index;
