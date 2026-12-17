// Decides whether the 3D scene should load. Cheap checks only, no WebGL context is created here.
export type SceneMode = 'live' | 'still' | 'static';

export function getSceneMode(): SceneMode {
  if (typeof window === 'undefined') return 'static';
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (window.innerWidth < 768) return 'static';
  // Tablets (touch, no hover) get the poster too: the terrain is the heaviest thing on the page.
  if (window.innerWidth < 1100 && window.matchMedia('(pointer: coarse)').matches) return 'static';
  if (nav.connection?.saveData) return 'static';
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4) return 'static';
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency < 4) return 'static';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'still';
  return 'live';
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
