<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { type ControlShape, type Gap } from '../../tokens.js';
	import { setWaterfallContext } from './context.js';
	import WaterfallHeader from './WaterfallHeader.svelte';
	import WaterfallLevel from './WaterfallLevel.svelte';
	import { type WaterfallLevelData, type WaterfallSide } from './waterfall-tokens.js';

	export interface WaterfallRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'value' | 'size' | 'role' | 'gap'
		> {
		bids?: WaterfallLevelData[];
		asks?: WaterfallLevelData[];
		maxVolume?: number;
		side?: WaterfallSide;
		animate?: boolean;
		reveal?: boolean;
		shape?: ControlShape;
		barHeight?: string;
		decimals?: number;
		showHeader?: boolean;
		gap?: Gap;
		priceLabel?: string;
		sizeLabel?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		bids = [],
		asks = [],
		maxVolume,
		side = 'both',
		animate = false,
		reveal = false,
		shape = 'rect',
		barHeight = 'h-sm',
		decimals = 2,
		showHeader = true,
		gap = 'gap-xs',
		priceLabel = 'Price',
		sizeLabel = 'Size',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WaterfallRootProps = $props();

	const computedMax = $derived(
		maxVolume ??
			Math.max(
				1,
				...bids.map((level) => level.size ?? 0),
				...asks.map((level) => level.size ?? 0)
			)
	);

	const askRows = $derived(side === 'buy' ? [] : asks);
	const bidRows = $derived(side === 'sell' ? [] : bids);

	setWaterfallContext({
		maxVolume: () => computedMax,
		animate: () => animate,
		reveal: () => reveal,
		shape: () => shape,
		barHeight: () => barHeight,
		decimals: () => decimals,
		sideOf: (levelSide) => levelSide ?? 'buy'
	});
</script>

<div
	bind:this={ref}
	data-slot="waterfall"
	data-side={side}
	class={['box gap-sm wfull min0', className]}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else}
		{#if showHeader}
			<WaterfallHeader {priceLabel} {sizeLabel} />
		{/if}
		<div class={['row wfull min0', gap]}>
			{#if askRows.length > 0}
				<div class={['box grow min0', gap]}>
					{#each askRows as level, i (i)}
						<WaterfallLevel
							price={level.price}
							size={level.size}
							side="sell"
							index={i}
						/>
					{/each}
				</div>
			{/if}
			{#if bidRows.length > 0}
				<div class={['box grow min0', gap]}>
					{#each bidRows as level, i (i)}
						<WaterfallLevel
							price={level.price}
							size={level.size}
							side="buy"
							index={i}
						/>
					{/each}
				</div>
			{/if}
		</div>
	{/if}
</div>
