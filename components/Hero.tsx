"use client";

import { useEffect, useMemo, useRef, useState, RefObject } from "react";

// ============ DATA ============
type HousePinData = {
  id: string;
  x: number;
  y: number;
  labelSide: "left" | "right";
  label: string;
  stats: [string, string][];
  // Local progress within Scene B (0..1)
  from: number;
  to: number;
};

const HOUSE_PINS: HousePinData[] = [
  {
    id: "roof",
    x: 52,
    y: 22,
    labelSide: "right",
    label: "Roof Soft-Wash",
    stats: [
      ["Method", "Low-pressure treatment"],
      ["Moss removal", "At the root"],
    ],
    from: 0.08,
    to: 0.26,
  },
  {
    id: "render",
    x: 30,
    y: 44,
    labelSide: "left",
    label: "Render & UPVC",
    stats: [
      ["Safe on coatings", "Yes"],
      ["Targets", "Algae, diesel film"],
    ],
    from: 0.22,
    to: 0.4,
  },
  {
    id: "gutter",
    x: 74,
    y: 36,
    labelSide: "right",
    label: "Gutters",
    stats: [
      ["Clearance", "Full"],
      ["Verification", "CCTV still"],
    ],
    from: 0.36,
    to: 0.54,
  },
  {
    id: "drive",
    x: 28,
    y: 74,
    labelSide: "left",
    label: "Driveways",
    stats: [
      ["Surface", "Block / tarmac / concrete"],
      ["Finish", "Re-sanded & sealed"],
    ],
    from: 0.5,
    to: 0.68,
  },
  {
    id: "patio",
    x: 72,
    y: 78,
    labelSide: "right",
    label: "Patios & Decking",
    stats: [
      ["Pressure", "Surface-matched"],
      ["Joints", "Re-sanded if needed"],
    ],
    from: 0.64,
    to: 0.84,
  },
];

type HeroCardData = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  stats: [string, string][];
  // Local progress within Scene C (0..1)
  from: number;
  to: number;
};

const HERO_CARDS: HeroCardData[] = [
  {
    id: "before-after",
    kicker: "01 / WORK",
    title: "Before & after — every job.",
    body: "A WhatsApp thread for each property, photo report top and tail. Good enough for the file, honest enough to share.",
    stats: [
      ["Photo reports", "Per visit"],
      ["Typical turnaround", "Same day"],
    ],
    from: 0.05,
    to: 0.24,
  },
  {
    id: "method",
    kicker: "02 / METHOD",
    title: "Right pressure, right chemistry.",
    body: "Soft-wash for roofs and render. Rotary for hard surfaces. Water reclamation where it's needed. Nothing forced.",
    stats: [
      ["Soft-wash", "Certified"],
      ["Water reclamation", "Available"],
    ],
    from: 0.22,
    to: 0.42,
  },
  {
    id: "trust",
    kicker: "03 / TRUST",
    title: "Owner-operated, fully insured.",
    body: "Small team, DBS-checked, Public Liability in place. You'll know who's turning up — no subcontractor roulette.",
    stats: [
      ["Public Liability", "£{{TBC}}M"],
      ["DBS", "Checked"],
    ],
    from: 0.4,
    to: 0.6,
  },
  {
    id: "area",
    kicker: "04 / AREA",
    title: "Hertfordshire and surrounding.",
    body: "Stevenage, Hitchin, Welwyn, Letchworth, St Albans — and a reasonable radius around. Site visits within the week.",
    stats: [
      ["Base", "Hertfordshire"],
      ["Site visit", "Within 7 days"],
    ],
    from: 0.58,
    to: 0.78,
  },
  {
    id: "quote",
    kicker: "05 / QUOTE",
    title: "Send it over — we'll come back same day.",
    body: "Quick form, fixed price, no hard sell. One working day turnaround, usually much faster.",
    stats: [
      ["Reply window", "≤ 1 working day"],
      ["Price", "Fixed, no surprises"],
    ],
    from: 0.76,
    to: 0.94,
  },
];

const SCENE_LABELS = ["Intro", "Diagnose", "Method"] as const;

