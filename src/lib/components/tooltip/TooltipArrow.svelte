<script lang="ts">
	import {
		Tooltip as BitsTooltip,
		type TooltipArrowProps as BitsTooltipArrowProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';
	import { getTooltipContentContext } from './context.js';

	export interface TooltipArrowProps extends Omit<BitsTooltipArrowProps, 'class'> {
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textColor,
		width = 10,
		height = 5,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: TooltipArrowProps = $props();

	const ctx = getTooltipContentContext();
	const resolvedColor = $derived(textColor ?? (ctx?.surface() ? 'text-inverse' : 'text-primary'));
</script>

<BitsTooltip.Arrow
	{width}
	{height}
	bind:ref
	data-slot="tooltip-arrow"
	class={[resolvedColor, className]}
	{...restProps}
	{child}
	{children}
/>
