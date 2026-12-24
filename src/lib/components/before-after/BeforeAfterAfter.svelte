<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export interface BeforeAfterAfterProps {
		label?: string;
		ref?: HTMLDivElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		label,
		ref = $bindable(null),
		children,
		class: className
	}: BeforeAfterAfterProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="before-after-after"
	class={['cover', 'box', 'min0', className]}
>
	{@render children?.()}
	{#if label}
		<span class={['pin-tr', 'bg-scrim', 'text-white', 'text-xs', 'weight-600', 'pad-xs', 'radius-sm', 'min0']}>
			{label}
		</span>
	{/if}
</div>
