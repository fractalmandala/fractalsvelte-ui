<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { useXYPadContext } from './context.js';
	import { XYPAD_TONE_CLASS } from './xypad-tokens.js';
	import type { Tone } from '../../tokens.js';

	export interface XYPadReadoutProps {
		tone?: Tone;
		ref?: HTMLSpanElement | null;
		children?: Snippet<[{ x: number; y: number; text: string }]>;
		class?: ClassValue;
	}

	let {
		tone,
		ref = $bindable(null),
		children: customChildren,
		class: className
	}: XYPadReadoutProps = $props();

	const ctx = useXYPadContext();
	const resolvedTone = $derived(tone ?? ctx.tone());
	const value = $derived(ctx.value());
	const text = $derived(ctx.formatValue(value));
</script>

<span
	bind:this={ref}
	data-slot="xypad-readout"
	class={[
		'row ycenter gap-sm text-xs tabular-nums',
		resolvedTone ? XYPAD_TONE_CLASS[resolvedTone] : '',
		className
	]}
>
	{#if customChildren}
		{@render customChildren({ x: value.x, y: value.y, text })}
	{:else}
		<span class="text-muted">X</span>
		<span class="text-primary weight-500">{Math.round(value.x * 100)}%</span>
		<span class="text-muted">Y</span>
		<span class="text-primary weight-500">{Math.round(value.y * 100)}%</span>
	{/if}
</span>
