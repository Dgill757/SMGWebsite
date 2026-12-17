// Loads the site's real data files into plain Node by bundling them with esbuild (a Vite dependency,
// so it is always present wherever the site builds). Nothing here needs a browser or headless Chrome.
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const common = (root) => ({
  bundle: true,
  platform: 'node',
  format: 'esm',
  packages: 'external',
  jsx: 'automatic',
  logLevel: 'error',
  alias: {
    '@': path.join(root, 'src'),
    'react-helmet-async': path.join(root, 'scripts/stubs/helmet.mjs'),
  },
});

const bundleAndImport = async (root, entry, name) => {
  const outDir = path.join(root, 'node_modules', '.cache', 'seo-prerender');
  fs.mkdirSync(outDir, { recursive: true });
  const outfile = path.join(outDir, `${name}.mjs`);
  await build({ ...common(root), entryPoints: [path.join(root, entry)], outfile });
  return import(`${pathToFileURL(outfile).href}?t=${Date.now()}`);
};

export async function loadData(root = process.cwd()) {
  const data = await bundleAndImport(root, 'scripts/seo-entry.ts', 'data');
  let FAQS = null;
  try {
    ({ FAQS } = await bundleAndImport(root, 'scripts/seo-entry-faq.ts', 'faq'));
  } catch (err) {
    console.warn(`[seo] could not load home FAQs from FAQSection.tsx (${err.message}). Home FAQ markup skipped.`);
  }
  return { ...data, FAQS };
}

const stripTags = (s) => s.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const unescapeJs = (s) => s.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, ' ');

// The industry copy lives inside src/pages/IndustryPage.tsx next to JSX icons, so it cannot be imported.
// Read the plain string fields straight from the source. If the file is restructured this returns
// fewer fields and the prerender falls back to the route table.
export function loadIndustries(root, slugs) {
  const file = path.join(root, 'src', 'pages', 'IndustryPage.tsx');
  const out = {};
  let src = '';
  try {
    src = fs.readFileSync(file, 'utf8');
  } catch {
    return out;
  }
  const lines = src.split(/\r?\n/);
  const starts = [];
  lines.forEach((line, i) => {
    const m = line.match(/^ {2}'([a-z-]+)': \{\s*$/);
    if (m && slugs.includes(m[1])) starts.push([m[1], i]);
  });
  starts.forEach(([slug, from], idx) => {
    const to = idx + 1 < starts.length ? starts[idx + 1][1] : lines.length;
    const block = lines.slice(from, to);
    const field = (key) => {
      const re = new RegExp(`^ {4}${key}: "((?:[^"\\\\]|\\\\.)*)",?\\s*$`);
      for (const l of block) {
        const m = l.match(re);
        if (m) return stripTags(unescapeJs(m[1]));
      }
      return '';
    };
    out[slug] = {
      title: field('title'),
      subheading: field('subheading'),
      description: field('description'),
    };
  });
  return out;
}
