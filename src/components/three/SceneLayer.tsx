import React, { Suspense, lazy, useEffect, useState } from 'react';
import { getSceneMode } from '@/lib/capability';

const SummitScene = lazy(() => import('./SummitScene'));

interface Props {
  progressRef?: React.MutableRefObject<number>;
  progress?: number;
  offsetX?: number;
  dolly?: boolean;
  className?: string;
}

/**
 * Loads the WebGL scene only on capable screens, after the page is idle.
 * Phones, low memory devices and data saver users keep the static brand art underneath.
 */
const SceneLayer: React.FC<Props> = ({ progressRef, progress, offsetX, dolly, className = '' }) => {
  const [mode] = useState(getSceneMode);
  const [go, setGo] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (mode === 'static') return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setGo(true), { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setGo(true), 300);
    return () => window.clearTimeout(t);
  }, [mode]);

  if (mode === 'static' || failed || !go) return null;

  return (
    <div
      className={`pointer-events-none transition-opacity duration-[1200ms] ease-out ${ready ? 'opacity-100' : 'opacity-0'} ${className}`}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <SummitScene
          still={mode === 'still'}
          progressRef={progressRef}
          progress={progress}
          offsetX={offsetX}
          dolly={dolly}
          onReady={() => setReady(true)}
          onFail={() => setFailed(true)}
        />
      </Suspense>
    </div>
  );
};

export default SceneLayer;
