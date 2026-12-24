<script lang="ts">
	import {
		Popover as BitsPopover,
		type PopoverContentProps as BitsPopoverContentProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import {
		defaultContainerShape,
		defaultOverlaySurface,
		resolveWidthClass,
		type Align,
		type ContainerShape,
		type Gap,
		type OverlaySurface,
		type Pad,
		type Side,
		type Width
	} from '../../tokens.js';

	export interface HoverCardContentProps extends Omit<BitsPopoverContentProps, 'class'> {
		surface?: OverlaySurface;
		shape?: ContainerShape;
		pad?: Pad;
		width?: Width;
		gap?: Gap;
		side?: Side;
		sideOffset?: number;
		align?: Align;
		class?: ClassValue;
	}

	let {
		surface = defaultOverlaySurface,
		shape = defaultContainerShape,
		pad = 'pad-md',
		width = 'width-sm',
		gap = 'gap-sm',
		side = 'bottom',
		sideOffset = 8,
		align = 'center',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: HoverCardContentProps = $props();

	const widthClass = $derived(resolveWidthClass(width));
</script>

<BitsPopover.Content
	{side}
	{sideOffset}
	{align}
	bind:ref
	data-slot="hover-card-content"
	data-shape={shape}
	class={[
		'z-modal box ta-l spring spring-snappy focus-none',
		surface,
		pad,
		gap,
		widthClass,
		className
	]}
	{...restProps}
	{child}
	{children}
/>
