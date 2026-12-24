<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luFunnelX, luSearchX } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';
	import { useDataTableContext } from './context.js';

	export interface DataTableEmptyProps
		extends Omit<HTMLAttributes<HTMLTableRowElement>, 'class' | 'children'> {
		text?: string;
		icon?: boolean;
		colspan?: number;
		textColor?: TextColor;
		clearLabel?: string;
		ref?: HTMLTableRowElement | null;
		class?: ClassValue;
		cellClass?: ClassValue;
		children?: Snippet;
	}

	let {
		text,
		icon = true,
		colspan,
		textColor = 'text-muted',
		clearLabel = 'Clear filters',
		ref = $bindable(null),
		class: className,
		cellClass,
		children,
		...restProps
	}: DataTableEmptyProps = $props();

	const table = useDataTableContext();

	const message = $derived(text ?? table.emptyText());
	const filtered = $derived(table.query().trim().length > 0);
	const span = $derived(
		colspan ?? table.columns().length + (table.selectionMode() === 'none' ? 0 : 1)
	);
</script>

<tr
	bind:this={ref}
	data-slot="data-table-empty"
	class={[className]}
	{...restProps}
>
	<td colspan={span} class={['data-table-empty', cellClass]}>
		{#if children}
			{@render children()}
		{:else}
			<span class={['box ycenter xcenter gap-sm', textColor]}>
				{#if icon}
					<Icon icon={luSearchX} size={17} />
				{/if}
				<span class="text-sm">{message}</span>
				{#if filtered}
					<button
						type="button"
						class="bare row ycenter gap-xs text-xs text-secondary underline underline-hover pointer focus-ring"
						onclick={() => table.clearQuery()}
					>
						<Icon icon={luFunnelX} size={13} />
						{clearLabel}
					</button>
				{/if}
			</span>
		{/if}
	</td>
</tr>
