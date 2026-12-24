# TextShimmer notes

## What it is

A short status line with a highlight band travelling across it — the "the model is still working" label.
The ARC reference painted the glyphs themselves with a JS-driven `background-image`, `background-clip: text`
and `-webkit-text-fill-color: transparent`, and its own notes warn that without a background the text is
invisible. That trap cannot exist here: this library ships zero CSS, and there is no gradient-clip utility in
the registry, so the sweep is expressed as a separate band layer that the vocabulary already animates.

## Motion vocabulary used

- `anim-shimmer` — carries its own `background-image: linear-gradient(100deg, transparent 30%,
  var(--state-hover) 50%, transparent 70%)`, `background-size: 200% 100%` and the infinite `shimmer`
  keyframe. Nothing else is needed: no keyframes, no colour literals, no `style=`.
- `relative` + `isolate` on the wrapper, `absolute` + `cover` on the band, so the band is exactly the label box.
- `z-raised` decides which layer is on top, driven by `bandLayer`: `above` raises the band (a highlighter pass
  over the glyphs), `behind` raises the label (a glow travelling under the words). The two maps live in
  `text-shimmer-tokens.ts` so the stacking rule is readable in one place.
- `pointer-none` on the band so it never eats a click, and `aria-hidden="true"` so it is invisible to AT.

## State contract

`data-state="active" | "idle"` and `data-layer` are on the wrapper for callers who want to style or test
against them. `active` also controls whether the band exists at all: the Sweep unmounts, so an idle label
costs nothing and cannot keep repainting in a long-running view.

`live` puts `role="status"` on the wrapper so a message change is announced. `aria-busy` is deliberately not
used (the reference set it): while `aria-busy="true"` assistive tech may suppress the subtree it covers, which
would hide the very line that explains what is happening, and a shimmering label that never announces is worse
than a quiet one that does.

## Accessibility

There is no glyph splitting in this family, so the label is one real text node: selection, search and the
accessible name all behave exactly like plain text. The band is `aria-hidden`. Under
`prefers-reduced-motion` the motion stylesheet sets `animation: none` for `.anim-shimmer`, leaving a static
tinted band; the copy itself is never the thing that carries meaning, so no extra fallback is required.

## Gaps

- No `background-clip: text` / gradient-text utility exists, so the sweep cannot be painted *through* the
  glyphs; it sweeps across the label box instead. `bandLayer="behind"` is the closest match to the reference's
  look when the highlight should not dim the letterforms.
- `.anim-shimmer` hard-codes its 1.6s cycle and reads no custom property for it, so the reference's `duration`
  prop is not expressible. It was dropped rather than shipped as a dead prop.
- `.anim-shimmer` also ignores `--i` and `--stagger` (only `anim-in`, `anim-wave` and `anim-stretch` read them),
  so several bands cannot be phase-offset from each other; that is why `Sweep` is one band per root.
- No opacity utility for the band, so its strength follows `--state-hover` from the active theme pack and can
  only be retuned by choosing a different layer, not by dialling the alpha.
