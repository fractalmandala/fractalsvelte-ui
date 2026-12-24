<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		defaultContainerShape,
		type ContainerShape,
		type InlineSurface,
		type TextSize
	} from '../../tokens.js';
	import { Checkbox } from '../checkbox/index.js';
	import { Table } from '../table/index.js';
	import { setDataTableContext, type DataTableHeaderEntry, type DataTableHeaderMove, type DataTableVisibleSelection } from './context.js';
	import {
		filterDataTableRows,
		nextSortDirection,
		paginateDataTableRows,
		dataTablePageCount,
		resolveDataTableRowId,
		sortDataTableRows,
		type DataTableColumn,
		type DataTableRowData,
		type DataTableSelectionMode,
		type DataTableSortState
	} from './data-table-tokens.js';
	import DataTableColumnHeader, { type DataTableColumnHeaderProps } from './DataTableColumnHeader.svelte';
	import type { DataTableCellState } from './DataTableCell.svelte';
	import DataTableEmpty from './DataTableEmpty.svelte';
	import DataTablePagination from './DataTablePagination.svelte';
	import DataTableRow from './DataTableRow.svelte';
	import DataTableToolbar from './DataTableToolbar.svelte';

	export interface DataTableEmptyContext {
		query: string;
		clear: () => void;
	}

	export interface DataTableRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		columns: DataTableColumn[];
		rows: DataTableRowData[];
		rowId?: string | ((row: DataTableRowData) => string);
		sort?: DataTableSortState | null;
		defaultSort?: DataTableSortState | null;
		query?: string;
		filter?: ((row: DataTableRowData, query: string) => boolean) | null;
		page?: number;
		pageSize?: number;
		paginate?: boolean;
		selection?: DataTableSelectionMode;
		selected?: string[];
		rowClickSelects?: boolean;
		striped?: boolean;
		surface?: InlineSurface;
		shape?: ContainerShape;
		textSize?: TextSize;
		emptyText?: string;
		caption?: string;
		toolbarLabel?: string;
		selectAllLabel?: string;
		onSortChange?: (sort: DataTableSortState | null) => void;
		onQueryChange?: (query: string) => void;
		onPageChange?: (page: number) => void;
		onSelectedChange?: (ids: string[]) => void;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		toolbar?: Snippet;
		header?: DataTableColumnHeaderProps['children'];
		cell?: Snippet<[DataTableCellState]>;
		empty?: Snippet<[DataTableEmptyContext]>;
		children?: Snippet;
	}

	let {
		columns,
		rows,
		rowId = 'id',
		sort = $bindable(null),
		defaultSort = null,
		query = $bindable(''),
		filter = null,
		page = $bindable(1),
		pageSize = $bindable(10),
		paginate = true,
		selection = 'none',
		selected = $bindable([]),
		rowClickSelects = true,
		striped = false,
		surface = 'elevated',
		shape = defaultContainerShape,
		textSize = 'text-sm',
		emptyText = 'No rows match the current filters',
		caption,
		toolbarLabel = 'Table controls',
		selectAllLabel = 'Select all visible rows',
		onSortChange,
		onQueryChange,
		onPageChange,
		onSelectedChange,
		ref = $bindable(null),
		class: className,
		toolbar,
		header,
		cell,
		empty,
		children,
		...restProps
	}: DataTableRootProps = $props();

	let headers = $state<DataTableHeaderEntry[]>([]);
	let message = $state('');
	let seededDefault = false;

	const visibleColumns = $derived(columns.filter((column) => !column.hidden));
	const filteredRows = $derived(filterDataTableRows(rows, visibleColumns, query, filter));
	const sortedRows = $derived(sortDataTableRows(filteredRows, visibleColumns, sort));
	const pageCount = $derived(dataTablePageCount(filteredRows.length, pageSize, paginate));
	const safePage = $derived(Math.min(Math.max(1, page), pageCount));
	const visibleRows = $derived(
		paginateDataTableRows(sortedRows, safePage, pageSize, paginate)
	);
	const selectionSet = $derived(new Set(selected));
	const selectable = $derived(selection !== 'none');
	const columnCount = $derived(visibleColumns.length + (selectable ? 1 : 0));
	const allVisible = $derived(selectionState() === 'all');
	const someVisible = $derived(selectionState() === 'some');

	$effect(() => {
		if (seededDefault || !defaultSort || sort) return;
		seededDefault = true;
		sort = defaultSort;
	});

	function idOf(row: DataTableRowData, index: number) {
		return resolveDataTableRowId(row, rowId, index);
	}

	function announce(text: string) {
		message = text;
	}

	function directionOf(columnId: string) {
		if (!sort || sort.column !== columnId) return 'none';
		return sort.direction;
	}

	function writeSort(next: DataTableSortState | null) {
		sort = next;
		onSortChange?.(next);
		if (paginate) writePage(1);
	}

	function cycleSort(columnId: string) {
		const column = visibleColumns.find((candidate) => candidate.id === columnId);
		if (!column || column.sortable === false) return;
		const current = sort && sort.column === columnId ? sort.direction : 'none';
		const next = nextSortDirection(current);
		if (next === 'none') {
			writeSort(null);
			announce(`${column.header}, unsorted`);
			return;
		}
		writeSort({ column: columnId, direction: next });
		announce(`${column.header}, sorted ${next}`);
	}

	function registerHeader(entry: DataTableHeaderEntry) {
		const at = headers.findIndex((candidate) => candidate.columnId === entry.columnId);
		if (at >= 0) headers.splice(at, 1, entry);
		else headers.push(entry);
		return () => {
			const index = headers.findIndex((candidate) => candidate.columnId === entry.columnId);
			if (index >= 0) headers.splice(index, 1);
		};
	}

	function focusHeader(columnId: string, move: DataTableHeaderMove) {
		const list = headers.filter((entry) => entry.node() !== null);
		if (list.length === 0) return;
		const at = list.findIndex((entry) => entry.columnId === columnId);
		if (at < 0) return;
		let next = at;
		if (move === 'prev') next = at - 1;
		if (move === 'next') next = at + 1;
		if (move === 'first') next = 0;
		if (move === 'last') next = list.length - 1;
		const target = list[Math.min(Math.max(0, next), list.length - 1)];
		const node = target?.node();
		if (!node) return;
		node.focus();
		node.scrollIntoView({ block: 'nearest' });
	}

	function isSelected(id: string) {
		return selectionSet.has(id);
	}

	function writeSelected(next: string[]) {
		selected = next;
		onSelectedChange?.(next);
	}

	function toggleRow(id: string) {
		if (!selectable) return;
		const picked = selectionSet.has(id);
		if (selection === 'single') {
			writeSelected(picked ? [] : [id]);
			announce(picked ? 'Selection cleared' : '1 row selected');
			return;
		}
		writeSelected(picked ? selected.filter((candidate) => candidate !== id) : [...selected, id]);
		announce(`${selected.length} ${selected.length === 1 ? 'row' : 'rows'} selected`);
	}

	function visibleIds() {
		return visibleRows.map((row, index) => idOf(row, index));
	}

	function setAllVisible(next: boolean) {
		if (!selectable) return;
		const ids = visibleIds();
		if (ids.length === 0) return;
		if (selection === 'single') {
			const first = ids[0];
			writeSelected(next && first ? [first] : []);
			return;
		}
		const outside = selected.filter((id) => !ids.includes(id));
		writeSelected(next ? [...outside, ...ids] : outside);
		announce(`${ids.length} ${ids.length === 1 ? 'row' : 'rows'} ${next ? 'selected' : 'cleared'}`);
	}

	function selectionState(): DataTableVisibleSelection {
		const ids = visibleIds();
		if (ids.length === 0) return 'none';
		const picked = ids.filter((id) => selectionSet.has(id)).length;
		if (picked === 0) return 'none';
		if (picked === ids.length) return 'all';
		return 'some';
	}

	function writeQuery(next: string) {
		query = next;
		onQueryChange?.(next);
		if (paginate) writePage(1);
	}

	function writePage(next: number) {
		page = next;
		onPageChange?.(next);
	}

	function emptyContext(): DataTableEmptyContext {
		return { query, clear: () => writeQuery('') };
	}

	setDataTableContext({
		columns: () => visibleColumns,
		visibleRows: () => visibleRows,
		filteredCount: () => filteredRows.length,
		rowId: idOf,
		directionOf,
		cycleSort,
		registerHeader,
		focusHeader,
		selectionMode: () => selection,
		isSelected,
		toggleRow,
		setAllVisible,
		visibleSelection: selectionState,
		rowClickSelects: () => rowClickSelects && selectable,
		emptyText: () => emptyText,
		query: () => query,
		clearQuery: () => writeQuery(''),
		page: () => safePage,
		setPage: writePage,
		pageSize: () => pageSize,
		paginated: () => paginate
	});
