"use client";

import { useState } from "react";
import SectionHead from "./SectionHead";
import Icon from "./Icon";
import Appear from "./Appear";

const PKG_SERVICES = [
  "Artificial Grass",
  "Driveways",
  "Patios",
  "Decking",
  "Roof Soft-Wash",
  "Gutters",
  "Render / UPVC / Facade",
];

type TierData = { price: string; unit: string; extra: string; items: string[] };
type PkgData = { silver: TierData; gold: TierData; fineprint: string };

const PKG_DATA: Record<string, PkgData> = {
  "Artificial Grass": {
    silver: {
      price: "£160",
      unit: "Up to 50 m²",
      extra: "Each additional m² at £1.50",
      items: [
        "Debris removal (excl. pet waste)",
        "Chemical wash & disinfectant",
        "Power brush",
      ],
    },
    gold: {
      price: "£180",
      unit: "Up to 50 m²",
      extra: "Each additional m² at £1.50",
      items: [
        "Debris removal (excl. pet waste)",
        "Chemical wash & disinfectant",
        "Power brush",
        "Deodoriser",
        "Low pressure wash",
      ],
    },
    fineprint:
      "Specialist pet odours, sand infill and pet-specialist infills available upon quotation. Access to tap required. Pet odour removal cannot be guaranteed without specialist treatment.",
  },
};

function pkgFor(svc: string): PkgData {
  if (PKG_DATA[svc]) return PKG_DATA[svc];
  return {
    silver: {
      price: "From £{{TBC}}",
      unit: "{{TBC — coverage}}",
      extra: "{{TBC — additional m² rate}}",
      items: [
        "{{TBC — line item}}",
        "{{TBC — line item}}",
        "{{TBC — line item}}",
      ],
    },
    gold: {
      price: "From £{{TBC}}",
      unit: "{{TBC — coverage}}",
      extra: "{{TBC — additional m² rate}}",
      items: [
        "{{TBC — line item}}",
        "{{TBC — line item}}",
        "{{TBC — line item}}",
        "{{TBC — line item}}",
        "{{TBC — line item}}",
      ],
    },
    fineprint: "{{TBC — service-specific notes}}",
  };
}

function TierCard({
  tier,
  data,
  featured,
}: {
  tier: "SILVER" | "GOLD";
  data: TierData;
  featured?: boolean;
}) {
  const isGold = tier === "GOLD";
  const hasTBC = /\{\{TBC/.test(data.price);
  return (
    <article
      className={
        "tier " +
        (isGold ? "tier-gold" : "tier-silver") +
        (featured ? " tier-featured" : "")
      }
    >
      <div className="tier-ring" aria-hidden="true" />
      <header className="tier-head">
        <div className={"tier-badge tier-badge-" + tier.toLowerCase()}>
          <span className="tier-chip-glow" />
          {tier}
        </div>
        {featured && <span className="tier-pill">Most chosen</span>}
      </header>
      <div className="tier-price">
        <span className={"tier-price-num" + (hasTBC ? " tbc" : "")}>{data.price}</span>
        <span className="tier-price-unit">{data.unit}</span>
      </div>
      <ul className="tier-items">
        {data.items.map((it, i) => (
          <li
            key={i}
            className={"tier-item" + (/\{\{TBC/.test(it) ? " tbc" : "")}
          >
            <span className="tier-check">
              <Icon name="check" size={16} />
            </span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
      <div className={"tier-extra" + (/\{\{TBC/.test(data.extra) ? " tbc" : "")}>
        {data.extra}
      </div>
      <a
        href="#quote"
        className={"btn " + (isGold ? "btn-gold" : "btn-ghost") + " tier-cta"}
      >
        Book {tier === "GOLD" ? "Gold" : "Silver"}
        <Icon name="arrow" size={14} />
      </a>
    </article>
  );
}

export default function Packages() {
  const [active, setActive] = useState("Artificial Grass");
  const pkg = pkgFor(active);
  return (
    <section className="sec sec-packages" id="packages" data-theme="surface">
      <div className="sec-inner">
        <SectionHead
          kicker="SILVER & GOLD PACKAGES"
          title="Two tiers. Honest numbers. Same careful work."
          sub="Pick the service to see what's included. Artificial Grass is priced in full — the rest are being quoted per job until we finalise fixed rates."
        />
        <div className="pkg-tabs" role="tablist">
          {PKG_SERVICES.map((s) => (
            <button
              key={s}
              role="tab"
              aria-selected={s === active}
              className={"pkg-tab" + (s === active ? " pkg-tab-on" : "")}
              onClick={() => setActive(s)}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="pkg-grid">
          <Appear delayMs={0}>
            <TierCard tier="SILVER" data={pkg.silver} />
          </Appear>
          <Appear delayMs={120}>
            <TierCard tier="GOLD" data={pkg.gold} featured />
          </Appear>
        </div>
        <p className="pkg-fineprint">{pkg.fineprint}</p>
      </div>
    </section>
  );
}
