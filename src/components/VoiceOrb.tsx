import React, { useEffect } from 'react';
import RawHtmlBlock from './RawHtmlBlock';
import SummitWidget, { type OrbState } from './SummitWidget';

const WIDGET_KEY = '8ba094ef-bcf2-4aec-bcef-ee65c95b0492';

/**
 * The orb microphone with the orbiting CRM logos, plus the hidden Thinkrr connector that actually starts the call.
 * Used in the home hero and on the voice demos page. Keep both pieces together: the orb clicks the hidden widget.
 */
interface VoiceOrbProps {
  className?: string;
  /** Hero layout: hides the integration badge cluster under the orb. */
  compact?: boolean;
  /** Adds the dark well behind the orb (for use over the 3D summit). */
  well?: boolean;
  onStateChange?: (state: OrbState) => void;
}

const VoiceOrb: React.FC<VoiceOrbProps> = ({ className = '', compact = false, well = false, onStateChange }) => {
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (window.widgetLib && typeof window.widgetLib.scanWidgets === 'function') {
        window.widgetLib.scanWidgets();
      }
    }, 150);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div id="widget-container" className={`relative z-[2] ${className}`}>
      <SummitWidget compact={compact} well={well} onStateChange={onStateChange} />
      <RawHtmlBlock html={`<div data-widget-key="${WIDGET_KEY}"></div>`} id="pure-widget-container" />
      <style>{`
        [data-widget-key="${WIDGET_KEY}"] {
          position: fixed !important;
          bottom: -9999px !important;
          left: -9999px !important;
          opacity: 0 !important;
          pointer-events: none !important;
          z-index: -1 !important;
        }
        [data-widget-key="${WIDGET_KEY}"] * {
          pointer-events: auto !important;
          visibility: visible !important;
        }
      `}</style>
    </div>
  );
};

export default VoiceOrb;
