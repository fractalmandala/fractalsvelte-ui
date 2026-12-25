# Data table demos

Every entry is one `PreviewStage` on `/components/data-table`, tagged `demo="<id>"`.

- `basic` — sortable columns over a captioned table; clicking a header cycles ascending, descending, unsorted, and a readout shows the live `bind:sort` state.

```svelte
<script lang="ts">
	import { DataTable, type DataTableSortState } from '@fractaldesign/fractalsvelte-ui/data-table';

	const columns = [{ id: 'name', header: 'Name' }, { id: 'role', header: 'Role' }];
	const rows = [{ id: 'u1', name: 'Ada Lin', role: 'Design' }];
	let sort = $state<DataTableSortState | null>(null);
</script>

<DataTable.Root {columns} {rows} bind:sort={sort} caption="Team roster" pageSize={5} />
<span>Sort: {sort ? `${sort.column} ${sort.direction}` : 'unsorted'}</span>
```

- `toolbar-filter` — the `toolbar` slot carries a search field bound to `bind:query`; filtering runs across visible columns, resets the page, and the empty row offers a clear action.

```svelte
<script>
	import { DataTable } from '@fractaldesign/fractalsvelte-ui/data-table';

	const columns = [{ id: 'name', header: 'Name' }, { id: 'role', header: 'Role' }];
	const rows = [{ id: 'u1', name: 'Ada Lin', role: 'Design' }];
	let query = $state('');
</script>

{#snippet toolbar()}
	<input
		type="text"
		bind:value={query}
		placeholder="Filter name or role…"
		aria-label="Filter roster"
		class="bg-panel border border-subtle round px-sm py-xs text-sm width-sm min0"
	/>
{/snippet}

<DataTable.Root {columns} {rows} bind:query {toolbar} caption="Filterable roster" />
```

- `selection` — `selection="multiple"` adds a select-all checkbox and per-row checkboxes; whole rows toggle on click while inner buttons stay inert, with an id readout.

```svelte
<script lang="ts">
	import { DataTable } from '@fractaldesign/fractalsvelte-ui/data-table';

	const columns = [{ id: 'name', header: 'Name' }, { id: 'role', header: 'Role' }];
	const rows = [{ id: 'u1', name: 'Ada Lin', role: 'Design' }];
	let picked = $state<string[]>([]);
</script>

<DataTable.Root {columns} {rows} selection="multiple" bind:selected={picked} caption="Roster" />
<span>{picked.length} selected</span>
```

- `slots` — `header`, `cell` and `empty` render snippets add status dots and action buttons; a hidden column and a truncated text cell round out the column model.

```svelte
<script lang="ts">
	import {
		DataTable,
		cellToText,
		type DataTableCellState
	} from '@fractaldesign/fractalsvelte-ui/data-table';

	const columns = [
		{ id: 'name', header: 'Name' },
		{ id: 'city', header: 'City', hidden: true },
		{ id: 'bio', header: 'Bio', cellClass: 'truncate' }
	];
	const rows = [{ id: 'u1', name: 'Ada Lin', city: 'Taipei', bio: 'Runs the token audit.' }];
</script>

{#snippet cell(state: DataTableCellState)}
	{#if state.column.id === 'name'}
		<span class="weight-600">{cellToText(state.value)}</span>
	{:else}
		{cellToText(state.value)}
	{/if}
{/snippet}

<DataTable.Root {columns} {rows} {cell} caption="Roster with rich cells" />
```

- `controlled` — the page owns `sort`, `page`, `pageSize` and `paginate`; page-size buttons drive `DATA_TABLE_PAGE_SIZES` and every callback is logged.

```svelte
<script lang="ts">
	import { DataTable, DATA_TABLE_PAGE_SIZES, type DataTableSortState } from '@fractaldesign/fractalsvelte-ui/data-table';

	const columns = [{ id: 'name', header: 'Name' }, { id: 'score', header: 'Score', numeric: true, align: 'end' }];
	const rows = [{ id: 'u1', name: 'Ada Lin', score: 9.4 }];
	let sort = $state<DataTableSortState | null>({ column: 'score', direction: 'descending' });
	let page = $state(1);
	let pageSize = $state(5);
</script>

<DataTable.Root {columns} {rows} bind:sort={sort} bind:page={page} bind:pageSize={pageSize} paginate />
```
