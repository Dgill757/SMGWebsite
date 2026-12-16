# Website change inventory, 2026-12-16

Site: https://www.summitvoiceai.com (Summit Voice AI, a division of Summit Systems)
Branch: `summit-systems-v2-2026-12` (not pushed, not merged)
Original site reference commit: `36f88f0`. Live main before this branch: `5451903`.

---

## 1. What the original site (36f88f0) had

### Routes
`/`, `/industries`, `/industries/:industrySlug` (8 industries: home-services, real-estate, legal, professional-services, healthcare, automotive, landscaping, customer-service), `/articles`, `/articles/:slug`, `/terms-of-service`, `/privacy-policy`, `/cookie-policy`, `/gdpr-compliance`, catch-all 404. `public/book*` and `public/booked*` are separate static pages owned outside this work.

### Home page sections, in order
HomeAlertBar (fixed red strip: "The average roofing company misses 67% of their calls"), HeroSection (AvaWaveform, spotlight reveal), IntegrationMarquee, AvaComparison (before and after), AnimatedStats (counters), TrackRecord (+ TrackRecordParticles), Widget (Thinkrr voice widget, `#experience-ava`), RevenueSection (`#features`), HowItWorks, UseCases (`#use-cases`, industry tabs), HowAvaWorks, DemoCallsSection (demo videos), RoofingTestimonials, TestimonialsSection, MissedCallCalculator (ROICalculator), PricingSection, FAQSection, sticky mobile CTA, CalendarDialog (Calendly), FinalCTA (FinalCTAShader).

### Other components
Navbar (Features, How It Works, Industries, Pricing, FAQ, Revenue Recovery external link, Who We Serve, Articles, Get Started), Footer, PolicyLayout, RawHtmlBlock, SectionErrorBoundary, AmbientBackground, GlobalAtmosphere, BenefitsSection, DemoSection, EnhancedROICalculator, SocialProofBar, SummitWidget, VoiceWaveAnimation, hero/ (BackgroundElements, FeatureItem, HeroActions, WebsiteMockup), CalendlyModal, PricingSection, nine industry components (IntroCard, Stats, ProblemStatement, SolutionBenefits, UseCaseExamples, Testimonial, CostComparison, FAQ, Cta).

---

## 2. What live main (5451903) had removed or changed versus the original

Phase 1 (fix list and calm rebrand) removed or rewrote, among other things:
- Whole home sections: AnimatedStats, TrackRecord, SocialProofBar, both testimonial sections, DemoCallsSection, HowAvaWorks, AvaComparison, UseCases, RevenueSection, IntegrationMarquee, Widget, the missed call journey calculator, the 67% alert strip, FinalCTAShader.
- Industry pages: cost comparisons, stats section, industry testimonial blocks were trimmed or neutralized.
- Data and claims: Teo Roofing 582 appointments / $4.1M, reactivation results, $84M+ and other counters, "reduces no-shows" stats, 100% answer and under 1 second, 48 to 72 hour onboarding.
- Navigation: Features, Industries and Revenue Recovery links dropped; Calendly flows replaced.
- Theme: whole site moved to a dark Midnight page with white text, hidden scrollbars, `html` and `body` both `overflow-x: hidden`.
- Legal pages rewritten (kept).

---

## 3. This branch

