# SEO and GEO plan for summitvoiceai.com

Status date: 2026-12-17. Branch `summit-seo-2026-12`. Companion file: `SEO_HANDOFF.md` (what the lead must do or decide).

Goal: rank and be cited for voice AI receptionist, AI receptionist for contractors, roofers and home services, missed call recovery, AI automations, business systems, revenue leak and business audits, SEO, smart websites, CRM and follow-up automation and review automation. Nationwide, with local relevance for Frederick, Germantown, Maryland and the DC and Baltimore area. No public pricing. No Review or AggregateRating markup. No #1 ranking claim.

## How the technical side works now

- `npm run build` runs `prebuild` (regenerates `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt` from the real data files), `vite build`, then `postbuild` (`scripts/prerender.mjs`).
- The prerender writes `dist/<route>/index.html` for all 50 routes with its own title, description, canonical, Open Graph and Twitter tags, JSON-LD and a crawler-readable body (h1, summary, key facts, article text, FAQs, internal links, footer with NAP). React replaces that block on mount.
- `npm run seo:check` (after a build) verifies head tags, JSON-LD parsing, one h1, internal links, length limits, no em dashes, robots and sitemap.
- To add an article or service: add it to its data file, add a title (and for services and industries a description) to `ROUTE_META` in `src/data/seoRoutes.ts`, rebuild.

## Keyword clusters per page

| Route | Primary keyword | Supporting keywords and entities |
|---|---|---|
| `/` | voice AI receptionist for contractors | AI receptionist for roofers, missed call recovery, revenue leak audit, Summit Systems, nationwide |
| `/how-it-works` | how an AI receptionist works | audit build optimize, revenue leak audit process, remote setup, implementation guarantee |
| `/results` | AI receptionist results roofing | Teo Roofing case study, 582 appointments, close rate, missed call recovery results |
| `/voice-demos` | AI receptionist demo | hear voice AI receptionist, call (240) 474-0668, voice AI demo for contractors |
| `/what-we-build` | AI automations for contractors | business systems builder, CRM automation, smart websites, review automation |
| `/calculator` | missed call calculator | cost of missed calls roofing, lost revenue calculator for contractors |
| `/industries` | AI receptionist by industry | home services, roofing, HVAC, plumbing, landscaping |
| `/industries/home-services` | AI receptionist for home service companies | HVAC, plumbing, electrical, roofing, remodeling answering |
| `/services/voice-ai-receptionist` | AI receptionist for contractors | voice AI receptionist, AI receptionist for roofers, 24/7 call answering, AI phone answering |
| `/services/revenue-leak-audit` | revenue leak audit | business audit for contractors, lead leakage, missed call audit, systems audit |
| `/services/missed-call-recovery` | missed call recovery | missed call text back, after hours call answering for roofers |
| `/services/crm-follow-up-automation` | CRM automation for contractors | speed to lead, estimate follow up, database reactivation, roofing CRM |
| `/services/ai-automations` | business systems builder | automation specialist, AI automations, workflow automation for contractors |
| `/services/seo` | SEO for roofers | local SEO for contractors, Google Business Profile, roofing SEO Maryland |
| `/services/smart-websites` | smart website builder for contractors | AI website, voice enabled website, roofing website design |
| `/services/review-automation` | review automation for contractors | Google review requests, reputation management for roofers |
| `/services/estimating-software` | roofing estimating software | Summit Estimates, roof estimate software |
| `/articles` | roofing business articles | missed calls, follow-up, reviews, SEO guides for roofers |
| Articles | each article's own long-tail target (see table below) | link up to the matching service page |

Local layer (not yet built, needs page work): Frederick MD, Germantown MD, Maryland, Washington DC, Baltimore. See "Recommended new pages".

## Title and description table (limits: title 60, description 155)

