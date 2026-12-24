# Data table demos

Every entry is one `PreviewStage` on `/components/data-table`, tagged `demo="<id>"`.

- `basic` — sortable columns over a captioned table; clicking a header cycles ascending, descending, unsorted, and a readout shows the live `bind:sort` state.
- `toolbar-filter` — the `toolbar` slot carries a search field bound to `bind:query`; filtering runs across visible columns, resets the page, and the empty row offers a clear action.
- `selection` — `selection="multiple"` adds a select-all checkbox and per-row checkboxes; whole rows toggle on click while inner buttons stay inert, with an id readout.
- `slots` — `header`, `cell` and `empty` render snippets add status dots and action buttons; a hidden column and a truncated text cell round out the column model.
- `controlled` — the page owns `sort`, `page`, `pageSize` and `paginate`; page-size buttons drive `DATA_TABLE_PAGE_SIZES` and every callback is logged.
