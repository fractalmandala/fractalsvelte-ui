# Stamp

A small status/date tile: a metric square for a glyph, or a pill for a short label, in the five
semantic tones, either inline or pinned to a corner of a host box. Ported from the GPUI editions
`fractalsvelte-ui-gpui/src/lib/components/display/Stamp.svelte` and `display/Ribbon.svelte`.

## Hand-rolled, recipe-backed

Bits UI ships no stamp or ribbon primitive, and the registry maps GPUI's `Ribbon` onto the `badge`
family, so the corner-banner behaviour lands here as `Stamp.Root position` instead of a second
family. Everything visual is Fractalstyler: `.pin-tl` / `.pin-tr` / `.pin-bl` / `.pin-br` carry the
absolute positioning, the `--space-sm` inset *and* the raised z-index; `.frame-*` carry the aspect
ratios; `.dot` is a `currentColor` circle sized in `em`; `h-*` and the `shape` presets carry the box.

## No geometry code

The GPUI edition kept two lookup tables of raw pixel values (`h-lg` → 32, `curved` → 12) and wrote
`width`/`height`/`border-radius` inline, because the Metal renderer cannot read the rem-based tokens.
The DOM edition can, so `size` emits the `h-*` utility and `shape` the radius utility and the
stylesheet resolves both. `square` adds `.square` (`aspect-ratio: 1`) so one token drives both edges
exactly like `Avatar.Root` does; a stamp with text gets `.px-sm` instead so it grows into a pill.

## Pinned corners need a positioned host

`.pin-*` positions against the nearest positioned ancestor, so `position` other than `inline` only
means something inside a `relative` / `anchor` box. `Stamp.Frame` is that box — `.relative` plus a
crop and an optional ratio — but any positioned container works, including a card the consumer already
has. The GPUI edition emitted its own wrapper `<div class="relative wfull hfull">` around the pinned
tile; a DOM consumer composes `Stamp.Frame` explicitly instead, which keeps the pinned tile in the
same source order as its siblings.

## Status semantics

A stamp states a fact, it does not announce one, so it carries no `role="status"` and no live region:
a live region re-announces on every re-render, which turns a "3 days ago" label into noise. The
visible text is the accessible name. For icon-only or dot-only stamps `label` is required to give the
tile a name, and it is rendered as an `.sr-only` child rather than an `aria-label` on the span — a
naming property on a generic element is dropped by most screen readers, whereas text in the tree is
not. The dot itself is `aria-hidden`, because it is decoration over the ink colour.

## Colour

`solid` paints the tone fill (`.bg-info` …) with `text-inverse`; the neutral case uses
`.bg-button-secondary` with `text-primary`, since that is the theme's own neutral control surface and
it keeps a legible pairing in both modes. `soft` is `.bg-surface` + `.border-subtle` with tone ink, and
`plain` is `.vacant` with tone ink for a stamp that sits inside an already-filled tile.

## Gaps

- No per-tone translucent fill (nothing like `.tint-info`, i.e. `color-mix(in oklab, var(--info) 12%,
  transparent)`), so `soft` reads as a bordered surface instead of a tinted wash.
- No generic overlap utility: `.gap-overlap` is scoped to `.avatar-group` in the stylesheet, so stamp
  rows fall back to `.gap-*`.
- No inset utilities other than the corner/edge pins, so a stamp cannot be nudged off the `--space-sm`
  gutter without a `translate-*`-style class on `class`.
