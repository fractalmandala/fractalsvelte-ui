<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { useXYPadContext } from './context.js';

	export interface XYPadGridProps {
		divisions?: number;
		ref?: HTMLSpanElement | null;
		children?: Snippet<[{ divisions: number }]>;
		class?: ClassValue;
	}

	let {
		divisions,
		ref = $bindable(null),
		children: customChildren,
		class: className
	}: XYPadGridProps = $props();

	const ctx = useXYPadContext();
	const count = $derived(Math.max(0, Math.floor(divisions ?? ctx.divisions())));
	const marks = $derived(
		Array.from({ length: count * 2 - 1 }, (_, index) => ({ index, line: index % 2 === 1 }))
	);
</script>

<span bind:this={ref} data-slot="xypad-grid" class={['pointer-none', className]}>
	{#if customChildren}
		{@render customChildren({ divisions: count })}
	{:else}
		<span data-slot="xypad-grid-vertical" class="cover row">
			{#each marks as mark (mark.index)}
				{#if mark.line}
					<span class="hfull bl-sub"></span>
				{:else}
					<span class="grow"></span>
				{/if}
			{/each}
		</span>
		<span data-slot="xypad-grid-horizontal" class="cover box">
			{#each marks as mark (mark.index)}
				{#if mark.line}
					<span class="wfull bt-sub"></span>
				{:else}
					<span class="grow"></span>
				{/if}
			{/each}
		</span>
	{/if}
</span>
