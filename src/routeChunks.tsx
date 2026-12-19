import React, { lazy } from "react";
import { loadIndustry } from "./data/industries";
import { loadArticles } from "./data/articleLoader";

type PageModule = { default: React.ComponentType };

/**
 * A code-split page that can be fetched ahead of time.
 *
 * `React.lazy` alone always suspends on its first render, even when the code is already in memory, which
 * flashes the blank fallback. Here `load()` remembers the component once it has arrived, so a page that was
 * preloaded (before first paint, or while a finger was going down on its link) renders straight away.
 */
function lazyRoute(loader: () => Promise<PageModule>) {
  let Ready: React.ComponentType | null = null;
  let pending: Promise<PageModule> | null = null;
  const load = () => {
    pending ??= loader().then(
      (m) => {
        Ready = m.default;
        return m;
      },
      (err) => {
        pending = null; // let a later click try again
        throw err;
      },
    );
    return pending;
  };
  const Lazy = lazy(load);
  // <Lazy> only ever renders while it is still suspended: by the time its code resolves, Ready is set.
  const Page = () => (Ready ? <Ready /> : <Lazy />);
  return Object.assign(Page, { load });
}

export const pages = {
  industries: lazyRoute(() => import("./pages/Industries")),
  industry: lazyRoute(() => import("./pages/IndustryPage")),
  service: lazyRoute(() => import("./pages/ServicePage")),
  articles: lazyRoute(() => import("./pages/Articles")),
  article: lazyRoute(() => import("./pages/ArticleDetail")),
  how: lazyRoute(() => import("./pages/HowItWorksPage")),
  results: lazyRoute(() => import("./pages/ResultsPage")),
  demos: lazyRoute(() => import("./pages/VoiceDemosPage")),
  build: lazyRoute(() => import("./pages/WhatWeBuildPage")),
  calculator: lazyRoute(() => import("./pages/CalculatorPage")),
  terms: lazyRoute(() => import("./pages/TermsOfService")),
  privacy: lazyRoute(() => import("./pages/PrivacyPolicy")),
  cookies: lazyRoute(() => import("./pages/CookiePolicy")),
  gdpr: lazyRoute(() => import("./pages/GDPRCompliance")),
};

/** Which page code a path needs. Undefined for the home page (not code-split) and unknown paths. */
export function loaderFor(rawPath: string): (() => Promise<unknown>) | undefined {
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
  if (path === "/industries") return pages.industries.load;
  if (path.startsWith("/industries/")) {
    // The page code and that industry's copy are separate files. Fetch both at once.
    const slug = path.slice("/industries/".length);
    return () => Promise.all([pages.industry.load(), loadIndustry(slug)]);
  }
  if (path.startsWith("/services/")) return pages.service.load;
  if (path === "/articles") return pages.articles.load;
  // The article page and the article bodies are separate files. Fetch both at once.
  if (path.startsWith("/articles/")) return () => Promise.all([pages.article.load(), loadArticles()]);
  if (path === "/how-it-works") return pages.how.load;
  if (path === "/results") return pages.results.load;
  if (path === "/voice-demos") return pages.demos.load;
  if (path === "/what-we-build") return pages.build.load;
  if (path === "/calculator") return pages.calculator.load;
  if (path === "/terms-of-service") return pages.terms.load;
  if (path === "/privacy-policy") return pages.privacy.load;
  if (path === "/cookie-policy") return pages.cookies.load;
  if (path === "/gdpr-compliance") return pages.gdpr.load;
  return undefined;
}
