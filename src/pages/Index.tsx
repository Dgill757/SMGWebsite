import React, { Suspense, lazy } from 'react';
import { FAQS } from '@/components/FAQSection';
import HeroSection from '@/components/HeroSection';
import { SEO, getFAQSchema } from '@/lib/seo';

// Everything below the hero is its own chunk so the first paint stays light.
const HomeSections = lazy(() => import('./HomeSections'));

const Index = () => {
  return (
    <>
      <SEO canonical="/" schema={[getFAQSchema(FAQS)]} />
      <main id="main">
        <HeroSection />
        <Suspense fallback={<div style={{ minHeight: '100vh', background: '#0B1426' }} aria-hidden="true" />}>
          <HomeSections />
        </Suspense>
      </main>
    </>
  );
};

export default Index;
