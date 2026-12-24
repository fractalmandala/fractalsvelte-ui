<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import { useXYPadContext } from './context.js';
	import { XYPAD_TONE_CLASS } from './xypad-tokens.js';
	import type { Tone } from '../../tokens.js';

	export interface XYPadCrosshairProps {
		tone?: Tone;
		ref?: HTMLSpanElement | null;
		children?: Snippet<[{ x: number; y: number }]>;
		class?: ClassValue;
	}

	let {
		tone,
		ref = $bindable(null),
		children: customChildren,
		class: className
	}: XYPadCrosshairProps = $props();

	const ctx = useXYPadContext();
	const resolvedTone = $derived(tone ?? ctx.tone());
	const pixel = $derived(ctx.pixel());
</script>

<span
	bind:this={ref}
	data-slot="xypad-crosshair"
	class={[
		'cover pointer-none',
		resolvedTone ? XYPAD_TONE_CLASS[resolvedTone] : '',
		className
	]}
>
	{#if customChildren}
		{@render customChildren(pixel)}
	{:else}
		<span class="cover box">
			<span
				class="wfull bt-sub motion"
				{@attach cssVars(() => ({ '--my': pixel.y }))}
			></span>
		</span>
		<span class="cover row">
			<span
				class="hfull bl-sub motion"
				{@attach cssVars(() => ({ '--mx': pixel.x }))}
			></span>
		</span>
	{/if}
</span>
