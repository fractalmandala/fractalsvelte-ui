<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { useTextShimmerContext } from './context.js';
	import { TEXT_SHIMMER_SWEEP_STACK } from './text-shimmer-tokens.js';

	export interface TextShimmerSweepProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children' | 'style'> {
		active?: boolean;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
	}

	let {
		active,
		ref = $bindable(null),
		class: className,
		...restProps
	}: TextShimmerSweepProps = $props();

	const shimmer = useTextShimmerContext();
	const running = $derived(active ?? shimmer.active());
</script>

{#if running}
	<span
		bind:this={ref}
		aria-hidden="true"
		data-slot="text-shimmer-sweep"
		class={['absolute', 'cover', 'anim-shimmer', 'pointer-none', TEXT_SHIMMER_SWEEP_STACK[shimmer.layer()], className]}
		{...restProps}
	></span>
{/if}
