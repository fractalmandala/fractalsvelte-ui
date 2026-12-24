<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';

	export interface WaterfallHeaderProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		priceLabel?: string;
		sizeLabel?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		priceLabel = 'Price',
		sizeLabel = 'Size',
		ref = $bindable(null),
		class: className,
		...restProps
	}: WaterfallHeaderProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="waterfall-header"
	class={['row xbetween wfull pad-xs text-xs weight-600 text-muted', className]}
	{...restProps}
>
	<span>{priceLabel}</span>
	<span>{sizeLabel}</span>
</div>
