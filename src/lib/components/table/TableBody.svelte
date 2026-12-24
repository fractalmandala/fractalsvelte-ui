<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';

	export interface TableBodyProps extends Omit<HTMLAttributes<HTMLTableSectionElement>, 'class' | 'children'> {
		ref?: HTMLTableSectionElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TableBodyProps = $props();
</script>

<tbody bind:this={ref} data-slot="table-body" class={[className]} {...restProps}>
	{@render children?.()}
</tbody>
