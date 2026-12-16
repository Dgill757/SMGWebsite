import React, { Suspense, lazy, useEffect, useState } from 'react';
import { getSceneMode } from '@/lib/capability';
import type { SceneLabel, SceneMode, SceneParams } from './SummitScene';

const SummitScene = lazy(() => import('./SummitScene'));

interface Props {
  mode: SceneMode;
  paramsRef?: React.MutableRefObject<Partial<SceneParams>>;
  offsetX?: number;
  labels?: SceneLabel[];
  className?: string;
  /** Rendered instead of the 3D scene on phones, low power devices and when WebGL fails. */
  fallback?: React.ReactNode;
  /** Render once and stop (used for reduced motion) instead of falling back to the poster */
  allowStill?: boolean;
}

/**
 * Loads the WebGL scene only on capable screens, after the page is idle.
 * Phones, low memory devices and data saver users get the static poster (`fallback`) instead.
 * Reduced motion users get one finished frame, no animation.
 */
const SceneLayer: React.FC<Props> = ({ mode, paramsRef, offsetX, labels, className = '', fallback, allowStill = true }) => {
  const [sceneMode] = useState(getSceneMode);
  const [go, setGo] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const useStatic = sceneMode === 'static' || (sceneMode === 'still' && !allowStill);

  useEffect(() => {
    if (useStatic) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setGo(true), { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setGo(true), 300);
    return () => window.clearTimeout(t);
  }, [useStatic]);

  if (useStatic || failed) return <>{fallback}</>;

  return (
    <>
      {/* The poster stays underneath until the live scene is ready, so there is never an empty frame. */}
      {!ready && fallback}
      {go && (
        <div
          className={`pointer-events-none transition-opacity duration-[1200ms] ease-out ${ready ? 'opacity-100' : 'opacity-0'} ${className}`}
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <SummitScene
              mode={mode}
              still={sceneMode === 'still'}
              paramsRef={paramsRef}
              offsetX={offsetX}
              labels={labels}
              onReady={() => setReady(true)}
              onFail={() => setFailed(true)}
            />
          </Suspense>
        </div>
      )}
    </>
  );
};

export default SceneLayer;
