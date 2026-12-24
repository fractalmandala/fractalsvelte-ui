<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';

	export interface ListboxSeparatorProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		spacing?: 'mx-xs' | 'mx-sm' | 'mx-md';
		ref?: HTMLElement | null;
		class?: ClassValue;
	}

	let {
		spacing = 'mx-sm',
		ref = $bindable(null),
		class: className,
		...restProps
	}: ListboxSeparatorProps = $props();
</script>

<div
	bind:this={ref}
	role="presentation"
	aria-hidden="true"
	data-slot="listbox-separator"
	class={['bt-sub my-xs wfull', spacing, className]}
	{...restProps}
></div>
