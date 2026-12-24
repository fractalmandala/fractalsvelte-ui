<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { useWaterfallContext } from './context.js';
	import { cssFill, cssIndex } from './var-attachments.svelte.js';
	import {
		formatPrice,
		formatSize,
		SIDE_BAR_CLASS,
		SIDE_TEXT_CLASS,
		type WaterfallLevelSide
	} from './waterfall-tokens.js';
	import { reveal } from './reveal.js';

	export interface WaterfallLevelProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'value' | 'role'> {
		price?: number;
		size?: number;
		side?: WaterfallLevelSide;
		index?: number;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		price = 0,
		size = 0,
		side,
		index = 0,
		ref = $bindable(null),
		class: className,
		...restProps
	}: WaterfallLevelProps = $props();

	const ctx = useWaterfallContext();
	const resolvedSide = $derived(ctx.sideOf(side));
	const barClass = $derived(SIDE_BAR_CLASS[resolvedSide]);
	const textClass = $derived(SIDE_TEXT_CLASS[resolvedSide]);
	const ratio = $derived(ctx.maxVolume() > 0 ? Math.min(1, Math.max(0, size / ctx.maxVolume())) : 0);
	const priceText = $derived(formatPrice(price, ctx.decimals()));
	const sizeText = $derived(formatSize(size));
</script>

<div
	bind:this={ref}
	data-slot="waterfall-level"
	data-side={resolvedSide}
	class={['box gap-xs wfull min0', ctx.reveal() && 'reveal', className]}
	use:reveal={{ threshold: 0.1 }}
	{@attach cssIndex(String(index))}
	{...restProps}
>
	<div class="row xbetween wfull text-xs tabular-nums">
		<span class="text-secondary">{priceText}</span>
		<span class={['weight-500', textClass]}>{sizeText}</span>
	</div>
	<div class={['track wfull min0 overflow-hidden', ctx.barHeight(), ctx.shape()]}>
		<div
			data-slot="waterfall-fill"
			class={['fill', barClass, ctx.animate() && 'anim-shimmer']}
			{@attach cssFill(ratio, 0)}
		></div>
	</div>
</div>
