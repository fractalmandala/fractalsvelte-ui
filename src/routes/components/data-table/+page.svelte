<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luEye, luTrash2 } from '@fractaldesign/icons/lucide';
	import {
		DATA_TABLE_PAGE_SIZES,
		DataTable,
		cellToText,
		type DataTableCellState,
		type DataTableColumn,
		type DataTableColumnHeaderState,
		type DataTableEmptyContext,
		type DataTableSortState
	} from '@fractaldesign/fractalsvelte-ui/data-table';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/data-table/api.md?raw';
	import comments from '../../../lib/components/data-table/comments.md?raw';
	import demos from '../../../lib/components/data-table/demos.md?raw';

	type Member = {
		id: string;
		name: string;
		role: string;
		status: 'active' | 'idle' | 'away';
		sessions: number;
		score: number;
		city: string;
		bio: string;
	};

	const MEMBERS: Member[] = [
		{ id: 'm-ada', name: 'Ada Lin', role: 'Design', status: 'active', sessions: 41, score: 9.4, city: 'Taipei', bio: 'Runs the type scale reviews and the token audit every Friday.' },
		{ id: 'm-bruno', name: 'Bruno Katz', role: 'Frontend', status: 'idle', sessions: 17, score: 8.1, city: 'Vienna', bio: 'Owns the svelte compiler bindings layer.' },
		{ id: 'm-chika', name: 'Chika Obi', role: 'Backend', status: 'active', sessions: 63, score: 9.8, city: 'Lagos', bio: 'Ships the pagination service and its load tests.' },
		{ id: 'm-dana', name: 'Dana Reyes', role: 'Design', status: 'away', sessions: 8, score: 7.2, city: 'Lima', bio: 'Prototypes motion studies for the gallery lanes.' },
		{ id: 'm-enzo', name: 'Enzo Moreau', role: 'QA', status: 'active', sessions: 29, score: 8.9, city: 'Lyon', bio: 'Writes the gate scripts and hunts flaky focus traps.' },
		{ id: 'm-fara', name: 'Fara Ndiaye', role: 'Frontend', status: 'idle', sessions: 22, score: 8.4, city: 'Dakar', bio: 'Maintains the themepacks and contrast checks.' },
		{ id: 'm-gabe', name: 'Gabe Short', role: 'Backend', status: 'away', sessions: 5, score: 6.8, city: 'Oslo', bio: 'On call for the ingest queue this week.' },
		{ id: 'm-hana', name: 'Hana Sato', role: 'Design', status: 'active', sessions: 36, score: 9.1, city: 'Kyoto', bio: 'Draws the icon set expansions.' },
		{ id: 'm-ivo', name: 'Ivo Petrov', role: 'QA', status: 'idle', sessions: 12, score: 7.9, city: 'Sofia', bio: 'Covers the accessibility audit matrix.' },
		{ id: 'm-june', name: 'June Park', role: 'Frontend', status: 'active', sessions: 48, score: 9.6, city: 'Seoul', bio: 'Rebuilt the table family twice, kept the semantics.' },
		{ id: 'm-kofi', name: 'Kofi Mensah', role: 'Backend', status: 'away', sessions: 3, score: 6.5, city: 'Accra', bio: 'Rewriting the sync worker in the background.' },
		{ id: 'm-lena', name: 'Lena Fischer', role: 'Design', status: 'idle', sessions: 19, score: 8.3, city: 'Berlin', bio: 'Curates the fractalstyler vocabulary reviews.' },
		{ id: 'm-milo', name: 'Milo Costa', role: 'QA', status: 'active', sessions: 27, score: 8.7, city: 'Porto', bio: 'Automates the visual regression snapshots.' },
		{ id: 'm-nora', name: 'Nora Quinn', role: 'Frontend', status: 'away', sessions: 14, score: 7.6, city: 'Dublin', bio: 'Is exploring the view transitions API.' }
	];

	const BASE_COLUMNS: DataTableColumn[] = [
		{ id: 'name', header: 'Name' },
		{ id: 'role', header: 'Role' },
		{ id: 'status', header: 'Status' },
		{ id: 'sessions', header: 'Sessions', numeric: true, align: 'end' },
		{ id: 'score', header: 'Score', numeric: true, align: 'end' }
	];

	const SLOTS_COLUMNS: DataTableColumn[] = [
		{ id: 'name', header: 'Name' },
		{ id: 'role', header: 'Role' },
		{ id: 'status', header: 'Status', sortValue: (row) => row.status === 'active' ? 0 : row.status === 'idle' ? 1 : 2 },
		{ id: 'sessions', header: 'Sessions', numeric: true, align: 'end' },
		{ id: 'score', header: 'Score', numeric: true, align: 'end' },
		{ id: 'city', header: 'City', hidden: true },
		{ id: 'bio', header: 'Bio', cellClass: 'truncate', headerClass: 'wmin-md' }
	];

	const CONTROLLED_COLUMNS: DataTableColumn[] = [
		{ id: 'name', header: 'Name' },
		{ id: 'role', header: 'Role' },
		{ id: 'sessions', header: 'Sessions', numeric: true, align: 'end' },
		{ id: 'score', header: 'Score', numeric: true, align: 'end' }
	];

	let basicSort = $state<DataTableSortState | null>(null);
	let query = $state('');
	let picked = $state<string[]>([]);
	let ctrlSort = $state<DataTableSortState | null>({ column: 'score', direction: 'descending' });
	let ctrlPage = $state(1);
	let ctrlPageSize = $state(5);
	let ctrlPaginate = $state(true);
	let logs = $state<string[]>([]);

	const basicSortLabel = $derived(
		basicSort ? `${basicSort.column} · ${basicSort.direction}` : 'unsorted'
	);
	const statusLabel = (value: unknown) => String(value);

	function log(entry: string) {
		logs = [entry, ...logs].slice(0, 5);
	}

	function clearPicked() {
		picked = [];
	}

	function removeMember(id: string) {
		log(`requested removal of ${id}`);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Data Table</h1>
	<p class="page-desc text-secondary">
		The landed Table, Pagination and Checkbox families wired into one column model: sort cycle,
		query filter, page window and row selection, with native table semantics kept end to end.
	</p>
</header>

<article class="page-content">
	{#snippet headerCell(headerState: DataTableColumnHeaderState)}
		<span>{headerState.column.header}</span>
		{#if headerState.direction !== 'none'}
			<span class="px-xs mincurved text-xs text-theme weight-600">
				{headerState.direction === 'ascending' ? 'asc' : 'desc'}
			</span>
		{/if}
	{/snippet}

	{#snippet bodyCell(cellState: DataTableCellState)}
		{#if cellState.column.id === 'status'}
			<span class="row ycenter gap-xs">
				<span
					class={[
						'dot shrink-0',
						cellState.value === 'active' ? 'text-success' : cellState.value === 'idle' ? 'text-warning' : 'text-muted'
					]}
				></span>
				<span>{statusLabel(cellState.value)}</span>
			</span>
		{:else if cellState.column.id === 'name'}
			<span class="weight-600 text-primary">{cellToText(cellState.value)}</span>
		{:else if cellState.column.id === 'bio'}
			<span class="text-secondary">{cellToText(cellState.value)}</span>
		{:else}
			{cellToText(cellState.value)}
		{/if}
	{/snippet}

	{#snippet rowActions(cellState: DataTableCellState)}
		{#if cellState.column.id === 'name'}
			<span class="weight-600 text-primary">{cellToText(cellState.value)}</span>
		{:else if cellState.column.id === 'score'}
			<span class="row ycenter xright gap-sm">
				<span>{cellToText(cellState.value)}</span>
				<button
					type="button"
					aria-label={`Open ${String(cellState.row.name)}`}
					class="bare row ycenter xcenter shrink-0 text-secondary pointer focus-ring"
					onclick={() => log(`opened ${String(cellState.row.id)}`)}
				>
					<Icon icon={luEye} size={14} />
				</button>
				<button
					type="button"
					aria-label={`Remove ${String(cellState.row.name)}`}
					class="bare row ycenter xcenter shrink-0 text-muted pointer focus-ring"
					onclick={() => removeMember(String(cellState.row.id))}
				>
					<Icon icon={luTrash2} size={14} />
				</button>
			</span>
		{:else}
			{cellToText(cellState.value)}
		{/if}
	{/snippet}

	{#snippet toolbarControls()}
		<input
			type="text"
			bind:value={query}
			placeholder="Filter name, role or status…"
			aria-label="Filter team"
			class="bg-panel border border-subtle round px-sm py-xs text-sm width-sm min0"
		/>
		<span class="text-xs text-muted">
			{query ? `matching "${query}"` : 'type to filter across visible columns'}
		</span>
	{/snippet}

	{#snippet emptyBody(emptyState: DataTableEmptyContext)}
		<span class="box ycenter xcenter gap-sm text-muted">
			<span class="text-sm">Nothing here under this filter.</span>
			{#if emptyState.query}
				<button
					type="button"
					class="bare row ycenter gap-xs text-xs text-theme underline pointer focus-ring"
					onclick={emptyState.clear}
				>
					Clear the query
				</button>
			{/if}
		</span>
	{/snippet}

	<PreviewStage
		demo="basic"
		demos={demos}
		title="Sortable Columns"
		description="Every header cycles ascending, descending, unsorted; the page resets on each sort write and the readout mirrors the bound sort state."
		align="top"
	>
		<div class="box gap-md wfull min0 measure-3xl">
			<DataTable.Root
				columns={BASE_COLUMNS}
				rows={MEMBERS}
				bind:sort={basicSort}
				caption="Team roster"
				pageSize={5}
			/>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span>sort:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{basicSortLabel}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="toolbar-filter"
		demos={demos}
		title="Toolbar Filtering"
		description="The toolbar slot hosts a search field bound to the root query; filtering matches every visible column and the empty row offers a clear action."
		align="top"
	>
		<div class="box wfull min0 measure-3xl">
			<DataTable.Root
				columns={BASE_COLUMNS}
				rows={MEMBERS}
				bind:query={query}
				toolbar={toolbarControls}
				empty={emptyBody}
				caption="Filterable roster"
				pageSize={6}
			/>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="selection"
		demos={demos}
		title="Row Selection"
		description="Checkboxes or plain row clicks toggle selection; the header checkbox only ever touches the current page, and clicks on inner controls do not toggle."
		align="top"
	>
		<div class="box gap-md wfull min0 measure-3xl">
			<DataTable.Root
				columns={BASE_COLUMNS}
				rows={MEMBERS}
				selection="multiple"
				bind:selected={picked}
				cell={rowActions}
				onSelectedChange={(ids) => log(`${ids.length} selected`)}
				caption="Roster with actions"
				pageSize={6}
			/>
			<div class="box gap-xs ta-l wfull min0">
				<span class="row wrap ycenter gap-sm">
					<span class="text-sm text-secondary">{picked.length} selected</span>
					{#if picked.length > 0}
						<button
							type="button"
							class="bare text-xs text-theme underline pointer focus-ring"
							onclick={clearPicked}
						>
							Clear
						</button>
					{/if}
				</span>
				<span class="row wrap ycenter gap-xs text-xs font-mono">
					{#each picked as id (id)}
						<span class="px-xs py-xs mincurved bg-panel border-subtle text-theme">{id}</span>
					{/each}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="slots"
		demos={demos}
		title="Render Slots"
		description="Header, cell and empty snippets take over the visuals: status dots, asc/desc tags, a truncated bio column and a hidden city column in the same model."
		align="top"
	>
		<div class="box wfull min0 measure-4xl">
			<DataTable.Root
				columns={SLOTS_COLUMNS}
				rows={MEMBERS}
				header={headerCell}
				cell={bodyCell}
				empty={emptyBody}
				caption="Roster with rich cells"
				pageSize={7}
			/>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="controlled"
		demos={demos}
		title="Fully Controlled"
		description="The page owns sort, page, page size and the paginate switch; every callback writes to the event log, and turning pagination off shows the whole set."
		align="top"
		logs={logs}
	>
		<div class="box gap-md wfull min0 measure-3xl">
			<div class="row wrap ycenter gap-sm">
				<span class="text-xs text-secondary">rows per page</span>
				{#each DATA_TABLE_PAGE_SIZES as size (size)}
					<button
						type="button"
						aria-pressed={ctrlPageSize === size}
						onclick={() => {
							ctrlPageSize = size;
							log(`page size → ${size}`);
						}}
						class={[
							'bare row ycenter xcenter px-sm py-xs mincurved border text-xs tabular-nums pointer focus-ring',
							ctrlPageSize === size ? 'bg-theme text-inverse' : 'bg-panel text-secondary'
						]}
					>
						{size}
					</button>
				{/each}
				<button
					type="button"
					aria-pressed={ctrlPaginate}
					onclick={() => {
						ctrlPaginate = !ctrlPaginate;
						log(`paginate ${ctrlPaginate ? 'off' : 'on'}`);
					}}
					class={[
						'row ycenter gap-xs px-sm py-xs mincurved border text-xs pointer focus-ring push-left',
						ctrlPaginate ? 'bg-success text-inverse' : 'bg-panel text-muted'
					]}
				>
					pagination
				</button>
			</div>
			<DataTable.Root
				columns={CONTROLLED_COLUMNS}
				rows={MEMBERS}
				bind:sort={ctrlSort}
				bind:page={ctrlPage}
				bind:pageSize={ctrlPageSize}
				paginate={ctrlPaginate}
				onSortChange={(next) => log(`sort → ${next ? `${next.column} ${next.direction}` : 'none'}`)}
				onPageChange={(next) => log(`page → ${next}`)}
				caption="Externally controlled roster"
			/>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
