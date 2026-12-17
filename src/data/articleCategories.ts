import type { Article } from './articles';

/**
 * Category and reading time helpers for the article pages.
 * Articles that already carry a `category` keep it. The one older article without one is mapped here by slug.
 * No article text is changed.
 */
const CATEGORY_BY_SLUG: Record<string, string> = {
  'voice-ai-revolution-roofing': 'Voice AI',
};

export const categoryFor = (a: Article): string => a.category || CATEGORY_BY_SLUG[a.slug] || 'Guides';

/** Reading time in minutes. Uses the stored value, otherwise counts the words of the visible text at 220 words a minute. */
export const readingTime = (a: Article): number => {
  if (a.read_time) return a.read_time;
  const text = a.content_html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
};

export const formatArticleDate = (iso: string): string =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

/** Categories in the order they first appear, with counts. */
export const categoriesOf = (articles: Article[]): { name: string; count: number }[] => {
  const map = new Map<string, number>();
  articles.forEach((a) => map.set(categoryFor(a), (map.get(categoryFor(a)) || 0) + 1));
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((x, y) => y.count - x.count || x.name.localeCompare(y.name));
};

/** Up to `limit` related articles. Same category first, then shared tags, then newest. */
export const relatedArticles = (current: Article, all: Article[], limit = 3): Article[] => {
  const cat = categoryFor(current);
  return all
    .filter((a) => a.slug !== current.slug)
    .map((a) => ({
      a,
      score: (categoryFor(a) === cat ? 10 : 0) + a.tags.filter((t) => current.tags.includes(t)).length,
    }))
    .sort((x, y) => y.score - x.score || y.a.published_at.localeCompare(x.a.published_at))
    .slice(0, limit)
    .map((x) => x.a);
};
