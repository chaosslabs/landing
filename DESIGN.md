# Design System

Visual identity and design decisions for the chaosslabs landing page.

## Concept: "Digital Forge"

The site is an ideas incubator — "forged in chaos." The design leans into that metaphor: a dark, glowing, slightly industrial aesthetic with fire-inspired accents, terminal-style elements, and a sense of controlled chaos. It should feel like a hacker workshop, not a corporate homepage.

## Visual Principles

1. **Dark-first, never flat.** Pure black backgrounds are boring. Layer subtle gradients, noise, dot grids, and glowing orbs so every surface has depth.
2. **Typography carries the brand.** The wordmark is the hero — oversized, mono, with a shimmer gradient on the "oss" middle. Text does more work than illustrations.
3. **Motion is purposeful.** Animations reinforce hierarchy (staggered fade-ins draw the eye top-to-bottom) and state (hover glow, scroll cue). No gratuitous motion.
4. **Glassmorphism over solid cards.** Translucent surfaces with backdrop blur feel modern and let the background bleed through, keeping sections visually connected.
5. **Monospace for identity, sans for reading.** JetBrains Mono for the brand, labels, and UI chrome. Inter for body copy.

## Color System

Defined as CSS custom properties in `src/styles/globals.css`.

| Token | Value | Role |
|---|---|---|
| `--background` | `#050505` | Page base — nearly black, slightly warmer than pure `#000` |
| `--card` | `#0a0a0a` | Elevated surfaces |
| `--primary` | `#FF6B35` | Orange — main accent, CTAs, glows |
| `--accent` | `#FF4500` | Red-orange — secondary accent |
| `--border` | `rgba(255,255,255,0.06)` | Barely-visible dividers |

**Gradient palette for accents:** `orange-400 → red-500 → amber-500`. Used in the wordmark shimmer, value-card icons, and hover states.

**Why `#050505` over `#000`?** Pure black traps content and kills depth. A near-black gives the glows and gradients something to sit on top of.

## Typography

- **Display / brand:** JetBrains Mono — up to `text-9xl` for the hero wordmark, with `tracking-tighter` and `font-bold`.
- **Body:** Inter (300–700) — `font-light` for long-form description, `font-medium` for CTAs.
- **Labels / chrome:** JetBrains Mono, `uppercase`, `tracking-[0.3em]`, small size. Used for section eyebrows ("// our philosophy") and status tags.
- **Line height:** Tight for headings (`leading-none` on the hero), relaxed for body (`leading-relaxed`).

## Layout

- **Hero:** full-viewport (`min-h-screen`), centered, with a scroll indicator nudging users down.
- **Sections:** generous vertical padding (`py-32`), max-width containers (`max-w-4xl` for narrative sections, `max-w-6xl` for grids).
- **Spacing rhythm:** 4/8/12/16/24 — multiples of 4 via Tailwind's default scale.
- **Responsive:** mobile-first. Grid sections collapse to single column under `md`. Hero typography scales from `text-6xl` → `text-9xl`.

## Visual Effects (in `globals.css`)

| Class | What it does |
|---|---|
| `.dot-grid` | Radial-dot background pattern (32px grid, orange tint) — used in hero |
| `.noise-overlay::before` | Inline SVG fractal noise at 3% opacity — adds film-grain texture |
| `.glass` / `.glass-hover` | Translucent white (3% → 6% on hover) with `backdrop-blur`, subtle border |
| `.gradient-border` | Conic-gradient border that rotates via `@property --angle` |
| `.text-glow` | Dual `text-shadow` with orange halo |
| `.animated-underline` | Hover-expanding gradient underline |

## Animations

All keyframes defined in `globals.css`. Entrance animations are stacked with `animation-delay-{100..800}` utility classes to create a cascade on page load.

| Animation | Duration | Used for |
|---|---|---|
| `fade-in-up` | 0.6s | Entry animation for most elements |
| `fade-in` | 0.8s | Scroll indicator |
| `pulse-glow` | 3s | Status dots, gradient orbs |
| `flicker` | 4s | Flame icon in footer |
| `float` | 6s | Scroll indicator dot |
| `shimmer` | 3s | Wordmark gradient sweep |
| `rotate-border` | 4s | Conic-gradient border on glass cards (available) |

Motion preference: we do not currently honor `prefers-reduced-motion`. This is a known gap — should be added if the site grows.

## Components

### `SimpleHero.tsx`
Full-viewport landing. Composes:
- Terminal-style status badge (glass + pulsing dot)
- Oversized wordmark with gradient shimmer on "oss"
- Flanked-divider tagline ("forged in chaos")
- Two-line description
- Primary CTA (gradient button) + secondary CTA (glass)
- Scroll indicator with floating dot

### `Manifesto.tsx`
Three-column values grid: *embrace chaos*, *ship fast*, *build in public*. Each card has a gradient-icon, title (mono), description, and a hover-only bottom accent line.

### `Contributors.tsx`
Currently single-card (founder). Glass card with avatar glow ring, GitHub handle, and external-link affordance. Below it, a dashed-border CTA invites new contributors.

### `SimpleFooter.tsx`
Minimal: wordmark + tagline on the left, GitHub link on the right, copyright bar at the bottom. Consistent with the overall glass aesthetic.

## Build Pipeline

- **Tailwind v4** with `@tailwindcss/vite` plugin — JIT-compiles only the classes actually used in JSX.
- Entry CSS is `src/index.css`, which imports the Google fonts, Tailwind, and `src/styles/globals.css` (design tokens + custom utilities).
- Cloudflare Pages runs `npm run build` on push — build artifacts are gitignored.

**Historical note:** the repo previously committed a pre-compiled `index.css` with no Tailwind plugin wired up. That was replaced with a proper JIT pipeline so new utility classes (including arbitrary values) are generated at build time.

## Future Considerations

- Honor `prefers-reduced-motion` for the entrance animations.
- Add a projects/portfolio section when there are real projects to show (scaffold exists in `ProjectPortfolio.tsx`).
- Consider a light mode — all tokens are already CSS variables, so theming would be swap-in-place.
- Add OG image generation for richer link previews.
