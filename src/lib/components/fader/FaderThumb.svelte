<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import type { ControlShape } from '../../tokens.js';
	import { useFaderContext } from './context.js';
	import type { FaderCapSize } from './fader-tokens.js';

	export interface FaderThumbProps {
		size?: FaderCapSize;
		shape?: ControlShape;
		marks?: number;
		ref?: HTMLElement | null;
		children?: Snippet<[{ dragging: boolean }]>;
		class?: ClassValue;
	}

	let {
		size,
		shape,
		marks,
		ref = $bindable(null),
		children: customChildren,
		class: className
	}: FaderThumbProps = $props();

	const ctx = useFaderContext();
	const capSize = $derived(size ?? ctx.capSize());
	const capShape = $derived(shape ?? ctx.shape());
	const dragging = $derived(ctx.dragging());
	const grooves = $derived.by(() => {
		const count = Math.max(0, Math.floor(marks ?? ctx.marks()));
		return Array.from({ length: count }, (_, index) => index);
	});
</script>

<span
	bind:this={ref}
	data-slot="fader-thumb"
	data-shape={capShape}
	data-state={dragging ? 'dragging' : undefined}
	class={[
		'thumb',
		'block',
		'border-strong',
		'shad-sm',
		capSize,
		capShape,
		dragging ? 'cursor-grabbing' : 'cursor-grab',
		className
	]}
	{@attach cssVars(() => ({ '--value': ctx.thumbFraction() }))}
>
	{#if customChildren}
		{@render customChildren({ dragging })}
	{:else}
		{#snippet grooveMarks()}
			{#each grooves as groove (groove)}
				<span class="block wfull bb-sub"></span>
			{/each}
		{/snippet}
		<span class="cover box ybetween pad-xs pointer-none">
			{@render grooveMarks()}
		</span>
	{/if}
</span>
