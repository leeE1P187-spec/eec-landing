"use client";

import { useEffect, useRef, useState } from "react";
import { useAppear } from "@/lib/useAppear";

type Stat = { k: string; target: number | null; unit: string; tbcLabel?: string };

const STATS: Stat[] = [
  { k: "Surfaces restored", target: null, unit: "m²", tbcLabel: "{{TBC}}" },
  { k: "Years serving Hertfordshire", target: null, unit: "yrs", tbcLabel: "{{TBC}}" },
  { k: "5-Star reviews", target: null, unit: "", tbcLabel: "{{TBC}}" },
];

function useCountUp(target: number | null, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (target == null || !active) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, active, duration]);
  return value;
}

function StatCell({ stat, index, active }: { stat: Stat; index: number; active: boolean }) {
  const value = useCountUp(stat.target, active);
  const showTbc = stat.target == null;
  const ref = useAppear<HTMLDivElement>(index * 120);
  return (
    <div ref={ref} className="stat appear">
      <div className={"stat-num" + (showTbc ? " tbc" : "")}>
        {showTbc ? stat.tbcLabel : value.toLocaleString("en-GB")}
        {stat.unit && <span className="stat-unit">{stat.unit}</span>}
      </div>
      <div className="stat-label">{stat.k}</div>
      <div className="stat-index">0{index + 1}/0{STATS.length}</div>
    </div>
  );
}

export default function KeyFigures() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="sec sec-stats" data-theme="dark">
      <div className="sec-inner">
        <div className="stats-wrap" ref={wrapRef}>
          {STATS.map((s, i) => (
            <StatCell key={s.k} stat={s} index={i} active={active} />
          ))}
          <div className="stats-glow" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
