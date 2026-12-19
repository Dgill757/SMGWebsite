// Builds the crawler-visible body of every route: real semantic HTML (h1, summary, key facts, links)
// from the site's own data files. React replaces this block when the app mounts, so people see the
// normal site. Crawlers that do not run JavaScript (GPTBot, ClaudeBot, PerplexityBot and others)
// read this. Keep wording consistent with the visible pages and with the confirmed fact list.
import { esc, sanitizeArticleHtml, textOf } from './html.mjs';

const NAV = [
  ['Home', '/'],
  ['How it works', '/how-it-works'],
  ['Results', '/results'],
  ['Hear it live', '/voice-demos'],
  ['What we build', '/what-we-build'],
  ['Free calculator', '/calculator'],
  ['Who we serve', '/industries'],
  ['Articles', '/articles'],
  ['Book a 30 minute call', '/book'],
];

const LEGAL = [
  ['Privacy Policy', '/privacy-policy'],
  ['Terms of Service', '/terms-of-service'],
  ['Cookie Policy', '/cookie-policy'],
  ['GDPR Compliance', '/gdpr-compliance'],
];

const fmtDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const link = (href, label) => `<a href="${esc(href)}">${esc(label)}</a>`;
const section = (h2, inner) => `<section><h2>${esc(h2)}</h2>${inner}</section>`;
const p = (t) => `<p>${esc(t)}</p>`;

const faqBlock = (faqs, heading = 'Questions') =>
  section(heading, faqs.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join(''));

const cta = (c) =>
  `<section><h2>Talk to us</h2><p>${link('/book', 'Book a 30 minute call')} or call ${link(c.COMPANY.phoneHref, c.COMPANY.phone)} to hear the voice AI receptionist answer live. Pricing is set in a written Order Form after the call. ${esc(c.IMPLEMENTATION_GUARANTEE)}</p></section>`;

const servicesList = (c) => ul(c.SERVICES.map((s) => `${link(`/services/${s.slug}`, s.title)}: ${esc(s.short)}`));

const sourceLink = (s) => `<a href="${esc(s.url)}" rel="noopener">${esc(s.label)}</a>`;
/** The two industry figures as one sourced sentence pair. */
const benchmarks = (c) =>
  `About ${esc(c.PROOF.unanswered)} ${esc(c.PROOF.unansweredLabel)} (${sourceLink(c.SOURCES.unanswered)}). The average roof replacement costs about ${esc(c.PROOF.averageJob)} (${sourceLink(c.SOURCES.averageJob)}).`;

const facts = (c) =>
  ul([
    `${esc(c.PROOF.companies)} roofing and service companies served`,
    `${esc(c.PROOF.revenueRecovered)} in client revenue recovered annually`,
    '$240M+ total revenue recovered across all clients since 2022',
    '21,000+ appointments booked',
    '100% of calls answered, under 1 second, 24/7/365',
    'Typical go-live in 48 to 72 hours after onboarding',
    `${esc(c.PROOF.unanswered)} ${esc(c.PROOF.unansweredLabel)} (${sourceLink(c.SOURCES.unanswered)})`,
    `About ${esc(c.PROOF.averageJob)} average roof replacement (${sourceLink(c.SOURCES.averageJob)})`,
  ]) + `<p>${esc(c.PROOF.basis)} Results depend on a company's call volume, offer and follow-up speed.</p>`;

const caseStudiesBlock = (c) =>
  (c.CASE_STUDIES || [])
    .filter((x) => x.id !== 'teo-roofing')
    .map((x) => section(`${x.company}: ${x.headline}`, p(x.summary) + ul(x.metrics.map((m) => `${esc(m.value)} ${esc(m.label)}`))))
    .join('');

const teoBlock = () =>
  section(
    'Teo Roofing: 582 appointments in 12 months',
    `<p>Teo Roofing used the Summit Voice AI receptionist to answer calls the team used to miss completely. In 12 months it booked 582 appointments at a 55% close rate and a $13,100 average job, which is $4.19M+ in revenue.</p>`,
  );

/** The home FAQs that answer what someone listening to a demo asks next. Reuses the live FAQ copy, so nothing is restated. */
const voiceDemoFaqs = (c) => {
  if (!c.FAQS) return '';
  const wanted = ['What is a voice AI receptionist for contractors?', 'Will it sound like a robot to my customers?', 'Does it work with my CRM and calendar?', 'How long does setup take?'];
  const picked = c.FAQS.filter((f) => wanted.includes(f.question));
  return picked.length ? faqBlock(picked, 'Questions people ask after the demo') : '';
};

