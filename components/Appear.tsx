"use client";

import { ReactNode } from "react";
import { useAppear } from "@/lib/useAppear";

type Props = {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li" | "header";
};

export default function Appear({
  children,
  delayMs = 0,
  className = "",
  as = "div",
}: Props) {
  const ref = useAppear<HTMLDivElement>(delayMs);
  const Tag = as as any;
  return (
    <Tag ref={ref} className={("appear " + className).trim()}>
      {children}
    </Tag>
  );
}
