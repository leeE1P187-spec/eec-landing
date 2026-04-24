"use client";

import { useRef } from "react";
import SectionHead from "./SectionHead";
import PhotoSlot from "./PhotoSlot";
import Icon from "./Icon";
import Appear from "./Appear";

type SvcIcon =
  | "driveway"
  | "patio"
  | "decking"
  | "grass"
  | "roof"
  | "gutter"
  | "render";

const SERVICES: { icon: SvcIcon; name: string; desc: string }[] = [
  {
    icon: "driveway",
    name: "Driveways",
    desc: "Block paving, tarmac, concrete. Moss, weeds and years of grime — lifted, rinsed, sealed.",
  },
  {
    icon: "patio",
    name: "Patios",
    desc: "Flagstones and slabs brought back to their proper colour. Re-sanded joints if you need them.",
  },
  {
    icon: "decking",
    name: "Decking",
    desc: "Soft-wash for softwood, careful pressure for hardwood. No furred grain, no gouges.",
  },
  {
    icon: "grass",
    name: "Artificial Grass",
    desc: "Debris out, chemical wash in, power-brushed back upright. Deodoriser on the Gold.",
  },
  {
    icon: "roof",
    name: "Roof Soft-Wash",
    desc: "Low-pressure treatment that kills moss at the root. No tile displacement, no broken ridge.",
  },
  {
    icon: "gutter",
    name: "Gutters",
    desc: "Full clearance with CCTV verification — you see the before and after, not just a photo of leaves.",
  },
  {
    icon: "render",
    name: "Render, UPVC & Facade",
    desc: "Algae, diesel film, general grime off render, cladding and frames. Safe on coatings.",
  },
];

export default function WhatWeClean() {
  const trackRef = useRef<HTMLDivElement>(null);
  const move = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".svc-card") as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 16;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return (
    <section className="sec sec-services" id="services" data-theme="dark">
      <div className="sec-inner">
        <div className="sec-head-row">
          <SectionHead
            kicker="WHAT WE CLEAN"
            title="Seven surfaces, one proper job."
            sub="If it's outside and it's gone dull, tell us what it is — odds are we do it."
          />
          <div className="carousel-ctrls">
            <button
              className="cc-btn"
              aria-label="Scroll left"
              onClick={() => move(-1)}
            >
              <Icon name="arrow" size={18} />
            </button>
            <button
              className="cc-btn cc-btn-flip"
              aria-label="Scroll right"
              onClick={() => move(1)}
            >
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
        <div className="svc-track" ref={trackRef}>
          {SERVICES.map((s, i) => (
            <Appear key={s.name} as="article" delayMs={i * 70} className="svc-card">
              <div className="svc-photo">
                <PhotoSlot label={s.name + " — placeholder, dark job shot"} />
              </div>
              <div className="svc-body">
                <div className="svc-icon">
                  <Icon name={s.icon} size={26} />
                </div>
                <h3 className="svc-name">{s.name}</h3>
                <p className="svc-desc">{s.desc}</p>
                <div className="svc-meta">
                  <span className="svc-num">0{i + 1}</span>
                  <span className="svc-line" />
                  <span className="svc-avail">Available now</span>
                </div>
              </div>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