Source of truth: `ROUTE_META` in `src/data/seoRoutes.ts`. The `SEO` component applies it at runtime, so the live head matches the prerendered head for every route that uses `SEO`. Industry pages use raw Helmet and still show their own longer title until `IndustryPage.tsx` is switched to `SEO` (see handoff).

| Route | Title (chars) | Meta description (chars) |
|---|---|---|
| `/` | Voice AI Receptionist for Contractors \| Summit Voice AI (55) | Summit Voice AI answers every call 24/7 and books the job for roofers and contractors nationwide. Missed call recovery, revenue leak audits and automation. (155) |
| `/how-it-works` | How It Works: Audit, Build, Optimize \| Summit Voice AI (54) | How Summit Voice AI works: we audit your calls and leads for revenue leaks, build the system that closes them, then keep optimizing. Setup is remote. (149) |
| `/results` | Results and Case Studies \| Summit Voice AI (42) | Teo Roofing booked 582 appointments in 12 months at a 55% close rate. See the case studies and track record behind Summit Voice AI. (131) |
| `/voice-demos` | Hear the Voice AI Receptionist Live \| Summit Voice AI (53) | Talk to the voice AI receptionist yourself. Call (240) 474-0668 or listen to demo calls and hear how every call gets answered and booked. (137) |
| `/what-we-build` | Voice AI, Automation, CRM and SEO \| Summit Voice AI (51) | Voice AI receptionist, AI automations, CRM follow-up, SEO, smart websites, review automation and estimating software for roofers and contractors. (145) |
| `/calculator` | Missed Call Calculator for Contractors \| Summit Voice AI (56) | How much are missed calls costing you? Enter calls per day, average job and close rate to see the revenue walking out the door. Free, no email needed. (150) |
| `/industries` | Who We Serve: Roofers and Home Services \| Summit Voice AI (57) | Summit Voice AI starts with roofing and home service companies. See how the same voice AI receptionist helps other businesses that run on inbound calls. (152) |
| `/articles` | Articles for Roofers and Contractors \| Summit Voice AI (54) | Plain-language articles for roofers and home service owners on missed calls, voice AI receptionists, follow-up, reviews, SEO, websites and estimating. (150) |
| `/terms-of-service` | Terms of Service \| Summit Voice AI (34) | The terms that apply when you use the services of Summit Systems, including Summit Voice AI. (92) |
| `/privacy-policy` | Privacy Policy \| Summit Voice AI (32) | What Summit Systems and Summit Voice AI collect, how we use it, who we share it with, and how to ask us to delete it. (117) |
| `/cookie-policy` | Cookie Policy \| Summit Voice AI (31) | How summitvoiceai.com uses cookies and similar storage, and how to control them. (80) |
| `/gdpr-compliance` | GDPR and Data Rights \| Summit Voice AI (38) | How people in the EU and UK can exercise data rights with Summit Systems and Summit Voice AI. (93) |
| `/services/voice-ai-receptionist` | AI Receptionist for Contractors \| Summit Voice AI (49) | A voice AI receptionist for roofers and home service contractors. Answers every call 24/7, qualifies the caller and books the job. Hear it live. (144) |
| `/services/revenue-leak-audit` | Revenue Leak Audit for Contractors \| Summit Voice AI (52) | A revenue leak audit finds where your company loses calls, leads and cash: missed calls, slow follow-up, cold estimates and dead CRM contacts. (142) |
| `/services/missed-call-recovery` | Missed Call Recovery for Roofers \| Summit Voice AI (50) | Missed call recovery for roofing and home service companies. 67% of calls to small businesses go unanswered. We answer them, text back and book the job. (152) |
| `/services/crm-follow-up-automation` | CRM and Follow-Up Automation \| Summit Voice AI (46) | CRM setup, speed to lead, estimate follow-up and database reactivation for roofers and home service companies. Built and kept running for you. (142) |
| `/services/ai-automations` | Business Systems and AI Automations \| Summit Voice AI (53) | Business systems builder and automation specialist. AI automations that connect calls, leads, CRM, scheduling and reporting for contractors nationwide. (151) |
| `/services/seo` | SEO for Roofers and Home Services \| Summit Voice AI (51) | SEO for roofing and home service companies from Summit Marketing Group. Local search, Google Business Profile and content that brings in homeowners. (148) |
| `/services/smart-websites` | Smart Website Builder for Contractors \| Summit Voice AI (55) | Smart websites for roofing and home service companies with voice AI, online booking and CRM follow-up built in. New sites that turn visitors into calls. (152) |
| `/services/review-automation` | Review Automation for Contractors \| Summit Voice AI (51) | Automated Google review requests for roofing and home service companies. Ask every customer right after the job and build the reviews that win calls. (149) |
| `/services/estimating-software` | Estimating Software for Roofers \| Summit Estimates (50) | Summit Estimates, a Summit Systems division, builds estimating software that helps roofing and home service companies write faster, consistent estimates. (153) |
| `/industries/home-services` | AI Receptionist for Home Service Companies \| Summit Voice AI (60) | Voice AI receptionist for roofing, HVAC, plumbing, electrical and remodeling companies. Answers every call 24/7, qualifies leads and books the job. (147) |
| `/industries/real-estate` | AI Receptionist for Real Estate \| Summit Voice AI (49) | Voice AI for real estate agents and teams. Answers buyer and seller calls 24/7, qualifies leads and schedules showings while you are with clients. (146) |
| `/industries/healthcare` | AI Receptionist for Healthcare Practices \| Summit Voice AI (58) | Voice AI receptionist for healthcare practices. Answers patient calls 24/7, schedules appointments and handles routine questions without phone trees. (149) |
| `/industries/legal` | AI Receptionist for Law Firms \| Summit Voice AI (47) | Voice AI receptionist for law firms. Answers intake calls 24/7, screens potential clients and schedules consultations while you focus on casework. (146) |
| `/industries/automotive` | AI Receptionist for Auto Repair Shops \| Summit Voice AI (55) | Voice AI for auto repair shops and dealerships. Answers calls, handles common questions and books service appointments so no job is missed. (139) |
| `/industries/professional-services` | AI Receptionist for Professional Services \| Summit Voice AI (59) | Voice AI receptionist for accountants, consultants and other professional services. Answers every call, qualifies prospects and books meetings. (143) |
| `/industries/landscaping` | AI Receptionist for Landscaping Companies \| Summit Voice AI (59) | Voice AI receptionist for landscaping and outdoor service companies. Answers every call in busy season and books estimates on your calendar. (140) |
| `/industries/customer-service` | AI Voice Assistant for Call Centers \| Summit Voice AI (53) | Voice AI for customer service teams and call centers. Handles routine inquiries around the clock and routes the complex ones to your people. (140) |
| `/articles/missed-call-revenue-roofers` | What a Missed Call Costs a Roofing Company \| Summit Voice AI (60) | A missed call is a roof job that went to the next contractor on the list. Here is the simple math to find what your missed calls cost you. (138) |
| `/articles/voice-ai-receptionist-for-roofers` | Voice AI Receptionist for Roofers \| Summit Voice AI (51) | An honest look at what a voice AI receptionist does for a roofing company, where it hands off to you, and how fast it can go live. (130) |
| `/articles/answering-service-vs-ai-receptionist` | Answering Service vs AI Receptionist \| Summit Voice AI (54) | A fair side by side of an answering service and an AI receptionist for contractors, by booking, hours, handoff and data in your CRM. (132) |
| `/articles/speed-to-lead-home-services` | Speed to Lead for Home Services \| Summit Voice AI (49) | Homeowners shop fast. Here is why the first contractor to answer tends to win, where speed leaks, and how to test your own response time. (137) |
| `/articles/estimate-follow-up-roofing` | Estimate Follow-Up for Roofers \| Summit Voice AI (48) | Most roof quotes go quiet after you hit send. Here is a simple follow-up sequence that keeps estimates alive without sounding pushy. (132) |
| `/articles/reactivate-old-leads-crm` | Reactivate Old Leads in Your CRM \| Summit Voice AI (50) | Your CRM is full of people who once asked for a quote. Here is how database reactivation works and how to start waking those leads up. (134) |
| `/articles/review-automation-contractors` | Review Automation for Contractors \| Summit Voice AI (51) | Good work does not get reviewed by itself. Here is a simple, honest system to ask every customer for a review at the right moment. (130) |
| `/articles/seo-for-roofers-basics` | SEO for Roofers: What Moves the Needle \| Summit Voice AI (56) | Roofing SEO without the hype: local search, your Google Business Profile, real service pages and what is noise. No ranking promises. (132) |
| `/articles/smart-website-for-contractors` | Smart Websites for Contractors \| Summit Voice AI (48) | A brochure site shows your work and waits. A smart website answers, books and follows up. Here is the difference for contractors. (129) |
| `/articles/crm-automation-for-contractors` | CRM Automation for Contractors \| Summit Voice AI (48) | Do not automate forty things. Start with five workflows that stop leaks in a contractor business: lead response, reminders, quotes and more. (140) |
| `/articles/revenue-leak-audit-checklist` | Revenue Leak Audit Checklist \| Summit Voice AI (46) | Run this 10 point revenue leak audit yourself in one afternoon. Find the calls, leads and estimates slipping away before you spend more on ads. (143) |
| `/articles/read-your-call-data` | Read Your Call Data and Find Lost Jobs \| Summit Voice AI (56) | Your phone log already shows where jobs are leaking. Learn what to pull, how to sort missed from answered calls, and what the patterns mean. (140) |
| `/articles/after-hours-storm-season-calls` | After-Hours and Storm Season Calls \| Summit Voice AI (52) | Storms flood your phone at the worst time. See why after-hours calls decide the season and how to answer every one, even when crews are on roofs. (145) |
| `/articles/voice-ai-for-hvac-plumbing` | Voice AI for HVAC, Plumbing, Electrical \| Summit Voice AI (57) | HVAC, plumbing and electrical shops lose jobs to voicemail every day. See how voice AI sorts urgent from routine calls and books the visit. (139) |
| `/articles/roof-estimating-software` | Roof Estimating Software Guide \| Summit Voice AI (48) | Slow, inconsistent quotes cost roofers jobs. Here is what good roof estimating software should do and how to pair fast quotes with follow-up. (141) |
| `/articles/questions-before-hiring-voice-ai` | Questions to Ask a Voice AI Vendor \| Summit Voice AI (52) | Hiring a voice AI vendor is a real decision. Use these 10 questions on integrations, handoff, recordings, privacy and the written Order Form. (141) |
| `/articles/voicemail-is-where-leads-die` | Why Voicemail Kills Roofing Leads \| Summit Voice AI (51) | A voicemail beep feels like a second chance. For a homeowner shopping roofers, it is a signal to dial the next name. Here is what happens next. (143) |
| `/articles/book-roof-inspections-automatically` | Book Roof Inspections Automatically \| Summit Voice AI (53) | You do not need a full-time scheduler to fill your inspection calendar. See how voice AI answers, qualifies, books and confirms around the clock. (145) |
| `/articles/google-business-profile-for-contractors` | Google Business Profile for Contractors \| Summit Voice AI (57) | Your Google Business Profile is often the first thing a homeowner sees. Set it up to earn the call, then make sure someone answers it. (134) |
| `/articles/systems-not-a-tool-pile` | Build a System, Not a Pile of Tools \| Summit Voice AI (53) | Five apps that do not talk to each other leak leads at every handoff. Here is the Audit, Build, Optimize approach Summit Systems uses to fix that. (146) |
| `/articles/voice-ai-revolution-roofing` | Voice AI for Roofing and Home Services \| Summit Voice AI (56) | How voice AI eliminates missed calls, kills voicemails, and books jobs 24/7 with inbound, outbound, reminders, and database reactivation. (137) |

