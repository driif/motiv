# @driif/motiv

## 0.44.0

### Minor Changes

- e7da0ca: Comic: SplitButton's main action now bursts like any comic Button (its menu toggle stays quiet), and selected Select options, SegmentedControl, Chips and Switch use `--motiv-color-on-primary`/`--motiv-color-on-secondary` text so re-themed accents keep their contrast.

## 0.43.0

### Minor Changes

- ede9e5a: New comic style: `@driif/motiv/comic` and `comic.css` cover every component category with inked panels, hard shadows, halftone dots and click bursts, plus `Burst`, `SpeechBubble`, `Caption` and `TradingCard`.

## 0.42.0

### Minor Changes

- 9e3c4c2: Add `ActionMenu` and `SplitButton` in the drawn and matrix looks, imported from `@driif/motiv/drawn/action-menu` and `@driif/motiv/matrix/action-menu`, with the same props as the kinetic ones.
- 9e3c4c2: Drawn and matrix now export `Badge` with the kinetic props: a pencil-outlined handwritten tag in drawn, an uppercase terminal tag in matrix.
- 9e3c4c2: Add `DataTable` to the drawn and matrix styles at `@driif/motiv/drawn/data-table` and `@driif/motiv/matrix/data-table`; the matrix `TableColumnsMenu` now applies `size` to its trigger button.
- 9e3c4c2: Add `Dialog` to `@driif/motiv/drawn` (pencil paper sheet) and `@driif/motiv/matrix` (HUD panel), with the same props and dismissal behaviour as the kinetic `Dialog`.
- 9e3c4c2: Drawn and matrix: the medium Button, Select, MultiSelect and SegmentedControl are now as high as TextField (`--motiv-field-height`) and the matrix small Button as high as `--motiv-control-height`, so a row of fields lines up and `--motiv-field-scale` and compact density reach them.
- 9e3c4c2: Drawn and matrix `IconButton` take `size` (`xs`, `sm`, `md`) and `IconButtonGroup` takes `size="sm"`, like kinetic; their default button now matches `--motiv-field-height` (40px instead of 48px) and the icon follows `--motiv-icon-size`.
- 9e3c4c2: Add `Markdown` and `MarkdownEditor` to the drawn and matrix styles via `@driif/motiv/drawn/markdown` and `@driif/motiv/matrix/markdown`, with hand-drawn and phosphor-terminal prose styles.
- 9e3c4c2: Add drawn and matrix `NotificationList`: a style-matched bell that opens the notifications panel, with the same props as the kinetic one.
- 9e3c4c2: Matrix `ChevronNav` no longer requires `onChange`, so a link-only nav needs no handler; drawn Toast, Confirm and Stepper line-heights and the Toast action size now follow the text-scale tokens.
- 9e3c4c2: Add `Splitter` to the drawn and matrix styles: a pencil-stroke and a phosphor-trace pane divider with the same props as the default `Splitter`.
- 9e3c4c2: Drawn and matrix `TextField` take `labelPosition` (`float`, `above`, `hidden`) like kinetic, show a clean `type="color"` swatch, and the matrix box is as high as `--motiv-field-height`.
- 9e3c4c2: Drawn `ThemeToggle` and `OrbitalThemeToggle` and matrix `GlitchThemeToggle` (`ThemeToggle`) take an optional `dark`: leave it out and they follow `data-theme` on the root element, with the state picked by CSS before hydration.

### Patch Changes

- 9e3c4c2: Drawn checkboxes, field lines, icon buttons, chips, links and nav items no longer leave a stray ink dot while their stroke is hidden, and the drawn MarkdownEditor preview label is hand-lettered like the editor label.
- 9e3c4c2: Drawn and matrix CardHeader actions wrap below the heading in a narrow card; the drawn card title line height follows `--motiv-line-height`.
- 9e3c4c2: Drawn and matrix Checkbox show a mixed mark for indeterminate inputs and put `style` on the label like the kinetic Checkbox.
- 9e3c4c2: Textarea and MarkdownEditor no longer collapse to zero height when rendered inside a closed Dialog or other hidden container; they fit their content once shown.

## 0.41.0

### Minor Changes

