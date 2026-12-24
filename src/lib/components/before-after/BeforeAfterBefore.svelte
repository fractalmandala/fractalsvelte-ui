<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cssSize } from '../../internal/size-var.svelte.js';
	import { useBeforeAfterContext } from './context.js';

	export interface BeforeAfterBeforeProps {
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
	}: BeforeAfterBeforeProps = $props();

	const beforeAfter = useBeforeAfterContext();
	const splitWidth = $derived(`${beforeAfter.fraction() * 100}%`);
</script>

<div
	bind:this={ref}
	data-slot="before-after-before"
	class={['cover', 'sized', 'overflow-hidden', 'box', 'min0', className]}
	{@attach cssSize(splitWidth)}
>
	{@render children?.()}
	{#if label}
		<span class={['pin-tl', 'bg-scrim', 'text-white', 'text-xs', 'weight-600', 'pad-xs', 'radius-sm', 'min0']}>
			{label}
		</span>
	{/if}
</div>
