<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { Checkbox } from '../checkbox/index.js';
	import { Table } from '../table/index.js';
	import { useDataTableContext } from './context.js';
	import DataTableCell, { type DataTableCellState } from './DataTableCell.svelte';
	import { cellToText, readCellValue, type DataTableRowData } from './data-table-tokens.js';

	export interface DataTableRowProps
		extends Omit<HTMLAttributes<HTMLTableRowElement>, 'class' | 'children'> {
		row: DataTableRowData;
		index?: number;
		selected?: boolean;
		clickable?: boolean;
		cell?: Snippet<[DataTableCellState]>;
		onRowClick?: (row: DataTableRowData, index: number) => void;
		ref?: HTMLTableRowElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		row,
		index = 0,
		selected,
		clickable,
		cell,
		onRowClick,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: DataTableRowProps = $props();

	const table = useDataTableContext();

	const id = $derived(table.rowId(row, index));
	const mode = $derived(table.selectionMode());
	const isSelected = $derived(selected ?? table.isSelected(id));
	const isClickable = $derived(clickable ?? table.rowClickSelects());
	const columns = $derived(table.columns());
	const cellLabel = $derived.by(() => {
		const first = columns[0];
		if (!first) return id;
		return cellToText(readCellValue(row, first)) || id;
	});

	function handleClick(event: MouseEvent) {
		onRowClick?.(row, index);
		const target = event.target as HTMLElement | null;
		if (target && (target.closest('button') || target.closest('a'))) return;
		if (!isClickable) return;
		table.toggleRow(id);
	}
</script>

<Table.Row
	bind:ref
	selected={isSelected}
	aria-selected={mode === 'none' ? undefined : isSelected}
	data-slot="data-table-row"
	data-row={id}
	class={[isClickable && 'pointer', className]}
	onclick={handleClick}
	{...restProps}
>
	{#if mode !== 'none'}
		<Table.Cell variant="header" scope="row" class="data-table-select">
			<Checkbox.Root
				size="h-sm"
				checked={isSelected}
				aria-label={`Select ${cellLabel}`}
				onCheckedChange={() => table.toggleRow(id)}
			/>
		</Table.Cell>
	{/if}
	{#each columns as column, position (column.id)}
		<DataTableCell
			{column}
			{row}
			index={position}
			{cell}
			class={column.cellClass}
		/>
	{/each}
	{@render children?.()}
</Table.Row>
