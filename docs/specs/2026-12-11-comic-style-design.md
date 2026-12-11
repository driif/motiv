# comic style — design

A fourth style next to kinetic, drawn and matrix: old-school comic book meets retro game. Ink
outlines, hand-cut (wobbly) corners, hard offset shadows, halftone dots, speed lines, starburst
lettering, and onomatopoeia ("POW!", "BAM!", "BOOM!") popping where you click.

## Entry points

- `@driif/motiv/comic` (+ `/comic/action-menu`, `/comic/markdown`, `/comic/data-table`), sources
  in `src/comic/`, mirroring `src/matrix/` file for file.
- `@driif/motiv/comic.css` from `src/styles/comic.css` (tokens + base + every comic component CSS),
  built by `scripts/build-css.mjs` next to `dist/fonts`.
- BEM prefix `motiv-comic-*`, every rule in `@layer motiv.*`, colors and sizes only via `--motiv-*`.

## Look

- Palette, light ("day edition"): warm paper page with a faint halftone dot texture, near-white
  paper surfaces, ink (`#1b1418`-ish) text, borders and offset shadows. **Primary orange**, **secondary
  green**, gold as the burst/highlight accent, red danger. Text on orange and green is ink, not
  white (contrast). Dark ("night edition"): deep warm-dark page, slightly lighter panels, cream
  text; outlines and shadows stay strong. WCAG AA for text in both themes.
- Type: Bangers (display: headings, buttons, badges, tabs, burst lettering; uppercase-ish, letter
  spacing) and Nunito (body, inputs). Both shipped as woff2 in `src/styles/fonts/` with their OFL
  texts (`Bangers-OFL.txt`: Copyright 2010 The Bangers Project Authors; `Nunito-OFL.txt`: Copyright
  2014 The Nunito Project Authors), declared in `comic.css` like drawn declares Caveat.
- Shape: 3px ink line, wobbly `border-radius` pairs (`10px 4px 12px 5px / 5px 11px 4px 12px`
  and larger), hard shadows `3px 3px 0`, `6px 6px 0`. Hover lifts (translate -2px, bigger shadow),
  press sinks (translate to the shadow, shadow 0). Hatch that "boils" on hover for buttons.
- Motion: springy (`cubic-bezier(0.34, 1.56, 0.64, 1)`), short. Everything decorative is off under
  `prefers-reduced-motion: reduce`.
- Reference implementation (read-only, do not copy names or brand): a private comic prototype
  the user made (`comic.css`, `comic.js`, `styleguide.html`). Take visual technique from it (burst clip-path + ink drop-shadows, bubbles
  with inked tails, captions, halftone, hatch boil, speed lines, trading card tilt/foil/flip, HUD
  meters, RPG dialogue). **Never mention the prototype's product names or its mascot** anywhere — content
  is generic or about motiv itself.

## Parity

Every category in `site/src/catalog.mjs` `categories`, with the generic name and the same props
the matrix version takes (read `src/docs/Parity.mdx` and the matrix component, reuse the same
`src/utils/*` hooks and kinetic prop types). Heavy components behind the comic subpaths exactly as
matrix does.

## Comic flourishes on parity components

- `Button` (and `IconButton`): on click, an onomatopoeia burst pops at the pointer (gold/orange/green
  starburst with Bangers lettering, scale-in then fade, `aria-hidden`), cycling through
  `bursts` (prop, default `['POW!', 'BAM!', 'BOOM!', 'ZAP!', 'WHAM!']`; `[]` turns it off). Rendered
  from React state through a portal into the nearest `dialog`/`[popover]` or `body`, fixed at the
  pointer so no ancestor clips it; no document-level listeners, no `Math.random` in render; skipped
  under reduced motion.
- `Card`: an inked comic panel; hover lift when interactive.
- `Tooltip`: a speech bubble. `Toast`: a caption box that slams in. `Dialog`/`Confirm`: a big panel,
  Confirm's destructive action may BAM. `Progress`: a game HUD meter. `Accordion`: RPG dialogue
  boxes. `Tabs`/`SegmentedControl`/`Chips`: inked stickers. `Badge`: sticker. `Table`: inked grid,
  header in Bangers.

## Comic-only components (style-specific sections, `category: null`)

- `Burst` — starburst lettering (`children`, `tone`: gold | orange | green, `size` via CSS var),
  decorative unless given an accessible name.
- `SpeechBubble` — bubble with an inked tail (`tail`: left | right | bottom, `variant`: speech |
  thought).
- `Caption` — narration caption box (tone gold | orange | green).
- `TradingCard` — a collectible card with pointer tilt and foil shine (fine pointer, no reduced
  motion) and a flip button revealing the back; the hidden face is `inert`.

## Site

- `comic` added to `styles` in `site/src/catalog.mjs`, a catalog section per component, demos in
  `site/src/demos/comic/`, previews in `site/src/pages/preview/comic/`, a style landing
  `site/src/pages/comic/index.astro`, the three example apps in `site/src/examples/comic/`.
- New example app **Overview**, the same page in every style (`site/src/examples/<style>/Overview.tsx`):
  a landing page about motiv itself — hero, the four styles, what ships (entries, subpaths, CSS
  files, tokens), component groups with counts, a live mini playground of controls, getting
  started code, FAQ, call to action — built only from that style's components. The home page
  features it with a style switch, so a visitor flips the identical page between styles.
