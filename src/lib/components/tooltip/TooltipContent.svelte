<script lang="ts">
	import {
		Tooltip as BitsTooltip,
		type TooltipContentProps as BitsTooltipContentProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import {
		resolveWidthClass,
		type Align,
		type ControlShape,
		type OverlaySurface,
		type Pad,
		type Side,
		type TextSize,
		type Width
	} from '../../tokens.js';
	import { setTooltipContentContext } from './context.js';

	export interface TooltipContentProps extends Omit<BitsTooltipContentProps, 'class'> {
		surface?: OverlaySurface;
		shape?: ControlShape;
		pad?: Pad;
		width?: Width;
		textSize?: TextSize;
		side?: Side;
		sideOffset?: number;
		align?: Align;
		class?: ClassValue;
	}

	let {
		surface,
		shape = 'mincurved',
		pad,
		width,
		textSize = 'text-xs',
		side = 'top',
		sideOffset = 6,
		align = 'center',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: TooltipContentProps = $props();

	setTooltipContentContext({
		surface: () => surface
	});

	const widthClass = $derived(width ? resolveWidthClass(width) : '');
</script>

<BitsTooltip.Content
	{side}
	{sideOffset}
	{align}
	bind:ref
	data-slot="tooltip-content"
	role="tooltip"
	data-shape={shape}
	data-text-size={textSize}
	class={[
		'z-toast lh12 ta-l spring spring-snappy focus-none',
		surface ? [surface, 'text-primary'] : 'bg-button text-inverse shad-md',
		pad ?? 'px-sm py-xs',
		widthClass,
		className
	]}
	{...restProps}
	{child}
	{children}
/>
