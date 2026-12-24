<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';

	export interface AutocompleteEmptyProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AutocompleteEmptyProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="autocomplete-empty"
	class={['row ycenter gap-xs wfull px-sm py-xs text-sm text-muted ta-l select-none', className]}
	{...restProps}
>
	{@render children?.()}
</div>
