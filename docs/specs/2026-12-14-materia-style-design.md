# materia style — design

A fifth style next to kinetic, drawn, matrix and comic: interfaces that feel like crafted physical
objects. Light theme **Glacial Marble** (white Carrara marble, turquoise crystal energy, emerald and
amethyst accents). Dark theme **Ember Oak** (dark carved oak, embers, redstone, garnet). Design
philosophy: handcrafted digital materialism. Roughly 70% quiet usability, 20% material richness,
10% elemental surprise.

## Entry points

- `@driif/motiv/materia` (+ `/materia/action-menu`, `/materia/markdown`, `/materia/data-table`),
  sources in `src/materia/`, mirroring `src/comic/` file for file.
- `@driif/motiv/materia.css` from `src/styles/materia.css` (tokens + base + every materia component
  CSS), built by `scripts/build-css.mjs` next to `dist/fonts`.
- BEM prefix `motiv-materia-*`, every rule in `@layer motiv.*`, colors and sizes only via `--motiv-*`.

## Palette

| Token | Glacial Marble | Ember Oak |
|---|---|---|
| `--motiv-color-bg` | `#f5f7f5` | `#291b14` |
| `--motiv-color-surface` | `#fcfdfb` | `#38251b` |
| `--motiv-color-text` | `#103c40` petroleum | `#f2e2cf` warm ash |
| `--motiv-color-border` | `#6e8d89` | `#8a6a58` |
| `--motiv-color-primary` / on | `#007a73` turquoise / `#f4fffd` | `#f46a40` ember / `#1a0f0a` |
| `--motiv-color-secondary` / on | `#12634f` emerald / `#f4fffd` | `#8d1632` garnet / `#f2e2cf` |
| `--motiv-color-danger` / on | `#a3304b` / `#fff6f7` | `#ff6b4a` / `#1a0f0a` |
| success / warning | `#1e7a4e` / `#8a5a0a` | `#6fcf8f` / `#f2b34a` |
| `--motiv-materia-energy` | `#21e2ce` aquamarine | `#ff591c` ember |
| `--motiv-materia-glow` | `#97fff1` crystal | `#ffab52` fire |
| `--motiv-materia-rare` | `#7a4bae` amethyst | `#f44336` molten coral |
| `--motiv-materia-deep` | `#102e35` deep ocean | `#160e0b` charcoal |

Text pairs checked ≥ 4.5:1 (primary on bg and surface, on-* on fills); borders ≥ 3:1. No gold in
the light theme; amethyst is rare (selection highlights, success shimmer, the odd crystal).

## Materials (tokens in `materia.css`)

- `--motiv-materia-ground`: the page material, layered `background-image`. Marble: SVG
  `feTurbulence` veins (turbulence ridges → thin veins), a fine crystalline grain and a few faint
  turquoise fissures, tiles of different sizes so no repeat shows. Oak: stretched fractal noise
  for grain and fibres, darker charcoal patches, a faint warm glow. Utility class
  `.motiv-materia-ground` puts it on any element (the site puts it on `<body>`).
- `--motiv-materia-slab`: a raised piece of the material (lighter marble / aged oak with grain),
  `--motiv-materia-grain`: the grain alone, for small parts.
- `--motiv-materia-cut-sm|cut|cut-lg`: chipped-corner `clip-path` polygons, every corner cut by a
  different amount. `--motiv-materia-carve-sm|carve|carve-lg`: unequal `border-radius` pairs.
- `--motiv-materia-depth-1|2|3`: raised stone/wood (top highlight, bottom bevel, soft cast shadow).
  `--motiv-materia-inset`: a recessed engraving/channel. `--motiv-materia-engrave`: `text-shadow`
  for carved lettering. `--motiv-materia-glow-shadow`: the light the energy spills on its material.
- Motion: `--motiv-materia-breath` (slow pulse, ~5s), `--motiv-ease` gentle with inertia.

