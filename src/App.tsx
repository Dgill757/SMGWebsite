
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import React, { useEffect, Suspense, lazy } from "react";
import ScrollManager from "./components/ScrollManager";
import { pages, loaderFor } from "./routeChunks";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";

// Secondary routes are code-split so their JS (including IndustryPage's large
// per-industry data set) never ships in the bundle a homepage visitor loads.
// The toast store is only used by one page, so its UI is not part of the first load.
const Toaster = lazy(() => import("@/components/ui/toaster").then((m) => ({ default: m.Toaster })));
// Route pages are code-split in routeChunks.tsx: one loader each, shared by the router, the link prefetch below
// and the first-paint preload in main.tsx, so a page is only ever fetched once.
const Industries = pages.industries;
const IndustryPage = pages.industry;
const ServicePage = pages.service;
const Articles = pages.articles;
const ArticleDetail = pages.article;
const HowItWorksPage = pages.how;
const ResultsPage = pages.results;
const VoiceDemosPage = pages.demos;
const WhatWeBuildPage = pages.build;
const CalculatorPage = pages.calculator;
const TermsOfService = pages.terms;
const PrivacyPolicy = pages.privacy;
const CookiePolicy = pages.cookies;
const GDPRCompliance = pages.gdpr;

/**
 * Starts fetching a page the moment a finger or pointer goes down on its link (or the pointer rests on it), so the
 * page is usually ready by the time the click lands. Nothing is fetched on Save-Data connections.
 */
const RoutePrefetch = () => {
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    const warm = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='/']") as HTMLAnchorElement | null;
      if (!a) return;
      loaderFor(a.pathname)?.().catch(() => { /* the click itself will surface a real failure */ });
    };
    document.addEventListener("pointerdown", warm, { passive: true });
    document.addEventListener("pointerover", warm, { passive: true });
    document.addEventListener("focusin", warm);
    return () => {
      document.removeEventListener("pointerdown", warm);
      document.removeEventListener("pointerover", warm);
      document.removeEventListener("focusin", warm);
    };
  }, []);
  return null;
};

/**
 * Shown only while a page's code is still on its way (a link whose page was not preloaded in time, on a slow
 * connection). It holds the height so the footer does not jump into view, and a thin bar at the top of the
 * screen appears after 150 ms so the tap visibly registered.
 */
const RouteFallback = () => (
  <div style={{ minHeight: '220vh' }}>
    <div className="route-progress" data-on="" aria-hidden="true" />
  </div>
);

import Footer from "./components/Footer";
import { FinalCTA } from "./components/FinalCTA";
import StickyMobileBar from "./components/StickyMobileBar";

/**
 * Catches a failed lazy chunk (usually a visitor holding an old tab after a deploy).
 * Reloads once, guarded by sessionStorage so it can never loop, then shows a friendly retry.
 */
class RouteErrorBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    const msg = String(error && (error.message || error));
    const chunkFailure = /Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(msg);
    try {
      if (chunkFailure && !sessionStorage.getItem('svai.reloaded')) {
        sessionStorage.setItem('svai.reloaded', '1');
        window.location.reload();
      }
    } catch {
      /* storage blocked: fall through to the retry screen */
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main id="main" className="flex min-h-[60vh] items-center justify-center bg-summit-platinum px-6 py-24 text-center">
        <div className="max-w-md">
          <h1 className="font-display text-3xl font-extrabold text-summit-ink">That page did not load</h1>
          <p className="mt-3 text-summit-slate">Your connection may have dropped, or the site was just updated. Try again, or call us and we will help right now.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => {
                try { sessionStorage.removeItem('svai.reloaded'); } catch { /* ignore */ }
                window.location.reload();
              }}
              className="rounded-xl bg-summit-blue px-6 py-3 font-display font-bold text-white"
            >
              Try again
            </button>
            <a href="tel:+12404740668" className="rounded-xl border-2 border-summit-blue px-6 py-[10px] font-display font-bold text-summit-blue">
              Call (240) 474-0668
            </a>
          </div>
        </div>
      </main>
    );
  }
}

const HomeFinalCTA = () => {
  const { pathname } = useLocation();

  if (pathname !== "/") {
    return null;
  }

  return <FinalCTA />;
};

const App = () => {
  return (
    <>
        {/* v7_startTransition is left off on purpose: with it, Safari took over a second to act on a tap in some
            states (measured 2026-12-18). Navigation commits at once; pages are preloaded so the fallback is rare. */}
        <BrowserRouter future={{ v7_relativeSplatPath: true }}>
          <div className="min-h-screen overflow-x-clip bg-background text-foreground">
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-summit-midnight"
            >
              Skip to content
            </a>
            <ScrollManager />
            <RoutePrefetch />
            <Navbar />
            <RouteErrorBoundary>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/how-it-works" element={<HowItWorksPage />} />
                <Route path="/results" element={<ResultsPage />} />
                <Route path="/voice-demos" element={<VoiceDemosPage />} />
                <Route path="/what-we-build" element={<WhatWeBuildPage />} />
                <Route path="/calculator" element={<CalculatorPage />} />
                <Route path="/industries" element={<Industries />} />
                <Route path="/industries/:industrySlug" element={<IndustryPage />} />
                <Route path="/services/:slug" element={<ServicePage />} />
                <Route path="/articles" element={<Articles />} />
                <Route path="/articles/:slug" element={<ArticleDetail />} />
                <Route path="/terms-of-service" element={<TermsOfService />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/cookie-policy" element={<CookiePolicy />} />
                <Route path="/gdpr-compliance" element={<GDPRCompliance />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            </RouteErrorBoundary>
            <HomeFinalCTA />
            <Footer />
            <div className="h-[72px] sm:hidden" aria-hidden="true" />
            <StickyMobileBar />
          </div>
        </BrowserRouter>
        <Suspense fallback={null}>
          <Toaster />
        </Suspense>
    </>
  );
};

export default App;