`/book` and `/booked` are plain files in `public/` (not edited). `/book` is in the sitemap; `/booked` is noindex and stays out.

## Internal-link recommendations

1. Every article already links to one service. Add a second contextual link to `/results` and one to `/voice-demos` in the body of the five highest-intent articles (missed call cost, voice AI for roofers, answering service vs AI receptionist, speed to lead, questions before hiring).
2. Service pages: add a "Read next" block to 3 matching articles (for example voice AI receptionist links to the answering service article and the voicemail article). The prerender footer already links all services from every page.
3. Link `/calculator` from every missed-call article and from `/services/missed-call-recovery`.
4. Link `/results` (Teo Roofing) from `/services/voice-ai-receptionist`, `/services/missed-call-recovery` and the home page proof block with descriptive anchors such as "Teo Roofing booked 582 appointments in 12 months".
5. Use descriptive anchors, not "learn more": "voice AI receptionist for roofers", "revenue leak audit".
6. Make `/industries/home-services` the hub for HVAC, plumbing, electrical and roofing and link it from the voice AI service page.
7. Footer and nav: link `/articles` and `/services/revenue-leak-audit` (the conversion entry point) from the main nav.

## Recommended new pages (need the UI and content agent)

- `/industries/roofing`: the core ICP has no page of its own. Highest priority for "AI receptionist for roofers".
- `/industries/hvac`, `/industries/plumbing`, `/industries/electrical`.
- `/areas/frederick-md`, `/areas/germantown-md`, `/areas/maryland`, `/areas/washington-dc-baltimore`: only with real local content (who we serve there, local storm and weather context, how remote setup works). Avoid thin doorway pages.
- `/about`: founder, divisions, location, guarantee. Strong entity page for GEO and E-E-A-T.
- `/faq`: one consolidated FAQ page (the home FAQ is the only place today).
- `/compare/answering-service-vs-ai-receptionist` and `/compare/voice-ai-vendors-checklist` as evergreen citation targets (the article versions can be promoted).

