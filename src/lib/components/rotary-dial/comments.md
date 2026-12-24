# rotary-dial comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## rotary-dial-tokens.ts

- `RotaryDialSize`: Named diameter presets, mirroring the size ladder vocabulary used elsewhere in the library. A bare `number` is accepted on the `size` prop as well for an explicit pixel diameter.
- `RotaryDialDrag`: The two pointer gestures. `angle` steers by bearing from the dial centre, `vertical` by upward drag distance, which is what audio knobs use for fine trims.
- `ROTARY_DIAL_SIZE_TEXT`: Text step paired with each diameter. `.ring` derives its band thickness from `0.3em` of the element font size, so the text step is the band-thickness control; picking it per preset keeps thin gauges on small dials.
- `ROTARY_DIAL_TONE_CLASS`: Maps a `Tone` to the `.tone-*` class that re-points `--theme-color`, which is what both the `.ring` conic gradient and `.bg-theme` read. The shared `internal/tone-classes.ts` maps to background and ink classes instead, so it cannot drive a conic gradient; this family therefore keeps its own tone map rather than importing that one.
- `ROTARY_DIAL_VERTICAL_PIXELS`: Pixels of travel for a full min-to-max sweep in vertical drag mode.

## context.ts

- `RotaryDialContextValue`: Shares the resolved geometry (fraction, ring fraction, absolute pointer angle, diameter) and the tone, label and formatting signals from `RotaryDialRoot` down to `Ring`, `Pointer` and `Readout`. `FALLBACK_CONTEXT` implements every accessor so the parts render standalone, outside a root, without crashing.

## RotaryDialRoot.svelte

- The control is hand-rolled rather than Bits-based: Bits 2.23 ships no rotary or dial primitive, so the root owns its own pointer and keyboard contract on top of a plain `div`.
- Two elements: an outer wrapper (what `ref` and `class` land on, holding the label) and the inner `div` that carries `role="slider"`, `tabindex`, the ARIA value attributes, the pointer and key handlers, and the `.sized` diameter. The wrapper is not focusable, so there is exactly one stop in the tab order.
- `role="slider"` is the correct ARIA role for a single-value knob: `aria-valuemin`, `aria-valuemax` and `aria-valuenow` carry the raw domain value, and `aria-valuetext` carries `formatValue` output, matching what `Fader` and `Slider` expose. `aria-disabled` plus `tabindex={-1}` handle the disabled state without removing the node from the accessibility tree.
- Keyboard contract: Arrow up/right increment by `step`, arrow down/left decrement, Page up/down by ten steps, Home jumps to `min`, End to `max`; each press commits through `onValueCommit`. Every handled key calls `preventDefault` so the page does not scroll.
- Pointer contract: `pointerdown` calls `setPointerCapture` on the dial element itself, so a drag that leaves the knob or even the element keeps reporting `pointermove` to the same node; `pointerup` and `pointercancel` release the capture and fire the commit. In `angle` mode `pointerdown` jumps straight to the bearing under the finger; in `vertical` mode it only records an origin so the value cannot jump.
- Dead-zone handling: for sweeps under 360 degrees an angle outside the arc resolves to the nearer endpoint, so a drag around the bottom of a 270-degree knob lands on `min` or `max` instead of wrapping.
- Geometry is expressed only through registered value channels: `--size` feeds `.sized`, `--value` and `--rot` feed `.ring`, `--rot` feeds `.rot`. All three go through the `cssVars` attachment, so there is no inline `style` in the source.
- `getBoundingClientRect()` is read inside pointer handlers only, never at component init, because the workbench prerenders every route.
- Snapping keeps float noise out of the value: the landed value is rounded to the number of decimals `step` carries, so a `0.1` step yields `7.3` rather than `7.300000000000001`.

## RotaryDialRing.svelte

- `.ring` is a `conic-gradient` that starts at 12 o'clock and is masked into a band. Two things make it a dial instead of a progress ring: `--value` is written as a fraction of a *full turn* (`fraction * sweep / 360`), and `--rot` on the same element rotates the gradient so the arc begins at `startAngle`. `.rot` sets `rotate:` and reads a bare number, so it neither collides with `--value` nor needs a stylesheet.
- The part deliberately renders no children: the mask that punches the ring's hole also clips its subtree, so anything placed inside a `.ring` disappears. Face content belongs to `RotaryDial.Pointer` and `RotaryDial.Readout`, which are siblings of the ring.
- The unfilled portion of the arc is `--state-selected`, the same groove colour `.track` uses, so the dial reads as a sibling of the slider family.

## RotaryDialPointer.svelte

- The pointer is a `.cover` layer rotated by `--rot` through `.rot`; its children keep their natural flow positions, so a flex column with `xcenter` parks the marker at 12 o'clock and the rotation carries it to the value angle. That avoids `.pin-*` entirely, which matters because the pin classes set `translate` and would fight any translate-based class.
- The default marker is a `.square` head plus a `.grow` needle and a `.grow` spacer: every dimension is `em` or flex, so the needle scales with the dial's text step instead of needing a pixel var.
- `children` receives `dragging` so a face can react to the gesture without reaching into context.

## RotaryDialReadout.svelte

- Centred with `.cover box xcenter ycenter` so it sits over the ring's masked hole. `tabular-nums` stops the digits from jittering while a drag runs.
- Ink is `text-primary`, not theme ink: `.text-theme` resolves `--text-accent`, which the `.tone-*` classes do not re-point, so a toned dial would otherwise show a readout in a colour unrelated to its tone.
- `children` receives both the raw `value` and the `formatValue` output.

## FRACTALSTYLER GAPS

- `.ring` has no `--from` channel: the conic gradient always starts at zero, so a bipolar or offset arc can only be approximated by combining `--value` with the `--rot` start angle. A `--ring-from` (or a two-stop conic recipe) would let a dial express negative-first ranges without rotating the whole element.
- `.ring` band thickness is tied to font size (`0.3em`) with no numeric channel, so a dial cannot have a thick arc and a small caption at once. A `--ring-width` on `.ring` would remove the coupling to the text step.
- There is no class that takes a bare pixel or em *height* the way `.sized` takes a width, so the needle and head are built from `em`-scaled flex children instead of a `--height` channel.
- `.text-theme` reads `--text-accent` while `.tone-*` re-points only `--theme-color`, so a tone class never recolours theme ink; the readout falls back to `text-primary` for that reason.
