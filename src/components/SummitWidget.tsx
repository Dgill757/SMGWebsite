import { useState, useEffect, useRef, useCallback, forwardRef, type CSSProperties } from "react";

export type OrbState = "idle" | "connecting" | "unavailable" | "listening" | "speaking";

// The site mono stack (matches tailwind font-mono). Plain "monospace" renders as Courier New on Windows.
const MONO = "ui-monospace, 'SF Mono', 'Cascadia Mono', Consolas, monospace";

// The ring plane tilts against the pointer when a parent sets --mx / --my (-1..1). Without them it stays flat.
const PLANE_TILT = "perspective(900px) rotateX(calc(var(--my, 0) * 6deg)) rotateY(calc(var(--mx, 0) * -8deg))";

interface OrbitItem {
  id: string;
  src: string;
  label: string;
  orbitR: number;
  phase: number;
  speed: number;
  glowColor: string;
  size: number;
}

const getOrbits = (scale: number): OrbitItem[] => [
  {
    id: "ghl",
    src: "/logos/GHL-logo-cropped.png",
    label: "GoHighLevel",
    orbitR: 115 * scale,
    phase: 0,
    speed: 0.38,
    glowColor: "#FF6B35",
    size: 58 * scale,
  },
  {
    id: "gcal",
    src: "/logos/google-calendar-logo-cropped.png",
    label: "Google Calendar",
    orbitR: 115 * scale,
    phase: (Math.PI * 2) / 3,
    speed: 0.38,
    glowColor: "#4285F4",
    size: 58 * scale,
  },
  {
    id: "outlook",
    src: "/logos/outlook-logo-cropped.png",
    label: "Outlook Calendar",
    orbitR: 115 * scale,
    phase: (Math.PI * 4) / 3,
    speed: 0.38,
    glowColor: "#0078D4",
    size: 58 * scale,
  },
  {
    id: "acculynx",
    src: "/logos/Acculynx-logo-cropped.png",
    label: "Acculynx",
    orbitR: 190 * scale,
    phase: Math.PI / 4,
    speed: -0.22,
    glowColor: "#00C9E4",
    size: 54 * scale,
  },
  {
    id: "housecall",
    src: "/logos/housecall-logo-cropped.png",
    label: "HouseCall Pro",
    orbitR: 190 * scale,
    phase: Math.PI / 4 + (Math.PI * 2) / 3,
    speed: -0.22,
    glowColor: "#00B14F",
    size: 54 * scale,
  },
  {
    id: "salesforce",
    src: "/logos/salesforce-logo-cropped.png",
    label: "Salesforce",
    orbitR: 190 * scale,
    phase: Math.PI / 4 + (Math.PI * 4) / 3,
    speed: -0.22,
    glowColor: "#00A1E0",
    size: 54 * scale,
  },
];

