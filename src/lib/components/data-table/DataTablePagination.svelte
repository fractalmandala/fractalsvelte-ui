<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';
	import { Pagination } from '../pagination/index.js';
	import { useDataTableContext } from './context.js';
	import { dataTableRangeLabel } from './data-table-tokens.js';

	export interface DataTablePaginationProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		showRange?: boolean;
		siblingCount?: number;
		gap?: Gap;
		emptyLabel?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		showRange = true,
		siblingCount = 1,
		gap = 'gap-xs',
		emptyLabel = 'No rows',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: DataTablePaginationProps = $props();

	const table = useDataTableContext();

	const page = $derived(table.page());
	const pageSize = $derived(table.pageSize());
	const total = $derived(table.filteredCount());
	const paginate = $derived(table.paginated());
	const range = $derived(
		total === 0 ? emptyLabel : dataTableRangeLabel(page, pageSize, total, paginate)
	);
	const disabled = $derived(total === 0);

	function selectPage(next: number) {
		table.setPage(next);
	}
</script>

<div
	bind:this={ref}
	data-slot="data-table-pagination"
	class={['row ycenter wrap gap-md wfull min0 px-sm py-xs bt-sub', className]}
	{...restProps}
>
	{#if showRange}
		<span class="text-xs text-secondary tabular-nums" data-slot="data-table-range">{range}</span>
	{/if}
	{@render children?.()}
	<span class={['row ycenter push-left', disabled && 'dim pointer-none']}>
		<Pagination.Root
			count={total}
			perPage={paginate && pageSize > 0 ? pageSize : Math.max(1, total)}
			{page}
			{siblingCount}
			{gap}
			onPageChange={selectPage}
		/>
	</span>
</div>
