# Grid

CSS Grid container with explicit column tracks, ported from the GPUI `layout/Grid.svelte`.

- GPUI only accepted a track count because its layout engine had no CSS grid; the DOM edition uses Fractalstyler's `grid-1` to `grid-12` classes, which ship responsive folding: counts above one collapse to 2-3 tracks on tablet widths and to a single column on phones. The full 1-12 axis is exposed instead of GPUI's restricted `1 | 2 | 3 | 4 | 6`.
- GPUI's "auto-fit card grid" default (no explicit `cols`) maps to `cols = 4`, the widest canonical row GPUI used for card grids.
- `Grid.Cell` has no GPUI counterpart; it exists because DOM grids can span tracks (`cspan-N`) and the compound namespace reserves that behaviour. A plain child div works too — `Cell` only adds span, grow and padding ergonomics.
- Axis alignment classes (`xleft`, `ycenter`, ...) also work on grids in Fractalstyler (`justify-items` / `align-items`), so pass them via `class` rather than dedicated props.
- Track classes are resolved through a lookup table in the script because the gate only validates class literals written inline in `class={[...]}` templates; every table value (`grid-1`..`grid-12`, `cspan-1`..`cspan-12`) exists in the Fractalstyler registry.