</script>

<div
	bind:this={ref}
	data-slot="data-table"
	data-selection={selection}
	class={['box wfull min0 gap-md', className]}
	{...restProps}
>
	{#if toolbar}
		<DataTableToolbar label={toolbarLabel}>
			{@render toolbar()}
		</DataTableToolbar>
	{/if}

	<Table.Root {striped} {surface} {shape} {textSize}>
		{#if caption}
			<Table.Caption>{caption}</Table.Caption>
		{/if}
		<Table.Head>
			<Table.Row>
				{#if selectable}
					<Table.Cell variant="header" scope="col" class="data-table-select">
						<Checkbox.Root
							size="h-sm"
							checked={allVisible}
							indeterminate={someVisible && !allVisible}
							aria-label={selectAllLabel}
							onCheckedChange={(next: boolean) => setAllVisible(next)}
						/>
					</Table.Cell>
				{/if}
				{#each visibleColumns as column (column.id)}
					<DataTableColumnHeader {column} children={header} />
				{/each}
			</Table.Row>
		</Table.Head>
		<Table.Body>
			{#each visibleRows as row, index (idOf(row, index))}
				<DataTableRow row={row} index={index} {cell} />
			{:else}
				<DataTableEmpty text={emptyText} colspan={columnCount}>
					{#if empty}
						{@render empty(emptyContext())}
					{/if}
				</DataTableEmpty>
			{/each}
		</Table.Body>
	</Table.Root>

	{#if paginate}
		<DataTablePagination />
	{/if}

	{@render children?.()}
</div>

<span class="sr-only" role="status" aria-live="polite" aria-atomic="true">{message}</span>