const industryList = (c) =>
  ul(
    c.INDUSTRY_SLUGS.map((slug) => {
      const meta = c.ROUTE_META[`/industries/${slug}`];
      return `${link(`/industries/${slug}`, meta.title.replace(/ \| Summit Voice AI$/, ''))}: ${esc(meta.description)}`;
    }),
  );

const articleList = (c, items) =>
  ul(items.map((a) => `${link(`/articles/${a.slug}`, a.title)} (${esc(fmtDate(a.published_at))}): ${esc(a.meta_description || a.excerpt)}`));

// Returns { h1, lead, html, crumbs } for a route descriptor.
export function buildBody(route, c) {
  const crumbsHome = [['Home', '/']];
  switch (route.kind) {
    case 'home':
      return {
        h1: 'Stop losing jobs to missed calls. A voice AI receptionist that answers every one.',
        lead:
          'Summit Voice AI, a division of Summit Systems, builds voice AI receptionists that answer every call 24/7, book the inspection and follow up on every lead for roofers and home service companies nationwide. We also audit companies for revenue leaks and build missed call recovery, CRM and follow-up automation, AI automations, SEO, smart websites, review automation and estimating software.',
        crumbs: [],
        html: [
          section('Proof', facts(c)),
          section(
            'Audit, Build, Optimize',
            `<ol><li><strong>Audit.</strong> A revenue leak audit of your calls, lead response, estimates, CRM and reviews.</li><li><strong>Build.</strong> We build the system inside the tools you already use.</li><li><strong>Optimize.</strong> We watch the numbers, tune what is slow and keep the leaks closed.</li></ol>`,
          ),
          section('What we build', servicesList(c)),
          section('Who we serve', industryList(c)),
          teoBlock(),
          c.FAQS ? faqBlock(c.FAQS, 'Straight answers') : '',
          cta(c),
        ].join(''),
      };
    case 'how-it-works':
      return {
        h1: 'Audit the leaks. Build the system. Keep it climbing.',
        lead: 'We start by finding where jobs drop out of your business, then build the voice AI receptionist and follow-up that closes each leak. Setup is remote, with no on-site visit.',
        crumbs: [...crumbsHome, ['How it works', '/how-it-works']],
        html: [
          section('Step 1: Audit', p('A revenue leak audit of how your calls, lead response, estimates, CRM and reviews are handled today. We show you where jobs drop out and what each leak is likely costing you, then tell you what we would fix first.')),
          section('Step 2: Build', p('We build the system inside the tools you already use: the voice AI receptionist, speed to lead, estimate follow-up, database reactivation and review requests. We connect to CRMs and calendars such as GoHighLevel, HubSpot, ServiceTitan, Jobber, Google Calendar and Outlook. Every integration is confirmed in writing before you sign.')),
          section('Step 3: Optimize', p('We watch the numbers, tune what is slow and keep the leaks closed.')),
          section('Why it matters', `<p>${benchmarks(c)} Missing three to five calls a day adds up fast.</p>`),
          section('Our implementation guarantee', p(c.IMPLEMENTATION_GUARANTEE)),
          section('What we build', servicesList(c)),
          cta(c),
        ].join(''),
      };
    case 'results':
      return {
        h1: 'Real companies. Real numbers.',
        lead: 'Case studies, client results and the track record behind the system.',
        crumbs: [...crumbsHome, ['Results', '/results']],
        html: [section('By the numbers', facts(c)), teoBlock(), caseStudiesBlock(c), section('Where to go next', ul([link('/voice-demos', 'Hear the voice AI receptionist live'), link('/how-it-works', 'How it works'), link('/calculator', 'Free missed call calculator')])), cta(c)].join(''),
      };
    case 'voice-demos':
      return {
        h1: 'Hear it before you decide anything.',
        lead: `Call the demo line at ${c.COMPANY.phone}, start a browser call, or listen to recorded calls. It takes a minute and it is the fastest way to know if it sounds right for your company.`,
        crumbs: [...crumbsHome, ['Voice demos', '/voice-demos']],
        html: [
          section('How to try it', ul([`Call ${link(c.COMPANY.phoneHref, c.COMPANY.phone)} and talk to the voice AI receptionist. Ask about a roof, then try to book an inspection.`, 'Start a call from your browser on this page.', 'Listen to recorded demo calls on this page.'])),
          section('What you will hear', p('A natural voice that asks the questions your office would ask: name, address, what is going on and how urgent. It books the inspection or estimate, texts a confirmation and writes the lead into your CRM.')),
          section('Recorded demo calls on this page', ul(['AI roofing demo', 'AI deck and landscaping demo', 'AI pool demo', 'AI realtor demo'])),
          voiceDemoFaqs(c),
          section('After you have heard it', ul([link('/services/voice-ai-receptionist', 'Voice AI receptionist for contractors'), link('/industries/roofing', 'Voice AI receptionist for roofing companies'), link('/results', 'Results and case studies'), link('/calculator', 'Free missed call calculator')])),
          cta(c),
        ].join(''),
      };
    case 'what-we-build':
      return {
        h1: 'One system for every leak between the ring and the paycheck.',
        lead: 'Each piece closes a specific leak: calls, follow-up, estimates, reviews and cash collected. What goes live for you is defined in a written Order Form. Anything not listed is not included.',
        crumbs: [...crumbsHome, ['What we build', '/what-we-build']],
        html: [
          section('Services', servicesList(c)),
          section('Divisions of Summit Systems', ul(['Summit Voice AI: voice AI receptionists and missed call recovery.', 'Summit Marketing Group: SEO and smart websites.', 'Summit Estimates: estimating software.'])),
          section('Where we work', p('Based in Germantown and Frederick, Maryland. We serve the DC and Baltimore area and contractors nationwide.')),
          cta(c),
        ].join(''),
      };
    case 'calculator':
      return {
        h1: 'Your numbers. Your mountain.',
        lead: 'Free missed call calculator for contractors. Four quick steps with your own call volume and job value. No email needed.',
        crumbs: [...crumbsHome, ['Missed call calculator', '/calculator']],
        html: [
          section('How it works', ul(['Enter how many calls you get per day.', 'Enter your average job value.', 'Enter your close rate.', 'See what the calls you miss are costing you.'])),
          section('Benchmarks to start from', `<p>${benchmarks(c)} Missing three calls a day is 1,095 missed calls a year.</p>`),
          section('Next steps', ul([link('/services/missed-call-recovery', 'Missed call recovery'), link('/services/voice-ai-receptionist', 'Voice AI receptionist for contractors'), link('/services/revenue-leak-audit', 'Revenue leak audit')])),
          cta(c),
        ].join(''),
      };
    case 'industries':
      return {
        h1: 'Who we serve',
        lead: 'Summit Voice AI starts with roofing and home service companies. The same missed call and slow follow-up problem shows up in other businesses that run on inbound calls.',
        crumbs: [...crumbsHome, ['Who we serve', '/industries']],
        html: [section('Industries', industryList(c)), section('Services', servicesList(c)), cta(c)].join(''),
      };
    case 'articles': {
      return {
        h1: 'Articles',
        lead: 'Plain-language reads for roofing and home service owners on missed calls, follow-up and leads that go cold.',
        crumbs: [...crumbsHome, ['Articles', '/articles']],
        html: [section('All articles', articleList(c, c.listedArticles)), cta(c)].join(''),
      };
    }
    case 'legal': {
      const meta = c.ROUTE_META[route.path];
      const name = meta.title.replace(/ \| Summit Voice AI$/, '');
      return {
        h1: name,
        lead: meta.description,
        crumbs: [...crumbsHome, [name, route.path]],
        html: [p(`Effective ${c.COMPANY.effectiveDate}. Published by ${c.COMPANY.legalEntity}, ${c.COMPANY.address.line}.`), p(`Questions: ${c.COMPANY.email} or ${c.COMPANY.phone}.`)].join(''),
      };
    }
    case 'service': {
      const s = route.service;
      const related = c.SERVICES.filter((x) => x.slug !== s.slug).slice(0, 4);
      return {
        h1: s.title,
        lead: s.lead,
        crumbs: [...crumbsHome, ['Services', '/what-we-build'], [s.title, route.path]],
        html: [
          `<section><p><strong>${esc(s.division)}</strong></p>${s.body.map(p).join('')}</section>`,
          section('What is included', ul(s.bullets.map(esc)) + p('Exactly what you get is written in your Order Form.')),
          s.faqs.length ? faqBlock(s.faqs) : '',
          section('More from Summit Voice AI', ul(related.map((r) => `${link(`/services/${r.slug}`, r.title)}: ${esc(r.short)}`))),
          cta(c),
        ].join(''),
      };
    }
    case 'industry': {
      const ind = route.industry || {};
      const meta = c.ROUTE_META[route.path];
      return {
        h1: ind.title || meta.title.replace(/ \| Summit Voice AI$/, ''),
        lead: ind.subheading || meta.description,
        crumbs: [...crumbsHome, ['Who we serve', '/industries'], [meta.title.replace(/ \| Summit Voice AI$/, ''), route.path]],
        html: [
          ind.description ? `<section>${p(ind.description)}</section>` : '',
          ind.problems?.length ? section('The problems this solves', ind.problems.map((x) => `<h3>${esc(x.title)}</h3>${p(x.description)}`).join('')) : '',
          ind.benefits?.length ? section('What you get', ul(ind.benefits.map(esc))) : '',
          ind.useCases?.length ? section('How a real call goes', ind.useCases.map((x) => `<h3>${esc(x.title)}</h3>${p(x.description)}${p(`Outcome: ${x.outcome}`)}`).join('')) : '',
          section('What the voice AI receptionist does', ul(['Answers every call 24/7 with a natural voice.', 'Qualifies the caller and captures the details your team needs.', 'Books the appointment on your calendar and texts a confirmation.', 'Writes the lead into your CRM and follows up.'])),
          section('Related', ul([link('/services/voice-ai-receptionist', 'Voice AI receptionist for contractors'), link('/services/missed-call-recovery', 'Missed call recovery'), link('/industries', 'All industries'), link('/voice-demos', 'Hear it live')])),
          ind.faqs?.length ? faqBlock(ind.faqs) : '',
          cta(c),
        ].join(''),
      };
    }
    case 'article': {
      const a = route.article;
      const body = a.excerptOnly ? `<p>${esc(a.excerpt)}</p>` : sanitizeArticleHtml(a.content_html);
      const related = c.listedArticles
        .filter((x) => x.slug !== a.slug)
        .map((x) => ({ x, score: x.tags.filter((t) => a.tags.includes(t)).length + (x.category && x.category === a.category ? 2 : 0) }))
        .filter((r) => r.score > 0)
        .sort((l, r) => r.score - l.score)
        .slice(0, 3)
        .map((r) => r.x);
      return {
        h1: a.title,
        lead: a.meta_description || a.excerpt,
        crumbs: [...crumbsHome, ['Articles', '/articles'], [a.title, route.path]],
        html: [
          `<p>By <a href="${esc(c.COMPANY.founderLinkedIn)}" rel="author noopener">${esc(c.COMPANY.founder)}</a>, ${esc(c.COMPANY.founderTitle)}. Published ${esc(fmtDate(a.published_at))}${a.read_time ? `. ${a.read_time} minute read` : ''}.</p>`,
          `<article>${body}</article>`,
          related.length ? section('Related articles', ul(related.map((r) => link(`/articles/${r.slug}`, r.title)))) : '',
          section('Related services', ul([link('/industries/roofing', 'Voice AI receptionist for roofing companies'), link('/results', 'Results and case studies'), link('/services/voice-ai-receptionist', 'Voice AI receptionist for contractors'), link('/services/revenue-leak-audit', 'Revenue leak audit'), link('/services/missed-call-recovery', 'Missed call recovery')])),
          cta(c),
        ].join(''),
      };
    }
    default:
      return { h1: route.title, lead: route.description, crumbs: [], html: cta(c) };
  }
}

