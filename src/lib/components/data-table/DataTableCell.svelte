<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Align } from '../../tokens.js';
	import { Table } from '../table/index.js';
	import {
		cellToText,
		dataTableAlignClasses,
		readCellValue,
		type DataTableColumn,
		type DataTableRowData
	} from './data-table-tokens.js';

	export interface DataTableCellState {
		column: DataTableColumn;
		row: DataTableRowData;
		value: unknown;
		index: number;
	}

	export interface DataTableCellProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'align' | 'value'> {
		column: DataTableColumn;
		row: DataTableRowData;
		index?: number;
		value?: unknown;
		align?: Align;
		numeric?: boolean;
		truncate?: boolean;
		cell?: Snippet<[DataTableCellState]>;
		ref?: HTMLTableDataCellElement | HTMLTableHeaderCellElement | null;
		class?: ClassValue;
		children?: Snippet<[DataTableCellState]>;
	}

	let {
		column,
		row,
		index = 0,
		value,
		align,
		numeric,
		truncate = false,
		cell,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: DataTableCellProps = $props();

	const resolvedValue = $derived(value === undefined ? readCellValue(row, column) : value);
	const resolvedAlign = $derived<Align>(align ?? column.align ?? 'start');
	const isNumeric = $derived(numeric ?? column.numeric ?? false);
	const state = $derived<DataTableCellState>({
		column,
		row,
		value: resolvedValue,
		index
	});
	const text = $derived(cellToText(resolvedValue));
</script>

<Table.Cell
	bind:ref
	variant="data"
	align={resolvedAlign}
	data-slot="data-table-cell"
	data-column={column.id}
	title={truncate && text ? text : undefined}
	class={[...dataTableAlignClasses(resolvedAlign), isNumeric && 'tabular-nums', truncate && 'truncate', className]}
	{...restProps}
>
	{#if cell}
		{@render cell(state)}
	{:else if children}
		{@render children(state)}
	{:else}
		{text}
	{/if}
</Table.Cell>
