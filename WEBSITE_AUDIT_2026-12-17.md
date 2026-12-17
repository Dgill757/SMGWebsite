# Website audit and Phase 3 rebuild, 2026-12-17

Branch: `summit-systems-v2-2026-12` (preview only, not merged). Site: summitvoiceai.com.
Standard used: "a $40,000 site that is not pieced together". This document is an honest read of the site as it stood at the end of Phase 2, what was changed, and what is still weak.

## 1. How the site scored against that standard before Phase 3

| Area | Finding at end of Phase 2 | Verdict |
|---|---|---|
| Journey | Home was 19 stacked sections. Hero, then marquee, comparison, story, stats, track record, proof, widget, features, how it works, use cases, how Ava works, demo calls, two testimonial blocks, services, calculator, social proof bar, hear it live, FAQ. A first-time visitor had to scroll past 12 sections to reach the phone demo. | Fail |
| Information architecture | Everything was on one page. Nav items were hash anchors that only worked on `/`. No dedicated Results, How it works, Demo or Calculator page, so nothing could rank or be linked. | Fail |
| Visual rhythm | Each legacy component brought its own padding (`7rem 0`, `96px 24px`, `py-28`, `80px`) and its own container (1000, 1100, 1200, 1280). Result: uneven gaps, blank bands, content edges that did not line up. | Fail |
| Hierarchy | Strong H1 and CTA. Mid-page sections competed (three adjacent "proof" blocks, two testimonial blocks, a section that repeated one already shown). | Weak |
| Typography | Montserrat display plus Inter body was already consistent. H2 sizes varied from 28px to 48px section to section. | Weak |
| CTAs | Book plus phone existed, but not in every section, and the nav button was cut off at some widths. | Weak |
| 3D | A wireframe mountain with no meaning. Not connected to the product or the calculator. | Fail on purpose |
| Proof | Numbers were right but shown as plain text cards that read as blank. | Weak |
| Performance | One 435 kB main chunk, all home sections in one lazy chunk. Fonts were render blocking. | Acceptable |
| Accessibility | Good base (skip link, labelled sections, focus rings). Two contrast failures and one label mismatch found by Lighthouse. | Good, 3 fixes |
| SEO | Good schema, 20 articles, 9 service pages. New routes were missing. | Good, gaps closed |

## 2. What changed and why

### One grid, one rhythm
- New layout primitives in `src/components/layout/Section.tsx`: `Section` (one container, 1200 px, same gutters, `py-14 sm:py-16 lg:py-[84px]`), `SectionHeader` (one eyebrow, one H2 scale 30/38/44), `CTARow` (the two actions used everywhere), `PageCTA`.
- Legacy components were left in place (to keep every restored section) but their inline padding was clamped to `clamp(3.5rem, 6vw, 5.25rem)` and their header gaps reduced. The mobile `!important` padding override in `index.css` was set to 3.5rem to match.
- Bands alternate deliberately: dark hero, white "hear it live", dark story, platinum calculator, dark results, platinum industries, white FAQ, dark final CTA.

### Home is now 8 bands
Hero, Hear it live (right below the hero), Summit story (scroll), Calculator, Results (Teo first), Industries bento, FAQ, Final CTA. Measured now: about 10,500 px at 1440 including a 3,240 px pinned scroll story, and about 15,000 px at 390 (still long on a phone because cards stack; the pinned story is replaced by stacked cards there). I did not measure the old home height, so I make no before and after claim.

### Real pages for everything else
See the route map below. Each has its own title, description, canonical, breadcrumb schema, hero, closing CTA, entry in the sitemap and in `llms.txt`, and a link from the footer.

### Mountain with a meaning (hero, story, calculator)
- Concept: the live terrain of the business. Amber pits are missed calls (leaks in the ridge). When the system fills them the ridge rises. The glowing trail has five checkpoints, Calls answered, Leads followed up, Estimates won, Reviews collected, Cash collected, and ends at a Summit beacon.
- Hero: slow orbit with pointer parallax, partly filled so the pits and the trail are both visible.
- Story: the camera flies along the trail, bound to scroll (GSAP ScrollTrigger pin, 260 percent), pulls back to a wide summit shot, and the headline reads "See what the summit of your business looks like."
- Calculator: the numbers drive the mountain. Missed calls per day set pit depth. Recovered revenue per year sets summit height on a log scale. Step 4 fills the leaks and lights the trail.
- Quality: raw WebGL (no three.js, so no extra bundle), depth-tested lit terrain, wireframe, additive particles, half-resolution gaussian bloom, fog, device pixel ratio capped at 1.5, pauses when offscreen or tab hidden, lazy loaded on idle, 18.6 kB chunk.
- Fallbacks: an SVG poster (`StaticSummit`) is used on phones, low power, reduced motion, WebGL failure, and while loading. It reacts to the same leak, fill and peak values, so the calculator still moves the mountain without WebGL.
- Not built, per instruction: the female pixel robot.

