# Data Table API

Native `<table>` semantics kept end to end. The family composes the landed `Table` and `Pagination`
families plus `Checkbox`; only the column model, sort cycle, filter, pagination window and selection
live here.

## DataTable.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `columns` | `DataTableColumn[]` | — | Column model. Each entry carries `id`, `header`, optional `accessor`, `sortValue`, `filterValue`, `align`, `numeric`, `sortable`, `hidden`, `headerClass`, `cellClass`. |
| `rows` | `DataTableRowData[]` | — | Raw rows. The root never mutates them; filtering, sorting and pagination are derived. |
| `rowId` | `string \| (row) => string` | `'id'` | Key source per row. Missing keys fall back to `row-<index>` so keys stay stable and unique. |
| `sort` | `DataTableSortState \| null` | `null` | Bindable active sort: `{ column, direction }`. `null` means unsorted. |
| `defaultSort` | `DataTableSortState \| null` | `null` | Seeded once on mount, only when `sort` is still empty. |
| `query` | `string` | `''` | Bindable filter text matched against `filterValue`, `accessor` or the stringified cell. |
| `filter` | `(row, query) => boolean \| null` | `null` | Custom predicate; replaces the built-in column matcher when provided. |
| `page` | `number` | `1` | Bindable 1-based page, clamped to the derived page count. |
| `pageSize` | `number` | `10` | Bindable rows per page (see `DATA_TABLE_PAGE_SIZES`). |
| `paginate` | `boolean` | `true` | Off renders every sorted row; on adds the page window and the footer. |
| `selection` | `none \| single \| multiple` | `'none'` | Adds the checkbox column and `aria-selected` rows. |
| `selected` | `string[]` | `[]` | Bindable row ids. `single` keeps at most one entry. |
| `rowClickSelects` | `boolean` | `true` | Clicking anywhere on a row toggles it; clicks on inner buttons and links are ignored. |
| `striped` | `boolean` | `false` | Passed to `Table.Root`, which adds `data-table striped`. |
| `surface` | `InlineSurface` | `'elevated'` | Surface of the table wrapper, passed through to `Table.Root`. |
| `shape` | `ContainerShape` | `'modern'` | Corner radius of the table wrapper, passed through to `Table.Root`. |
| `textSize` | `TextSize` | `'text-sm'` | Base table text size, emitted as `data-text-size` by `Table.Root`. |
| `emptyText` | `string` | `'No rows match the current filters'` | Message shown by `DataTable.Empty` when the derived row list is empty. |
| `caption` | `string` | — | `<caption>` text rendered through `Table.Caption`; omit for decorative tables. |
| `toolbarLabel` | `string` | `'Table controls'` | Accessible name for the toolbar region, only rendered when the `toolbar` slot is used. |
| `selectAllLabel` | `string` | `'Select all visible rows'` | Accessible name of the header checkbox; it only ever touches visible rows. |
| `onSortChange` | `(sort) => void` | — | Fires after every sort write, including the reset to `null`. |
| `onQueryChange` | `(query) => void` | — | Fires after every filter-text write and resets the page. |
| `onPageChange` | `(page) => void` | — | Fires after the page moves, from either the footer or a state write. |
| `onSelectedChange` | `(ids) => void` | — | Fires after selection changes with the full id list. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the outer wrapper div. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the wrapper, added last. |
| `toolbar` | `Snippet` | — | Slot rendered inside a `DataTable.Toolbar` above the table, typically search plus filters. |
| `header` | `Snippet<[DataTableColumnHeaderState]>` | — | Render override for every column header. |
| `cell` | `Snippet<[DataTableCellState]>` | — | Render override for every body cell. |
| `empty` | `Snippet<[DataTableEmptyContext]>` | — | Body override for the empty row; receives the active `query` and a `clear` callback. |
| `children` | `Snippet` | — | Appended after the footer, inside the wrapper. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## DataTable.ColumnHeader

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `column` | `DataTableColumn` | — | Column this header describes; supplies the label, alignment and sortability. |
| `label` | `string` | — | Overrides `column.header` for both the button text and the announcement. |
| `direction` | `ascending \| descending \| none` | — | Overrides the table's sort state for this header, for externally controlled tables. |
| `align` | `Align` | — | Overrides `column.align`; `start \| center \| end`. |
| `sortable` | `boolean` | — | Overrides `column.sortable !== false`; false renders plain text. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the header button, which is what arrow keys focus. |
| `class` | `ClassValue` | `—` | Extra classes on the `<th>`. |
| `buttonClass` | `ClassValue` | `—` | Extra classes on the inner `<button>`. |
| `children` | `Snippet<[DataTableColumnHeaderState]>` | — | Header content override; receives the column and its live direction. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## DataTable.Row

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `row` | `DataTableRowData` | — | Row record, read through the column accessors. |
| `index` | `number` | `0` | Position in the visible page, used for fallback ids and cell state. |
| `selected` | `boolean` | — | Overrides the table's selection state for this row. |
| `clickable` | `boolean` | — | Overrides the root's `rowClickSelects` for this row. |
| `cell` | `Snippet<[DataTableCellState]>` | — | Cell render override for this row, ahead of the root-level `cell`. |
| `onRowClick` | `(row, index) => void` | — | Fires on a row click that was not absorbed by selection. |
| `ref` | `HTMLTableRowElement \| null` | `null` | Bindable reference to the `<tr>`. |
| `class` | `ClassValue` | `—` | Extra classes on the `<tr>`. |
| `children` | `Snippet` | — | Manual cells. When omitted the row renders one `DataTable.Cell` per visible column. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## DataTable.Cell

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `column` | `DataTableColumn` | — | Column whose accessor supplies the value. |
| `row` | `DataTableRowData` | — | Row record the value is read from. |
| `index` | `number` | `0` | Row position inside the visible page, forwarded to render snippets. |
| `value` | `unknown` | — | Explicit value, ahead of the accessor lookup. |
| `align` | `Align` | — | Overrides `column.align` for this cell. |
| `numeric` | `boolean` | — | Forces `tabular-nums`; defaults to `column.numeric`. |
| `truncate` | `boolean` | `false` | Clips to one line and mirrors the text into a `title`. |
| `cell` | `Snippet<[DataTableCellState]>` | — | Render override passed down from `Root` or `Row`. |
| `ref` | `HTMLTableDataCellElement \| HTMLTableHeaderCellElement \| null` | `null` | Bindable reference to the rendered cell element. |
| `class` | `ClassValue` | `—` | Extra classes on the cell. |
| `children` | `Snippet` | — | Custom content, ahead of `cell` and the plain text value. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## DataTable.Toolbar

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Table controls'` | Accessible name for the `role="toolbar"` region. |
| `loop` | `boolean` | `true` | Arrow keys wrap at the ends when enabled. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the toolbar element. |
| `class` | `ClassValue` | `—` | Extra classes on the toolbar. |
| `children` | `Snippet` | — | Controls. Focusables are discovered from the DOM, so any part works. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## DataTable.Pagination

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `showRange` | `boolean` | `true` | Renders the `1–10 of 42 rows` readout. |
| `siblingCount` | `number` | `1` | Page buttons kept on each side of the current page, forwarded to `Pagination.Root`. |
| `gap` | `Gap` | `'gap-xs'` | Spacing between the page buttons. |
| `emptyLabel` | `string` | `'No rows'` | Range text when the filtered set is empty. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the footer wrapper. |
| `class` | `ClassValue` | `—` | Extra classes on the footer wrapper. |
| `children` | `Snippet` | — | Extra controls placed between the range text and the page buttons. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## DataTable.Empty

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | Message shown when no rows survive the filters; defaults to the root's `emptyText`. |
| `icon` | `boolean` | `true` | Shows the leading search glyph. |
| `colspan` | `number` | — | Column span; defaults to visible columns plus the selection column. |
| `textColor` | `TextColor` | `'text-muted'` | Message colour. |
| `clearLabel` | `string` | `'Clear filters'` | Label of the clear button, shown only while a query is active. |
| `ref` | `HTMLTableRowElement \| null` | `null` | Bindable reference to the `<tr>`. |
| `class` | `ClassValue` | `—` | Extra classes on the `<tr>`. |
| `cellClass` | `ClassValue` | `—` | Extra classes on the `<td>`, which carries `data-table-empty`. |
| `children` | `Snippet` | — | Full body override; replaces the icon, message and clear button. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<tr>`. |
