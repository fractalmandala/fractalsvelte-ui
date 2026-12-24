# graphs comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## graphs-tokens.ts

- The family shares one datum vocabulary so a single array can feed bars, bullets and gauges without
  per-part shapes: `GraphsDatum` for value series, `GraphsStackRow` for parts-of-a-whole rows,
  `GraphsBulletDatum` for value-plus-target-plus-ranges, `GraphsGaugeDatum` for rings with an authored
  `start`/`sweep`, and `GraphsLegendItem` for the key.
- `GRAPHS_TONE_CLASS` maps the shared `Tone` union to the five registered `tone-*` classes, which only
  re-point `--theme-color`. That is deliberate: `.fill`, `.ring` and `.track` all paint from
  `--theme-color`, so one tone class on the channel parent re-tints every value shape without a single
  colour literal.
- `nextGraphsId` is a module counter, not `crypto.randomUUID`, because scale registrations must be
  stable across hydration under `prerender = true`; a fresh id per render would thrash the root's
  domain.

## context.ts

- Standard house triplet. Every accessor any part reads exists in `FALLBACK_CONTEXT`, so each series
  part also works stand-alone outside a `Graphs.Root` (the fallback domain is 0–1, which matches how
  the parts clamp anyway).
- `registerScale` is push-based rather than prop-based: series parts report their own maximum inside
  an `$effect` and unregister on teardown, which lets the root auto-fit the domain to the union of all
  rendered series without measuring anything.

## GraphsRoot.svelte

- The figure is a plain `role="figure"` div with an `aria-label` from `title`; a chart is static
  content, not a widget, and the interactive part lives one level down on the individual bars.
- `high` defaults to `null`, meaning "auto": the root reduces the registered scale maxima of its
  series parts into the domain ceiling, clamped to at least `low + 1` so a zero dataset still produces
  a usable fraction space instead of a divide-by-zero.
- `height` is applied to the frame only in vertical orientation. Columns are vertical tracks that
  stretch via `.grow` inside a definite plot height; horizontal bar rows are intrinsically sized by
  their `barHeight` token and must not be squeezed by a frame height.
- The reactive context is set once with getter closures rather than a `$derived` object, matching the
  flow family: consumers re-read through the getters, so a new domain or highlight never needs to
  re-run `setGraphsContext`.

## GraphsBars.svelte

- The orientation contract lives here and nowhere else: `vertical` lays the series as a `.row` of
  column buttons whose `.track.vertical` channels grow to the plot height, while `horizontal` lays bar
  rows as `.box` of `.track.grow` channels with a `barHeight` token thickness. Both directions read the
  same `--value` fraction from `ctx.fraction`, and `.fill` inside `.track.vertical` is the registered
  rule that turns that fraction into a bottom-up height.
- Each datum is a `type="button"` element rather than a clickable div, which keeps keyboard focus and
  screen-reader semantics for free and satisfies the a11y rules without any `svelte-ignore`. When
  `selectable` is off the buttons are simply `disabled`, so they stay readable but not tabbable noise.
- Highlight is index-based and shared through the context: clicking a bar toggles `highlight` on the
  root, and every non-highlighted bar gets `.dim`. Index rather than id because the family deliberately
  has no stable-id requirement on datums.
- The component registers its own series maximum with the root on every data change, so two `Bars`
  parts in one figure share one domain and remain comparable.

## GraphsStacked.svelte

- One `.track` per row with consecutive `.fill` children: the segment fractions are cumulative
  `--from`/`--value` pairs, which is exactly what the registered `.fill` rule consumes. No nesting, no
  wrapper per segment.
- Rows normalize to their own total, like the reference `GraphStack` family does — a 100 % stacked
  view. Domain comparison across rows is what `Graphs.Bars` is for instead.
- Segment tones cycle through `GRAPHS_SERIES_TONES` (info, warning, success, danger, neutral) by
  segment index unless the segment sets its own tone, and `accent` dims every non-matching segment.
  The cycle length is five because only five `tone-*` classes exist.
