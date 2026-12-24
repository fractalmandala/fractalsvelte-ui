<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import type { Tone } from '../../tokens.js';
	import { useFaderContext } from './context.js';
	import { FADER_TONE_CLASS } from './fader-tokens.js';

	export interface FaderFillProps {
		tone?: Tone;
		bipolar?: boolean;
		ref?: HTMLElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		tone,
		bipolar = false,
		ref = $bindable(null),
		children,
		class: className
	}: FaderFillProps = $props();

	const ctx = useFaderContext();
	const resolvedTone = $derived(tone ?? ctx.tone());
	const from = $derived.by(() => {
		const value = ctx.fraction();
		if (!bipolar) return 0;
		return Math.min(0.5, value);
	});
	const to = $derived(bipolar ? Math.max(0.5, ctx.fraction()) : ctx.fraction());
</script>

<span
	bind:this={ref}
	data-slot="fader-fill"
	class={['fill', resolvedTone ? FADER_TONE_CLASS[resolvedTone] : '', className]}
	{@attach cssVars(() => ({ '--from': from, '--value': to }))}
>
	{@render children?.()}
</span>
