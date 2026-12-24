# timeline comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## TimelineRoot.svelte

- Bits UI 2.23 ships no timeline primitive and `negentropy-ui` only carries a part-split skeleton with
  CSS modules, so the family is hand-rolled. The seed is used for the part vocabulary (`Root` / `Item` /
  `Date` / `Title` / `Description`) and nothing else: no stylesheet is ported.
- The root is a real ordered list. A timeline is a sequence of dated events, so `ol` gives the correct
  semantics for free and the items stay list-marked for assistive tech without an explicit
  `role="list"` — the base reset already strips `list-style-type` and `padding-inline-start`.
- Orientation is a class swap, not a computed layout: `box` for the column, `row wrap` for the inline
  series. `min0` and `wfull` keep the list shrinkable inside flex parents, which is the failure mode a
  naive `ol` hits inside `Stack.Root`.
- Items register by their `$props.id()` in mount order. `register()` mutates the `order` array in place
  (`push` / `splice`) instead of reassigning it, because a reassignment inside the registration effect
  invalidates the derived index of every sibling and loops the effect. Same reason `ListboxRoot` does it.
- `total` is the live registry length, so filtering items out of the DOM changes the connector logic
  immediately rather than leaving a stale "last item" marker.

## TimelineItem.svelte

- An item is two columns: an `aria-hidden` rail holding the bead and the connector, and the body column
  holding date / title / description / custom children. Only the body carries typographic classes, so a
  caller overriding `textSize` never fights the marker geometry.
- The connector is a `grow` child of the rail with a `bl-sub` / `bl-dash` border, never an absolutely
  positioned pseudo element or an SVG line. For it to read as one continuous spine, the vertical root
  deliberately has no `gap-*`: the rhythm between events is `pb-*` on the body column instead, which the
  rail column stretches through because it is `align-items: stretch` by default in a `row`.
- The last item drops its connector from `total === 0 || index < total - 1`. That is SSR-safe: before
  hydration the registry is empty, so `total === 0` keeps every connector drawn rather than flashing a
  different markup after mount.
- The bead is the only element carrying `data-tone`. Fractalstyler's `[data-tone="…"]` rule is an
  unscoped attribute selector that paints background, border and ink, so putting it on the `li` would
  tint the entire event row.
- `dot` marks with a non-neutral tone paint through `TONE_BG_CLASS`, and a current neutral dot falls back
  to `bg-theme` so the "live" event is still visibly themed. `number` marks stay uncoloured and take the
  theme ink from the `data-tone` rule instead, because a filled digit needs contrast, not a hue.
- `current` adds `glow` to the bead and is mirrored as `data-current` on the `li`, which is the styling
  hook the docs recommend for user CSS; `aria-current` is intentionally absent because a timeline is not
  a step indicator and the event is not "the current page".
- `date`, `datetime`, `title` and `description` are shortcut props that render the matching parts, so a
  plain event needs no nesting. Passing a `Timeline.Date` through `children` instead still works and wins
  over the shortcut, which is how the mono / caps / colour knobs stay reachable.

## TimelineDate.svelte

- Renders a real `time` element, so the timestamp is machine-readable (`datetime`) and not just a
  decorated string; the attribute is dropped entirely when no stamp was supplied rather than emitting
  `datetime=""`.
- `mono` defaults on: timestamps in a column should align on their digits, which is what `font-mono`
  buys without a `tabular-nums`-only fallback existing for every font stack.
- The part renders nothing when it has neither `children` nor text nor stamp, so the shortcut props on
  `Timeline.Item` cannot produce an empty `time` node that adds a phantom gap.

## TimelineTitle.svelte

- The tag comes from `level` through `svelte:element`, following `HeadingRoot`. Timeline titles are
  headings, so they must participate in the document outline; `span` is not offered as an escape hatch
  because the family already has `Timeline.Description` for non-heading copy.
- `weight` defaults from the item's `current` flag rather than being static, so the live event reads as
  the anchor of the column without the caller wiring state through every part.

## TimelineDescription.svelte

- A `p` with `lh15`, i.e. the body leading rung, and `text-secondary` by default so the paragraph never
  out-shouts the title above it.
- `lead` exists for the first entry of a series: it promotes the copy to `weight-500` and pins the size
  to `text-sm`, which is the only way to make a summary event legible in a `dense` timeline.

## TimelineContent.svelte

- A plain panel composed from the registry's own surface (`outlined`), shape and pad rungs rather than a
  re-implementation of `Card.Root`, because a content block inside an `li` should not open a `section`.
- `wfull min0` is load-bearing: without `min0` a long code string inside the panel propagates its minimum
  content width up through the flex row and blows the timeline out horizontally.

## index.ts

- Six parts are exported under one `Timeline` namespace, with the shortcut props on `Item` documented as
  the fast path and the standalone parts documented as the escape hatch. `Content` is optional by design:
  a plain event list never needs it.

## context.ts

- Two contexts — root presentation (`orientation`, `line`, `marker`, `dense`, `spacing`, `textSize`) plus
  the registry, and item state (`index`, `total`, `current`, `tone`, date) — both with `has()` guards and
  static fallbacks so an orphan `Timeline.Item` renders as an inert dot row instead of throwing during
  SSR or in a story that forgot the root.
- The registry is exposed as `register` / `indexOf` / `total` closures rather than a value, so children
  read the live array through `$derived` and unmounting an item re-indexes its siblings automatically.

## timeline-tokens.ts

- `TIMELINE_SPACING` maps each rung onto two *existing* Fractalstyler utilities instead of one:
  `pb-*` for the vertical rhythm and `gap-*` for the inline one. There is no axis-aware spacing utility
  in the registry to reuse, and inventing a scale would be a new visual language.
- `TIMELINE_DOT_SIZES` / `TIMELINE_NUMBER_SIZES` reuse the `h-*` height ladder (`h-xs` / `h-sm` / `h-bs`)
  combined with `square`, which is how every other bead in the library (`Status.Dot`, `Tag`) is sized.
- `timelineConnectorClasses()` is the only place orientation and line style meet, so the connector cannot
  end up horizontal in a vertical list.
