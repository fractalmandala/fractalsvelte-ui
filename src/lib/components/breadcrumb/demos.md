# Breadcrumb demos

Every entry is one `PreviewStage` on `/components/breadcrumb`, tagged `demo="<id>"`.

- `basic` — a four level trail of anchors; the last crumb resolves to `aria-current="page"` on its own and a readout prints the resolved ordinal, total and current label.
- `separators` — a trail-wide dot separator, one crumb overriding it with a slash glyph, and buttons cycling `separatorSpacing` through `BREADCRUMB_SEPARATOR_SPACINGS`.
- `collapsing` — eight crumbs against `maxItems={4}`: the middle hides behind the ellipsis toggle, the first crumb and the tail always survive, and expanding is one-way until the page resets it.
- `controlled` — the page owns `bind:expanded` plus a `maxItems` stepper, and `onExpandedChange` / `onKeydown` both write to the event log.
- `states` — a disabled crumb, a truncated long label capped by a width class, a current crumb rendered as a button and another kept as a live link, plus per-crumb `leading` glyphs.
- `composition` — `leading` slot content on the root, `children` overrides inside crumb faces, and the same trail at three `textSize` steps.