### Real companies, real numbers
`src/components/results/StatTiles.tsx`: a bento with a 582-dot grid and count-up, a 55 percent ring, $13,100 against the $9,500 roofing average as bars, and $4.19M+ with the equation chip "582 appts x 55% x $13,100". Counters and the other case studies (reactivation funnel, storm surge tiles, 22% to 41% before and after) use the same system. Every number is the one already in `src/data/proof.ts`. The final value is the default, so no-JS and reduced motion show the real number.

### Calculator
Four steps: Your phones, Your jobs, Your numbers, What it means. Step 1 asks "On an average day, how many calls does your company get, and how many do you or your team miss?" (sliders, defaults 14 and 4). Step 2 asks job value ($9,500), close rate (40 percent) and optional staff cost. Step 3 uses your spiel (per week, month, year, then dollars). Step 4 uses the "if we only helped you close 10 percent" spiel and the three questions, and ends with Book a 30 minute call and Call (240) 474-0668. It is on Home and on `/calculator`.

### Navigation
Five links (How it works, Results, Industries, Articles, Free calculator), phone, Book button. Logo has real padding (105 px from the left edge at 1440, 32 at 1024, 24 at 768, 20 at 390). Below 1024 it collapses to a menu. The button reads "Book a 30 minute call" at 1280 and up and "Book a call" below that, so it is never cut off. What we build, Hear it live and Revenue Recovery are in the mobile menu and the footer. The sticky mobile Call and Book bar is unchanged.

### Removed
"Don't Take Our Word For It" (`TestimonialsSection`) as approved. Its testimonials were checked against `src/data/proof.ts` and all exist there, so nothing is lost. The file is archived at `_archive/home-v2/TestimonialsSection.tsx`. `ProofSection` (superseded by the new tiles and Testimonials component) is archived next to it.

## 3. Route map (old section on Home to new location)

| Old section on Home | New location |
|---|---|
| Hero | Home (hero, rebuilt with the summit scene) |
| Hear it live | Home, directly under the hero |
| Experience Ava first-hand (orb widget) | `/voice-demos` |
| Demo calls | `/voice-demos` |
| Summit story | Home (rewritten as scroll-bound fly-through) |
| ROI calculator | Home and `/calculator` |
| Track record counters (84M, 240M, 21,000, 42) | `/results` (CounterTiles) |
| Teo Roofing case study | Home (Teo bento) and `/results` |
| Other case studies | `/results` |
| Company testimonials and more client results | `/results` |
| Roofing testimonials marquee | `/results` |
| Animated stats, Cumulative track record | `/results` |
| Before and after comparison (AvaComparison) | `/results` |
| Social proof bar | `/results` |
| 67 percent alert strip | `/how-it-works` |
| Revenue / features grid | `/how-it-works` |
| Audit, Build, Optimize | `/how-it-works` (and summarized in the Home story) |
| How Ava works (interactive steps) | `/how-it-works` |
| Integration marquee | `/how-it-works` (`#integrations`) |
| What we build | `/what-we-build` |
| Use cases | `/what-we-build` |
| Industries | Home (bento) and `/industries`, `/industries/:slug` (unchanged) |
| FAQ | Home (two column, with CTAs) |
| Final CTA | Home |
| "Don't Take Our Word For It" | Removed (archived) |

New routes: `/how-it-works`, `/results`, `/voice-demos`, `/what-we-build`, `/calculator`. All in `public/sitemap.xml` and `public/llms.txt`. Old anchors still resolve on Home: `#hear-it-live`, `#story`, `#roi-calculator`, `#calculator`, `#results`, `#faq`. Dead hash links in the footer, service page breadcrumb and industry page were repointed to real routes.

## 4. Skills and research applied (honest list)

Applied: summit-website-excellence (workflow and non-negotiables), high-end-visual-design, design-taste-frontend, redesign-existing-projects, visual-hierarchy, critique-information-density, refactoring-ui, web-typography, cro-methodology, storybrand-messaging (hero and story: the visitor is the hero, the system is the guide, the summit is the outcome), hicks-law and millers-law (5 nav links, two CTAs, 8 bands, 4 calculator steps), serial-position-effect (hero and final CTA are the strongest asks, Teo proof sits near the end), scroll-craft and gsap-skills (pinned scroll story), accessibility and web-perf (Lighthouse fixes), ux-heuristics and journey-map (the short path below).

Used lightly or only as a checklist: motion (existing framer-motion left as is), image-to-code, atlas-website-design.

