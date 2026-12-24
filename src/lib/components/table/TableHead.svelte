<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';

	export interface TableHeadProps extends Omit<HTMLAttributes<HTMLTableSectionElement>, 'class' | 'children'> {
		ref?: HTMLTableSectionElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TableHeadProps = $props();
</script>

<thead bind:this={ref} data-slot="table-head" class={[className]} {...restProps}>
	{@render children?.()}
</thead>
