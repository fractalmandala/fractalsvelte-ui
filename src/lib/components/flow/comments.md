# flow comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## FlowRoot.svelte

- Bits UI 2.23 has no node-graph primitive, so the whole family is hand-rolled: the root owns the node
  and handle registries, the selection model, and the pan/zoom transform. No SVG element is used
  anywhere — connectors are ordinary positioned boxes.
- The accessibility contract reuses the listbox pattern because it is the closest landed primitive in
  this repository: the canvas is `role="listbox"` with `aria-multiselectable` in multiple mode, every
  node is `role="option"` with `aria-selected` and an `aria-roledescription` of "flow node", and the
  grid wrapper is `role="group"`. Nodes therefore stay in the accessibility tree in reading order even
  though they are positioned visually by index or by coordinates.
- Pan and zoom are expressed through `.motion`, which reads `--mx`, `--my` and `--ms`. Those numbers are
  pushed by the shared `cssVars` attachment, so no `style` attribute is authored in markup and no class
  is invented: `.motion` is a registered Fractalstyler class whose whole purpose is to consume runtime
  custom properties.
- Geometry is measured, never assumed. `measure()` reads the bounding rectangles of the canvas, the
  plane, every node and every handle, divides by the current scale, and stores plane-local boxes. That
  is the only way node sizes can be honest when the caller passes arbitrary labels, snippets and fonts.
  A `ResizeObserver` on the canvas plus one per node call `invalidate()`, so the derived edges follow
  reflows, window resizes and drag ends.
- Zoom keeps the content centre fixed. `keepCentre()` solves the translation that maps the recorded
  content anchor back to the viewport centre at the new scale, so `+`, `-`, `F` and ctrl-wheel never
  shove the diagram off-screen. `fitView()` takes the union of the measured node boxes and clamps the
  scale to at most 1 so fitting never zooms in past authored size.
- Keyboard map: arrows move focus spatially (nearest neighbour in that direction, weighted by the
  perpendicular distance), Shift+arrows nudge the focused node by `FLOW_NUDGE_PX`, Home and End jump to
  the first and last node, Enter and Space toggle selection, Escape clears it, `+`/`-`/`0`/`f` drive
  zoom, reset and fit, and Ctrl or Cmd+A selects every enabled node in multiple mode. Tab is untouched so
  the canvas can be left, and `0` does not clash with a numeric input because the canvas owns no fields.
- Focus is roving: only the focused node (or the first node, before anything is focused) holds
  `tabindex="0"`. The root itself is `tabindex="-1"` and only programmatic, so a tab stop per node would
  make a 40-node graph unusable to traverse.
- Pointer handling is split by target: `beginPan()` bails when the pointerdown comes from a node, a
  handle, or a control cluster, so dragging a node and panning the canvas never fight over the same
  gesture. Node drag deltas are divided by the zoom so the card tracks the cursor at any scale.
- Selection, zoom, fit and reset announcements go to a polite `role="status"` live region outside the
  listbox, because a zoom percentage that is only visible on the control cluster is invisible to screen
  readers.
- The frame observer effect calls `report()` once through `untrack` for the same reason as `FlowNode`: `invalidate` writes the `sizeTick` counter, and the measuring effect above reads it on purpose.

## FlowNode.svelte

- `x` and `y` are optional canvas coordinates. When neither is passed the node is `relative` and the grid
  plane lays it out by index, which is what makes an auto-placed graph readable in markup; when either
  is passed the node becomes `absolute` and is moved entirely by `.motion`'s `--mx`/`--my`.
- Dragging never mutates the caller's props. The root keeps a per-node offset record and the node composes
  `origin + offset` at render time, so a controlled `x`/`y` graph still drags, and the author's coordinates
  remain the source of truth for layout.
- Clicks are suppressed when the pointer travelled more than three pixels, so finishing a drag does not
  silently toggle the selection, and Cmd/Ctrl/Shift during a click extends the selection in multiple mode.
- The node handles its own Enter/Space and stops propagation before the root's keydown can see it; without
  that, the bubbling event would toggle the selection twice and the keyboard would appear broken.
- The header row renders `leading`, otherwise a tone `dot`, then a truncated title, then `trailing`, then
  the description. All of it is standard flow layout, so the measured box grows with content and edges
  re-anchor automatically.
- The `ResizeObserver` effect calls `flow.invalidate()` through `untrack`: `invalidate` does `sizeTick += 1`, and a tracked call would make the effect read the counter it bumps.