Research (Firecrawl, December 2026): home-services sites convert at a 2 to 4 percent median and 8 to 12 percent at the top, with a sticky mobile call button above the fold, fast mobile load, embedded proof and rapid response; phone calls are over half of conversions and most traffic is mobile (PipelineOn, Estatehub, CallRail, Invoca summaries). For 3D scroll: Awwwards and Utsubo 2026 patterns, scroll as the story engine, camera fly-through over terrain with fog, bloom, spline-driven cameras (Explore Primland, Sleep Well). These are secondary sources I did not independently verify; they informed direction, not claims on the site.

## 5. The customer journey now

1. Hero: what we do (voice AI receptionist that answers every call), who for (roofers and home services), what to do (book, or call the demo line). 3 proof numbers.
2. Hear it live: the strongest proof is hearing it. Phone, browser call, scripted example.
3. Story: why (every missed call is a leak), what (one system), result ($84M+, 21,000+, Teo).
4. Calculator: personalize the cost of the problem, then the upside.
5. Results: Teo, 582 appointments.
6. Industries and FAQ: fit and objections (cost goes to a call, no public price).
7. Final CTA.
Every band has a Book or Call action. Pages for people who want more are one click away.

## 6. Verification (real browser, Playwright Chromium, preview build)

- Viewports 1440, 1024, 768, 390. Routes checked at every size: `/`, `/how-it-works`, `/results`, `/voice-demos`, `/what-we-build`, `/calculator`, `/industries`, `/industries/home-services`, `/articles`, `/privacy-policy`. Programmatic scroll through the full page: `scrollWidth` equals `clientWidth` on all 40 combinations (no horizontal overflow). Page scrolled to the bottom on `/` at 390 (scrollY 14,142 of about 14,986), so no scroll lock.
- Nav: Book button right edge inside the viewport at every width (1321 at 1440, 977 at 1024, 677 at 768); no button at 390 by design (sticky bar and header Call). Logo left offsets listed above.
- 3D: WebGL rendered in hero, story (all three steps), and calculator tile at 1440. At 390 no canvas is created (SVG posters). With reduced motion emulated, the story shows the static stacked version and the hero draws a single frame.
- Calculator: all four steps clicked through, the mountain and the numbers update, final step shows Book and Call.
- Console: only the expected Thinkrr widget 403 (localhost is not an allowed origin; the widget code was not touched).
- `npm run build` passes. `tsc` clean. Main chunk 441 kB (139 kB gzip). SummitScene chunk 18.6 kB, loaded on idle.
- Lighthouse 13.8, mobile, simulated slow 4G, headless Chrome, local `vite preview` of `/`, three runs: performance 80 to 82, accessibility 100 (after fixes; was 97), best practices 77, SEO 100. FCP and LCP about 2.9 to 3.1 s, TBT 300 to 410 ms, CLS 0. Best practices is 77 because of the Thinkrr 403 console error on localhost, which should not occur on the real domain. These are lab numbers on this machine, not field data, and they will differ on Vercel.
- Greps (src, public, index.html, new md): no `calendly.com`, `Reisterstown`, `aggregateRating`, `757-329`, `$1,497`, `$199`, or em or en dashes in shipped code. Remaining hits are only in older root docs and in `WEBSITE_CHANGE_INVENTORY_2026-12-16.md`, which quotes them as search terms. `$3,000` remains in two places that existed before (an industry page cost comparison for a human hire and "Lose $3,000-$30,000+ per missed job" in the comparison section); neither is our price.

## 7. What is still weak or not verified

- Real GPU performance. The scene was verified only on this machine. Bloom and 56x56 terrain on a low-end Android phone are not tested; phones get the SVG poster by design, but mid-range tablets at md and up get the live scene.
- Safari and iOS were not tested. WebGL fallbacks should hold but are unproven.
- Thinkrr voice widget cannot be exercised on localhost (403).
- Legacy components still use inline styles and reveal-on-scroll (opacity 0 until in view). Content is present in the DOM but invisible if JavaScript fails or the observer does not fire. A rewrite of HowAvaWorks, RevenueSection, UseCases, DemoCallsSection, AvaComparison, TrackRecord into the new Section system would finish the consistency job. I clamped their spacing but did not rebuild them.
- `/results` is long (about 7,900 px) because it holds all the old proof. It could be trimmed to the best two or three blocks.
- Performance: main chunk 441 kB. Further splitting of framer-motion and the shadcn chunk is possible.
- Calculator math is arithmetic, not a forecast. It assumes each missed call is a lead that would have closed at the close rate you set, 365 days a year. That produces large numbers (4 missed calls a day gives about $5.5M a year at 40 percent and $9,500). The page says so in small print.

## 8. Decisions for Dan

