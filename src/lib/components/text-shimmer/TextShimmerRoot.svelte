<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { setTextShimmerContext } from './context.js';
	import TextShimmerLabel from './TextShimmerLabel.svelte';
	import TextShimmerSweep from './TextShimmerSweep.svelte';
	import type { TextShimmerLayer, TextShimmerTag } from './text-shimmer-tokens.js';

	export interface TextShimmerRootProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'style' | 'role'> {
		text?: string;
		as?: TextShimmerTag;
		active?: boolean;
		live?: boolean;
		bandLayer?: TextShimmerLayer;
		id?: string;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		text = '',
		as = 'span',
		active = true,
		live = false,
		bandLayer = 'above',
		id,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TextShimmerRootProps = $props();

	setTextShimmerContext({
		active: () => active,
		layer: () => bandLayer
	});
</script>

<svelte:element
	this={as}
	{id}
	bind:this={ref}
	data-slot="text-shimmer"
	data-state={active ? 'active' : 'idle'}
	data-layer={bandLayer}
	role={live ? 'status' : undefined}
	class={['relative', 'inline-block', 'wmin0', 'min0', 'isolate', className]}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else}
		<TextShimmerLabel {text} />
	{/if}
	<TextShimmerSweep />
</svelte:element>
