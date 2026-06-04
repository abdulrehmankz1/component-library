# Component Library — Reusable Sections & Buttons

A standalone **Next.js 14 + TypeScript + Tailwind** prototype that hosts a set of
polished, reusable marketing components. The single demo page (`/`) stacks every
component so you can preview them and copy any file into a new website — and each
section ships with a **"See prompt"** button that hands you the exact code/prompt
to rebuild it.

> **What can change:** colours (the colour tokens in `src/styles/globals.css`) and
> the **data arrays** at the top of each component.
> **What stays the same:** layout, animation, hover effects, and copy structure.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## "See prompt" feature

Every section in the showcase has a white **✦ See prompt** pill next to its label.
Click it to open a modal containing a ready-to-paste prompt:

- An instruction header telling the assistant to **reproduce the component exactly**
  (no redesign, no "improvements"), followed by the component's **real source** in a
  ` ```tsx ` block.
- A **Copy prompt** button — paste it into Claude and you get the same component back,
  nothing changed.

The source is read **from the actual file at runtime** (not hardcoded), so the prompt
always matches the current code. The Buttons entry bundles every button component's
source together.

| File | Role |
| --- | --- |
| `src/lib/source.ts` | Server helper that reads a component's raw source |
| `src/components/ui/PromptButton.tsx` | The "See prompt" pill + copy modal |
| `src/app/page.tsx` | Wires a prompt into each section's `<Marker>` |

## Tech

- Next.js 14 (App Router), TypeScript
- Tailwind CSS (CSS-variable colour tokens, dark by default + optional `html.light`)
- framer-motion + GSAP (`@gsap/react`, `ScrollTrigger`) for animation
- lucide-react for icons
- shadcn-style primitives (`cva` button, `cn` helper)

## Fonts (roles)

| Tailwind family | Font | Used for |
| --- | --- | --- |
| `font-display` | Bebas Neue | big uppercase headings |
| `font-grotesk` | Space Grotesk | body copy |
| `font-label` | Barlow Condensed | eyebrows / button labels |
| `font-mono` | Space Mono | counters / meta labels |
| `font-editorial` | DM Serif Display | (available, optional) |

## Theme — Electric Indigo

The whole kit is driven by CSS-variable colour tokens in `src/styles/globals.css`
(space-separated RGB so Tailwind's `<alpha-value>` works). Current palette:

| Token (`--color-…`) | Tailwind class | Dark | Light |
| --- | --- | --- | --- |
| `background` | `bg-background` | `#0B0B16` midnight indigo | `#F2F1FA` |
| `surface` | `bg-surface` | `#14142A` | `#FBFBFF` |
| `foreground` | `text-foreground` | `#ECEAF7` soft white | `#14122A` |
| `muted` | `text-muted` | `#8E8AB5` | `#6A6790` |
| `accent` | `bg-accent` / `text-accent` | `#6D5DF5` electric violet | `#6D5DF5` |
| `accentDeep` | `bg-accentDeep` | `#3B2FB0` | `#3B2FB0` |
| `rule` | `border-rule` | `#1E1B3A` | `#DEDCF0` |

### Recolour in one place

Edit the tokens in `src/styles/globals.css` (both `:root` and `html.light`) — the
`accent` token is the brand colour and flows through every component automatically.
Two components also hold hardcoded per-slide hexes for their multi-colour layouts:
`sections/HorizontalCarousel.tsx` and `layout/CustomCursor.tsx`.

## Components

| # | Component | File | Export |
| --- | --- | --- | --- |
| 1 | Buttons | `ui/BleedButton`, `ui/RedButton`, `ui/GhostButton`, `ui/button`, `ui/MagneticButton` | mixed |
| 2 | MarqueeTicker | `sections/MarqueeTicker.tsx` | default |
| 3 | ServicesGrid | `sections/ServicesGrid.tsx` | default |
| 4 | HorizontalCarousel | `sections/HorizontalCarousel.tsx` | default |
| 5 | ManifestoGrid | `sections/ManifestoGrid.tsx` | default |
| 6 | AboutValues | `about/AboutValues.tsx` | named |
| 7 | AboutTimeline | `about/AboutTimeline.tsx` | named |
| 8 | AboutStandard (expand-on-hover slider) | `about/AboutStandard.tsx` | named |
| 9 | ServicesAutomated | `services/ServicesAutomated.tsx` | named |
| 10 | ServicesTiers | `services/ServicesTiers.tsx` | named |
| 11 | ServicesHowItWorks | `services/ServicesHowItWorks.tsx` | named |
| 12 | FAQ | `events/FAQ.tsx` | named |
| 13 | ReadyCTA | `sections/ReadyCTA.tsx` | default |

Shared helpers: `ui/ChapterReveal.tsx` (per-char heading reveal) and
`layout/CustomCursor.tsx` (custom dot+ring cursor; reads `data-cursor` /
`data-cursor-theme` attributes that the components already set).

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx        # fonts, metadata, CustomCursor mount
│  └─ page.tsx          # showcase — stacks all 13 sections + "See prompt"
├─ components/
│  ├─ about/            # AboutValues, AboutTimeline, AboutStandard
│  ├─ events/           # FAQ
│  ├─ layout/           # CustomCursor
│  ├─ sections/         # Marquee, ServicesGrid, Carousel, Manifesto, ReadyCTA
│  ├─ services/         # ServicesAutomated, ServicesTiers, ServicesHowItWorks
│  └─ ui/               # buttons, ChapterReveal, PromptButton
├─ lib/
│  ├─ source.ts         # reads component source for the "See prompt" feature
│  └─ utils.ts          # cn() helper
└─ styles/
   └─ globals.css       # colour tokens + base styles
```
