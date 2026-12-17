import React, { useEffect } from 'react';
import SummitWidget, { type OrbState } from './SummitWidget';

const WIDGET_KEY = '8ba094ef-bcf2-4aec-bcef-ee65c95b0492';
const HOST_ID = 'summit-voice-host';

/**
 * The Thinkrr connector registers a widget once per page load and never re-initialises a host that React
 * removed. So the hidden host lives on document.body for the life of the tab, and React never unmounts it.
 * That keeps the orb working after the visitor navigates away and back, and lets the unmount cleanup in
 * SummitWidget still find the call button to hang up.
 */
let scanTimer: number | undefined;
function ensureHost() {
  if (typeof document === 'undefined') return;
  if (!document.getElementById(HOST_ID)) {
    const host = document.createElement('div');
    host.id = HOST_ID;
    host.setAttribute('aria-hidden', 'true');
    host.innerHTML = `<div data-widget-key="${WIDGET_KEY}"></div>`;
    document.body.appendChild(host);
    const style = document.createElement('style');
    style.textContent = `
      [data-widget-key="${WIDGET_KEY}"] { position: fixed !important; bottom: -9999px !important; left: -9999px !important; opacity: 0 !important; pointer-events: none !important; z-index: -1 !important; }
      [data-widget-key="${WIDGET_KEY}"] * { pointer-events: auto !important; visibility: visible !important; }
    `;
    document.head.appendChild(style);
  }
  // The vendor script loads async: keep trying for up to 10 seconds, once per page load.
  if (scanTimer === undefined) {
    let tries = 0;
    scanTimer = window.setInterval(() => {
      tries += 1;
      if (window.widgetLib && typeof window.widgetLib.scanWidgets === 'function') {
        window.widgetLib.scanWidgets();
        window.clearInterval(scanTimer);
      } else if (tries > 20) {
        window.clearInterval(scanTimer);
      }
    }, 500);
  }
}

interface VoiceOrbProps {
  className?: string;
  /** Hero layout: hides the integration badge cluster under the orb. */
  compact?: boolean;
  /** Adds the dark well behind the orb (for use over the 3D summit). */
  well?: boolean;
  onStateChange?: (state: OrbState) => void;
}

/** The orb microphone with the orbiting CRM logos. Clicking it presses the hidden Thinkrr widget. */
const VoiceOrb: React.FC<VoiceOrbProps> = ({ className = '', compact = false, well = false, onStateChange }) => {
  useEffect(() => {
    ensureHost();
  }, []);

  return (
    <div id="widget-container" className={`relative z-[2] ${className}`}>
      <SummitWidget compact={compact} well={well} onStateChange={onStateChange} />
    </div>
  );
};

export default VoiceOrb;
