# InViewTitle notes

## What it is

A display title that stays put until it is scrolled into view, then reveals itself. The ARC reference shipped
five CSS-module recipes (`word`, `line`, `blur`, `tracking`, `wipe`) plus a `.pending` timer that forced the
copy visible if hydration had not taken over, and it explicitly recorded `once` as a parity-only prop with no
observer at all. Here the observer is real, so `once` is real, and every recipe is re-expressed with the
motion classes that are live in the linked Fractalstyler source.

## The controller

`in-view-controller.svelte.ts` holds the house `.svelte.ts` state pattern (see `internal/controller.svelte.ts`
for the shape, `internal/css-vars.svelte.ts` for the attachment shape):

- `createInViewController(options)` keeps one `let inView = $state(false)` per instance, so nothing is shared
  across titles and SvelteKit SSR stays safe (no module-level state).
- `attach()` returns an `Attachment<HTMLElement>` that runs `$effect.root` plus an inner `$effect`, so the
  observed node, the `once` flag, the `threshold` and the root margin are all reactive: changing any of them
  tears the observer down and builds a new one.
- When the entry intersects, `inView` flips true; with `once` the observer disconnects immediately, without it
  the flag follows every enter and exit, which is what makes the `replay` demo possible.
- Where `IntersectionObserver` does not exist (older engines, or a headless pass) the controller marks the
  title in view at once rather than leaving it invisible.

## The recipes

`IN_VIEW_VARIANT_PLANS` in `in-view-title-tokens.ts` is the single readable table of what each variant does — how it
segments, which motion track it runs, whether it is clipped, whether it is a block, and what spacing it uses.

- `word` — words in a wrapping flex row, each a `.reveal` that gains `.in` with a `--i` × `--stagger` delay.
- `line` — whole lines stacked (`.box`), `.reveal` + `.enter-up`, staggered by line.
- `blur` — words, but blur only exists on the keyframe and the pop transition, not on `.reveal`. So the
  segment sits in the `.reveal` pre-state and swaps to `.anim-in` + `.enter-blur` the moment the title is in
  view: the class change is the trigger, and because the pre-state class is dropped at the same time, the
  animation's `both` fill resolves to a visible resting value instead of the hidden one.
- `tracking` — letters, grouped into word runs so a title can never break mid-word, each letter a `.reveal`
  phased by its running index, with `ls-wide-bs` applied statically. The reference animated `letter-spacing`
  itself; that is not expressible with the vocabulary (see gaps), so the staggering carries the effect.
- `wipe` — lines inside an `overflow-hidden` wrapper with `.enter-edge-right`, so the line slides in from the
  right through the clip: the mask becomes a hard edge instead of a gradient.

## Accessibility decision

The title element carries one `sr-only` text node with the full copy, so its accessible name is the sentence
rather than a pile of glyph spans, and every visual wrapper (`Segment` clip box, animated inner span, and the
per-word letter runs in the `tracking` recipe) is `aria-hidden="true"`. The heading keeps its real tag, so it
still appears in the document outline.

`prefers-reduced-motion` needs no component-side fallback for the keyframe variants (the motion stylesheet sets
`animation: none` and `--motion-scale: 0`), but note what that means here: with `--motion-scale: 0` the
`.reveal` transition collapses to instant, so the copy still becomes visible when scrolled to, it just does
not travel. Nothing in this family depends on motion to convey meaning.

## Gaps

- There is no mask or `clip-path` utility, so the reference's feathered `mask-image` wipe (a 230%-wide gradient
  band moved by `--wipe`) cannot be reproduced; `wipe` is a clipped slide instead.
- Neither `.reveal` nor `.spring` transitions `letter-spacing` (`.spring` enumerates its properties and
  letter-spacing is not among them), so the `tracking` recipe cannot ease the spacing open.
- `.pop` would be the natural carrier for blur + translate + scale, but its transition has no `--i` term, so
  it cannot stagger; that is why `blur` goes through the `.reveal` to `.anim-in` swap instead.
- The pre-reveal state is real: prerendered HTML for a title below the fold carries `.reveal`, so a reader
  with scripting disabled sees nothing until the observer runs. The reference papered over this with a 2.4s
  forced settle; the honest fix belongs in `fractalstyler` (a `.reveal` variant that is visible by default),
  so it is recorded here rather than worked around with a timer.
