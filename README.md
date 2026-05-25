# Lattice Subsea

The future of subsea robotics.

A single-page hero site for **Lattice Subsea** — autonomous undersea robotics.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Pure-SVG visuals (no canvas, no client JS for the background)

## Get started

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Build

```bash
npm run build
npm start
```

## Project structure

```
src/
├── app/
│   ├── globals.css      # tokens, fonts, focus styles
│   ├── layout.tsx       # metadata, fonts, favicon SVG
│   └── page.tsx         # composes Nav + Hero + Footer
└── components/
    ├── Logo.tsx              # lattice diamond mark + wordmark
    ├── LatticeBackground.tsx # depth gradient, lattice grid, marine snow
    ├── Nav.tsx
    ├── Hero.tsx              # headline + sonar-style instrument panel
    └── Footer.tsx
```

## Design notes

- **Palette** — `abyss` (deep blacks/navies), `tide` (mint–teal), `beacon` (cyan).
  Defined as Tailwind tokens in `tailwind.config.ts`.
- **Type** — Space Grotesk for display, Inter for body, JetBrains Mono for
  telemetry labels.
- **Motion** — All decorative motion respects `prefers-reduced-motion`.
- **Accessibility** — All decorative SVGs are `aria-hidden`; focus rings use a
  high-contrast tide-400 outline; CTAs have proper touch targets (44px+).

Contact: founders@latticesubsea.com
