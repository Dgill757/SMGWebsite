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

const stripTags = (s) => String(s ?? '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

// The copy for each industry page lives in src/data/industries/<slug>.tsx. It is bundled and imported like the
// rest of the site data, so the prerendered HTML is built from exactly what the page renders.
// A slug with no file, or a file missing a section, fails the build: a money page must not ship thin.
export async function loadIndustries(root, slugs) {
  const { loadAllIndustries } = await bundleAndImport(root, 'scripts/seo-entry-industries.ts', 'industries');
  const all = await loadAllIndustries();
  const out = {};
  const problems = [];
  for (const slug of slugs) {
    const d = all[slug];
    if (!d) {
      problems.push(`${slug}: no file in src/data/industries`);
      continue;
    }
    const entry = {
      title: stripTags(d.title),
      subheading: stripTags(d.subheading),
      description: stripTags(d.description),
      problems: (d.problems || []).map((x) => ({ title: stripTags(x.title), description: stripTags(x.description) })).filter((x) => x.title && x.description),
      benefits: (d.benefits || []).map(stripTags).filter(Boolean),
      useCases: (d.useCases || []).map((x) => ({ title: stripTags(x.title), description: stripTags(x.description), outcome: stripTags(x.outcome) })).filter((x) => x.title && x.description && x.outcome),
      faqs: (d.faqs || []).map((x) => ({ question: stripTags(x.question), answer: stripTags(x.answer) })).filter((x) => x.question && x.answer),
    };
    for (const key of ['title', 'subheading', 'description']) if (!entry[key]) problems.push(`${slug}: ${key} is empty`);
    for (const key of ['problems', 'benefits', 'useCases', 'faqs']) if (!entry[key].length) problems.push(`${slug}: ${key} is empty`);
    out[slug] = entry;
  }
  if (problems.length) throw new Error(`[seo] industry copy is incomplete:\n  ${problems.join('\n  ')}`);
  return out;
}
