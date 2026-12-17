# SEO handoff (branch `summit-seo-2026-12`)

Read with `SEO_PLAN.md`. Everything here is for the lead agent and the UI agent.

## 1. vercel.json: recommended changes (lead owns this file)

The prerender needs no change for routing: Vercel serves a real file (`dist/results/index.html`) before it applies the catch-all rewrite, the same way `/book` already works. The changes below are hardening.

Paste this as the whole `vercel.json` (redirects are copied unchanged from the current file):

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "redirects": [
    { "source": "/demo", "destination": "https://link.dlgsolution.com/widget/bookings/sv-live-demo", "permanent": false },
    { "source": "/intake", "destination": "https://link.dlgsolution.com/widget/form/Fr8KKHQkM9kBjN5cLeqT", "permanent": false },
    { "source": "/access", "destination": "https://link.dlgsolution.com/widget/form/CYWJgG7hZ42AO8UcAbiy", "permanent": false },
    { "source": "/review", "destination": "https://search.google.com/local/writereview?placeid=ChIJ8RZOwXJJkmUREqvOSU9q4W0", "permanent": false }
  ],
  "rewrites": [
    { "source": "/((?!assets/|.*\\.[A-Za-z0-9]+$).*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "Permissions-Policy", "value": "microphone=(self), camera=(), geolocation=(), payment=(), usb=()" }
      ]
    }
  ]
}
```

Why:
- Rewrite source: it no longer matches `/assets/...` or any path ending in a file extension (`.js`, `.css`, `.png`, `.txt`, `.xml`, `.json`). A stale tab asking for an old hashed bundle now gets a real 404 instead of `index.html` served as JavaScript. Page URLs (no dot) still fall back to the SPA shell. Real files and prerendered `dir/index.html` pages are served before any rewrite, so `/sitemap.xml`, `/llms.txt`, `/robots.txt`, `/book`, `/booked` and all 50 prerendered routes are unaffected.
- Known remaining limit: an unknown page URL such as `/nonsense` still returns the home shell with HTTP 200 (soft 404). The builder is adding `noindex` to the app's 404 state, which covers it. A hard 404 would need a list of every valid route in `vercel.json` or a Vercel middleware; not worth it now.
- Cache: Vite filenames in `/assets/` are content-hashed, so a one year immutable cache is safe. HTML is left on Vercel's default (revalidate every time).
- Headers: no CSP on purpose. A CSP would have to allow the Thinkrr widget (`d2cqc7yqzf8c8f.cloudfront.net` and whatever it calls), Google Fonts, the Make webhook and the GHL booking and form hosts; I could not verify those from a build, so a wrong CSP could silently break the voice widget or form posts. If the lead wants one, start with `Content-Security-Policy-Report-Only` and read the reports first.
- Permissions-Policy: `microphone=(self)` keeps the Thinkrr web widget able to use the mic when it runs in the page. If the widget turns out to open a cross-origin iframe that needs the mic, change it to `microphone=(self "https://<widget-host>")`. Test the live demo button on a preview deploy before promoting. `X-Frame-Options: SAMEORIGIN` only controls who may frame this site; pages that embed GHL forms or calendars are not affected.

Verify after deploying a preview: `curl -I <preview>/assets/does-not-exist.js` returns 404; `curl -I <preview>/assets/<real hashed file>` shows the immutable cache header; `curl -s <preview>/results | grep -c '<title>Results'` returns 1; `/book` still loads.

## 2. What was built (details for maintainers)

- `npm run build` = `prebuild` (`scripts/seo-generate.mjs` rewrites `public/sitemap.xml`, `llms.txt`, `llms-full.txt`) + `vite build` + `postbuild` (`scripts/prerender.mjs`).
- Prerender: bundles the real data files (services, articles, company, `seoRoutes.ts`, `seo.tsx`, `FAQSection.tsx`) with esbuild into `node_modules/.cache/seo-prerender`, then writes `dist/<route>/index.html` for 50 routes with its own title, description, canonical, Open Graph and Twitter tags, JSON-LD and a static body (h1, summary, facts, article text, FAQs, links, footer with NAP). No headless browser. React replaces the static block on mount.
- `index.html` now holds only a fallback `<title>` between the `seo:head` markers. Description, canonical, Open Graph and Twitter tags come from `src/lib/seo.tsx` at runtime and from the prerender in the built HTML, so each route has exactly one of each. Per-route tags in the built HTML carry `data-rh="true"` so `react-helmet-async` replaces them instead of duplicating them.
- Sitemap: 51 URLs: 12 static pages, `/book`, all 9 `/services/*`, 8 industries, all 21 articles (including `voice-ai-revolution-roofing`; nothing is excluded now). `/industries/roofing` is wired in automatically: `src/data/seoRoutes.ts` has the slug, title and description, and the scripts publish it (sitemap, llms files, prerender) as soon as `src/pages/IndustryPage.tsx` has a `'roofing': { title, subheading, description }` entry. Tested with a temporary entry (51 routes), then reverted. If the UI agent builds roofing as its own page file instead, tell me or flip the slug into the normal list.
- `robots.txt`: every group has its own `Allow`/`Disallow`; the `Sitemap:` line points to the sitemap; there is no stray directive outside a user-agent group. `llms.txt` and `llms-full.txt` are mentioned in a comment only, since robots.txt has no directive for them.
- Failure policy: prerender and generate failures only warn and keep the committed files. Set `PRERENDER_STRICT=1` / `SEO_STRICT=1` in CI to make them fail the build. `npm run seo:check` (after a build) validates the output.
- Adding an article, service or industry: add it to its data file and add a title (and description for services and industries) to `ROUTE_META` in `src/data/seoRoutes.ts`; the build warns if it is missing.
- `ROUTE_META` overrides page-supplied titles and descriptions at runtime (inside `SEO`), so the live head equals the prerendered head.

## 3. For the UI agent / lead (page files, not touched by me)

1. `IndustryPage.tsx` uses raw `Helmet` and emits no canonical or Open Graph tags. Switch it to `<SEO canonical=...>`. Until then the prerender keeps its own canonical and OG tags for industry routes (they persist), but the page title at runtime is the page's own longer title (over 60 characters) instead of the `ROUTE_META` title. Its JSON-LD is built from unescaped template strings and may be invalid for titles with quotes.
2. `ServicePage` breadcrumb path `/#what-we-build` differs from the `/what-we-build` used in the prerendered markup. Make them agree.
3. If the 404 state gets `noindex`, keep it out of the sitemap (it is).
4. The industry stats that cite sources (for example Forrester 2023) should be verified or removed.

## 4. Proof and claims

Per Dan, all numbers, case studies, testimonials, industry pages and articles on the site are real. They are used as written in `llms.txt`, `llms-full.txt`, the prerendered pages and the sitemap: 100% answered under 1 second, 48 to 72 hour go-live, the database reactivation case study, the other case studies, $240M+ since 2022 and the testimonials as attributed quotes in `llms-full.txt`. There is still no `Review`, `AggregateRating` or `Rating` markup, no public pricing and no #1 ranking claim. The short list of claims to keep substantiated on file is in `SEO_PLAN.md`.

## 5. Not verified

- A real Vercel deploy (Node version of the build image, `dir/index.html` precedence over the rewrite; strong evidence only, since `/book` works that way today).
- Google Rich Results Test, validator.schema.org and real crawler fetches.
- The recommended `vercel.json` (not applied or tested; I do not own the file).
- The Thinkrr widget and mic permission under the new headers.
- Main bundle size before and after (the hash `index-DnsX6RxJ.js` looked unchanged).
