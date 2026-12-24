# TextMorph notes

## What it is

A label whose letters morph in place when the string changes: the word `Draft` becoming `Published`
keeps the shared glyphs sitting still and springs the differing ones in, instead of cross-fading two
whole strings. It is the DOM edition of the ARC `text-morph` registry item, whose reference port
shipped a CSS module with a masked frame, an absolutely positioned track and a JS width spring. All of
that is gone here: the library ships zero CSS, so the morph is expressed purely with the restored
Fractalstyler motion vocabulary plus per-segment `--i` attachments.

## How the morph works without a width spring

Each segment span is keyed on `` `${index}-${glyph}` `` in the `{#each}`. Svelte therefore reuses the
DOM node for any segment whose character at that position is unchanged, and creates a fresh node for
one that changed. A fresh node is a fresh animation: `anim-in` runs once for it (its `both` fill holds
the hidden start through the stagger delay), while untouched neighbours never re-trigger because their
node was never re-created. Width is not animated at all — the segments sit in a flex row that sizes to
content, so the label grows and shrinks around the changing letters on its own, which is the effect the
reference was faking with a spring.

## Motion vocabulary used

- `anim-in` — the entrance keyframe, `animation-delay: calc(var(--i) * var(--stagger) * var(--motion-scale))`.
- `enter-scale` / `enter-fade` / `enter-up` / `enter-down` / `enter-left` / `enter-right` / `enter-blur` /
  `enter-edge-*` — these only write `--enter-scale`, `--enter-x`, `--enter-y`, `--enter-blur`, which the
  `anim-in` keyframe reads. The `enter` prop is a straight lookup into that mapping.
- `spring-gentle` … `spring-slow` — these set `--spring` and `--spring-ms`, which is exactly the timing
  `anim-in` runs on, so the `spring` prop is a real duration/easing control rather than a decorative prop.
- `--stagger` on the label (via the shared `cssVars` attachment) and the bare `--i` number per segment.

## Accessibility decision

The visible label is a pile of per-glyph spans, which screen readers would read with inserted pauses or
letter-by-letter. Two rules fix that without touching CSS:

1. The first child of the label is a real text node carrying the whole string, hidden with the library's
   `sr-only` class, so the accessible name is the sentence, not the sum of the glyph spans.
2. Every glyph span is `aria-hidden="true"`, so it contributes nothing to the name and the animated
   copy stays purely visual.

`prefers-reduced-motion` needs no extra fallback class: `motion-animation.css` sets `--motion-scale: 0`
and `animation: none` for every `.anim-*` under that media query, so the label simply renders settled and
readable. `animated={false}` is the author-side equivalent for anyone who wants the static swap
permanently, and it is what the `compose` demo uses for its hand-built second row.

## Gaps

- No utility exists for a masked/feathered edge, so the reference's trailing mask (`mask-image:
  linear-gradient(...)`) on the frame is not expressible. The morph reads slightly harder at the trailing
  edge as a result; nothing is lost functionally.
- No `white-space: pre` utility. A trailing or doubled space in the label collapses inside its flex item,
  so space segments are painted as `TEXT_MORPH_NBSP` (` `) exported from the tokens file.
