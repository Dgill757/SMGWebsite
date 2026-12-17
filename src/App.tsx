
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import React, { useEffect, Suspense, lazy } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";

// Secondary routes are code-split so their JS (including IndustryPage's large
// per-industry data set) never ships in the bundle a homepage visitor loads.
// The toast store is only used by one page, so its UI is not part of the first load.
const Toaster = lazy(() => import("@/components/ui/toaster").then((m) => ({ default: m.Toaster })));
const Industries = lazy(() => import("./pages/Industries"));
const IndustryPage = lazy(() => import("./pages/IndustryPage"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const Articles = lazy(() => import("./pages/Articles"));
const ArticleDetail = lazy(() => import("./pages/ArticleDetail"));
const HowItWorksPage = lazy(() => import("./pages/HowItWorksPage"));
const ResultsPage = lazy(() => import("./pages/ResultsPage"));
const VoiceDemosPage = lazy(() => import("./pages/VoiceDemosPage"));
const WhatWeBuildPage = lazy(() => import("./pages/WhatWeBuildPage"));
const CalculatorPage = lazy(() => import("./pages/CalculatorPage"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const GDPRCompliance = lazy(() => import("./pages/GDPRCompliance"));
import Footer from "./components/Footer";
import { FinalCTA } from "./components/FinalCTA";
import StickyMobileBar from "./components/StickyMobileBar";

// Scrolls to the top on route changes. Hash links on the home page are owned by the poller in pages/Index.tsx
// (its sections load lazily, so the anchor may not exist yet). The hash is never stripped.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    if (pathname === '/') return;
    // Other pages render quickly: look for the anchor for a couple of seconds (lazy routes).
    let tries = 0;
    const t = window.setInterval(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      tries += 1;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.clearInterval(t);
      } else if (tries > 12) {
        window.clearInterval(t);
      }
    }, 150);
    return () => window.clearInterval(t);
  }, [pathname, hash]);

  return null;
};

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
        <BrowserRouter>
          <div className="min-h-screen overflow-x-clip bg-background text-foreground">
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-summit-midnight"
            >
              Skip to content
            </a>
            <ScrollToTop />
            <Navbar />
            <RouteErrorBoundary>
            <Suspense fallback={<div style={{ minHeight: '220vh' }} />}>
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