- 6a5bc0d: ActionMenu takes a custom `trigger` (for example an IconButton), controlled `open`/`onOpenChange`, `onCloseAutoFocus` and items with a `submenu`. The menu is no longer modal, so focus that an item moves into a field stays there. CardHeader actions wrap below the heading in a narrow card.

## 0.40.0

### Minor Changes

- dba3139: IconButton takes `size="xs"` to match the list row height; ActionMenu and SplitButton items take `icon` and `disabledReason`.

## 0.39.0

### Minor Changes

- 51d631b: `CommandMenu` takes `size="sm"` for a compact, control-height launcher.
- 51d631b: A `CommandMenu` command takes `disabled` and `disabledReason`: it stays visible and focusable with `aria-disabled` and its reason in muted text, but does not run.
- 51d631b: A `GlideNav` item takes `attributes` (e.g. `{ "data-astro-prefetch": "" }`), `onChange` is optional for link-only navs, and without hydration the nav works as static markup with a CSS hover.
- 51d631b: `IconButtonGroup` takes `size="sm"`, which makes every IconButton in it small and tightens the frame.
- 51d631b: Add `SplitButton` to `@driif/motiv/action-menu`: a main button plus a chevron that opens a keyboard-ready menu of alternatives.
- 51d631b: `TextField` takes `labelPosition="hidden"`: a row-high box for inline edit, with the label for screen readers only. `type="color"` now shows a clean swatch in the field.
- 51d631b: The `ThemeToggle` `dark` prop is optional: without it the toggle follows `data-theme` on the root element, and CSS picks the icon before hydration, so a server-rendered page needs no pre-paint script.

## 0.38.0

### Minor Changes

- 1d2c2a9: CommandMenu accepts `open` and `onOpenChange` to be controlled (every controlled opening focuses the first command), ignores a ⌘K another handler already prevented, and no longer moves focus into a menu that did not open or pulls focus back from a command that moved it elsewhere.
- 1d2c2a9: Tabs, ElasticTabs and HudTabs take `fill` to stretch to a sized flex or grid parent, keeping the tabs fixed and scrolling the open panel.

## 0.37.0

### Minor Changes

- cac5ce9: Toasts accept an optional `action` (label and callback), e.g. `{ label: 'Undo', onClick }`, that dismisses the toast and calls back once; exiting toasts are inert, so they no longer take focus or clicks.

## 0.36.0

### Minor Changes

- 313a9c9: TableColumnsMenu takes a `size` for its trigger button, so it matches the small buttons of a toolbar.

### Patch Changes

- 313a9c9: StepProgress labels no longer run into each other in a narrow track: under 24rem only the current step shows its name, the others stay for screen readers.

## 0.35.1

### Patch Changes

- 65924ea: A checkbox whose label is only for screen readers (`motiv-visually-hidden`) no longer keeps the gap next to the box. In a narrow table cell the gap made the content overflow, and the cell showed an ellipsis next to the box.

## 0.35.0

### Minor Changes

- 588e8b3: `SpringCheckbox` and the drawn `Checkbox` size their box from `--motiv-icon-size`. The `SpringCheckbox` box is now 20px instead of 24px, the same as an icon, so it lines up with icon buttons in a table row. The drawn box keeps its 26px.

## 0.34.0

### Minor Changes

- 9c69aa4: New tokens `--motiv-icon-size` (20px) and `--motiv-icon-size-sm` (16px), and the base token `--motiv-field-scale` (1.25): set it to `1` to make fields as high as a small button. `IconButton`, `BellButton` and `BadgeButton` now read them: their boxes are `--motiv-field-height` high (40px instead of 48, 52 and 56px) with a 20px icon; a small `IconButton` has a 16px icon in a `--motiv-control-height` box.

## 0.33.0

### Minor Changes

- 9de6aa9: `MultiSelect` (all styles) shows the selected chips inside the field, next to the chevron, instead of in a row under it. A click anywhere on the field opens the list. Markup: the new `__field` holds the chips and the trigger; a chip is now a `span` with a `__remove` button, so CSS that targets `__chip` as a button needs an update.

## 0.32.0

### Minor Changes

