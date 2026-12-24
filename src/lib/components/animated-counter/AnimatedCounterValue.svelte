<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import {
		ANIMATED_COUNTER_WEIGHT_CLASSES,
		type AnimatedCounterWeight
	} from './animated-counter-tokens.js';
	import AnimatedCounterDigits from './AnimatedCounterDigits.svelte';
	import { useAnimatedCounterContext } from './context.js';

	export interface AnimatedCounterValueState {
		displayed: string;
		settled: string;
		running: boolean;
	}

	export interface AnimatedCounterValueProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children'> {
		textSize?: TextSize;
		textColor?: TextColor;
		weight?: AnimatedCounterWeight;
		perChar?: boolean;
		srLabel?: string;
		live?: boolean;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
		children?: Snippet<[AnimatedCounterValueState]>;
	}

	let {
		textSize,
		textColor,
		weight = 'semibold',
		perChar = false,
		srLabel,
		live = true,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AnimatedCounterValueProps = $props();

	const counter = useAnimatedCounterContext();

	const sizeClass = $derived(textSize ?? counter.textSize());
	const colorClass = $derived(textColor ?? counter.textColor());
	const weightClass = $derived(ANIMATED_COUNTER_WEIGHT_CLASSES[weight] ?? 'weight-600');
	const accessible = $derived(
		srLabel ? `${srLabel}: ${counter.settledText()}` : counter.settledText()
	);

	function state(): AnimatedCounterValueState {
		return {
			displayed: counter.displayedText(),
			settled: counter.settledText(),
			running: counter.running()
		};
	}
</script>

<span
	bind:this={ref}
	data-slot="animated-counter-value"
	data-running={counter.running() ? 'true' : 'false'}
	class={['row', 'ycenter', 'wrap', weightClass, 'tabular-nums', sizeClass, colorClass, className]}
	{...restProps}
>
	<span
		class="sr-only"
		role={live ? 'status' : undefined}
		aria-live={live ? 'polite' : undefined}
		aria-atomic={live ? 'true' : undefined}
		data-slot="animated-counter-text"
	>{accessible}</span>
	<span class="row ycenter" aria-hidden="true" data-slot="animated-counter-frame">
		{#if children}
			{@render children(state())}
		{:else if perChar}
			<AnimatedCounterDigits />
		{:else}
			{counter.displayedText()}
		{/if}
	</span>
</span>
