<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { useRotaryDialContext } from './context.js';
	import { ROTARY_DIAL_TONE_CLASS } from './rotary-dial-tokens.js';
	import type { Tone } from '../../tokens.js';

	export interface RotaryDialReadoutProps {
		tone?: Tone;
		ref?: HTMLSpanElement | null;
		children?: Snippet<[{ value: number; text: string }]>;
		class?: ClassValue;
	}

	let {
		tone,
		ref = $bindable(null),
		children: customChildren,
		class: className
	}: RotaryDialReadoutProps = $props();

	const ctx = useRotaryDialContext();
	const resolvedTone = $derived(tone ?? ctx.tone());
	const value = $derived(ctx.value());
	const text = $derived(ctx.formatValue(value));
</script>

<span
	bind:this={ref}
	data-slot="rotary-dial-readout"
	class={[
		'cover box xcenter ycenter tabular-nums weight-500',
		resolvedTone ? ROTARY_DIAL_TONE_CLASS[resolvedTone] : '',
		className
	]}
>
	{#if customChildren}
		{@render customChildren({ value, text })}
	{:else}
		<span class="text-primary weight-600">{text}</span>
	{/if}
</span>