- 40a3b94: New token `--motiv-field-height` (40px by default, scaled by `data-density="compact"`): a medium `Button`, the `Select` and `MultiSelect` triggers and the `SegmentedControl` track now share this one height and the `--motiv-font-size` text size, so a row of them lines up.
  `TextField` accepts `labelPosition="above"`, which puts the label over a field-height box like `Select`'s label; the floating label stays the default.
  `Button` now has the `--motiv-radius` corners of fields by default instead of a pill; set `--motiv-button-radius: var(--motiv-radius-full)` to keep the pill.
  `Badge` centres its text when it is wider than its content.
- 004a9ea: Add `Splitter` for accessible pointer and keyboard resizing with pixel or custom value ranges, commit callbacks and drag cancellation.

## 0.31.0

### Minor Changes

- c708738: New tokens for text steps, line height, control and row height, and a compact density (`data-density="compact"`); components read them.

## 0.30.1

### Patch Changes

- d1c1d08: Centre the `Badge` text: the end padding no longer carries the extra gap that letter-spacing adds after the last letter.

## 0.30.0

### Minor Changes

- 4ce9ea9: Add `NotificationList`: a bell that opens a popover panel of notifications, each one openable and dismissable, with Dismiss all and an empty state.

## 0.29.0

### Minor Changes

- 365f109: IconButton takes `shape="round"` for a circular button in the default, drawn and matrix styles.

## 0.28.2

### Patch Changes

- 7c1fe72: SpringCheckbox shows a dash mark when the native input is indeterminate.

## 0.28.1

### Patch Changes

- a8f7b7f: DataTable End and Home on the focused table always reach the last and first row, also when a re-render interrupts the browser's scroll animation.

## 0.28.0

### Minor Changes

- cc747b7: New `@driif/motiv/data-table` subpath with `DataTable`: the `Table` props plus `maxHeight` and `estimateRowHeight`. It mounts only the rows in view, keeps a focused row mounted and sets row counts for assistive technology.

### Patch Changes

- 2e90f1f: StepProgress keeps long first and last step labels inside its track, so a narrow screen does not scroll sideways.

## 0.27.0

### Minor Changes

- 27346b6: Filled button hover keeps its label readable in both themes: light primary hover darkens, dark danger hover lightens. New tokens `--motiv-color-primary-hover-mix` and `--motiv-color-danger-hover-mix` set the hover direction: a custom palette that changes `on-primary` or `on-danger` must set the matching token.

## 0.26.0

### Minor Changes

- 6bbf065: Add `ActionMenu`, a button that opens a keyboard-accessible menu of actions, imported from `@driif/motiv/action-menu`.
- 9a5fc47: Progress (default, drawn and matrix) shows an indeterminate bar when `value` is omitted.
- fbd4946: Add `Markdown` and `MarkdownEditor` at `@driif/motiv/markdown` for safe CommonMark rendering and editing with an always-visible preview.

## 0.25.0

### Minor Changes

- 54e4145: Add Badge, a short status label in four tones.
- dbd46b6: Add Dialog, a modal dialog for free content.
- a22b965: IconButton takes size sm for a 32 px button.
- 6b9fec0: Outline buttons take their border from --motiv-button-outline-border-color.

### Patch Changes

- 1d996e9: Long TextField, FloatingField and DatePicker labels now wrap above the value instead of overlapping it; CSS that targeted the input's border, background or radius must now target `.motiv-float__control`.

## 0.24.0

### Minor Changes

- fde16d3: Add `MultiSelect`, `DatePicker` and `FileUpload` (with `putFile`) to `@driif/motiv/drawn` and `@driif/motiv/matrix`, with the kinetic props.
- 2c8022c: Add `Confirm`, `Toaster`, `toast`, `dismissToast`, `Table` and `TableColumnsMenu` to `@driif/motiv/drawn` and `@driif/motiv/matrix` with the kinetic props (one toast queue shared by all entries), plus `--motiv-confirm-*`, `--motiv-toast-*` and `--motiv-table-*` bg, color, border-color and radius tokens.

### Patch Changes

- fde16d3: Drawn `Select` and matrix `Select` and `TerminalSelect` now show their options above clipped or scrolling containers, flipping above the field near the bottom of the viewport.

## 0.23.0

### Minor Changes

