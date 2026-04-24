# Enhanced Exterior Cleaning — landing page

Next.js 14 landing page for EEC (Hertfordshire-based exterior cleaning).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Stack

- **Next.js 14** (App Router) + React 18 + TypeScript
- **Lenis** — lerp'd smooth scroll
- Pure CSS animation — no GSAP / Framer / Three.js

## Structure

```
app/          App Router entry + global styles
  layout.tsx    — mounts LenisProvider + SectionThemer
  page.tsx      — section composition
  globals.css   — design system, keyframes, utilities
components/   Section components
  Hero.tsx      — 3 stacked sticky scenes with per-scene scroll progress
  SectionThemer.tsx — swaps [data-theme] on <html> as sections cross viewport
  ...
lib/
  useAppear.ts  — IntersectionObserver reveal hook
```

## Notable behaviours

- **Hero** pins across ~1000svh of scroll with overlapping cross-fades between Intro → Diagnose → Method scenes.
- **Flicker headline** uses a hand-tuned irregular opacity ladder (`.214`, `.844`, `.288`) with 24 ms char stagger, scoped by word so it never breaks mid-letter.
- **Themes** (`dark` / `surface` / `light`) are declared per section via `data-theme`; `SectionThemer` picks the most-intersecting one and writes to `<html data-theme>`, which the nav reads via CSS variable tokens.
- **All transitions** share `var(--ease-swift)` (`cubic-bezier(.7, 0, .3, 1)`) for a single consistent motion feel.
- **Reduced motion** is respected throughout — Lenis bypassed, flicker/appear/glitch animations disabled.

## Deploy

One-click on [Vercel](https://vercel.com/new) — no config needed, auto-detects Next.js.
