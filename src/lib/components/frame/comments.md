# Frame

## Design intent

- An aspect/surface primitive: `Frame.Root` locks a ratio box, `Frame.Media` is the growable media
  region, and `Frame.Caption` is a text bar, all composed from standard `<div>` elements and
  Fractalstyler tokens with zero per-component CSS.
- The seven `.frame-*` classes are reused verbatim rather than reinvented — they already declare
  `aspect-ratio`, `overflow: hidden` and `position: relative`, so a ratio frame clips its media for
  free and the `clip` flag only matters for free-height surfaces.
- `pad` supplies the inset from the `pad-*` ladder; `pad-none` (the default) lets media bleed to the
  frame edge while `shape` rounds the corners.
- `children` is a plain `Snippet` (no render state) because the parts are independent presentational
  blocks; no shared context is needed, so there is deliberately no `context.ts`.

## Accessibility

- Kept as `<div>` primitives with `data-slot` hooks so the consumer supplies semantics: wrap an image
  in `Frame.Media` with `alt`, or add `role="figure"`/`aria-label` through the `class`/rest props.
  A hard-coded `<figure>` was avoided so the same box works for non-image media.

## FRACTALSTYLER GAPS

- Arbitrary ratios: only `1-1, 4-3, 3-4, 16-9, 9-16, 3-2, 2-3` are registered. No class or var channel
  consumes an arbitrary aspect number, so `ratio` is that closed union (or `null`); custom ratios are
  unsupported rather than faked with inline styles.
- True caption overlay: the `.pin-*` and edge-centre `.pin-tm/.pin-bm/.pin-lm/.pin-rm` registry entries
  declare only `position: absolute; z-index`, with no inset/offset, and there is no `.inset-*` utility.
  A bottom-anchored overlay strip therefore cannot be expressed without raw CSS, so `Frame.Caption` is
  an in-flow bar inside the flex column instead of an absolutely positioned scrim over the media.