function SiriOrb({ state, size = 110 }: { state: "idle" | "listening" | "speaking"; size?: number }) {
  const colors: Record<"idle" | "listening" | "speaking", { c1: string; c2: string; c3: string }> = {
    idle: { c1: "oklch(72% 0.18 200)", c2: "oklch(68% 0.22 260)", c3: "oklch(74% 0.20 230)" },
    listening: { c1: "oklch(78% 0.24 180)", c2: "oklch(72% 0.28 200)", c3: "oklch(70% 0.20 160)" },
    speaking: { c1: "oklch(78% 0.22 320)", c2: "oklch(72% 0.25 350)", c3: "oklch(68% 0.28 280)" },
  };
  const c = colors[state];
  const spin = state === "idle" ? 18 : state === "listening" ? 8 : 5;

  // Compositor-only orb: soft radial blobs on rotating wrappers. No @property angle animation,
  // no blur/contrast filter, so phones never repaint it per frame.
  const vars = {
    width: size,
    height: size,
    "--o1": c.c1,
    "--o2": c.c2,
    "--o3": c.c3,
    "--os": `${spin}s`,
  } as CSSProperties;

  return (
    <div className="summit-orb" style={vars}>
      <style>{`
        @keyframes summit-orb-turn { to { transform: rotate(360deg); } }
        @keyframes summit-orb-breathe {
          0%,100% { transform: scale(1); }
          50%      { transform: scale(1.05); }
        }
        .summit-orb {
          position: relative;
          border-radius: 50%;
          overflow: hidden;
          isolation: isolate;
          background:
            radial-gradient(circle at 38% 32%, var(--o3) 0%, transparent 58%),
            radial-gradient(circle at 66% 70%, var(--o2) 0%, transparent 62%),
            radial-gradient(circle at 50% 50%, var(--o1) 0%, oklch(42% 0.16 250) 100%);
          animation: summit-orb-breathe 4s ease-in-out infinite;
          will-change: transform;
          transform: translateZ(0);
        }
        .summit-orb-arm {
          position: absolute;
          inset: 0;
          animation: summit-orb-turn var(--os) linear infinite;
          will-change: transform;
        }
        .summit-orb-arm.b { animation-duration: calc(var(--os) * 0.62); animation-direction: reverse; }
        .summit-orb-arm.c { animation-duration: calc(var(--os) * 1.5); }
        .summit-orb-blob {
          position: absolute;
          border-radius: 50%;
        }
        .summit-orb-arm.a .summit-orb-blob {
          left: 8%; top: -14%; width: 66%; height: 66%;
          background: radial-gradient(circle closest-side, var(--o3) 0%, transparent 100%);
        }
        .summit-orb-arm.b .summit-orb-blob {
          right: -10%; bottom: 4%; width: 70%; height: 70%;
          background: radial-gradient(circle closest-side, var(--o2) 0%, transparent 100%);
        }
        .summit-orb-arm.c .summit-orb-blob {
          left: -8%; bottom: -12%; width: 62%; height: 62%;
          background: radial-gradient(circle closest-side, var(--o1) 0%, transparent 100%);
        }
        .summit-orb::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: radial-gradient(circle at 34% 26%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 38%);
          pointer-events: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .summit-orb, .summit-orb-arm { animation: none !important; }
        }
      `}</style>
      <div className="summit-orb-arm a"><i className="summit-orb-blob" /></div>
      <div className="summit-orb-arm b"><i className="summit-orb-blob" /></div>
      <div className="summit-orb-arm c"><i className="summit-orb-blob" /></div>
    </div>
  );
}

function StateIndicator({ state }: { state: OrbState }) {
  const config = {
    idle: { label: "CLICK TO TALK", color: "#22D3EE", dot: "#22D3EE" },
    connecting: { label: "CONNECTING...", color: "#FBBF24", dot: "#FBBF24" },
    unavailable: { label: "DEMO UNAVAILABLE, CALL (240) 474-0668", color: "#FCA5A5", dot: "#FCA5A5" },
    listening: { label: "LISTENING...", color: "#34D399", dot: "#34D399" },
    speaking: { label: "AVA IS SPEAKING...", color: "#C084FC", dot: "#C084FC" },
  };
  const { label, color, dot } = config[state];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
        marginTop: 16,
        marginInline: "auto",
        width: "fit-content",
        maxWidth: "100%",
        padding: "6px 14px",
        borderRadius: 999,
        background: "rgba(7,13,26,0.72)",
        border: "1px solid rgba(255,255,255,0.08)",
        flexWrap: "wrap",
        textAlign: "center",
        fontSize: 13,
        letterSpacing: "0.18em",
        fontFamily: MONO,
        color,
        transition: "color 0.6s ease"}}
    >
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: dot,
          boxShadow: `0 0 8px ${dot}, 0 0 16px ${dot}60`,
          animation: state !== "idle" && state !== "unavailable"
              ? "summit-dot-blink 0.9s ease-in-out infinite"
              : "summit-dot-pulse 3s ease-in-out infinite",
          flexShrink: 0}}
      />
      <style>{`
        @keyframes summit-dot-blink {
          0%,100% { opacity: 1; }
          50%      { opacity: 0.2; }
        }
        @keyframes summit-dot-pulse {
          0%,100% { opacity: 0.7; transform: scale(1); }
          50%      { opacity: 1;   transform: scale(1.3); }
        }
      `}</style>
      {label}
    </div>
  );
}

function OrbitRing({ radius, color }: { radius: number; color: string }) {
  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: radius * 2,
        height: radius * 2,
        transform: "translate(-50%, -50%) translateZ(0)",
        borderRadius: "50%",
        border: `1px solid ${color}40`,
        boxShadow: `0 0 30px ${color}25, inset 0 0 30px ${color}12`,
        pointerEvents: "none",
        backfaceVisibility: "hidden"}}
    />
  );
}

interface OrbitIconStaticProps {
  item: OrbitItem;
  onPause: () => void;
  onResume: () => void;
}

