# Waterfall

Order-book depth ladder: a time-price-volume surface where each row is a price level and its resting volume is drawn as a horizontal fill against a shared axis. This is the classic market depth waterfall (bids on one side, asks on the other), not a masonry grid and not a chart-library dependency.

## Anatomy

- `Waterfall.Root` owns the level arrays, derives the volume axis maximum, and publishes it through a `createContext` triplet so `Waterfall.Level` rows stay presentational. It renders a `Waterfall.Header` caption row and two ladder columns (`buy` and `sell`) unless a `children` body is supplied.
- `Waterfall.Level` renders a single price level: the formatted price on the left, a volume `track`/`fill` bar, and the formatted size on the right.
- `Waterfall.Header` is the caption row (`Price` / `Size`) that can also be placed manually inside a custom body.

## Bar geometry without `style=`

- The volume bar uses the existing component-props recipe: a `.track` (relative, `background: var(--state-selected)`, full-radius) with a `.fill` child whose `left`/`width` are computed from `--from` and `--value` as bare `0..1` numbers. Those two custom properties are written through the family-local `cssFill` attachment (`var-attachments.svelte.ts`), which mirrors the sanctioned `internal/size-var.svelte.ts` `cssSize` pattern and the drawer family's `--enter-*` precedent. Nothing renders through an inline `style=`.
- `--value` is `size / maxVolume`, clamped to `0..1`; `maxVolume` defaults to the largest level size across both ladders so the columns share one axis, and can be pinned via the `maxVolume` prop.
- Row/track thickness is an `h-*` rung (`barHeight`), never a pixel height, so the ladder rides the sizing ladder rather than arbitrary values.

## Motion

- `side` colours rows: buys use `bg-success` / `text-success`, sells `bg-danger` / `text-danger` (via `SIDE_*_CLASS`).
- With `animate`, fills get `.anim-shimmer` for a live-tick feel. With `reveal`, rows start hidden via `.reveal` and gain `.in` when an IntersectionObserver action (`reveal.ts`, the standard Svelte action API, no CSS) scrolls them into view; the entrance is staggered by `--i`, written as a bare number through the `cssIndex` attachment.
- All these animation classes sit behind the registry's `prefers-reduced-motion` guard, so the ladder degrades to a static book automatically.

## Formatting

- Prices go through `toLocaleString` at `decimals` digits; sizes are compacted to `K`/`M` via `formatSize`. Both live in `waterfall-tokens.ts` so the number formatting is testable and shared by every row, matching how the image family centralises its token unions.

## Seed deviation

- The reference `waterfall` family in the sibling lint package was a data-grid style waterfall (rows/ticks/axes for a table). The media-surface brief and the orchestrator's refinement both call for a depth ladder, so the row/tick/axis vocabulary was re-expressed as price levels with volume fills on the standard Fractalstyler `track`/`fill` recipes instead of a table.