## 20 further article topics

1. How much do roofing leads cost versus the calls you already miss (framework, no invented numbers)
2. AI receptionist vs hiring an office manager for a small roofing company
3. What to ask a roofer's phone system before storm season
4. How a voice AI receptionist books a roof inspection, step by step
5. Missed call text back for contractors: when it works and when it does not
6. What to do with a 10 year old CRM list: a reactivation plan
7. HVAC after-hours emergency calls: capture, triage, dispatch
8. Plumbing emergency calls and the first 60 seconds
9. Electrical contractor lead follow-up checklist
10. How to track call answer rate in GoHighLevel
11. Estimate follow-up scripts for roofers that do not sound pushy
12. Google Business Profile service areas for roofers (service-area business setup)
13. Roofing website must-haves for calls: click to call, booking, speed
14. Review requests by text: timing, wording and compliance basics (consent and opt out)
15. Voice AI and call recording consent by state: what contractors should know (informational, not legal advice)
16. How roofing companies handle insurance claim leads by phone
17. Seasonal call planning: spring hail, fall gutter, winter leak calls
18. Local SEO for roofers in the DC and Baltimore area
19. What a revenue leak audit finds in the first week (anonymized)
20. Business systems for a 1 to 10 person contractor: the minimum stack

## GEO (AI search) checklist

