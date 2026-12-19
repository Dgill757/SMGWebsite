// Article bodies are one large chunk (src/data/articles.ts and the files it pulls in). This loader lets
// the route preloader fetch it together with the article page code, so the page renders once, complete,
// instead of painting a "Loading article..." shell first and then pushing the footer down the screen.
type ArticlesModule = typeof import('./articles');

let ready: ArticlesModule | undefined;
let pending: Promise<ArticlesModule> | undefined;

/** The article data if it has already arrived, without waiting. */
export const peekArticles = (): ArticlesModule | undefined => ready;

/** Fetches the article data once. A failed fetch is not cached, so a later visit tries again. */
export function loadArticles(): Promise<ArticlesModule> {
  if (!pending) {
    pending = import('./articles').then(
      (m) => {
        ready = m;
        return m;
      },
      (err) => {
        pending = undefined;
        throw err;
      },
    );
  }
  return pending;
}
