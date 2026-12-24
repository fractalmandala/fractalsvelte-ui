# fader comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Design intent

`Fader` is the mixer-style sibling of `Slider`: same value contract, but the surface reads as a console
channel — a thick upright cap with grooves riding a thin channel. It is hand-rolled on a single
`role="slider"` root plus standard elements, because Bits exposes no cap grooves, no bipolar fill, and
no tick scale. `Slider` stays the go-to control for forms; `Fader` is for audio, colour, and instrument
panels where the drag surface is the point.

Everything visual comes from the registered Fractalstyler value channels: `.track` is the relative
channel, `.fill` reads `--value` and `--from` as 0–1 fractions, and `.thumb` reads `--value` as a
fraction of the channel length. No inline styles, no raw lengths, no stylesheet.

## context.ts

- `FaderContextValue`: Signals the root shares with its parts — axis, tone, cap size, channel
  thickness, shape, groove count, division count, both computed fractions, drag and disabled state,
  the range, and the channel registration callback.
- `FALLBACK_CONTEXT`: Lets `Fader.Track`, `.Fill`, `.Thumb`, and `.Scale` render standalone (outside a
  root) without a `x is not a function` crash; every accessor is present, values match the root defaults.

## fader-tokens.ts

- `FADER_CAP_SIZES` / `FADER_CAP_PX`: The cap ladder (`h-sm` … `h-xl`) and the px numbers behind it. The
  px map exists only so the root can compute the `contain` inset; the visible size always comes from the
  height class.
- `FADER_CHANNEL_SIZES`: Channel thickness steps. Kept narrower than the cap ladder because `.track-v.h-*`
  is only registered for the sizes the channel realistically uses.
- `FADER_POSITIONINGS`: `contain` insets the cap by half its size at both ends so it never overflows the
  channel; `exact` maps value fractions straight onto channel length, matching `aria-valuenow` to geometry.
- `FADER_TONE_CLASS`: Tone to `tone-*` map, so `Fader.Fill` re-points `--theme-color`, which is what
  `.fill` paints with.

## FaderRoot.svelte

- `value`: Bindable, clamped to the range, snapped to `step` before it is written back.
- `orientation`: Defaults to `vertical` — the fader idiom. The root is a `row` when vertical so the scale
  can sit beside the channel, and a `box` when horizontal.
- `positioning`, `size`, `channel`: forwarded through context to the default parts.
- `onValueChange` / `onValueCommit`: change fires for every snapped step during a drag, commit once when
  the gesture or keyboard adjustment finishes.
- Pointer model: the root owns `pointerdown` / `pointermove` / `pointerup` / `pointercancel` with pointer
  capture, so a press anywhere on the channel jumps to that position and a drag can leave the element
  without losing the value.
- Keyboard contract: `ArrowUp`/`ArrowRight` and `ArrowDown`/`ArrowLeft` step by `step`, `PageUp`/`PageDown`
  by `step * 10`, `Home` and `End` jump to the bounds. Every key is prevented and commits.
- `role="slider"` on the root, with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext`,
  `aria-orientation`, and `aria-disabled`; `tabindex` drops to `-1` when disabled. The cap is decoration,
  so it stays out of the tab order and the announcement count.
- `thumbFraction`: measured channel length is folded in so the cap centre travels
  `inset … length - inset` under `contain`. `ResizeObserver` and `getBoundingClientRect()` live inside an
  `$effect` because the site prerenders.

## FaderTrack.svelte

- The vertical flip needs the pair `track vertical` on the same element: `.track.vertical .fill` and
  `.track.vertical .thumb` are the only registered rules that re-point the value channels along the block
  axis. `.track-v` fixes the upright length at `10em` and the `h-*` class sets its thickness.
- `channel`: overrides the inherited thickness.
- Registers its node with the root for measurement and pointer geometry, and unregisters on destroy.

## FaderFill.svelte

- `bipolar`: fills outward from the centre instead of the origin, by feeding `--from` the clamped value
  fraction and `--value` its mirror. Useful for pan, bias, and deviation meters.
- `tone`: wins over the root tone, because a channel tone and a fill tone are often different stories.

## FaderThumb.svelte

- The cap is `.thumb` plus a size class and a shape class. Shape classes are unlayered, so they beat the
  `border-radius` inside the layered `.thumb` rule; `round` therefore needs no pixel maths.
- `marks`: default groove lines, drawn as bordered `block` spans inside a `cover` — no `svg`, no raw
  dimensions.
- `children`: gets `dragging`, so a caller can render an LED or a value bubble on the cap.
- Drag cursor follows the gesture: `cursor-grab` at rest, `cursor-grabbing` while captured.

## FaderScale.svelte

- `divisions`: tick count, evenly distributed between the bounds with flex `xbetween` / `ybetween`, so no
  per-tick geometry variable is needed.
- `showValue`, `format`: numeric labels; `format` defaults to `String`.
- `aria-hidden`: the root already announces `aria-valuetext`, so the ticks are decoration.

## FRACTALSTYLER GAPS

- No registered class expresses an upright channel length other than the `10em` baked into `.track-v`: a
  taller fader strip needs a raw length, so the family leaves the length alone and scales the cap instead.
- No value channel exists for a non-linear tick distribution. `.indicator` takes px through
  `--ix/--iy/--iw/--ih`, but mixing px geometry into a fraction-driven scale would fight the flex layout,
  so `Fader.Scale` only supports evenly spaced divisions.
- `.thumb` paints a fixed light cap (`--white-fixed`) and exposes no tone variable, so `tone` tints the
  fill only. A tone-tinted cap would need a registered class that does not exist.
- No `.fill` variant exists for an inactive "remaining channel" highlight, so a bipolar fill is expressed
  through `--from` on the single registered `.fill` instead of a second element.
