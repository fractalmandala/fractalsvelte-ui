<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luArrowDown, luArrowUp, luArrowUpDown } from '@fractaldesign/icons/lucide';
	import { untrack, type Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Align } from '../../tokens.js';
	import { Table } from '../table/index.js';
	import { useDataTableContext, type DataTableHeaderMove } from './context.js';
	import {
		dataTableHeaderClasses,
		sortDirectionLabel,
		type DataTableColumn,
		type DataTableSortDirection
	} from './data-table-tokens.js';

	export interface DataTableColumnHeaderState {
		column: DataTableColumn;
		direction: DataTableSortDirection;
	}

	export interface DataTableColumnHeaderProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'align'> {
		column: DataTableColumn;
		label?: string;
		direction?: DataTableSortDirection;
		align?: Align;
		sortable?: boolean;
		ref?: HTMLButtonElement | null;
		class?: ClassValue;
		buttonClass?: ClassValue;
		children?: Snippet<[DataTableColumnHeaderState]>;
	}

	let {
		column,
		label,
		direction,
		align,
		sortable,
		ref = $bindable(null),
		class: className,
		buttonClass,
		children,
		...restProps
	}: DataTableColumnHeaderProps = $props();

	const table = useDataTableContext();

	const isSortable = $derived(sortable ?? column.sortable !== false);
	const resolvedDirection = $derived<DataTableSortDirection>(
		direction ?? table.directionOf(column.id)
	);
	const resolvedAlign = $derived<Align>(align ?? column.align ?? 'start');
	const shownLabel = $derived(label ?? column.header);
	const state = $derived<DataTableColumnHeaderState>({ column, direction: resolvedDirection });
	const glyph = $derived(
		resolvedDirection === 'ascending'
			? luArrowUp
			: resolvedDirection === 'descending'
				? luArrowDown
				: luArrowUpDown
	);

	$effect(() => {
		if (!isSortable) return;
		const unregister = untrack(() => table.registerHeader({ columnId: column.id, node: () => ref }));
		return () => untrack(unregister);
	});

	function activate() {
		if (!isSortable) return;
		table.cycleSort(column.id);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!isSortable) return;
		const moves: Record<string, DataTableHeaderMove> = {
			ArrowLeft: 'prev',
			ArrowRight: 'next',
			Home: 'first',
			End: 'last'
		};
		const move = moves[event.key];
		if (!move) return;
		event.preventDefault();
		event.stopPropagation();
		table.focusHeader(column.id, move);
	}
</script>

<Table.Cell
	variant="header"
	scope="col"
	align={resolvedAlign}
	aria-sort={isSortable ? resolvedDirection : 'none'}
	data-slot="data-table-column-header"
	data-column={column.id}
	data-direction={resolvedDirection}
	class={[...dataTableHeaderClasses(resolvedAlign), className]}
	{...restProps}
>
	{#if isSortable}
		<button
			bind:this={ref}
			type="button"
			data-slot="data-table-column-header-button"
			title={sortDirectionLabel(resolvedDirection)}
			class={[
				'bare row ycenter gap-xs wmax select-none pointer focus-ring press spring',
				resolvedDirection === 'none' ? 'text-secondary' : 'text-theme weight-600',
				buttonClass
			]}
			onclick={activate}
			onkeydown={handleKeydown}
		>
			{#if children}
				{@render children(state)}
			{:else}
				<span>{shownLabel}</span>
			{/if}
			<span class={['row xcenter ycenter shrink-0', resolvedDirection === 'none' && 'text-muted']}>
				<Icon icon={glyph} size={13} />
			</span>
		</button>
	{:else}
		{#if children}
			{@render children(state)}
		{:else}
			{shownLabel}
		{/if}
	{/if}
</Table.Cell>
