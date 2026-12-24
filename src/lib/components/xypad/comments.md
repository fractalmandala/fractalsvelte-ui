# xypad comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## xypad-tokens.ts

- `XYPadValue`: The single value shape — `{ x, y }`, both normalized to `0–1`. One object was chosen over two bindable numbers because a pad moves both axes in one gesture: two separate props would let a consumer bind one axis and forget the other, and every `onValueChange` would fire twice per frame. Normalized axes also mean consumers keep their own domain (frequency, pan, morph mix) and map with a multiply instead of the component needing six bound props.
- `XYPadYOrigin`: `bottom` is the graph and audio convention (`y = 1` is up); `top` matches screen coordinates for pan/overlay use. The stored value never changes meaning, only the pixel mapping does.
- `XYPAD_SIZE_PX`: Edge length per preset, written to `--size`.
- `XYPAD_TONE_CLASS`: Maps `Tone` to the `.tone-*` class that re-points `--theme-color`, which is what `.bg-theme` on the point reads. The shared `internal/tone-classes.ts` maps tones to background and ink utilities instead, so it cannot drive a conic or `--theme-color` consumer.
- `clampUnit` / `snapTo`: Axis math kept in the module so the root and the helpers stay in one place; both are exported for consumers doing their own axis arithmetic.

## context.ts

- `XYPadContextValue`: Publishes the raw axes, the measured pixel position of the point, the measured pad box and the shared configuration to `Grid`, `Crosshair`, `Thumb` and `Readout`. `FALLBACK_CONTEXT` implements every accessor, so each part can also be rendered outside a root (it just sits at the origin of a zero-sized box).

## XYPadRoot.svelte

- Hand-rolled rather than Bits-based: Bits 2.23 has no two-axis primitive, and wrapping `BitsSlider` twice would fight over a single drag surface. The behaviour lives on plain elements with an owned pointer and keyboard contract.
- Two elements: the outer wrapper carries `ref`, `class`, the label and the readout row; the inner element is the pad itself with `role="slider"`, `tabindex`, the ARIA value attributes, the geometry attachment and every pointer/key handler. Only the pad is focusable, so the control is one tab stop.
- A11y role choice: the pad is a *single* `role="slider"` whose `aria-valuetext` describes both axes, with `aria-valuemin={0}`, `aria-valuemax={1}` and `aria-valuenow` tracking X. The alternative — two nested `role="slider"` elements — was rejected: ARIA gives `slider` no permitted child role, so a nested slider is invalid, and two focusable stops inside one gesture surface means a keyboard user has to discover which axis is focused before any arrow key does anything. Screen readers announce the paired position from `aria-valuetext` (the formatted `x …, y …` string), which is the same approach the APG takes for controls whose value is not a single scalar. `aria-label` names the control and `aria-disabled` keeps a locked pad in the tree.
- Keyboard contract: Right/Left step X, Up/Down step Y, PageUp/PageDown take ten steps on Y, Home sends the point to `{0, 0}` and End to `{1, 1}`. Each press routes through the same snap function as the pointer and commits, so a key press and a drag cannot diverge. Handled keys call `preventDefault` so the page does not scroll.
- Pointer contract: `pointerdown` captures the pointer on the pad element, so the drag keeps reporting to the pad even when the finger leaves it; `pointerup` and `pointercancel` release the capture and fire `onValueCommit`. Pads jump on press — placing the point under the finger is the expected gesture, unlike the rotary dial where an angle jump would be jarring.
- Geometry: the pad box is measured in a `ResizeObserver` created inside an `$effect`, never at init, because routes are prerendered. Values are converted to pixels only in `$derived` (`pixel`), and the pixel position is what feeds `--mx` / `--my` on the crosshair and `--ix` / `--iy` / `--iw` / `--ih` on the thumb, so no `style` attribute appears in the source.
- `divisions` does double duty: it draws the grid and snaps pointer input to `1 / divisions`. Keyboard stepping deliberately uses `step` instead, so a coarse `step` on a fine grid is still possible.
- The value object is replaced, never mutated, so `bind:value` from a parent propagates.

## XYPadGrid.svelte

- Two `.cover` flex layers, one `.row` and one `.box`, each holding alternating `grow` spacers and bordered children: `hfull bl-sub` renders a full-height vertical hairline and `wfull bt-sub` a full-width horizontal one. That puts the hairlines at exact `i / divisions` offsets without a single pixel value, so the grid survives resizes for free.
- The marks are keyed by their own index (`{ index, line }` objects), because a boolean array would repeat keys and thrash the each-block.
- `pointer-none` keeps the grid from ever intercepting the pad's drag.

## XYPadCrosshair.svelte

- Hairlines are `.motion` children sitting at their natural flex position (top of a `.box`, left of a `.row`) and translated by `--my` / `--mx` in pixels. `.motion` is unlayered, so it wins the `translate` property — which is exactly why `.motion` and `.indicator` never share an element: `.indicator` positions with `translate` too, and the two would silently cancel. The point therefore lives in `XYPadThumb` (`.indicator`) and the hairlines here (`.motion`).
- `bt-sub` / `bl-sub` are used instead of a background fill because a 1px border hairline needs no width token; there is no registered utility for a 1px-wide box.

## XYPadThumb.svelte

- The point is one `.indicator` element: it is the only registered class that positions an absolutely placed box from four unitless pixel variables, which is precisely what a dragged point needs. `--iw` / `--ih` take the diameter and `--ix` / `--iy` take the point minus half the diameter, so the circle stays centred on the value even at the edges.
- `border-strong` plus `shad-sm` keeps the point legible over the `bg-input` surface in both themes; `round` is unlayered, so it beats the radius the indicator would otherwise inherit.
- `children` receives `dragging` and the resolved diameter so a glyph can react to the gesture without touching context.

## XYPadReadout.svelte

- Rendered by the root under the pad when `showValue` is on; it reads the axes from context so a page never has to re-format them. `tabular-nums` stops the digits from shifting during a drag.
- Ink is `text-primary` for the numbers and `text-muted` for the axis letters, since `.text-theme` resolves `--text-accent` and tone classes do not re-point it.

## FRACTALSTYLER GAPS

- `.indicator` and `.motion` both write `translate`, so they cannot be composed on one element; a crosshair-plus-point in a single node is impossible and needs two elements. A `--ix`-only channel (for example `.point`) would collapse the two parts.
- There is no numeric channel for a 1px hairline *box*: `.h-xs` / `.wfull` give a height or width, but a hairline currently has to be drawn as a `border-*-sub` on a zero-size element. A `.hair-h` / `.hair-v` pair (or a `--thickness` consumer) would make the crosshair and grid more explicit.
- `.sized` sets width only, and the pad stays square through `.square`'s `aspect-ratio`. A non-square pad (an XY envelope wider than it is tall) cannot express its height through a var channel today; it falls back to the fixed `.h-*` ladder.
- No registered class consumes a `--size`-like *height* variable, so the thumb diameter has to be pushed through `--iw` / `--ih` rather than a shared size token.
