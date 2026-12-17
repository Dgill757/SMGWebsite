import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { sound, useSoundEnabled } from '@/lib/sound';
import { prefersReducedMotion } from '@/lib/capability';
import { track } from '@/lib/journey';

/** Opt-in sound. Hidden for reduced motion. Off until the visitor turns it on. */
const SoundToggle: React.FC<{ className?: string; label?: boolean }> = ({ className = '', label = false }) => {
  const on = useSoundEnabled();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    setHidden(prefersReducedMotion());
    sound.resumeOnGesture();
  }, []);

  if (hidden) return null;
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? 'Sound on. Turn sound off' : 'Sound off. Turn sound on'}
      onClick={() => {
        void sound.set(!on);
        track('sound_toggle', { on: !on });
      }}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan ${className}`}
    >
      {on ? <Volume2 size={18} className="text-summit-cyan" aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
      {label && <span>{on ? 'Sound on' : 'Sound off'}</span>}
    </button>
  );
};

export default SoundToggle;