// ============ MULTI-SCENE SCROLL PROGRESS HOOK ============
// Reads N scene wrappers per frame from a single scroll listener, so adding
// more scenes doesn't multiply React renders. Each scene's progress is 0..1
// across its pinned range. Only updates state when any progress actually
// changes (avoids re-rendering when scrolled past the last scene).
function useScenesProgress(
  refs: RefObject<HTMLElement>[]
): number[] {
  const [progresses, setProgresses] = useState<number[]>(() =>
    refs.map(() => 0)
  );

  useEffect(() => {
    let raf = 0;
    const next = new Array(refs.length).fill(0);

    const measure = () => {
      const vh = window.innerHeight;
      let changed = false;
      for (let i = 0; i < refs.length; i++) {
        const el = refs[i].current;
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - vh;
        const y = Math.min(Math.max(-rect.top, 0), total);
        const p = total > 0 ? y / total : 0;
        if (Math.abs(p - next[i]) > 0.0005) {
          next[i] = p;
          changed = true;
        }
      }
      if (changed) setProgresses(next.slice());
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // refs array is stable across renders (same refs), so an identity compare
    // here would churn for no reason. The length doesn't change at runtime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refs.length]);

  return progresses;
}

// ============ HERO ROOT ============
export default function Hero() {
  const sceneARef = useRef<HTMLDivElement>(null);
  const sceneBRef = useRef<HTMLDivElement>(null);
  const sceneCRef = useRef<HTMLDivElement>(null);

  // useMemo-stabilise the refs array so the hook sees the same identity each
  // render and doesn't reattach its scroll listener.
  const refs = useMemo(
    () => [sceneARef, sceneBRef, sceneCRef],
    []
  );
  const [pA, pB, pC] = useScenesProgress(refs);

  // Pick the deepest pinning scene.
  let activeScene = 1;
  if (pC > 0.01 && pC < 0.99) activeScene = 3;
  else if (pB > 0.01 && pB < 0.99) activeScene = 2;
  else if (pA > 0.01) activeScene = pC >= 0.99 ? 3 : pB >= 0.99 ? 2 : 1;

  return (
    <section className="hero-root" data-theme="dark">
      {/* Scene A — intro / flicker headline */}
      <div className="hero-scene hero-scene-a" ref={sceneARef}>
        <div className="hero-sticky hero-sticky-a">
          <div className="hero-glow" aria-hidden="true" style={{ opacity: 0.42 }} />
          <SceneIntro progress={pA} />
          <div
            className={
              "hero-scroll-hint" + (pA > 0.04 ? " hero-scroll-hint-hide" : "")
            }
            aria-hidden="true"
          >
            <span className="hsh-label">SCROLL</span>
            <span className="hsh-line" />
          </div>
        </div>
      </div>

      {/* Scene B — house diagram with pins */}
      <div className="hero-scene hero-scene-b" ref={sceneBRef}>
        <div className="hero-sticky hero-sticky-b">
          <div className="hero-glow" aria-hidden="true" style={{ opacity: 0.28 }} />
          <SceneHouse progress={pB} />
        </div>
      </div>

      {/* Scene C — stacked cards */}
      <div className="hero-scene hero-scene-c" ref={sceneCRef}>
        <div className="hero-sticky hero-sticky-c">
          <div className="hero-glow" aria-hidden="true" style={{ opacity: 0.22 }} />
          <SceneCards progress={pC} />
        </div>
      </div>

      {/* HUD — sticks over every scene */}
      <div className="hero-hud" aria-hidden="true">
        <div className="hero-hud-pin">
          <div
            className={
              "progress-counter " + (activeScene > 0 ? "pc-on" : "")
            }
          >
            <span className="pc-num">
              {String(activeScene).padStart(2, "0")}
            </span>
            <span className="pc-sep" />
            <span className="pc-total">03</span>
            <span className="pc-label">{SCENE_LABELS[activeScene - 1]}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ SCENE A: INTRO ============
function SceneIntro({ progress }: { progress: number }) {
  const exitFade = progress < 0.75 ? 1 : Math.max(0, 1 - (progress - 0.75) / 0.22);
  return (
    <div
      className="hero-stage hero-stage-intro"
      style={{
        opacity: exitFade,
        transform: `translateY(${(1 - exitFade) * -20}px) scale(${1 - (1 - exitFade) * 0.03})`,
      }}
    >
      <div className="hero-grid hero-grid-intro">
        <div className="hero-headline-col">
          <FlickerHeadline />
          <p className="hero-sub hero-sub-quiet">
            Driveways, patios, roofs, gutters and render — done properly, across
            Hertfordshire and the surrounding areas.
          </p>
          <div className="hero-cta">
            <a href="#quote" className="btn btn-red btn-lg btn-glitch">
              <span className="btn-glitch-label" data-label="Get a Quote">
                Get a Quote
              </span>
            </a>
            <a href="#case-studies" className="btn btn-ghost btn-lg">
              See Our Work
            </a>
          </div>
          <div className="hero-metarow">
            <MetaItem label="Public Liability" value="£{{TBC}}M" />
            <MetaItem label="DBS" value="Checked" />
            <MetaItem label="Reviews" value="5★ Google" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ SCENE B: HOUSE DIAGRAM ============
function SceneHouse({ progress }: { progress: number }) {
  const entry = Math.min(1, progress / 0.08);
  const exit = progress < 0.88 ? 1 : Math.max(0, 1 - (progress - 0.88) / 0.1);
  const op = entry * exit;

  return (
    <div
      className="hero-stage hero-stage-house"
      style={{
        opacity: op,
        transform: `scale(${0.98 + op * 0.02})`,
      }}
    >
      <div className="hero-grid hero-grid-house">
        <div className="hero-side-copy">
          <div className="cards-kicker">
            <span className="scene-bar" /> STAGE 02 / DIAGNOSE
          </div>
          <h2 className="cards-title">Every surface has a method.</h2>
          <p className="cards-sub">
            Scroll through — we'll walk the house, top to bottom. Each pin is a
            surface we handle and how we handle it.
          </p>
        </div>

        <div className="house-wrap">
          <HouseIllustration />
          <svg
            className="house-pins-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {HOUSE_PINS.map((pin) => {
              const active = progress >= pin.from && progress <= pin.to;
              return <PinConnector key={pin.id} pin={pin} active={active} />;
            })}
          </svg>
          <div className="house-pins">
            {HOUSE_PINS.map((pin) => {
              const active = progress >= pin.from && progress <= pin.to;
              const seen = progress >= pin.from;
              return (
                <HousePin key={pin.id} pin={pin} active={active} seen={seen} />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  const tbc = /\{\{TBC/.test(value);
  return (
    <div className="meta-item">
      <div className="meta-label">{label}</div>
      <div className={"meta-value" + (tbc ? " tbc" : "")}>{value}</div>
    </div>
  );
}

function HouseIllustration() {
  return (
    <svg
      className="house-svg"
      viewBox="0 0 600 560"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="House diagram placeholder"
    >
      <defs>
        <linearGradient id="hsGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#1A1A1F" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0E0E12" stopOpacity="0.9" />
        </linearGradient>
        <pattern id="hsGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M24 0 L0 0 0 24"
            fill="none"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="600" height="560" fill="url(#hsGrad)" />
      <rect x="0" y="0" width="600" height="560" fill="url(#hsGrid)" />

      <line x1="0" y1="480" x2="600" y2="480" stroke="#2A2A30" strokeWidth="1" />

      <path
        d="M60 560 L220 480 L380 480 L540 560 Z"
        fill="none"
        stroke="#3A3A40"
        strokeWidth="1"
      />
      <line x1="140" y1="520" x2="460" y2="520" stroke="#2A2A30" strokeWidth="0.5" />
      <line x1="100" y1="540" x2="500" y2="540" stroke="#2A2A30" strokeWidth="0.5" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line
          key={i}
          x1={220 + i * 20}
          y1="480"
          x2={160 + i * 20}
          y2="560"
          stroke="#2A2A30"
          strokeWidth="0.4"
        />
      ))}

      <rect
        x="150"
        y="260"
        width="300"
        height="220"
        fill="none"
        stroke="#58585E"
        strokeWidth="1.2"
      />
      <line x1="150" y1="320" x2="450" y2="320" stroke="#2E2E34" strokeWidth="0.4" />
      <line x1="150" y1="380" x2="450" y2="380" stroke="#2E2E34" strokeWidth="0.4" />
      <line x1="150" y1="440" x2="450" y2="440" stroke="#2E2E34" strokeWidth="0.4" />

      <rect
        x="180"
        y="300"
        width="60"
        height="70"
        fill="none"
        stroke="#58585E"
        strokeWidth="0.8"
      />
      <line x1="210" y1="300" x2="210" y2="370" stroke="#58585E" strokeWidth="0.4" />
      <line x1="180" y1="335" x2="240" y2="335" stroke="#58585E" strokeWidth="0.4" />

      <rect
        x="360"
        y="300"
        width="60"
        height="70"
        fill="none"
        stroke="#58585E"
        strokeWidth="0.8"
      />
      <line x1="390" y1="300" x2="390" y2="370" stroke="#58585E" strokeWidth="0.4" />
      <line x1="360" y1="335" x2="420" y2="335" stroke="#58585E" strokeWidth="0.4" />

      <rect
        x="275"
        y="370"
        width="50"
        height="110"
        fill="none"
        stroke="#58585E"
        strokeWidth="1"
      />
      <circle cx="315" cy="425" r="1.5" fill="#E30613" />

      <path
        d="M120 260 L300 120 L480 260 Z"
        fill="none"
        stroke="#58585E"
        strokeWidth="1.2"
      />
      <line x1="160" y1="260" x2="300" y2="155" stroke="#2E2E34" strokeWidth="0.4" />
      <line x1="200" y1="260" x2="300" y2="185" stroke="#2E2E34" strokeWidth="0.4" />
      <line x1="240" y1="260" x2="300" y2="215" stroke="#2E2E34" strokeWidth="0.4" />
      <line x1="300" y1="155" x2="440" y2="260" stroke="#2E2E34" strokeWidth="0.4" />
      <line x1="300" y1="185" x2="400" y2="260" stroke="#2E2E34" strokeWidth="0.4" />
      <line x1="300" y1="215" x2="360" y2="260" stroke="#2E2E34" strokeWidth="0.4" />

      <rect
        x="380"
        y="170"
        width="20"
        height="40"
        fill="none"
        stroke="#58585E"
        strokeWidth="0.8"
      />

      <line
        x1="120"
        y1="260"
        x2="480"
        y2="260"
        stroke="#E30613"
        strokeWidth="0.8"
        opacity="0.5"
      />
      <line
        x1="120"
        y1="262"
        x2="480"
        y2="262"
        stroke="#E30613"
        strokeWidth="0.4"
        opacity="0.3"
      />

      <line x1="448" y1="260" x2="448" y2="480" stroke="#58585E" strokeWidth="0.8" />

      <path
        d="M460 480 L600 480 L600 540 L480 540 Z"
        fill="none"
        stroke="#3A3A40"
        strokeWidth="0.8"
      />
      <line x1="480" y1="510" x2="600" y2="510" stroke="#2A2A30" strokeWidth="0.4" />
      <line x1="520" y1="480" x2="520" y2="540" stroke="#2A2A30" strokeWidth="0.4" />
      <line x1="560" y1="480" x2="560" y2="540" stroke="#2A2A30" strokeWidth="0.4" />
    </svg>
  );
}

function HousePin({
  pin,
  active,
  seen,
}: {
  pin: HousePinData;
  active: boolean;
  seen: boolean;
}) {
  return (
    <div
      className={
        "hpin hpin-" +
        pin.labelSide +
        (active ? " hpin-active" : "") +
        (seen ? " hpin-seen" : "")
      }
      style={{ left: pin.x + "%", top: pin.y + "%" }}
    >
      <div className="hpin-dot" />
      <svg className="hpin-arcs" viewBox="0 0 40 40" aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="12 8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="hpin-panel">
        <div className="hpin-label">{pin.label}</div>
        <dl className="hpin-stats">
          {pin.stats.map(([k, v]) => (
            <div key={k} className="hpin-row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function PinConnector({ pin, active }: { pin: HousePinData; active: boolean }) {
  const dx = pin.labelSide === "left" ? -18 : 18;
  const dy = 8;
  return (
    <line
      className={"hpin-line" + (active ? " hpin-line-on" : "")}
      x1={pin.x}
      y1={pin.y}
      x2={pin.x + dx}
      y2={pin.y + dy}
      stroke="currentColor"
      strokeWidth="0.15"
      vectorEffect="non-scaling-stroke"
    />
  );
}

// ============ FLICKER HEADLINE ============
// Char-level split with word grouping — each character runs madar's hand-tuned
// flicker-in on a 24 ms stagger, but words stay whole so they don't break
// mid-letter on narrow viewports.
function FlickerHeadline() {
  const text = "Proper exterior cleaning. No shortcuts.";
  const words = text.split(" ");
  const baseDelay = 80;
  const stepMs = 24;

  let runIndex = 0;
  return (
    <h1 className="hero-headline hero-headline-flicker" aria-label={text}>
      {words.map((word, wi) => {
        const chars = Array.from(word);
        return (
          <span key={wi} className="hw" aria-hidden="true">
            {chars.map((c, ci) => {
              const delay = baseDelay + runIndex * stepMs;
              runIndex += 1;
              return (
                <span
                  key={ci}
                  className="hc"
                  style={{ animationDelay: delay + "ms" }}
                >
                  {c}
                </span>
              );
            })}
            {wi < words.length - 1 ? (
              <span className="hc hc-space" aria-hidden="true">
                {"\u00A0"}
              </span>
            ) : null}
          </span>
        );
      })}
    </h1>
  );
}

// ============ SCENE C: STACKED CARDS ============
function SceneCards({ progress }: { progress: number }) {
  const entry = Math.min(1, progress / 0.05);
  const exit = progress < 0.94 ? 1 : Math.max(0, 1 - (progress - 0.94) / 0.06);
  const op = entry * exit;

  return (
    <div
      className="hero-stage hero-stage-cards"
      style={{
        opacity: op,
        transform: `translateY(${(1 - op) * 30}px)`,
      }}
    >
      <div className="hero-grid hero-grid-cards">
        <div className="cards-side">
          <div className="cards-kicker">
            <span className="scene-bar" /> STAGE 03 / METHOD
          </div>
          <h2 className="cards-title">How we work, in five.</h2>
          <p className="cards-sub">
            Scroll through — each card is a promise we make on every job.
          </p>
          <div className="hero-progress-rail" aria-hidden="true">
            {HERO_CARDS.map((c, i) => {
              const fill = Math.min(
                1,
                Math.max(0, (progress - c.from) / (c.to - c.from))
              );
              return (
                <div key={c.id} className="rail-slot">
                  <div className="rail-bar">
                    <div
                      className="rail-fill"
                      style={{ transform: `scaleX(${fill})` }}
                    />
                  </div>
                  <span className="rail-num">0{i + 1}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="cards-stack">
          {HERO_CARDS.map((c) => {
            const fill = (progress - c.from) / (c.to - c.from);
            let state: "below" | "active" | "above" = "below";
            if (fill < 0) state = "below";
            else if (fill >= 0 && fill < 1) state = "active";
            else state = "above";
            return (
              <HeroCard
                key={c.id}
                card={c}
                state={state}
                fill={Math.max(0, Math.min(1, fill))}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

function HeroCard({
  card,
  state,
  fill,
}: {
  card: HeroCardData;
  state: "below" | "active" | "above";
  fill: number;
}) {
  let style: React.CSSProperties = {};
  if (state === "below") {
    style = { opacity: 0, transform: "translateY(60px) scale(0.94)" };
  } else if (state === "active") {
    const o =
      fill < 0.1 ? fill * 10 : fill > 0.85 ? (1 - fill) / 0.15 : 1;
    style = {
      opacity: Math.max(0, Math.min(1, o)),
      transform: `translateY(0) scale(1)`,
    };
  } else {
    style = { opacity: 0, transform: "translateY(-40px) scale(0.97)" };
  }
  return (
    <article className={"hcard hcard-" + state} style={style}>
      <div className="hcard-kicker">
        <span className="scene-bar" /> {card.kicker}
      </div>
      <h3 className="hcard-title">{card.title}</h3>
      <p className="hcard-body">{card.body}</p>
      <dl className="hcard-stats">
        {card.stats.map(([k, v]) => (
          <div key={k} className="hcard-stat">
            <dt>{k}</dt>
            <dd className={/\{\{TBC/.test(v) ? "tbc" : ""}>{v}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
