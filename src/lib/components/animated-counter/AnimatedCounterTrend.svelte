<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luArrowDown, luArrowUp, luMinus } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextSize } from '../../tokens.js';
	import {
		ANIMATED_COUNTER_TOLERANCE,
		counterTrendClass,
		counterTrendLabel,
		type AnimatedCounterTrend
	} from './animated-counter-tokens.js';
	import { useAnimatedCounterContext } from './context.js';

	export interface AnimatedCounterTrendState {
		trend: AnimatedCounterTrend;
		delta: number;
		deltaText: string;
	}

	export interface AnimatedCounterTrendProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children'> {
		icon?: boolean;
		iconSize?: number;
		showValue?: boolean;
		zeroText?: string;
		textSize?: TextSize;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
		children?: Snippet<[AnimatedCounterTrendState]>;
	}

	let {
		icon = true,
		iconSize = 14,
		showValue = true,
		zeroText = '',
		textSize = 'text-xs',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AnimatedCounterTrendProps = $props();

	const counter = useAnimatedCounterContext();

	const trend = $derived(counter.trend());
	const trendClass = $derived(counterTrendClass(trend));
	const deltaText = $derived.by(() => {
		const delta = counter.delta();
		if (Math.abs(delta) <= ANIMATED_COUNTER_TOLERANCE) return zeroText;
		return `${delta > 0 ? '+' : '-'}${counter.formatText(Math.abs(delta))}`;
	});
	const glyph = $derived(
		trend === 'up' ? luArrowUp : trend === 'down' ? luArrowDown : luMinus
	);

	function state(): AnimatedCounterTrendState {
		return { trend, delta: counter.delta(), deltaText };
	}
</script>

<span
	bind:this={ref}
	data-slot="animated-counter-trend"
	data-trend={trend}
	title={counterTrendLabel(trend)}
	class={['row', 'ycenter', 'gap-xs', trendClass, textSize, className]}
	{...restProps}
>
	{#if children}
		{@render children(state())}
	{:else}
		{#if icon}
			<span class="row xcenter ycenter shrink-0">
				<Icon icon={glyph} size={iconSize} />
			</span>
		{/if}
		{#if showValue && deltaText !== ''}
			<span class="tabular-nums weight-500" data-slot="animated-counter-delta">{deltaText}</span>
		{/if}
	{/if}
</span>
