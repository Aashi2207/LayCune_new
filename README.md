# LayCune — AI consulting agency website

A single-page site for LayCune, built with React 18, TypeScript, Tailwind CSS, Framer Motion and Lucide React, bundled by Vite.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # serve the production build locally
```

Deploying: `npm run build`, then upload `dist/`. On Vercel or Netlify the defaults (build `npm run build`, output `dist`) work as-is.

## Brand palette

Sampled straight from your logo file, so nothing drifts:

| Token | Hex | Use |
| --- | --- | --- |
| `ink` | `#070C12` | Page background |
| `surface` | `#0E1822` | Raised cards |
| `navy` | `#1C2E3F` | Logo navy — borders, light-section text |
| `navyLt` | `#2A4359` | Card borders |
| `gold` | `#C7A34D` | Logo gold — accents, CTAs |
| `goldLt` | `#E2C783` | Highlights |
| `goldDk` | `#8A6D26` | Gold that stays legible on ivory |
| `mist` | `#DDE6EF` | Body text on dark |
| `muted` | `#93A7B8` | Secondary text |
| `ivory` | `#F6F3EC` | Services section background |

Every text/background pair on the site was checked against WCAG: all pass AA, most clear AAA. Two rules worth keeping if you edit colours — never put gold text on the ivory section (use `goldDk`), and never put white text on gold (use `ink`).

## Structure

```
src/
  App.tsx                  section order
  data/site.ts             ALL copy, nav, services, case studies  ← edit here first
  components/
    FadeIn.tsx             scroll-triggered entrance wrapper
    Magnet.tsx             cursor-following magnetic hover
    AnimatedText.tsx       character-by-character scroll reveal
    ContactButton.tsx      primary gold CTA
    GhostButton.tsx        secondary outline CTA
  sections/
    HeroSection.tsx        nav, display heading, magnetic emblem
    MarqueeSection.tsx     two scroll-driven capability rows
    AboutSection.tsx       "How we work" + stats
    ServicesSection.tsx    ivory panel, five services
    WorkSection.tsx        sticky stacking case-study cards
    ContactSection.tsx     CTA + footer
public/
  logo.png                 logo, background removed
  logo-light.png           logo recoloured for dark backgrounds (used in nav/footer)
  mark.png / mark-light.png  the chevron mark alone
  favicon.svg
  visuals/                 generated navy+gold graphics (tiles, case images, decorative objects)
```

## Things to change before launch

0. **`public/hero-character.png`** — this file does not exist yet. The hero expects a transparent PNG of the 3D character, roughly square, chest up. Until you add it the hero silently falls back to the brand emblem, so the page still works. Drop the file in and it appears with no code change.
1. **`src/data/site.ts`** — real email, real booking link, real LinkedIn. `CONTACT` sits at the top. Hero headline and sub-line live here too, under `HERO`.
2. **Case studies** — the three in `CASE_STUDIES` are illustrative placeholders. Replace the copy and drop real screenshots into `public/visuals/`. There is a disclaimer line at the bottom of the Work section; delete it once the studies are real.
3. **"View case study" buttons** currently point at `#contact`. Give them real URLs, or remove them until the pages exist.
4. **Fonts** — the site uses Poppins because it is the closest match to your logo's wordmark. If you have the actual logo typeface, swap the Google Fonts link in `index.html` and `fontFamily` in `tailwind.config.js`.
5. **Marquee tiles** — the fourteen capability labels live in `CAPABILITIES`. Swap the generated SVGs for product screenshots when you have them; tiles are 420×270.

## Notes on behaviour

- The marquee rows translate on scroll position, not on a timer, so they stay still when the page does.
- The magnetic emblem only responds to a mouse; touch devices simply see the static emblem.
- `prefers-reduced-motion` disables smooth scrolling. Framer Motion entrance animations still run — if you want them fully off, gate the `FadeIn` transition on `useReducedMotion()`.
