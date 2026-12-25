# data-table comments

Documentation prose moved out of the source files. Each entry names the file and the member it
described.

## DataTableRoot.svelte

- The data pipeline is a single one-way derived chain: `rows` → `filteredRows` (query and custom
  predicate) → `sortedRows` (active sort) → `visibleRows` (page window). There is exactly one
  bindable piece of `$state` per user input (`sort`, `query`, `page`, `pageSize`, `selected`) and
  no duplicated derived copies; `safePage` clamps the page against the derived page count without
  ever writing back to `page`, so an out-of-range external page renders correctly and the state
  stays honest.
- `defaultSort` is seeded once inside an `$effect` guarded by a plain `seededDefault` flag. Writing
  a prop-derived seed directly into `$state` would trip `state_referenced_locally`, and a parent
  that binds `sort` itself keeps full control: the seed only fires while `sort` is still empty.
- The sort cycle is none → ascending → descending → none (`nextSortDirection`). Every sort write and
  every query write resets the page to 1 while pagination is on, so a page number can never point
  past a now-smaller filtered set.
- Row keys go through `resolveDataTableRowId`: the `rowId` field or function first, falling back to
  `row-<index>`, so `{#each}` keys stay unique even for id-less rows. The same function backs both
  the render key and the selection ids, which is what makes selection stable across sort and paging.
- Select-all deliberately covers only the rows on the current page (`visibleIds`), which is why the
  header checkbox is labelled "Select all visible rows" by default; ids selected on other pages are
  preserved by the outside-merge in `setAllVisible`.
- A visually hidden `role="status"` live region announces sort and selection changes. The column
  state itself does not need announcements because the `<th>` carries native `aria-sort`; the live
  region exists for the changes AT does not surface structurally (how many rows got selected).
- Header arrow-key navigation resolves targets from the `registerHeader`/`focusHeader` registry of
  live button nodes rather than from a DOM query, because hidden columns and externally rendered
  headers make positional indexing unreliable. Registration is keyed by `columnId`, so a remounted
  header replaces its own entry instead of duplicating.
- The parts are imported directly (`DataTableToolbar`, `DataTableRow`, …) and referenced by their
  identifiers in the markup: the `DataTable` namespace object only exists in `index.ts`, and a
  component cannot see its own module's namespace from inside its template.

## DataTableColumnHeader.svelte

- The interactive element is a nested `<button type="button">` inside the `<th>`; a clickable `<th>`
  div fails svelte's a11y rules, and moving `role="columnheader"` onto a button would break table
  semantics, so the cell stays a real cell and the button owns clicks and focus.
- `aria-sort` lives on the `<th>` and carries the ARIA values directly (`ascending`, `descending`,
  `none`), which is the contract screen readers use for column state; the button additionally gets
  a `title` from `sortDirectionLabel` as a plain-language hint.
- Arrow, Home and End keys move focus between header buttons through context and stop propagation so
  the surrounding toolbar roving-focus does not double-handle the same key press.
- `ref` binds to the button, not the cell, because the button is what keyboard navigation focuses;
  the context registration wraps it in `() => ref` so the root always reads the live node.
- Direction glyphs (`luArrowUp`, `luArrowDown`, `luArrowUpDown`) come from `@fractaldesign/icons`;
  the repository bans inline `<svg>` entirely.
- Registration runs through `untrack`: `register` reads and writes the entry list, so an untracked call keeps the item's `$effect` from depending on state its own body mutates. Without it the effect self-invalidates into `effect_update_depth_exceeded` and the whole bar renders blank in the browser while prerender still emits healthy HTML.

## DataTableRow.svelte

- The selection checkbox derives its accessible name from the first visible column's textified cell
  (`cellLabel`), falling back to the row id, so "Select Ada Lin" is spoken instead of "Select row 3".
- Row clicks ignore events whose target is inside a `<button>` or `<a>` (`closest` guard) so action
  controls rendered by cell snippets toggle selection as a side effect of their own press.
- `selected` and `clickable` are tri-state overrides (undefined → consult context), which lets the
  row be dropped into a non-context page as a plain controlled row.
- `aria-selected` is only emitted when a selection mode is active; in `none` mode the row is not a
  selectable widget and the attribute would lie about the grid state.

## DataTableCell.svelte

- Value coercion is centralised in `cellToText` (strings, finite numbers, booleans to Yes/No, Dates
  to locale strings, objects through `label`/`name`/`value`): the same funnel feeds render text, the
  default filter text and the default sort key, so what a user sees is what gets matched.
- `truncate` pairs the `.truncate` class with a mirrored `title` attribute; there is no registered
  tooltip primitive in the vocabulary, so the native attribute is the honest fallback.
- Snippet precedence is `cell` (inherited from Root or Row) → `children` → plain text, which keeps
  the global render override ahead of per-cell content without forcing callers to re-pass columns.

## DataTableToolbar.svelte

- Bits 2.23 ships a toolbar primitive, but this family needed arrow-key roving focus that skips
  visually hidden controls; the DOM discovery (`SELECTOR` plus a `getClientRects` liveness filter)
  is re-implemented here and the component owns the ARIA contract itself.
- `role="toolbar"` gets its name from `label`, defaulting to the same string the root's
  `toolbarLabel` prop uses so the region is announced consistently.
- Focus movement happens only in event handlers — nothing reads layout at component init, which
  keeps the prerendered build safe.

## DataTablePagination.svelte

- Page buttons are fully delegated to the landed `Pagination` family; this part only supplies the
  window state from context (`page`, `pageSize`, `filteredCount`) and the `1–10 of 42 rows` range
  readout built by `dataTableRangeLabel`, so the footer can never disagree with the body.
- The footer wrapper is dimmed and `pointer-none` when the filtered set is empty rather than hidden,
  so the table keeps a stable height while a user narrows an over-aggressive query.
- When pagination is disabled the underlying `Pagination.Root` still receives a one-page window
  instead of being skipped, keeping the DOM shape identical between modes.

## DataTableEmpty.svelte

- The clear-filters button appears only while a query is active (`table.query().trim()`), because a
  genuinely empty dataset has nothing to clear; it calls `clearQuery`, which routes through the
  same write path as the toolbar input and therefore also resets the page.
- `colspan` is computed from context (visible columns plus the selection column) so the empty row
  spans correctly the moment `selection` adds its checkbox column.
- The row is a plain `<tr><td>` with no interactive roles, which is legal inside `<tbody>` and keeps
  the table's row count honest for AT.

## Context and fallback

- `FALLBACK_CONTEXT` implements every accessor the parts read, so any part rendered outside a
  `DataTable.Root` (a documentation page, a test) degrades to an inert empty table instead of
  crashing with "x is not a function".

## Fractalstyler gaps

- None recorded: every class token in this family resolves in `registry.json`, including the
  `data-table-select` and `data-table-empty` marker classes. Two vocabulary absences constrained the
  design rather than being worked around with invented tokens: there is no registered column-width
  or sticky-header token (so column sizing is left to the consumer's own classes and the table is
  not internally scrollable), and there is no tooltip primitive, so `DataTableCell` falls back to
  the native `title` attribute for truncated text.