1. Calculator assumption: keep "every missed call is a lead" (matches your spiel and the $1.56M to $8.67M brand range), or add a "share of missed calls that are real leads" slider to be more defensible?
2. Staff cost input is collected but only shown as a context line. Do you want a "staff cost versus system cost" comparison? It would need a price, so I did not build it.
3. Ava price per day was removed in Phase 2 and stays removed.
4. Industry cost figures on industry pages are older copy. Review before launch.
5. Named testimonials in `proof.ts` (21 client entries): confirm they are all real and approved to publish.
6. Nav choice: Articles is in the top nav (SEO value). Swap for "Hear it live" if you prefer the demo to be one click.
7. Whether to rebuild the six legacy sections into the new Section system (about half a day).
8. The "Don't Take Our Word For It" section is archived in `_archive/home-v2/`. Delete only on your word.
9. 365-day missed-call math is stated in the calculator caption.

---

# Phase 4 (branch summit-systems-v3-2026-12)

## What changed
- Conversational journey ("Tell us about your business"): 6 one-at-a-time questions, big tappable options, mountain reacts, personalized result card (fix first, case study, article, industry page, calculator math, Book and Call). Answers live in sessionStorage only and pre-fill the calculator and the footer contact form. Lead goes to the existing Make webhook ONLY if the visitor presses "Send my answers". Events go to window.dataLayer only if one already exists. On Home it replaces the standalone calculator band (the calculator stays on /calculator, below a journey). `#calculator` still lands on the Home journey.
- Opt-in "sound on" toggle (nav, and mobile menu): WebAudio ambient bed and ring, answer, tick, chime cues, off by default, remembered in localStorage, never autoplays, hidden under reduced motion.
- Cinematic pass: scrubbed pinned story with five second-person beats (each with its own H2), five camera shots, light sweep, haze, keyboard progress rail, Skip the story; phones get a layered parallax poster instead of a flat SVG.
- Six legacy sections rebuilt into the Section system; /results has a sticky sub-nav; the $84M+/$240M+/21,000+/42+ set appears once near the top.
- /how-it-works: "What happens when my phone rings?" six-step sequence; /industries/roofing added; /articles and article pages editorial (featured, filters, TOC, progress, inline CTAs); article bodies split out of the listing bundle.
- Reviewer fixes: article $997 calculator removed (CTA to /calculator), orb is a real button with a 10 s fallback message, error boundary with one-time reload, hash deep links, noindex on not-found, id=main everywhere, calculator Refine slider and email capture (explicit submit only), footer honeypot and 10 s timeout, mobile menu Escape, focus trap, scroll lock, 44px targets.
- Perf: main chunk 441 kB to 338 kB; unused providers removed; stable Suspense fallback (CLS 0); scene loop stops offscreen or hidden; calculator tile WebGL mounts near viewport only.

## Verified (real browser, Chromium headless, 390 / 768 / 1024 / 1440 / 1920)
13 routes scrolled at 5 widths: no horizontal overflow, exactly one h1 per page, no scroll lock, no page errors (only the expected Thinkrr 403 on localhost and the intentional 404 log). Journey end to end with sessionStorage, calculator prefill (8 missed a day gave 243 calls a month), sticky ResultsNav, article TOC and progress, mobile menu Escape and scroll lock release, story H2s change per beat, orb shows "Demo unavailable, call (240) 474-0668" when Thinkrr is unreachable.

## Lighthouse mobile (local vite preview, Lighthouse default throttling)
Home: performance 94, accessibility 100, best practices 77 (Thinkrr 403), SEO 100, LCP 1.6 s, CLS 0, TBT 260 ms. /calculator: performance 85, a11y 100, BP 100, SEO 92, CLS 0, LCP 4.3 s. /articles: performance 87, a11y 97 (contrast fixed after the run), BP 100, SEO 92.

## Open items
- SEO 92 on inner pages: the static canonical in index.html plus the Helmet canonical produce two tags. Belongs to the SEO agent (index.html).
- LCP 4.3 s on lazy inner routes under simulated slow 4G (route chunk waterfall); home is 1.6 s.
- src/data/articleIndex.ts is generated by tools/generate-article-index.mjs; re-run it after editing articles (package.json scripts not touched).
- Dead code left in place, for Dan: AnimatedStats.tsx, TrackRecord.tsx, SocialProofBar.tsx and other unreferenced components; 3.2 MB Ava.glb, ava-model.glb, ava-face.png.
- Decisions for Dan: industry cost-comparison dollar tables (implied $500/mo AI cost, "$3,000" human cost); "Robert Turner" testimonial used for two companies with one photo; footer email; legacy copy ("Save $100K+ Annually", "$180+/day", 5-star ratings, "4.9 star Reviews"); Thinkrr script loads on every route (index.html block is do-not-modify); Home calculator replaced by the journey.
- Not verified: real GPU frame rate and bloom, iOS Safari sticky behavior, WebAudio on real devices, live Thinkrr widget, field Core Web Vitals.
