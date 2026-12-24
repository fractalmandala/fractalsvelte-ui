# range-slider comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Design intent

`RangeSlider` is the two-thumb sibling of `Slider` and `Fader`: one channel, a selected span between two
handles, and the same value channels the rest of the family rides on. It is hand-rolled on standard
elements rather than `BitsSlider` because Bits needs a `type="multiple"` array for its value, and a
`number | number[]` binding will not spread into a Bits root alongside the rest of a props bag — the
known trap. Two plain bindable numbers (`low`, `high`) dodge the union entirely: pages write
`bind:low={x} bind:high={y}`, both stay `number`, and the callbacks carry the pair.

`--from` and `--value` on `.fill` draw exactly the selected span, so nothing about the geometry needs a
stylesheet: `.fill` reads both as 0–1 fractions. `.thumb` reads `--value` for its own position. No inline
styles, no raw lengths.

## context.ts

- `RangeSliderIndex`: `0 | 1` — which bound a thumb controls. Kept as a literal union so `applyValue`
  cannot be called with an off-by-one index.
- `RangeSliderRange`: the pair handed to `onRangeChange` and `onRangeCommit`.
- `RangeSliderContextValue`: shares the axis, tone, thumb size, channel thickness, shape, division count,
  the range, both thumb fractions, the ordered span, drag and disabled state, and the three operations the
  thumbs need (`registerChannel`, `applyValue`, `beginDrag` / `endDrag`).
- `FALLBACK_CONTEXT`: every accessor present with root-matching defaults, so parts rendered standalone do
  not crash with `x is not a function`.

## range-slider-tokens.ts

- `RANGE_THUMB_SIZES` / `RANGE_THUMB_PX`: thumb ladder and the px numbers behind it, used only to compute
  the `contain` inset. The visible size always comes from the registered `h-*` class, because `.thumb` sets
  `aspect-ratio: 1` and takes its width from its height.
- `RANGE_CHANNEL_SIZES`: thickness steps that actually have a `.track-v.h-*` rule behind them.
- `RANGE_POSITIONINGS`: `contain` keeps both caps inside the channel, `exact` maps value fractions straight
  onto channel length.
- `RANGE_TONE_CLASS`: tone to `tone-*`, because `.fill` paints with `--theme-color`, which the tone classes
  re-point. `internal/tone-classes.ts` maps tones to `bg-*`, which is the wrong lever here.

## RangeSliderRoot.svelte

- `low` / `high`: both bindable; each is clamped to the range and snapped to `step` before it is written
  back, so a parent can hold them in plain `$state`.
- `gap`: with `allowCross` off, a thumb stops `gap` value units short of its partner, which is what keeps
  a price or date window from collapsing.
- `allowCross`: the dragged thumb passes the other one and the two values swap, so `low` stays the smaller
  number while the pointer keeps following the value it grabbed (`active` moves with it).
- Pointer model: the root owns `pointerdown` / `pointermove` / `pointerup` / `pointercancel` with pointer
  capture on itself, so a press anywhere on the channel jumps the nearest thumb and a drag can leave the
  element without losing the value. A thumb's own `pointerdown` claims the drag first via `beginDrag`, and
  the root only falls back to nearest-thumb picking when nothing has claimed it.
- Accessibility shape: the root is `role="group"` with `aria-label` and `aria-disabled`, because there are
  two values and a single `aria-valuenow` would be a lie (and `aria-orientation` is not supported on
  `group`, so the axis lives on the thumbs). Each thumb is its own `role="slider"` with
  `aria-orientation`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext`, so screen
  readers announce and drive the bounds separately — the standard dual-slider contract, and the
  reason the root carries no `tabindex`.
- Geometry: `channelLength` comes from a `ResizeObserver` plus one immediate `getBoundingClientRect()`
  inside an `$effect` — the site prerenders, so neither read may happen at component init.
- No comments live in the source; this file is the prose home for the family.

## RangeSliderTrack.svelte

- The vertical flip needs the pair `track vertical` on the same element: `.track.vertical .fill` and
  `.track.vertical .thumb` are the only registered rules that re-point the value channels along the block
  axis. `.track-v` fixes the upright length and the `h-*` class sets its thickness.
- Horizontal channels take `.track-min` (a 14em floor) and `grow`, so a slider inside a form field fills
  the available width instead of sitting at its minimum.
- Registers its node with the root for measurement and pointer geometry, and unregisters on destroy.

## RangeSliderFill.svelte

- Reads the ordered span from context, so it is correct even while the thumbs cross.
- `tone`: wins over the root tone — a neutral channel with an accented selection is a common reading.
- Children land inside the selected span, which is the natural home for a span width or duration readout.

## RangeSliderThumb.svelte

- `index`: `0` controls `low`, `1` controls `high`; it also picks the default `aria-label`.
- Keyboard contract, per thumb: `ArrowUp`/`ArrowRight` and `ArrowDown`/`ArrowLeft` step by `step`,
  `PageUp`/`PageDown` by `step * 10`, `Home` and `End` jump to this thumb's own bounds (a thumb cannot
  keyboard its way past its partner), and every handled key commits.
- It is a real `<button type="button">` with `role="slider"`, so the handle is focusable, announces, and
  needs no synthetic key handling for activation; `tabindex` drops to `-1` when disabled.
- `.thumb` is unlayered-safe here: the shape classes are utilities, so they beat the `border-radius` baked
  into the layered `.thumb` rule, and `round` costs no pixel maths.
- `marks`: default grooves drawn as bordered `block` spans inside a `cover` — no `svg`, no raw dimensions.
- `children`: gets `dragging` and the thumb's `value`, for caps that carry their own number.

## RangeSliderScale.svelte

- `divisions`: evenly distributed ticks via flex `xbetween` / `ybetween`, so no per-tick geometry variable
  is needed.
- `aria-hidden`: the thumbs already announce their values, so the ticks stay decoration.

## FRACTALSTYLER GAPS

- Same as `Fader`: no registered class expresses a channel length other than the `10em` inside `.track-v`,
  so a taller vertical range takes its length from the theme rather than the caller.
- There is one `.fill`, so the unselected ends of a range cannot be tinted as a second region; the channel
  itself (`.track`, `--state-selected`) stands in for the inactive remainder.
- No value channel exists for a non-linear tick distribution — `RangeSlider.Scale` is even spacing only.
- `.thumb` paints a fixed light cap and exposes no tone variable, so `tone` moves the fill only.
