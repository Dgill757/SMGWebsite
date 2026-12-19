/**
 * Analytics and search-engine verification, in one place.
 *
 * Fill these in and rebuild. Leave a value empty and nothing for it is added to the site.
 * - ga4: the Google Analytics 4 measurement ID, "G-XXXXXXXXXX" (Admin, Data streams, Web stream).
 * - googleSiteVerification: the content value of the Search Console "HTML tag" method, not the whole tag.
 * - bingSiteVerification: the content value of the Bing Webmaster Tools "msvalidate.01" meta tag.
 * These are public identifiers, not secrets. They appear in every visitor's page source.
 */
export const TRACKING = {
  ga4: '',
  googleSiteVerification: '',
  bingSiteVerification: '',
};

export type Tracking = typeof TRACKING;

const GA4_RE = /^G-[A-Z0-9]{6,14}$/;
const TOKEN_RE = /^[A-Za-z0-9_-]{16,100}$/;

/** Throws on a mistyped value, so a typo fails the build instead of shipping a dead tag. */
export function assertTracking(t: Tracking = TRACKING): void {
  if (t.ga4 && !GA4_RE.test(t.ga4)) throw new Error(`tracking: ga4 "${t.ga4}" is not a GA4 measurement ID (G-XXXXXXXXXX)`);
  if (t.googleSiteVerification && !TOKEN_RE.test(t.googleSiteVerification)) throw new Error('tracking: googleSiteVerification should be only the content value of the meta tag');
  if (t.bingSiteVerification && !TOKEN_RE.test(t.bingSiteVerification)) throw new Error('tracking: bingSiteVerification should be only the content value of the meta tag');
}

/**
 * The analytics snippet. Runs on every page, including the static /book and /booked pages.
 * - The stub queues events at once. gtag.js itself is fetched 1.2 seconds after the load event, when
 *   the browser is idle, so it cannot delay the first paint, the largest image or hydration.
 * - Page views on client-side route changes come from GA4 enhanced measurement (it watches the
 *   History API), so nothing here sends page_view by hand.
 * - Lead signals GA4 cannot infer are sent as events: phone_click, book_click, email_click, and
 *   generate_lead when the /booked confirmation page loads.
 */
function analyticsScript(id: string): string {
  return [
    'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}',
    `gtag('js',new Date());gtag('config','${id}');`,
    '(function(){var d=document,w=window,done=false;',
    `function load(){if(done)return;done=true;var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${id}';d.head.appendChild(s)}`,
    'function idle(){if(w.requestIdleCallback)w.requestIdleCallback(load,{timeout:3000});else setTimeout(load,300)}',
    'function later(){setTimeout(idle,1200)}',
    "if(d.readyState==='complete')later();else w.addEventListener('load',later);",
    "function txt(a){return(a.textContent||'').replace(/\\s+/g,' ').trim().slice(0,60)}",
    "d.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var h=a.getAttribute('href')||'',n='';",
    "if(h.indexOf('tel:')===0)n='phone_click';else if(h.indexOf('mailto:')===0)n='email_click';",
    "else if(/^\\/book(\\/|\\?|#|$)/.test(h)||h.indexOf('/widget/bookings/')>-1)n='book_click';",
    "if(n)gtag('event',n,{link_text:txt(a),page_path:location.pathname})},true);",
    "if(/^\\/booked\\/?$/.test(location.pathname))gtag('event','generate_lead',{method:'booking'});",
    '})();',
  ].join('');
}

/** Head markup for the given options. Empty string when nothing is configured. */
export function trackingHead(opts: { verification?: boolean } = {}, t: Tracking = TRACKING): string {
  assertTracking(t);
  const out: string[] = [];
  if (opts.verification !== false) {
    if (t.googleSiteVerification) out.push(`<meta name="google-site-verification" content="${t.googleSiteVerification}">`);
    if (t.bingSiteVerification) out.push(`<meta name="msvalidate.01" content="${t.bingSiteVerification}">`);
  }
  if (t.ga4) {
    out.push('<link rel="preconnect" href="https://www.googletagmanager.com" crossorigin>');
    out.push(`<script>${analyticsScript(t.ga4)}</script>`);
  }
  return out.length ? `<!--tracking-->${out.join('')}<!--/tracking-->` : '';
}