- [x] Real HTML for every route (no JS required) with h1, summary and facts
- [x] `llms.txt` (link list) and `llms-full.txt` (entity statement, divisions, services, how it works, proof, FAQs, guarantee wording, how to cite)
- [x] robots.txt explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, Bingbot, Amazonbot and others
- [x] Organization (ProfessionalService) with parent Summit Systems, sister divisions, founder, address, geo, areaServed, sameAs, service catalog without prices
- [x] Service, FAQPage, Article, BreadcrumbList, CollectionPage, ItemList and WebPage markup in static HTML
- [x] Consistent naming: Summit Voice AI, Summit Systems, Summit Marketing Group, Summit Estimates
- [x] Question-and-answer blocks and definitions ("What is a voice AI receptionist?")
- [x] No rating, review or price markup
- [ ] Add an `/about` page and an author byline page for Dan Gill III
- [ ] Add dated "last reviewed" lines to the top articles and keep them honest
- [ ] Publish comparison pages and a consolidated FAQ
- [ ] Get cited off-site (Dan task list below); AI answers lean on third-party mentions
- [ ] Re-run `npm run seo:check` after every content change; test prompts monthly in ChatGPT, Perplexity, Claude and Google AI Overviews: "best AI receptionist for roofers", "AI receptionist for contractors Maryland", "missed call recovery for roofing companies"

