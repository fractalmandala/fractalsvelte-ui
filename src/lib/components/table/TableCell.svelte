<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Align } from '../../tokens.js';

	export interface TableCellProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'align'> {
		variant?: 'data' | 'header';
		scope?: 'col' | 'row';
		align?: Align;
		colspan?: number;
		rowspan?: number;
		ref?: HTMLTableDataCellElement | HTMLTableHeaderCellElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		variant = 'data',
		scope,
		align = 'start',
		colspan,
		rowspan,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TableCellProps = $props();

	const scopeAttr = $derived(variant === 'header' ? (scope ?? 'col') : undefined);
</script>

{#if variant === 'header'}
	<th
		bind:this={ref}
		data-slot="table-cell"
		data-variant="header"
		scope={scopeAttr}
		{colspan}
		{rowspan}
		class={[align === 'center' && 'ta-c', align === 'end' && 'ta-r', className]}
		{...restProps}
	>
		{@render children?.()}
	</th>
{:else}
	<td
		bind:this={ref}
		data-slot="table-cell"
		data-variant="data"
		{colspan}
		{rowspan}
		class={[align === 'center' && 'ta-c', align === 'end' && 'ta-r', className]}
		{...restProps}
	>
		{@render children?.()}
	</td>
{/if}
