<script lang="ts">
	import { Meter as BitsMeter, type MeterRootProps as BitsMeterRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import { cssSize } from '../../internal/size-var.svelte.js';
	import { TONE_BG_CLASS } from '../../internal/tone-classes.js';
	import type { ControlShape, Size, Tone } from '../../tokens.js';

	export interface MeterRootProps extends Omit<BitsMeterRootProps, 'class'> {
		size?: Size;
		shape?: ControlShape;
		tone?: Tone;
		class?: ClassValue;
	}

	let {
		value = 0,
		min = 0,
		max = 100,
		size = 'h-xs',
		shape = 'round',
		tone,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MeterRootProps = $props();

	const pct = $derived(
		max <= min ? 0 : Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100))
	);
	const fillBg = $derived(tone ? TONE_BG_CLASS[tone] : 'bg-theme');
</script>

<BitsMeter.Root
	{value}
	{min}
	{max}
	bind:ref
	data-slot="meter"
	data-shape={shape}
	class={['relative wfull overflow-hidden bg-panel border-subtle', size, shape, className]}
	{...restProps}
	{child}
>
	{#if children}
		{@render children()}
	{:else}
		<div
			data-slot="meter-indicator"
			class={['hfull sized spring spring-snappy', shape, fillBg]}
			{@attach cssSize(`${pct}%`)}
		></div>
	{/if}
</BitsMeter.Root>
