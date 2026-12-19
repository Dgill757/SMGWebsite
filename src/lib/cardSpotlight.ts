/**
 * Desktop-only polish: a soft light follows the pointer across dark cards.
 *
 * One passive listener for the whole document, at most one style write per frame, and only on the
 * card under the pointer. Nothing runs on touch devices, with reduced motion, or on machines that
 * report little memory or few cores. The look itself lives in index.css (.card-dark:hover).
 */
export function startCardSpotlight(): void {
  if (typeof window === 'undefined' || !window.matchMedia) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const nav = navigator as Navigator & { deviceMemory?: number };
  if ((nav.deviceMemory && nav.deviceMemory <= 2) || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2)) return;

  let frame = 0;
  let x = 0;
  let y = 0;
  let target: Element | null = null;

  const paint = () => {
    frame = 0;
    const card = target?.closest<HTMLElement>('.card-dark');
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--sx', `${Math.round(x - box.left)}px`);
    card.style.setProperty('--sy', `${Math.round(y - box.top)}px`);
  };

  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      target = e.target as Element | null;
      if (!frame) frame = requestAnimationFrame(paint);
    },
    { passive: true },
  );
}
