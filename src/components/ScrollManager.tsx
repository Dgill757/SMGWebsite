import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType, type Location } from 'react-router-dom';

/**
 * The one owner of scroll position for route changes.
 *
 *  - A click on any link or button that changes the page lands at the very top, before the new page paints.
 *    It is a jump, never a glide: a glide starts from wherever the browser clamped the old position (often the
 *    footer of the new page) and a touch during it leaves the visitor stranded mid page.
 *  - Back and Forward put the visitor back where they were on that page.
 *  - A link with a #hash lands on its target, below the fixed header. Sections load lazily, so the target is
 *    looked for until it exists. A hash link inside the current page glides; arriving from another page jumps.
 */

function jumpTo(top: number) {
  try {
    window.scrollTo({ top, left: 0, behavior: 'instant' as ScrollBehavior });
  } catch {
    // Older engines reject the 'instant' keyword: switch the CSS smooth scroll off for one call.
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, top);
    root.style.scrollBehavior = prev;
  }
}

function targetOf(hash: string): HTMLElement | null {
  let id = hash.slice(1);
  try { id = decodeURIComponent(id); } catch { /* keep the raw id */ }
  return id ? document.getElementById(id) : null;
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs `attempt` every frame until it returns true, the visitor scrolls themselves, or time runs out. */
function untilSettled(attempt: () => boolean, ms: number): () => void {
  let raf = 0;
  let stopped = false;
  const started = performance.now();
  const stop = () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('wheel', stop);
    window.removeEventListener('touchstart', stop);
    window.removeEventListener('keydown', stop);
    window.removeEventListener('mousedown', stop);
  };
  const tick = () => {
    if (stopped) return;
    if (attempt() || performance.now() - started > ms) { stop(); return; }
    raf = requestAnimationFrame(tick);
  };
  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });
  window.addEventListener('keydown', stop);
  window.addEventListener('mousedown', stop);
  tick();
  return stop;
}

const ScrollManager = () => {
  const location = useLocation();
  const navType = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const keyRef = useRef(location.key);
  const prevRef = useRef<Location | null>(null);

  // The browser's own restoration runs before lazy pages have their height, so it lands in the wrong place.
  useLayoutEffect(() => {
    try { window.history.scrollRestoration = 'manual'; } catch { /* not supported: nothing to do */ }
  }, []);

  // Remember where the visitor is on the current history entry.
  useEffect(() => {
    const onScroll = () => positions.current.set(keyRef.current, window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    const prev = prevRef.current;
    prevRef.current = location;
    keyRef.current = location.key;

    if (location.hash) {
      const samePage = !!prev && prev.pathname === location.pathname;
      if (samePage) {
        targetOf(location.hash)?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      // Arriving from another page (or a fresh load): land on the target as soon as it exists, then keep it
      // pinned while the sections above it are still taking their height. Done once nothing has needed
      // correcting for 900 ms. A slow phone can keep growing the page for seconds, so a fixed short hold
      // let the target drift away (seen in Safari, 2026-12-18).
      let stableSince = 0;
      return untilSettled(() => {
        const el = targetOf(location.hash);
        const now = performance.now();
        if (!el) { stableSince = 0; return false; }
        const off = Math.abs(el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop || '0'));
        if (off > 2) {
          const before = window.scrollY;
          el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
          // If that moved the page, the layout was not settled yet: start the quiet period again.
          // (No movement means the target sits too near the bottom to reach the top, which counts as settled.)
          if (Math.abs(window.scrollY - before) > 1) { stableSince = now; return false; }
        }
        if (!stableSince) stableSince = now;
        return now - stableSince > 900;
      }, 6000);
    }

    if (!prev) return; // first load without a hash: the browser is already at the top

    if (navType === 'POP') {
      const saved = positions.current.get(location.key) ?? 0;
      if (saved <= 0) { jumpTo(0); return; }
      return untilSettled(() => {
        jumpTo(saved);
        return Math.abs(window.scrollY - saved) < 2;
      }, 3000); // lazy sections add their height as they come near, so a deep position can take a few frames
    }

    jumpTo(0);
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
};

export default ScrollManager;