const OrbitIconStatic = forwardRef<HTMLDivElement, OrbitIconStaticProps>(
  ({ item, onPause, onResume }, ref) => {
    const [hovered, setHovered] = useState(false);

    return (
      <div
        ref={ref}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: item.size,
          height: item.size,
          transform: "translate(-50%, -50%) translateZ(0)",
          zIndex: hovered ? 30 : 10,
          willChange: "transform",
          backfaceVisibility: "hidden",
          filter: hovered
            ? `drop-shadow(0 0 14px ${item.glowColor}) drop-shadow(0 0 5px ${item.glowColor})`
            : `drop-shadow(0 0 6px ${item.glowColor}90)`,
          transition: "filter 0.25s ease, z-index 0s"}}
        onMouseEnter={() => {
          setHovered(true);
          onPause();
        }}
        onMouseLeave={() => {
          setHovered(false);
          onResume();
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "10px",
            background: "rgba(10, 15, 35, 0.82)",
            border: `1.5px solid ${item.glowColor}50`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "5px",
            boxSizing: "border-box",
            overflow: "hidden"}}
        >
          <img
            src={item.src}
            alt={item.label}
            onError={(e) => console.error("Logo failed:", item.src, e)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
              transform: "translateZ(0)",
              backfaceVisibility: "hidden"}}
            draggable={false}
          />
        </div>

        {hovered && (
          <div
            style={{
              position: "absolute",
              bottom: item.size + 6,
              left: "50%",
              transform: "translateX(-50%)",
              background: "#0B1426",
              border: "1px solid rgba(100,180,255,0.2)",
              borderRadius: "6px",
              padding: "4px 10px",
              fontSize: "11px",
              color: "#CBD5E1",
              whiteSpace: "nowrap",
              fontFamily: MONO,
              letterSpacing: "0.06em",
              pointerEvents: "none",
              zIndex: 50}}
          >
            {item.label}
          </div>
        )}
      </div>
    );
  }
);
OrbitIconStatic.displayName = "OrbitIconStatic";

interface SummitWidgetProps {
  /** Hides the "integrates with all your systems" badge cluster. The hero uses this: the orbiting logos already say it. */
  compact?: boolean;
  /** Adds a dark radial well behind the orb so the orbiting logos stay legible over a busy backdrop. */
  well?: boolean;
  /** Called whenever the orb state changes (and once on mount with "idle"). */
  onStateChange?: (state: OrbState) => void;
}

