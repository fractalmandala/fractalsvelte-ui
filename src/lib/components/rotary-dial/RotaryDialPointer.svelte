<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import type { Tone } from '../../tokens.js';
	import { useRotaryDialContext } from './context.js';
	import { ROTARY_DIAL_TONE_CLASS } from './rotary-dial-tokens.js';

	export interface RotaryDialPointerProps {
		tone?: Tone;
		ref?: HTMLSpanElement | null;
		children?: Snippet<[{ dragging: boolean }]>;
		class?: ClassValue;
	}

	let {
		tone,
		ref = $bindable(null),
		children: customChildren,
		class: className
	}: RotaryDialPointerProps = $props();

	const ctx = useRotaryDialContext();
	const resolvedTone = $derived(tone ?? ctx.tone());
	const dragging = $derived(ctx.dragging());
</script>

<span
	bind:this={ref}
	data-slot="rotary-dial-pointer"
	class={[
		'cover box xcenter pad-sm',
		resolvedTone ? ROTARY_DIAL_TONE_CLASS[resolvedTone] : '',
		className
	]}
	{@attach cssVars(() => ({ '--rot': ctx.angle() }))}
>
	{#if customChildren}
		{@render customChildren({ dragging })}
	{:else}
		<span
			class="sized square round bg-theme shad-xs"
			{@attach cssVars(() => ({ '--size': '0.5em' }))}
		></span>
		<span
			class="sized grow bg-theme rounded"
			{@attach cssVars(() => ({ '--size': '0.14em' }))}
		></span>
		<span class="grow"></span>
	{/if}
</span>
