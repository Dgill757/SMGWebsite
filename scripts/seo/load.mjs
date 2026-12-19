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

  // Entry starts. Most industries are keys of one object (fields indented 4 spaces). Roofing is its
  // own top-level const (fields indented 2 spaces).
  const starts = [];
  lines.forEach((line, i) => {
    const keyed = line.match(/^ {2}'([a-z-]+)': \{\s*$/);
    if (keyed && slugs.includes(keyed[1])) starts.push({ slug: keyed[1], from: i, indent: 4 });
    const own = line.match(/^const ([a-z]+)Industry = \{\s*$/);
    if (own && slugs.includes(own[1])) starts.push({ slug: own[1], from: i, indent: 2 });
  });

  const str = (l, key) => {
    const m = l.match(new RegExp(`^\\s*${key}: "((?:[^"\\\\]|\\\\.)*)",?\\s*$`));
    return m ? stripTags(unescapeJs(m[1])) : null;
  };

  starts.forEach(({ slug, from, indent }, idx) => {
    const pad = ' '.repeat(indent);
    let to = idx + 1 < starts.length ? starts[idx + 1].from : lines.length;
    // A top-level const ends at its own closing brace.
    if (indent === 2) {
      const end = lines.findIndex((l, i) => i > from && /^\};\s*$/.test(l));
      if (end !== -1) to = Math.min(to, end);
    }
    const block = lines.slice(from, to);

    const field = (key) => {
      for (const l of block) {
        if (!l.startsWith(`${pad}${key}:`)) continue;
        const v = str(l, key);
        if (v !== null) return v;
      }
      return '';
    };
    // The lines of one array field: from "key: [" to the "]" at the same indent.
    const list = (key) => {
      const a = block.findIndex((l) => l.startsWith(`${pad}${key}: [`));
      if (a === -1) return [];
      const b = block.findIndex((l, i) => i > a && new RegExp(`^${pad}\\],?\\s*$`).test(l));
      return block.slice(a + 1, b === -1 ? block.length : b);
    };
    // Objects in an array, read as records of the named string keys. A record is complete once its first key repeats.
    const records = (key, keys) => {
      const rows = [];
      let cur = null;
      for (const l of list(key)) {
        for (const k of keys) {
          const v = str(l, k);
          if (v === null) continue;
          if (k === keys[0]) {
            if (cur) rows.push(cur);
            cur = {};
          }
          if (cur) cur[k] = v;
        }
      }
      if (cur) rows.push(cur);
      return rows.filter((r) => keys.every((k) => r[k]));
    };
    const strings = (key) =>
      list(key)
        .map((l) => l.match(/^\s*"((?:[^"\\]|\\.)*)",?\s*$/))
        .filter(Boolean)
        .map((m) => stripTags(unescapeJs(m[1])));

    out[slug] = {
      title: field('title'),
      subheading: field('subheading'),
      description: field('description'),
      problems: records('problems', ['title', 'description']),
      benefits: strings('benefits'),
      useCases: records('useCases', ['title', 'description', 'outcome']),
      faqs: records('faqs', ['question', 'answer']),
    };
  });
  return out;
}