## What Dan must do by hand

1. Google Search Console: add `https://www.summitvoiceai.com` (domain property), submit `/sitemap.xml`, inspect `/`, `/services/voice-ai-receptionist` and one article with URL Inspection, confirm "Page is indexable" and view the rendered HTML.
2. Bing Webmaster Tools: add the site, import from GSC, submit the sitemap. Bing feeds ChatGPT search and Copilot. Optional: IndexNow key (needs a generated key file; not created here).
3. Google Business Profile: the Germantown address is a virtual office. Google does not allow GBP for virtual offices. Create the profile as a service-area business with the address hidden, or use a real staffed location. Do not publish a fake storefront. Category: "Software company" or "Marketing agency" (pick the one that matches what Dan can truthfully support); service areas Frederick, Germantown, Montgomery County, Maryland, DC.
4. Keep name, address and phone identical everywhere: Summit Voice AI, 12410 Milestone Center Drive, Suite 600, Germantown, MD 20876, (240) 474-0668. Update LinkedIn, Facebook and Instagram bios to match and link to the site.
5. Citations and profiles with the same NAP: Bing Places, Apple Business Connect, Yelp (only if eligible), BBB (only if accredited truthfully), Crunchbase, Clutch or similar B2B directory, GoHighLevel and ElevenLabs or other vendor partner directories if applicable, chambers of commerce in Frederick and Germantown.
6. Reviews: collect real Google reviews through the existing `/review` redirect. Do not add review markup to the site until real reviews with real authors are visible on the page.
7. Validate schema after the deploy: Google Rich Results Test (FAQ and Article), validator.schema.org, and view-source on 5 live URLs.
8. Check that `GPTBot`, `ClaudeBot` and `PerplexityBot` are not blocked at Vercel (Firewall, Bot Protection) or a CDN. Robots.txt allows them; a firewall rule would still block them.
9. Decide the training-data policy: robots.txt currently allows GPTBot, CCBot and Google-Extended. Change those three groups to `Disallow: /` if Dan does not want training use (search and answer bots would stay allowed).
10. Fresh third-party mentions: guest posts, podcasts, roofing associations, partner pages. These are what AI assistants cite.

## Claims to keep substantiated on file (for Dan)

These are published on the site and in `llms-full.txt`. Keep the supporting records (CRM exports, call logs, signed approvals) where you can produce them if a client, platform or regulator asks.

- $84M+ client revenue recovered annually and $240M+ total since 2022
- 21,000+ appointments booked and 42+ companies served
- 100% of calls answered, under 1 second, 24/7/365; 48 to 72 hour typical go-live
- Teo Roofing: 582 appointments, 55% close rate, $13,100 average job, $4.19M+ in 12 months
- Database reactivation case study: about 4,000 leads, about 294 appointments, about $200K
- Storm surge, close rate (22% to 41%) and ROI case studies, and every testimonial with its named person, role and company, plus written permission to publish each
- The legacy article `voice-ai-revolution-roofing` statistics
- Industry page statistics that cite outside sources (for example Forrester 2023): keep the source on file
