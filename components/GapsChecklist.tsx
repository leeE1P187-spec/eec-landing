"use client";

import { useState } from "react";

const GAPS = [
  {
    section: "Brand & Identity",
    items: [
      "Real circular logo asset (current is placeholder)",
      "Hero photography or video loop (currently abstract dashboard only)",
      "Confirm 'Trusted by 100s' wording is OK as displayed",
    ],
  },
  {
    section: "Insurance & Credentials",
    items: [
      "Public Liability cover amount — £{{TBC}}M (used in hero, meta strip, accreditation badge)",
      "Confirm DBS status wording",
      "Which actual accreditations are held (Google 5★, Checkatrade, Which?, TrustATrader — all currently placeholder pills)",
    ],
  },
  {
    section: "Pricing — Silver & Gold (per service)",
    items: [
      "Driveways — Silver & Gold prices, coverage, line items, additional rate, fine print",
      "Patios — same as above",
      "Decking — same as above",
      "Roof Soft-Wash — same as above",
      "Gutters — same as above",
      "Render / UPVC / Facade — same as above",
      "Artificial Grass: PRICING CONFIRMED (£160 / £180), shown correctly",
    ],
  },
  {
    section: "Key Figures block",
    items: [
      "Surfaces restored (m²)",
      "Years serving Hertfordshire",
      "5-star review count",
    ],
  },
  {
    section: "Case Study — Stevenage driveway",
    items: [
      "Real before photo — 115 m² block paving driveway & path",
      "Real after photo — same",
      "Customer quote (with first name + area)",
      "Confirm duration / method (currently '2 days on site, rotary + soft-wash')",
    ],
  },
  {
    section: "Service card photos (all 7)",
    items: [
      "Driveways — sample job photo",
      "Patios — sample job photo",
      "Decking — sample job photo",
      "Artificial Grass — sample job photo",
      "Roof Soft-Wash — sample job photo",
      "Gutters — sample job photo (ideally CCTV still)",
      "Render / UPVC / Facade — sample job photo",
    ],
  },
  {
    section: "Footer — Contact & Legal",
    items: [
      "Phone number",
      "Email address",
      "Company registration number",
      "Privacy policy + T&Cs URLs",
      "Confirm sister-business handle wording",
    ],
  },
];

export default function GapsChecklist() {
  const [open, setOpen] = useState(false);
  const total = GAPS.reduce((a, g) => a + g.items.length, 0);
  return (
    <>
      <button
        className="gaps-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label="Show gaps checklist"
      >
        <span className="gaps-fab-dot" /> {open ? "Close" : "Gaps"} · {total} items
      </button>
      {open && (
        <div className="gaps-panel" role="dialog" aria-label="Gaps checklist">
          <header className="gaps-head">
            <div>
              <div className="gaps-kicker">NEED FROM CLIENT</div>
              <h3>Gaps &amp; {"{{TBC}}"} checklist</h3>
            </div>
            <button className="gaps-close" onClick={() => setOpen(false)}>
              ×
            </button>
          </header>
          <div className="gaps-scroll">
            {GAPS.map((g) => (
              <section key={g.section} className="gaps-group">
                <h4>{g.section}</h4>
                <ul>
                  {g.items.map((it) => (
                    <li key={it} className={/CONFIRMED/.test(it) ? "gaps-done" : ""}>
                      <span className="gaps-check" />
                      {it}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