export default function SummitWidget({ compact = false, well = false, onStateChange }: SummitWidgetProps = {}) {
  const [orbState, setOrbState] = useState<OrbState>("idle");
  const [scale, setScale] = useState(1);
  const isPausedRef = useRef(false);
  const isWidgetActiveRef = useRef(false);
  const timeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);

  const onStateChangeRef = useRef(onStateChange);
  onStateChangeRef.current = onStateChange;
  useEffect(() => {
    onStateChangeRef.current?.(orbState);
  }, [orbState]);

  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      let widthScale = 1;
      if (vw < 350) widthScale = 0.56;
      else if (vw < 400) widthScale = 0.64;
      else if (vw < 480) widthScale = 0.65;
      else if (vw < 600) widthScale = 0.75;
      else if (vw < 768) widthScale = 0.85;
      // Short laptops (1366x768, 1280x720): shrink so the orb, status line and the rest of the hero fit one screen.
      const heightScale = Math.min(1, Math.max(0.7, (window.innerHeight - 290) / 610));
      setScale(Math.min(widthScale, heightScale));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  const orbitsRef = useRef(getOrbits(1));
  useEffect(() => {
    orbitsRef.current = getOrbits(scale);
  }, [scale]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = true;
    const loop = (now: number) => {
      rafRef.current = null;
      if (!isPausedRef.current) {
        if (lastTimeRef.current !== null) {
          timeRef.current += (now - lastTimeRef.current) / 1000;
        }
        lastTimeRef.current = now;

        orbitsRef.current.forEach((item, i) => {
          const el = iconRefs.current[i];
          if (!el) return;
          const angle = timeRef.current * item.speed + item.phase;
          const x = Math.cos(angle) * item.orbitR;
          const y = Math.sin(angle) * item.orbitR;
          el.style.transform = `translate(calc(${x}px - 50%), calc(${y}px - 50%)) translateZ(0)`;
        });
      } else {
        lastTimeRef.current = null;
      }
      // Reduced motion: place the logos once and stop. Off screen: stop until it scrolls back into view.
      if (!reduced && visible) rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    const stage = iconRefs.current.find(Boolean)?.parentElement ?? null;
    const io = stage && 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (visible && !reduced && rafRef.current === null) {
            lastTimeRef.current = null;
            rafRef.current = requestAnimationFrame(loop);
          }
        }, { rootMargin: '120px' })
      : null;
    if (stage && io) io.observe(stage);
    return () => {
      io?.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, []);

  const pollRef = useRef<number | undefined>(undefined);
  const mountedRef = useRef(true);

  const findContainer = () => document.querySelector('.wcw-state-container') as HTMLElement | null;

  const press = useCallback((el: HTMLElement) => {
    // Single precise click, no duplicates, no extra methods
    el.click();
    isWidgetActiveRef.current = !isWidgetActiveRef.current;
    if (mountedRef.current) setOrbState(isWidgetActiveRef.current ? 'listening' : 'idle');
  }, []);

  const handleOrbClick = useCallback(() => {
    if (orbState === 'connecting') return;
    const el = findContainer();
    if (el) {
      press(el);
      return;
    }
    // The voice widget script loads async. Wait up to 10 seconds, then say it is unavailable.
    setOrbState('connecting');
    const started = Date.now();
    window.clearInterval(pollRef.current);
    pollRef.current = window.setInterval(() => {
      const found = findContainer();
      if (found) {
        window.clearInterval(pollRef.current);
        press(found);
      } else if (Date.now() - started > 10000) {
        window.clearInterval(pollRef.current);
        if (mountedRef.current) setOrbState('unavailable');
      }
    }, 250);
  }, [orbState, press]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      window.clearInterval(pollRef.current);
      // Hang up if the visitor leaves the page mid call.
      if (isWidgetActiveRef.current) {
        isWidgetActiveRef.current = false;
        findContainer()?.click();
      }
    };
  }, []);

  useEffect(() => {
    // Listen for Thinkrr ending the call naturally.
    // Their widget toggles state on wcw-state-container, so observe it. It may not exist yet, so look for up to 10 s.
    let observer: MutationObserver | null = null;
    const attach = (stateContainer: Element) => {
      observer = new MutationObserver(() => {
        const loadingEl = stateContainer.querySelector('.wcw-loading') as HTMLElement | null;
        const agentEl = stateContainer.querySelector('.wcw-agent-talking') as HTMLElement | null;
        const isIdle = loadingEl?.style.display === 'none' && agentEl?.style.display === 'none';
        if (isIdle && isWidgetActiveRef.current) {
          isWidgetActiveRef.current = false;
          setOrbState('idle');
        } else if (!isIdle && !isWidgetActiveRef.current) {
          isWidgetActiveRef.current = true;
          setOrbState('listening');
        }
      });
      observer.observe(stateContainer, { attributes: true, childList: true, subtree: true, attributeFilter: ['style', 'class'] });
    };
    const first = document.querySelector('.wcw-state-container');
    let timer: number | undefined;
    if (first) {
      attach(first);
    } else {
      let tries = 0;
      timer = window.setInterval(() => {
        tries += 1;
        const el = document.querySelector('.wcw-state-container');
        if (el) {
          window.clearInterval(timer);
          attach(el);
        } else if (tries > 20) {
          window.clearInterval(timer);
        }
      }, 500);
    }
    return () => {
      window.clearInterval(timer);
      observer?.disconnect();
    };
  }, []);

  const orbits = getOrbits(scale);
  const containerSize = 470 * scale;
  const orbSize = 110 * scale;
  const badgeTooltips: Record<string, string> = {
    ServiceTitan: "✓ Native Integration",
    Jobber: "✓ Native Integration",
    "Roof Link": "✓ Native Integration",
    HubSpot: "✓ CRM Sync Ready",
    Zapier: "✓ 5,000+ Apps",
    "Make.com": "✓ Workflow Automation",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center"}}>
      <button
        type="button"
        aria-pressed={orbState === "listening" || orbState === "speaking"}
        aria-label={
          orbState === "listening" || orbState === "speaking"
            ? "End the Summit Voice AI demo call"
            : "Talk to the Summit Voice AI receptionist demo with your microphone"
        }
        onClick={(e) => {
          // Only the orb itself starts a call. A stray tap on an orbiting logo or empty ring does nothing.
          // Keyboard activation reports detail 0, which always counts.
          if (e.detail !== 0) {
            const r = e.currentTarget.getBoundingClientRect();
            const dx = e.clientX - (r.left + r.width / 2);
            const dy = e.clientY - (r.top + r.height / 2);
            if (Math.hypot(dx, dy) > orbSize * 0.8) return;
          }
          handleOrbClick();
        }}
        style={{
          position: "relative",
          width: containerSize,
          height: containerSize,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          background: "transparent",
          border: 0,
          padding: 0,
          color: "inherit",
          borderRadius: "50%",
          overflow: "visible",
          transform: "translateZ(0)"}}
      >
        {well && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 500 * scale,
              height: 500 * scale,
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              background: "radial-gradient(circle closest-side, rgba(7,13,26,0.78) 0, rgba(7,13,26,0.5) 46%, rgba(7,13,26,0) 100%)",
              pointerEvents: "none"}}
          />
        )}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, transform: PLANE_TILT, pointerEvents: "none" }}>
          <OrbitRing radius={115 * scale} color="#06B6D4" />
          <OrbitRing radius={190 * scale} color="#0066FF" />
        </div>

        <div
          style={{
            position: "absolute",
            width: 180 * scale,
            height: 180 * scale,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(80,140,255,0.16) 0%, rgba(0,217,245,0.08) 50%, transparent 70%)",
            pointerEvents: "none",
            animation: "summit-ambient-glow 4s ease-in-out infinite",
            transform: "translateZ(0)"}}
        />
        <style>{`
          @keyframes summit-ambient-glow {
            0%,100% { opacity: 0.5; transform: translateZ(0) scale(1); }
            50%      { opacity: 1;   transform: translateZ(0) scale(1.15); }
          }
        `}</style>

        <div style={{ position: "absolute", inset: 0, zIndex: 10, transform: PLANE_TILT }}>
          {orbits.map((item, i) => (
            <OrbitIconStatic
              key={item.id}
              item={item}
              ref={(el) => {
                iconRefs.current[i] = el;
              }}
              onPause={() => {
                isPausedRef.current = true;
              }}
              onResume={() => {
                isPausedRef.current = false;
                lastTimeRef.current = null;
              }}
            />
          ))}
        </div>

        <div style={{ position: "relative", zIndex: 20, pointerEvents: "none"}}>
          <SiriOrb state={orbState === "connecting" || orbState === "unavailable" ? "idle" : orbState} size={orbSize} />
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              color: "rgba(255,255,255,0.9)",
              pointerEvents: "none",
              zIndex: 25}}
          >
            {orbState === "speaking" ? (
              <svg width={28 * scale} height={28 * scale} viewBox="0 0 28 28" fill="white">
                <rect x="2" y="9" width="4" height="10" rx="2" />
                <rect x="8" y="5" width="4" height="18" rx="2" />
                <rect x="14" y="7" width="4" height="14" rx="2" />
                <rect x="20" y="10" width="4" height="8" rx="2" opacity="0.6" />
              </svg>
            ) : (
              <svg
                width={26 * scale}
                height={26 * scale}
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="8" y1="22" x2="16" y2="22" />
              </svg>
            )}
          </div>
        </div>

      </button>

      <div role="status" aria-live="polite" style={{ marginTop: -6 * scale, marginBottom: 14 * scale, padding: "0 12px", maxWidth: "100%" }}>
        <StateIndicator state={orbState} />
      </div>

      {!compact && (
        <div style={{ textAlign: "center", marginTop: 0, padding: "0 16px", maxWidth: "100%"}}>
          <div
            style={{
              fontSize: Math.max(9, Math.round(11 * scale)),
              color: "#00D9F5",
              textShadow: 'none',
              letterSpacing: "0.1em",
              fontWeight: 700,
              textTransform: "uppercase",
              marginBottom: 10,
              fontFamily: MONO}}
          >
            Integrates With All Your Systems
          </div>
          <div
            style={{
              display: "flex",
              gap: 6,
              justifyContent: "center",
              flexWrap: "wrap",
              maxWidth: Math.round(460 * scale),
              margin: "0 auto"}}
          >
            {["ServiceTitan", "Jobber", "Roof Link", "HubSpot", "Zapier", "Make.com"].map((name) => (
              <span
                key={name}
                className="integration-badge"
                data-tooltip={badgeTooltips[name]}
                style={{
                  fontSize: Math.max(9, Math.round(10 * scale)),
                  padding: "3px 10px",
                  borderRadius: 20,
                  letterSpacing: "0.07em",
                  fontFamily: MONO,
                  whiteSpace: "nowrap"}}
              >
                {name}
              </span>
            ))}
            <span
              className="integration-badge"
              data-tooltip="Ask us about your CRM"
              style={{
                fontSize: Math.max(9, Math.round(10 * scale)),
                padding: "3px 12px",
                borderRadius: 20,
                letterSpacing: "0.07em",
                fontFamily: MONO,
                fontWeight: 600,
                whiteSpace: "nowrap"}}
            >
              + And More
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
