# TextReveal notes

## What it is

Copy that surfaces piece by piece — words rising out of a clipped line box, or letters assembling a word.
The ARC reference did this with a CSS module: a `.clip` wrapper carrying a feathered `mask-image`, an inner
`.word` span running three hand-written keyframes (`rise`, `fade`, `focus`) with per-word `--reveal-delay`
values written inline. This port keeps the behaviour and throws the stylesheet away: the same motion is the
restored `anim-in` keyframe plus `enter-edge-bottom`, phased by the stagger the vocabulary already provides.

## Motion vocabulary used

- `anim-in` on the inner span: `animation: anim-in calc(var(--spring-ms) * var(--motion-scale)) var(--spring) both`
  with `animation-delay: calc(var(--i, 0) * var(--stagger) * var(--motion-scale))`.
- `enter-edge-bottom` / `enter-edge-top` set `--enter-y: 100%` / `-100%`, which is the keyframe's start
  translate, so a segment travels exactly one own-box height — the masked rise.
- `enter-up` … `enter-blur` set the smaller offsets (`--space-md`, `--enter-blur`) for the softer variants.
- `spring-*` retunes `--spring` / `--spring-ms`; `slow` is the default because a reveal of body copy wants to
  settle, not snap.
- `overflow-hidden` on the clip wrapper supplies the mask box.
- `--stagger` (ms, on the root) and the bare `--i` per segment, both written through the shared `cssVars`
  attachment; nothing is inlined via `style=`.

## Structure

`Root` owns the plan: it splits `text` on `\n`, counts the segments of each line, and hands `Line` the running
`offset` so the stagger continues across lines instead of restarting. `Line` is a flex row (`row` + `wrap` +
the chosen `gap-*`), which is why no whitespace text nodes are needed between words and why the line still
breaks naturally. `Segment` is the clip wrapper plus the animated span inside it; `ref` points at the wrapper
so a caller can measure the box that is actually laid out.

## Accessibility decision

Animated segmentation destroys the accessible name if a reader walks the spans, so the block renders one real
text node with the whole copy, hidden with `sr-only`, as its first child, and every visual wrapper below it is
`aria-hidden="true"` (line, clip, glyph). The name is therefore the sentence, in reading order, regardless of
`unit`. `prefers-reduced-motion` needs no component-side fallback: the motion stylesheet disables every
`.anim-*` under that query (`animation: none`), so the copy simply renders settled. `clip={false}` is offered
for authors whose line-height is tight enough that `overflow-hidden` would shave descenders.

## Gaps

- There is no mask or `clip-path` utility in the registry, so the reference's feathered bottom edge
  (`mask-image: linear-gradient(#000 calc(100% - .18em), transparent)`) cannot be reproduced. The clip is a hard
  edge instead, which is why `clip` exists as a prop.
- There is no `white-space: pre` utility, so a space segment is painted as `TEXT_REVEAL_NBSP` from the tokens file.
- The reference tuned rise, fade and blur on three separate tracks with three different durations. The single
  `anim-in` keyframe drives all of them on one spring, so per-property timing is not expressible; `spring` is
  the closest lever and it moves the whole segment together.