- da7b53d: FileUpload can show attached files and report discarded uploads.
- 2e6e830: Allow CardHeader titles to render as level-one headings.
- ecd7ed7: Select and TerminalSelect can add a localized option that clears the selection.
- 065cb46: Allow a primary action in Confirm for non-destructive dialogs.

### Patch Changes

- 71d1d2e: Select options stay visible inside clipped containers such as Table cells.
- ca4b07a: Document the small breakpoint for responsive layouts.

## 0.22.0

### Minor Changes

- 77a077f: Add `Table`, a native data table with keyboard- and pointer-resizable columns that reports widths once per change, and `TableColumnsMenu`, a popover of checkboxes for choosing which columns to hide.

## 0.21.0

### Minor Changes

- df85fbe: Add `DatePicker`, a native date or datetime-local field in the TextField look with native string values and a clear button; empty required date fields in `TextField` no longer show as invalid before the user interacts with them.

## 0.20.0

### Minor Changes

- 351673c: Add `MultiSelect`, a searchable multiple choice with removable chips, keyboard navigation and one hidden form input per selected value.

## 0.19.0

### Minor Changes

- c896426: Add FileUpload with per-file progress, cancel and retry, plus a putFile helper for presigned PUT uploads.

## 0.18.0

### Minor Changes

- 5234c20: Add Toaster, toast() and dismissToast() for success, error and info notifications without a provider.

## 0.17.0

### Minor Changes

- f25ea98: Add `Confirm`, a modal confirm dialog for destructive actions that lists impact in `children`, can require typing a `slug`, and locks while `pending`.

## 0.16.0

### Minor Changes

- 8694fb6: `GlideNav` and the drawn and matrix `Nav` render items with `href` as links, `onChange` also receives the click event, and the active bar shows before hydration.

## 0.15.1

### Patch Changes

- e56f204: FilterChips and the drawn and matrix Chips render faster with large selections.

## 0.15.0

### Minor Changes

- a740b66: Add kinetic `TextField`, `Checkbox` and `Progress` and matrix `ThemeToggle` and `MenuButton`, so every category has its generic name in all three styles with the same props.

## 0.14.0

### Minor Changes

- 68cb5f5: Add `OtpInput` and `CommandMenu` to `@driif/motiv/drawn` and `@driif/motiv/matrix`, with the same props as the kinetic ones.

## 0.13.0

### Minor Changes

- 6e2f9d8: Add `SegmentedControl` to `@driif/motiv/matrix`, `Link` to `@driif/motiv`, `Chips` to all three entries (kinetic `Chips` is `FilterChips`), and hints to the drawn `SegmentedControl`.

## 0.12.0

### Minor Changes

- 328f819: Add `Accordion`, `Stepper` and `Carousel` to `@driif/motiv/drawn` and `@driif/motiv/matrix`, with the kinetic props.

## 0.11.0

### Minor Changes

- 1fd6e70: Add `Select` and `Tooltip` to the kinetic and matrix entries, with the drawn props, and an optional `placeholder` to `TerminalSelect`; `TerminalSelect` keyboard fixed to match `Select` (multi-character typeahead, Space during typeahead, PageUp/PageDown, Alt+ArrowUp commits).

## 0.10.0

### Minor Changes

- 7f293d5: Add `Nav` to `@driif/motiv/drawn` and `Nav` and `Tabs` to `@driif/motiv/matrix`, and `Tabs` to kinetic: `Nav` takes the `GlideNav` props, `Tabs` the drawn `Tabs` props; kinetic also exports `GlideNav` as `Nav`, and drawn `NavItem` now accepts any `label` content and drops the icon circle when no `icon` is given.

## 0.9.0

### Minor Changes

- e0e770c: Add `Switch`, `Slider` and `Textarea` to `@driif/motiv/drawn` and `@driif/motiv/matrix`, with the same props as kinetic `LiquidSwitch`, `MomentumSlider` and `Textarea`; kinetic now also exports `LiquidSwitch` as `Switch` and `MomentumSlider` as `Slider`.

## 0.8.0

### Minor Changes

- c192d95: BREAKING: `--motiv-btn-*` tokens are renamed to `--motiv-button-*`; component tokens (`--motiv-button-*`, `--motiv-card-*`, `--motiv-text-field-*`, `--motiv-checkbox-*`, …) now work the same in kinetic, drawn and matrix.