## FlowHandle.svelte

- A handle registers itself as `"<node id>:<side>"` unless an explicit `id` is given, so `Flow.Edge` can
  address a port without the caller inventing keys.
- Positioning comes from `pin-lm`, `pin-rm`, `pin-tm`, `pin-bm`, which anchor the port to the middle of the
  matching node side and inset it by `--space-sm`. Fractalstyler has no negative inset utility, so the port
  sits just inside the border rather than straddling it; the connector's endpoint is the measured centre of
  the port, so the seam is still visually exact.
- The port is deliberately `role="presentation"` and `aria-hidden`: it is a mouse target, not an
  affordance. Connections are conveyed through the edge's own accessible name instead.
- Size is `--size: var(--space-md)` consumed by `.sized`, with `.square` holding the aspect ratio, so the
  hit target scales with the spacing token rather than with a hard-coded number.

## FlowEdge.svelte

- An edge resolves each end through the handle registry first and the node box second, so the same
  `source`/`target` strings address either a port or a whole node. Without an explicit side, `autoSide()`
  picks the node side that faces the other endpoint, which produces the sane left-to-right or top-to-bottom
  stub for free.
- The connector is one `.indicator` box — that class positions and sizes an element purely from `--ix`,
  `--iy`, `--iw`, `--ih` in pixels — rotated by `.rot` around `--rot`. The box is placed with its *midpoint*
  on the segment midpoint, which is exactly the default `rotate` origin, so a single rotation lands a
  1–6 pixel bar on any segment without needing `transform-origin`.
- Dashed edges swap background paint for `bt-dash` and set `--ih: 0`, because a zero-height border box with
  a dashed top border is the only way Fractalstyler expresses a dash along an arbitrary length.
- The label rides inside the rotated bar in a `.cover` layer and is counter-rotated with a second `.rot` at
  `--rot: -angle`, which keeps text horizontal while its anchor point tracks the segment.
- Markers are round `.indicator` caps at each endpoint rather than arrowheads; Fractalstyler ships no
  triangle or arrow marker, so the tip is a dot. See the gaps note in the lane report.
- The dash axis is a prop called `stroke`, not `style`: the repository gate forbids any `style=` attribute
  in markup, and a component prop named `style` written in a demo would read as an inline style to it.
- Each connector is `role="img"` with a spoken name of "source to target, label", so the graph's meaning
  survives without a table fallback, and zero-length edges render nothing at all instead of a stray pixel.

## FlowControls.svelte

- The cluster is a set of native buttons built with the shared `buildButtonClasses` / `buildButtonAttrs`
  helpers, which is how `Carousel.Previous` and every other control in the library stays visually identical.
- It is pinned with `pin-tl`, `pin-tr`, `pin-bl`, `pin-br`, so it floats over the canvas without joining
  the grid plane, and the root's pan handler ignores pointers that start inside it via `data-control`.
- Buttons are icon-only by default with visible `aria-label`s and a `title`, and the percentage readout is
  `tabular-nums` so the zoom indicator does not jitter as digits change. The same number is mirrored onto
  the root's `data-zoom` attribute for CSS- and test-free debugging.

## context.ts

- Two contexts: the canvas (registries, measured geometry, selection, view transform, gestures) and the
  owning node for a handle. Both use the house `createContext` + `FALLBACK_CONTEXT` + `use…Context()`
  triplet with `has()` guards.
- The fallbacks are inert rather than throwing: an orphan `Flow.Node` renders as a static card, and an
  orphan `Flow.Edge` measures nothing and renders nothing, so a demo page or an SSR pass cannot crash.

## flow-tokens.ts

- `FLOW_COLUMNS` maps to the existing `grid-1` … `grid-6` rungs, `FLOW_HANDLE_PIN` and `FLOW_PLACE_PIN`
  map to the real `pin-*` classes, and `FLOW_EDGE_CLASS` maps tones onto `bg-*` plus `state-selected` for
  the muted case. Every visual axis in this family is therefore an existing utility, selected by lookup.
- The geometry helpers (`anchorOf`, `autoSide`, `angleOf`, `midpointOf`, `distanceOf`, `clampNumber`) are
  pure and exported so the maths lives in one place; they are the reason the parts stay presentational.

## index.ts

- One namespace, five parts. Types are re-exported explicitly rather than through wildcards, matching the
  barrel style of `listbox` and `carousel`.
