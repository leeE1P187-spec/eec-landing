"use client";

import { ElementType, ReactNode } from "react";
import { useAppear } from "@/lib/useAppear";

type AppearTag = "div" | "section" | "article" | "li" | "header" | "aside";

type Props = {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  as?: AppearTag;
};

export default function Appear({
  children,
  delayMs = 0,
  className = "",
  as = "div",
}: Props) {
  const ref = useAppear<HTMLElement>(delayMs);
  const Tag = as as ElementType;
  return (
    <Tag ref={ref} className={("appear " + className).trim()}>
      {children}
    </Tag>
  );
}