## 0.7.0

### Minor Changes

- 5879ce2: Add `Textarea` component: a labelled native textarea that grows with its content up to `maxRows`, then scrolls; props `label`, `hideLabel`, `hint`, `maxRows` plus all native textarea props.

## 0.6.0

### Minor Changes

- 9ade155: drawn Button: pencil outlines that boil and hatch on hover instead of the brush fill, ghost draws a pencil line under the label, and the loading spinner is a hand-drawn loop.

### Patch Changes

- 9ade155: kinetic: components size with border-box, fixing FloatingField's focus ring, CommandMenu's launcher and ElasticTabs' indicator; MorphSubmitButton keeps its background behind the label and spinner.
- 9ade155: kinetic Radio previews the dot on hover and pops in with a ripple when checked; matrix Link highlights faster and smoothly.

## 0.5.1

### Patch Changes

- 507c794: matrix: TerminalSelect opens fast on a solid, readable panel (no CRT beam or option flicker), HudTabs drops the scan line and slides its target smoothly, and ChevronNav shows one static chevron on expandable items instead of an animated triple.

## 0.5.0

### Minor Changes

- 64f8c9d: Add the matrix style: `@driif/motiv/matrix` and `matrix.css`, a phosphor-green terminal look with GlitchThemeToggle, ScanButton, TerminalSelect, DecodeSecretField, SignalBurger, HudTabs, ChevronNav, and Button, IconButton, Card, TextField, Checkbox, Radio, Progress and Link with the same props as their drawn counterparts.

## 0.4.0

### Minor Changes

- 0eb35e8: Give the default kinetic style its lilac palette and add the kinetic component set (MagneticButton, MorphSubmitButton, BellButton, BadgeButton, CopyField, RadialMenu, IconButton, MenuButton, ThemeToggle, SegmentedControl, ElasticTabs, FilterChips, RadioGroup, Stepper, CommandMenu, FloatingField, OtpInput, ExpandingSearch, FrequencySlider, MomentumSlider, LiquidSwitch, SpringCheckbox, LikeButton, MuteToggle, SlipCard, Accordion, Carousel, GlideNav, StepProgress, DrillStack, ProgressRing, Odometer).

## 0.3.0

### Minor Changes

- 1af03be: Add drawn `HoldToConfirmButton`: calls `onConfirm` only after a press-and-hold with pointer, Space or Enter.
- 1af03be: Add drawn `InkSplatterButton`: a button that splashes ink on click, with an optional `successLabel` shown for a moment.
- 1af03be: Add drawn `Tooltip`: an "i" button with a paper note shown on hover, focus or click and dismissed with Escape.

### Patch Changes

- 1af03be: Drawn: TextField drops the box focus ring for its drawn underline, Button gets hand-cut corners and a wavy ghost hover stroke, Card gets tighter hand-cut corners and a softer offset shadow.

## 0.2.0

### Minor Changes

- f507de0: Drawn style: new `OrbitalThemeToggle` in `@driif/motiv/drawn`, an illustrated sun/moon toggle with orbits, an ink wash and optional `figure`, `note` and `hint` captions.
- cc6fdee: Drawn style: new `Tabs`, `SegmentedControl` and `Select` components in `@driif/motiv/drawn`.
- 58c6894: Drawn style: new `NavItem`, `IconButton`, `IconButtonGroup`, `MenuButton`, `ThemeToggle` and `Progress` components in `@driif/motiv/drawn`.
- 894779c: Drawn style: new `Button`, `buttonClassName`, `Card`, `CardHeader`, `CardBody` and `CardFooter` in `@driif/motiv/drawn` with the same props as the default entry; drawn light `secondary` is darker (`#b83c0c`, white text), which also deepens the Link swipe and IconButton ring, and drawn sets its own `danger`/`on-danger`.
- f3f53ab: New hand-drawn style: import `Link`, `TextField`, `Checkbox`, `Radio` and `RadioGroup` from `@driif/motiv/drawn` and its self-contained stylesheet `@driif/motiv/drawn.css` (bundled Caveat font) instead of `styles.css`.

## 0.1.0

### Minor Changes

- 0c8d5a1: First release: Button, Card, design tokens with light/dark themes, and the motiv stylesheet.
