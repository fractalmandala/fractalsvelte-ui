<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';

	export interface TableRowProps extends Omit<HTMLAttributes<HTMLTableRowElement>, 'class' | 'children'> {
		selected?: boolean;
		ref?: HTMLTableRowElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		selected = false,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TableRowProps = $props();
</script>

<tr
	bind:this={ref}
	data-slot="table-row"
	data-selected={selected ? 'true' : undefined}
	class={[selected && 'selected', className]}
	{...restProps}
>
	{@render children?.()}
</tr>
