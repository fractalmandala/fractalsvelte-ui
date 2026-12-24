# Table

Markup-primitive table family: real `table`, `caption`, `thead`, `tbody`, `tr`, `th`/`td` elements styled only through Fractalstyler's `.data-table` component classes. Ported from the GPUI `display/Table.svelte`.

- The GPUI edition was a data grid: declarative `columns`, built-in click-to-sort, inline styles for stripe fills and per-column alignment. Sorting, filtering and pagination belong to the separate `data-table` family (see `registry.mjs`), so this DOM `table` family keeps only the markup primitives and their presentation props.
- GPUI faked a table with flex rows carrying `.fsui-table-*` classes because GPUI has no `table` element. On the DOM those classes collapse onto native elements: the `.data-table` component class already ships width, collapsed borders, header styling, row hover, and the `striped` / `selected` state selectors (`tr.selected`, `tbody tr:hover`), so no per-cell classes are needed.
- Stripes are emitted by adding `striped` next to `data-table` on the table element, since `.data-table.striped tbody tr:nth-child(even) td` is the only stripe rule in the vocabulary; GPUI's inline `background-color` stripe is gone.
- GPUI's `border`, `shadow` and `surface` props collapse: `surface` maps onto the `InlineSurface` token axis on the wrapper (DECISIONS rule 9), and border/shadow can be added by the consumer via `class` if wanted. The wrapper carries `overflow-hidden` plus `data-shape` so rounded corners clip the table cleanly.
- Header cells are `Table.Cell variant="header"`, which emits a real `<th scope="col">` (scope defaults to `col` for header cells; pass `scope="row"` for row headers). Screen readers announce the column of every data cell through it.
- GPUI uppercased header labels in JS because GPUI lacks `text-transform`; here `.data-table th` already uppercases via CSS.
- The GPUI `empty` snippet slot has no dedicated part: render an empty state as a `Table.Row` with one `Table.Cell` carrying `colspan` and the `data-table-empty` class, which the vocabulary centres and pads.
- `textsize` was renamed to `textSize` to match the canonical `TextSize` token axis used across the library.