### 3a. Restored (all re-skinned to Midnight / Blue / Cyan / Platinum, light bands with dark accents)
Home page now has every original section except pricing and Calendly:
HeroSection (new 3D hero, see 3c), 67% alert strip (HomeAlertBar, thin, not fixed), IntegrationMarquee, AvaComparison, AnimatedStats, TrackRecord + TrackRecordParticles, ProofSection (Teo Roofing featured case study, three other case studies, 6 featured testimonials, disclosure for 15), Widget (`#experience-ava`, Thinkrr widget untouched), RevenueSection (`#features`), HowItWorks, UseCases (`#use-cases`), HowAvaWorks, DemoCallsSection, RoofingTestimonials, TestimonialsSection, ROICalculator (journey calculator, see below), SocialProofBar, FAQSection, FinalCTA, sticky mobile bar, Footer.
Restored to the tree but unmounted, exactly as in the original site: BenefitsSection, DemoSection, EnhancedROICalculator, VoiceWaveAnimation, SummitWidget, FinalCTAShader (component file, not used by the final CTA), hero/* pieces.
Industry pages (`/industries`, all 8 `/industries/:slug`): all sections and tabs back, including IndustryStatsSection, CostComparisonSection (human staff vs voice AI figures, as Dan instructed), IndustryTestimonial, UseCaseExamples; light theme so every line is readable.
Navigation: Features, How it works, Industries, Results, Services, FAQ, Revenue Recovery (external link), Who we serve, Articles, "Book a 30 minute call" (`/book`).
Numbers restored in `src/data/proof.ts`: $84M+ per year, $240M+ since 2022, 21,000+ appointments, 42+ companies, 100% answered and under 1 second, 48 to 72 hours, 67% unanswered, Teo Roofing 582 / 55% / $13,100 / $4.19M+, reactivation about 4,000 leads / about 294 appointments / about $200K, storm 38 inspections, HVAC 47 tune-ups, All-Weather 22% to 41%.

Missed call calculator (`ROICalculator.tsx`): four-step journey (your calls, your jobs, your numbers, what it means). Defaults $9,500 average job and 40% close rate, both editable. Narrative: "Based on your numbers you are missing X calls a week, Y a month, Z a year. At a $9,500 average job and 40% close rate that is $A a week, $B a month, $C a year walking out the door. If we only helped you close 10% of that, we would bring back about $B a month. What would another $B a month mean for you, per month and per year? How would that help your business, your crew and your family?" Ends with Book a 30 minute call (`/book`) and Call (240) 474-0668. No prices in the math.

### 3b. Kept removed (and why)
- Fake aggregateRating 4.8 / 254: not a real rating.
- $199 offer: retired offer.
- Personal Facebook link: business pages only.
- 757 phone number (757-329-5913): only (240) 474-0668 is public.
- Calendly (modal, CalendarDialog, CalendlyModal, calendly.com links): Calendly is cancelled; all booking goes to `/book`.
- PricingSection and PricingPaths: no public pricing ($3,000, $1,497 or any tier). Pricing is set in a written Order Form on a call. Archived in `_archive/`, not deleted.
- Home page Ava price per day ("as little as $15 or $16 per day", changed in this branch): it was a price quote. The receptionist side ($180+/day) and the "far less" framing stay. See open items.
- "No credit card required" and "Cancel anytime" pills: not true to the current offer terms.
- Canada claim, the 60-day extra-recovery-campaign guarantee line, and any "#1" claim: not verified, not restored. The 30-day implementation guarantee wording stays.
- HIPAA, EMR and attorney-privilege FAQ answers on industry pages stay as the phase 1 honest rewrites.
- AmbientBackground, GlobalAtmosphere: decorative backgrounds that fight the lighter layout (files in `_archive/home-v1/`).

### 3c. New in this branch
- Brand: site is Summit Voice AI, a division of Summit Systems. Logo is `/assets/summitvoiceai-logo.png`. Organization JSON-LD name Summit Voice AI, `parentOrganization` Summit Systems, sister divisions Summit Marketing Group and Summit Estimates, `legalName` Summit Marketing Group LLC, areaServed United States and Maryland (Frederick, Germantown, DC and Baltimore metro). Address 12410 Milestone Center Drive, Suite 600, Germantown, MD 20876 everywhere.
- Hero: lazy raw-WebGL 3D wireframe summit with particles (no new dependencies), static mountain image fallback, reduced-motion and low-power fallback, scrim only behind the copy. Capability gate in `src/lib/capability.ts`.
- ScrollStory: scroll-pinned story, leak, system, revenue (desktop with 3D; stacked otherwise).
- Services: nine `/services/:slug` pages (voice AI receptionist, revenue leak audit, missed call recovery, CRM follow-up, AI automations, SEO, smart websites, review automation, estimating software) with FAQ schema, no prices; WhatWeBuild section linking to them; footer services nav.
- 20 SEO articles (`articles-seo-a.ts`, `articles-seo-b.ts`) with category, read time, meta description, FAQs, internal links, `/book` CTA; Article, Breadcrumb and FAQ schema, related articles; tag filter capped to the 14 most used tags. All 20 in `sitemap.xml` and `llms.txt`.
- `llms.txt` and `sitemap.xml` rewritten for Summit Voice AI with nationwide keywords, services and results. No prices.
- Typography and colour: Montserrat headings, Inter body, ink `#1A2233` on light, white only on dark bands; theme tokens flipped to light. Automated contrast check across home, all industry pages, articles, services and legal pages at 1440 and 390 widths: zero failures on solid backgrounds.
- Scroll hardening: `html` no longer scrolls on its own, `body` uses `overflow-x: clip`, hidden-scrollbar rules removed.
- Performance: everything below the hero is a lazy chunk (`HomeSections`); main JS chunk 435 kB.

---

## 4. Open items for Dan
1. "As little as $16/day for Ava" was a price quote and conflicts with the no public pricing rule, so it is out. Put it back only if you want a price shown.
2. Home page "Lose $3,000-$30,000+ per missed job" is a lost-job value, not Summit pricing. It is kept. A text search for `$3,000` hits it in `AvaComparison.tsx`, not in any public file.
3. Industry cost comparison tables show AI yearly costs (restored as instructed). They are figures for Summit services. Decide if they stay public.
4. Industry testimonial cards (named owners such as Robert Turner) and the "Summit Client" healthcare testimonial are restored as instructed; confirm they are real.
5. Scroll lock on `/industries` could not be reproduced in headless Chromium. Hardened as above. Safari and iOS were not tested.
6. Thinkrr widget logs a 403 on localhost (expected, domain locked). Not tested live.
7. Lighthouse and real device 3D performance not measured.
