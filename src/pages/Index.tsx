import React, { Suspense, lazy, useEffect } from 'react';
import { FAQS } from '@/components/FAQSection';
import { useLocation } from 'react-router-dom';
import HeroSection from '@/components/HeroSection';
import HomeAlertBar from '@/components/home/HomeAlertBar';
import { SEO, getFAQSchema } from '@/lib/seo';

// Everything below the hero is its own chunk so the first paint stays light.
const HomeSections = lazy(() => import('./HomeSections'));

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }
    // The sections load lazily, so keep looking for the anchor for a few seconds.
    let tries = 0;
    const t = window.setInterval(() => {
      const el = document.getElementById(location.hash.slice(1));
      tries += 1;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.clearInterval(t);
      } else if (tries > 20) {
        window.clearInterval(t);
      }
    }, 250);
    return () => window.clearInterval(t);
  }, [location.pathname, location.hash]);

  return (
    <>
      <SEO canonical="/" schema={[getFAQSchema(FAQS)]} />
      <main id="main">
        <HeroSection />
        <HomeAlertBar />
        <Suspense fallback={<div style={{ minHeight: '100vh' }} aria-hidden="true" />}>
          <HomeSections />
        </Suspense>
      </main>
    </>
  );
};

export default Index;
