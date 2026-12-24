<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import type { Tone } from '../../tokens.js';
	import { useRotaryDialContext } from './context.js';
	import { ROTARY_DIAL_TONE_CLASS } from './rotary-dial-tokens.js';

	export interface RotaryDialRingProps {
		tone?: Tone;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
	}

	let {
		tone,
		ref = $bindable(null),
		class: className
	}: RotaryDialRingProps = $props();

	const ctx = useRotaryDialContext();
	const resolvedTone = $derived(tone ?? ctx.tone());
</script>

<span
	bind:this={ref}
	data-slot="rotary-dial-ring"
	class={['cover', 'ring', resolvedTone ? ROTARY_DIAL_TONE_CLASS[resolvedTone] : '', className]}
	{@attach cssVars(() => ({ '--value': ctx.ringFraction(), '--rot': ctx.startAngle() }))}
></span>
