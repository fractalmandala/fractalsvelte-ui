# Animated Counter

## Design intent

- A number that tweens to a target. The interpolation lives in a runes controller:
  `AnimatedCounterRoot` keeps the painted frame in `$state` and drives it from a
  `requestAnimationFrame` loop started inside an `$effect`, cancelling the frame in the effect's
  teardown. It is deliberately not a writable store and not a CSS keyframe animation, because the
  value is formatted (grouping, currency, compact) every frame and that is a JS concern.
- `$derived` exposes the read-side (`displayed`, `displayedText`, `settledText`, `trend`) to child
  parts through context, mirroring how `Meter`/`Progress` surface a single numeric value.
- Formatting is done in `animated-counter-tokens.ts` (`formatCounterValue`) so every format shares the
  same sign/decimal/separator rules; digits are rendered with `.tabular-nums` so glyphs do not jitter as
  the number width changes.

## Motion and reduced-motion decision

- The default first run counts up from `from`. Every subsequent target change re-tweens from the frame
  currently painted, so a mid-flight update never jumps.
- Under `prefers-reduced-motion: reduce` with `reducedMotion="snap"` (the default) the tween vocabulary
  is considered unavailable, so the component snaps straight to the target instead of animating. Setting
  `reducedMotion="animate"` opts back into the rAF tween for users who still want the count. This keeps
  the number legible and non-flashing for motion-sensitive users while the value itself always lands.

## Accessibility

- The visible tweening text is `aria-hidden`, and a separate `.sr-only` `role="status"` region carries
  the settled target value (optionally prefixed with `srLabel`), so screen readers announce the final
  number once rather than every interpolated frame.
- `AnimatedCounter.Trend` uses `@fractaldesign/icons` glyphs plus a `title` for increasing/decreasing,
  and never relies on colour alone: the signed delta and arrow shape carry the direction.

## FRACTALSTYLER GAPS

- None. The tween is computed and rendered as text, so no unregistered CSS token is required. The only
  runtime values written are `--stagger` (ms) and per-glyph `--i` through the var channel, both consumed
  by the registered `.reveal` motion class.
