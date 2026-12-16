
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useEffect, Suspense, lazy } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";

// Secondary routes are code-split so their JS (including IndustryPage's large
// per-industry data set) never ships in the bundle a homepage visitor loads.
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

// ScrollToTop component to ensure proper scrolling behavior
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // If there's no hash, scroll to the top
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      // If there's a hash, try to scroll to the element
      setTimeout(() => {
        const element = document.getElementById(hash.slice(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else if (pathname === '/') {
          // If on homepage and element not found, remove the hash
          navigate('/', { replace: true });
          window.scrollTo(0, 0);
        }
      }, 100);
    }
  }, [pathname, hash, navigate]);

  return null;
};

const HomeFinalCTA = () => {
  const { pathname } = useLocation();

  if (pathname !== "/") {
    return null;
  }

  return <FinalCTA />;
};

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-summit-midnight"
            >
              Skip to content
            </a>
            <ScrollToTop />
            <Navbar />
            <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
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
            <HomeFinalCTA />
            <Footer />
            <div className="h-[72px] sm:hidden" aria-hidden="true" />
            <StickyMobileBar />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