// Wraps a body in the full crawler-visible page: nav, breadcrumb, main, footer.
export function renderStaticPage(body, c) {
  const crumbHtml = body.crumbs.length
    ? `<nav aria-label="Breadcrumb">${body.crumbs.map(([n, h], i) => (i === body.crumbs.length - 1 ? `<span>${esc(n)}</span>` : `${link(h, n)}`)).join(' / ')}</nav>`
    : '';
  const footer = `<footer>
<p>${esc(c.COMPANY.brand)}, a division of ${c.COMPANY.sites?.systems ? `<a href="${esc(c.COMPANY.sites.systems)}">${esc(c.COMPANY.parent)}</a>` : esc(c.COMPANY.parent)}. ${esc(c.COMPANY.address.line)}. Phone ${link(c.COMPANY.phoneHref, c.COMPANY.phone)}. Email ${link(c.COMPANY.emailHref, c.COMPANY.email)}. Serving contractors nationwide, with local coverage in Frederick, Germantown, Maryland, Washington DC and Baltimore.</p>
<p>Pages: ${NAV.map(([n, h]) => link(h, n)).join(' | ')}</p>
<p>Services: ${c.SERVICES.map((s) => link(`/services/${s.slug}`, s.title)).join(' | ')}</p>
<p>${LEGAL.map(([n, h]) => link(h, n)).join(' | ')}</p>
<p>${c.SAME_AS.map((u) => `<a href="${esc(u)}" rel="noopener">${esc(u.replace('https://www.', '').replace(/\/$/, ''))}</a>`).join(' | ')}</p>
</footer>`;
  return `<div class="seo-static" data-prerendered="true"><header><p><a href="/">Summit Voice AI</a> <span>a division of ${c.COMPANY.sites?.systems ? `<a href="${esc(c.COMPANY.sites.systems)}">Summit Systems</a>` : 'Summit Systems'}</span></p><nav aria-label="Primary">${NAV.map(([n, h]) => link(h, n)).join(' | ')}</nav></header><main>${crumbHtml}<h1>${esc(body.h1)}</h1><p class="lead">${esc(body.lead)}</p>${body.html}</main>${footer}</div>`;
}

