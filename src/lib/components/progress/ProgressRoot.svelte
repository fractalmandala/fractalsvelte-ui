<script lang="ts">
	import {
		Progress as BitsProgress,
		type ProgressRootProps as BitsProgressRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import { cssSize } from '../../internal/size-var.svelte.js';
	import { TONE_BG_CLASS } from '../../internal/tone-classes.js';
	import type { ControlShape, Size, Tone } from '../../tokens.js';

	export interface ProgressRootProps extends Omit<BitsProgressRootProps, 'class'> {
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
	}: ProgressRootProps = $props();

	const isIndeterminate = $derived(value === null);
	const pct = $derived.by(() => {
		if (value === null || max <= min) return 0;
		return Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
	});
	const fillWidth = $derived(isIndeterminate ? '35%' : `${pct}%`);
	const fillBg = $derived(tone ? TONE_BG_CLASS[tone] : 'bg-theme');
</script>

<BitsProgress.Root
	{value}
	{min}
	{max}
	bind:ref
	data-slot="progress"
	data-shape={shape}
	class={['relative wfull overflow-hidden bg-panel border-subtle', size, shape, className]}
	{...restProps}
	{child}
>
	{#if children}
		{@render children()}
	{:else}
		<div
			data-slot="progress-indicator"
			class={['hfull sized spring spring-snappy', shape, fillBg, isIndeterminate && 'anim-pulse']}
			{@attach cssSize(fillWidth)}
		></div>
	{/if}
</BitsProgress.Root>
