<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import { useXYPadContext } from './context.js';
	import { XYPAD_DEFAULT_THUMB_PX, XYPAD_TONE_CLASS } from './xypad-tokens.js';
	import type { Tone } from '../../tokens.js';

	export interface XYPadThumbProps {
		diameter?: number;
		tone?: Tone;
		ref?: HTMLSpanElement | null;
		children?: Snippet<[{ dragging: boolean; diameter: number }]>;
		class?: ClassValue;
	}

	let {
		diameter = XYPAD_DEFAULT_THUMB_PX,
		tone,
		ref = $bindable(null),
		children: customChildren,
		class: className
	}: XYPadThumbProps = $props();

	const ctx = useXYPadContext();
	const resolvedTone = $derived(tone ?? ctx.tone());
	const dragging = $derived(ctx.dragging());
	const size = $derived(Math.max(4, diameter));
	const pixel = $derived(ctx.pixel());
	const origin = $derived({ x: pixel.x - size / 2, y: pixel.y - size / 2 });
</script>

<span
	bind:this={ref}
	data-slot="xypad-thumb"
	data-state={dragging ? 'dragging' : undefined}
	class={[
		'indicator round bg-theme border-strong shad-sm',
		resolvedTone ? XYPAD_TONE_CLASS[resolvedTone] : '',
		className
	]}
	{@attach cssVars(() => ({ '--ix': origin.x, '--iy': origin.y, '--iw': size, '--ih': size }))}
>
	{#if customChildren}
		{@render customChildren({ dragging, diameter: size })}
	{/if}
</span>