**Construction rule:** a clipped silhouette never clips the focus ring. The element stays a plain
box (outline focus ring with `--motiv-focus-ring` colors, `outline-offset`), and the material sits
in a `::before` layer with the `clip-path`; energy/glow in `::after`. Different components use
different constructions: chipped tablets (Button), unequal carved radii (Card, fields), engraved
channels sunk into the ground (Progress, Slider track, Switch), round seals (IconButton, Radio),
gem inlays (Checkbox, Badge dot), no visible border at all (Tabs, Nav, Link).

## Type

EB Garamond (display: headings, card titles, dialog titles, large numerals, italic accents
synthesised only where text is large) and Inter (body, inputs, labels), shipped as woff2 in
`src/styles/fonts/` with their OFL texts. Headings regular weight in petroleum/warm ash; display
headings may take the mineral fill (`background-clip: text` with the slab texture plus colour) —
large text only. No uppercase-heavy UI.

## Interaction

- Hover: the material wakes (local light, a sliver of energy in the veins/grain), depth +1.
- Press: the piece sinks into its setting (translateY 1px, depth to inset), no layout shift.
- Selected: sustained inner illumination (energy colour glow), engraved symbol lit.
- Success: one travelling pulse along the vein/groove. Loading: a glowing vein travelling or a
  slow celestial orbit.
- Theme switch (`ThemeToggle`): when the browser supports View Transitions, the new theme is
  revealed through a fracture-shaped mask; otherwise an instant swap.
- `prefers-reduced-motion: reduce` turns off every decorative animation and transform; state
  changes stay as colour/illumination changes.

## Parity

Every category in `site/src/catalog.mjs` `categories`, with the generic name and the same props the
comic component takes (which are the matrix/kinetic/drawn props; see `src/docs/Parity.mdx`),
reusing the same `src/utils/*` hooks. Comic-only props (`bursts`) are not taken over. Heavy
components behind the materia subpaths exactly as comic does.

## Materia-only components (style-specific sections, `category: null`)

- `RuneScale` — intensity control: ~20 individually shaped rune stones/tablets, each engraved with
  its own glyph, lighting up to the value. `role="slider"`, click, drag, touch, arrows/Home/End/
  PageUp/PageDown. Props `value`, `defaultValue`, `onValueChange`, `max` (20), `label`,
  `valueText`.
- `Astrolabe` — celestial progress dial: engraved ring with measurement marks, a rotating
  rete, a crystal/ember pointer. `role="progressbar"`, `value`, `max`, `label`, indeterminate
  without `value` (slow orbit).
- `MoonPhases` — progress as a row of moon phases lighting up. `role="progressbar"`.
- `Orrery` — loading indicator: little bodies orbiting a crystal/ember core. `role="status"`.
- `SortableList` — drag-and-drop reorderable list of stone/wood tablets. Pointer, touch and
  keyboard (Space/Enter lifts, arrows move, Space/Enter drops, Escape cancels), live-region
  announcements, all strings props with English defaults. Controlled: `items`, `onReorder`.
- `Board` — drag-and-drop columns (kanban): cards move within and between columns, same input
  model plus Left/Right to change column.
- `Inlay` — drag gems into sockets: assign items to named slots (drag, or keyboard pick + move +
  drop), sockets glow when a gem is set.
- `RelicCard` — a card whose surface material peels back on hover/focus to reveal the material
  beneath (marble over crystal, charred oak over ember).
- `Divider` — engraved ornamental separator with a small inlaid star/crystal.
- `Eclipse` — interactive illustration: a celestial eclipse (emerald corona / fiery corona) whose
  light follows the pointer; decorative (`aria-hidden`) unless labelled.

Drag and drop is hand-rolled (no dependency): one internal hook, `src/materia/dnd/useDragList.ts`,
on Pointer Events with pointer capture and `touch-action: none` on handles, no document-level
listeners kept after a drag, SSR safe.

## Site

`/materia/` home with a release/observatory use case (`site/src/showcase/MateriaObservatory.tsx`),
the token playground, one page per section, and the four example apps (Overview, Dashboard,
Settings, Inbox) in materia.
