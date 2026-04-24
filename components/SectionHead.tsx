"use client";

import { useAppear } from "@/lib/useAppear";

export default function SectionHead({
  kicker,
  title,
  sub,
  align = "left",
}: {
  kicker: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
}) {
  const ref = useAppear<HTMLElement>();
  return (
    <header ref={ref} className={`shead shead-${align} appear`}>
      <div className="shead-kicker">
        <span className="shead-bar" /> {kicker}
      </div>
      <h2 className="shead-title">{title}</h2>
      {sub && <p className="shead-sub">{sub}</p>}
    </header>
  );
}