export const STATIC_CSS = [
  // What a visitor sees for the moment before the app's code arrives (and all a crawler or a no-JS browser ever
  // sees), so it is dressed as the site's first screen: same surface, same type, brand at the top left.
  '.seo-static{background:#070D1A;color:#B4BFD3;font:400 16px/1.65 Switzer,system-ui,-apple-system,"Segoe UI",sans-serif;min-height:100vh;padding:0 20px 72px;-webkit-font-smoothing:antialiased}',
  '.seo-static>header,.seo-static>main,.seo-static>footer{max-width:1136px;margin:0 auto}',
  '.seo-static>header{display:flex;align-items:center;min-height:72px}',
  '.seo-static>header p{margin:0;white-space:nowrap;font:500 19px/1 "Cabinet Grotesk",system-ui,sans-serif;letter-spacing:-.02em}',
  '.seo-static>header p a{color:#EEF2F9;text-decoration:none}',
  '.seo-static>header p span{display:none}',
  '.seo-static>header nav{display:none;margin:0 0 0 auto;font-size:0;white-space:nowrap}',
  '.seo-static>header nav a{margin-left:26px;font:500 15px/1 Switzer,system-ui,sans-serif;color:#C9D3E4;text-decoration:none}',
  '@media(min-width:1024px){.seo-static{padding:0 32px 96px}.seo-static>header nav{display:block}}',
  '.seo-static a{color:#7FD8EE;text-underline-offset:3px}',
  '.seo-static>main{padding-top:clamp(54px,13vh,140px)}',
  '.seo-static h1,.seo-static h2,.seo-static h3{font-family:"Cabinet Grotesk",system-ui,sans-serif;font-weight:500;color:#EEF2F9}',
  '.seo-static h1{font-size:clamp(2.375rem,1.77rem + 2.48vw,4rem);line-height:1.04;letter-spacing:-.032em;max-width:17ch;margin:0 0 20px;text-wrap:balance}',
  '.seo-static .lead{font-size:clamp(1.0625rem,1.02rem + .19vw,1.1875rem);line-height:1.6;max-width:52ch;margin:0 0 44px}',
  '.seo-static h2{font-size:clamp(1.5rem,1.3rem + .9vw,2rem);line-height:1.12;letter-spacing:-.028em;margin:56px 0 12px}',
  '.seo-static h3{font-size:1.1875rem;line-height:1.25;letter-spacing:-.018em;margin:28px 0 6px}',
  '.seo-static main p,.seo-static main li{max-width:68ch}',
  '.seo-static main nav{font-size:13px;color:#8A97AD;margin:0 0 18px}',
  '.seo-static table{border-collapse:collapse;width:100%}',
  '.seo-static th,.seo-static td{border:1px solid rgba(255,255,255,.1);padding:8px 10px;text-align:left}',
  '.seo-static footer{margin-top:72px;padding-top:24px;border-top:1px solid rgba(255,255,255,.08);font-size:14px;color:#8A97AD}',
].join('');

export { textOf };