- Segment fills are `aria-hidden` and the row is the accessible unit via the group label; exposing
  every fraction as its own node would read as noise without a table alternative, which this family
  intentionally does not duplicate — `DataTable` covers tabular fallbacks.

## GraphsSpark.svelte

- A sparkline as a row of micro-charts: each tick is a `.grow` column holding a `.track.vertical` of
  `hfull`, so the tick heights are honest fractions of the series' own range. The series normalizes to
  its own min/max instead of the root domain because a sparkline annotates a KPI, not the axis.
- A zero-height tick renders a 0.04 floor so the smallest datum is still visible as a nub; an all-zero
  series still shows an even row of nubs instead of an empty gutter.
- The trend dot reuses `.dot` with `text-success`/`text-danger` on the wrapper, since `.dot` paints
  `currentColor`; the delta is plain formatted text, no icon dependency inside the library.

## GraphsBullet.svelte

- Qualitative ranges are `.fill` spans with dim tone bands, painted before the value fill, so the
  value bar overlays the zones up to its own fraction and the zone beyond it stays visible — the
  standard bullet reading of "which range am I in".
- The target marker is a `.thumb`, which is registered to position itself by `--value` along the
  track: a target indicator needs no new class, only the target's own fraction.
- Each row can set its own `max`; otherwise the datum falls back to the component `max`, then to the
  root domain high, keeping bullets comparable when they share a figure.

## GraphsGauge.svelte

- `.ring` is a conic gradient over `--value` as a fraction of a full turn, so a datum's arc is
  computed as `frac * sweep / 360` and the authored `start` goes through `--rot` on the same element
  via `.rot`, which the corrigendum explicitly allows. A 270-degree dial from 135 degrees is therefore
  `sweep: 270, start: 135, value/max = 0.62` → 45 % of a turn.
- The ring diameter goes through `--size` into `.sized` (a registered component rule), so the three
  size steps are data, not authored widths. Ring thickness itself is fixed by the registry to
  `0.3em` of the inherited font size — see the gaps below.
- Value and label sit beside the ring in a `.row` rather than dead-centre inside it: centring text
  over a conic disc needs an absolutely-positioned overlay whose static position cannot be expressed
  with registered classes alone, and the side-by-side form stays readable at every size.

## GraphsAxis.svelte

- The axis is `ticks + 1` tabular labels spread by `.xbetween` over a `.bt .bt-sub` baseline, which is
  the honest element-only rendering of a value axis: numbers, a rule, and nothing invented.
- It reads `domainLow`/`domainHigh` from the root context so it always agrees with the fractions the
  series parts painted, including after a data change re-registers the auto high.

## GraphsLegend.svelte

- A `role="list"` of `dot + label` pairs. The marker is `.dot`, which paints `currentColor`, so the
  item's tone is applied as a text-colour class (`GRAPHS_DOT_CLASS`) instead of a background class —
  the same trick the status family uses.

## FRACTALSTYLER GAPS

- No line or area chart expression: without `svg` and without a registered token for a rotated
  measured-length segment, a connected polyline cannot be built from value fractions alone. Series are
  bar-, stack-, bullet- and ring-shaped instead; `Graphs.Spark` is the intended stand-in for a trend.
- `.fill` thickness always equals its `.track`: no class insets a fill from its channel, so a bullet's
  value bar cannot be a slim bar centred inside the range band. Worked around by overlaying the solid
  value fill on dimmed range fills.
- No fractional width ladder: per-datum channel widths come from flex `.grow`/`.wfull` and the grid
  classes, not from percentage tokens, so all series in this family are equally weighted by layout
  rather than by an authored width.
- Ring thickness is not a variable: `.ring` masks at a fixed `0.3em`, so the only registered knob is
  the inherited font size; `Graphs.Root`'s `textSize` is documented as the thickness control.
- No axis tick-mark class: a hairline perpendicular rule has no registered expression on an empty
  span, so `Graphs.Axis` spreads text labels over a single baseline rule instead of drawing per-tick
  marks.
