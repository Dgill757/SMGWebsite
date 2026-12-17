// Small HTML helpers for the prerender. No dependencies.

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const textOf = (html) =>
  String(html)
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

// JSON for a <script type="application/ld+json"> block. Escapes anything that could close the tag.
export const jsonForScript = (obj) =>
  JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

const ALLOWED = new Set(['h2', 'h3', 'h4', 'p', 'ul', 'ol', 'li', 'strong', 'em', 'b', 'i', 'a', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'blockquote', 'br']);

// Reduces CMS-style article HTML to clean semantic markup: drops scripts, styles, charts and every
// attribute except safe hrefs, turns h1 into h2 (the page already has its own h1).
export const sanitizeArticleHtml = (html) => {
  let s = String(html)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg|canvas|iframe|noscript|button|form)[\s\S]*?<\/\1>/gi, '');
  s = s.replace(/<\/?([a-zA-Z0-9]+)([^>]*)>/g, (full, rawTag, attrs) => {
    let tag = rawTag.toLowerCase();
    const closing = full.startsWith('</');
    if (tag === 'h1') tag = 'h2';
    if (!ALLOWED.has(tag)) return '';
    if (closing) return `</${tag}>`;
    if (tag === 'a') {
      const m = attrs.match(/href\s*=\s*"([^"]*)"/i) || attrs.match(/href\s*=\s*'([^']*)'/i);
      const href = m ? m[1] : '';
      if (/^(\/|https?:\/\/|tel:|mailto:)/i.test(href)) return `<a href="${esc(href).replace(/&amp;/g, '&amp;')}">`;
      return '<a>';
    }
    return `<${tag}>`;
  });
  return s.replace(/\n{3,}/g, '\n\n').trim();
};

export const trimToLength = (s, max) => {
  if (s.length <= max) return s;
  const cut = s.slice(0, max + 1);
  const space = cut.lastIndexOf(' ');
  return cut.slice(0, space > 40 ? space : max).replace(/[,;:\s]+$/, '');
};
