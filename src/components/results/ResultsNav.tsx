import React, { useEffect, useRef, useState } from 'react';

export interface ResultsNavItem {
  id: string;
  label: string;
}

/** Fixed site header (Navbar) height in px. */
const HEADER_H = 68;
/** This bar's own height in px. Keep in step with the h-[52px] below. */
const NAV_H = 52;

/**
 * App.tsx wraps the page in overflow-x-hidden, which makes that wrapper a scroll container and
 * silently disables position: sticky for everything inside it. While /results is open, swap such
 * ancestors to overflow-x: clip (same clipping, not a scroll container). Restored on leave.
 */
function useStickyFix(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const changed: { el: HTMLElement; prev: string }[] = [];
    let node: HTMLElement | null = ref.current?.parentElement ?? null;
    while (node && node !== document.documentElement) {
      if (getComputedStyle(node).overflowX === 'hidden') {
        changed.push({ el: node, prev: node.style.overflowX });
        node.style.overflowX = 'clip';
      }
      node = node.parentElement;
    }
    return () => changed.forEach(({ el, prev }) => (el.style.overflowX = prev));
  }, [ref]);
}

/**
 * Sticky in-page sub-nav with scroll-spy. Sits under the 68px site header.
 * On phones it is one horizontally scrollable row, the page itself never scrolls sideways.
 */
export const ResultsNav: React.FC<{ items: ResultsNavItem[] }> = ({ items }) => {
  const navRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  useStickyFix(navRef);

  // Scroll-spy: the section crossing a band just under the header is the current one.
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const inBand = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inBand.add(e.target.id) : inBand.delete(e.target.id)));
        const current = items.filter((i) => inBand.has(i.id)).map((i) => i.id).pop();
        if (current) setActive(current);
        else if (els[0].getBoundingClientRect().top > window.innerHeight * 0.45) setActive(null);
      },
      { rootMargin: `-${HEADER_H + NAV_H + 8}px 0px -55% 0px`, threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  // Keep the active chip in view inside the scrollable row (horizontal only, never the page).
  useEffect(() => {
    const strip = stripRef.current;
    const chip = strip?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!strip || !chip) return;
    const left = chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2;
    strip.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [active]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY - (HEADER_H + NAV_H + 4);
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    window.history.replaceState(window.history.state, '', `#${id}`);
    setActive(id);
  };

  return (
    <nav
      ref={navRef}
      aria-label="On this page"
      className="sticky top-[68px] z-30 h-[52px] border-b border-summit-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85"
    >
      <div className="mx-auto h-full max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div
          ref={stripRef}
          className="relative -mx-5 flex h-full items-center gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:justify-center lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => {
            const on = item.id === active;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                aria-current={on ? 'true' : undefined}
                className={`inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-full border px-4 font-display text-[13.5px] font-medium transition-[background-color,border-color,color] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue ${
                  on
                    ? 'border-summit-ink bg-summit-ink text-white'
                    : 'border-summit-line bg-white text-summit-ink hover:border-summit-blue hover:text-summit-blue'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default ResultsNav;
