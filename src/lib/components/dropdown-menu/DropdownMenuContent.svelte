<script lang="ts">
	import {
		DropdownMenu as BitsDropdownMenu,
		type DropdownMenuContentProps as BitsDropdownMenuContentProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import {
		defaultContainerShape,
		defaultOverlaySurface,
		resolveWidthClass,
		type Align,
		type ContainerShape,
		type OverlaySurface,
		type Pad,
		type Side,
		type Width
	} from '../../tokens.js';

	export interface DropdownMenuContentProps extends Omit<BitsDropdownMenuContentProps, 'class'> {
		surface?: OverlaySurface;
		shape?: ContainerShape;
		pad?: Pad;
		width?: Width;
		side?: Side;
		sideOffset?: number;
		align?: Align;
		class?: ClassValue;
	}

	let {
		surface = defaultOverlaySurface,
		shape = defaultContainerShape,
		pad = 'pad-xs',
		width = 'width-xs',
		side = 'bottom',
		sideOffset = 6,
		align = 'start',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: DropdownMenuContentProps = $props();

	const widthClass = $derived(resolveWidthClass(width));
</script>

<BitsDropdownMenu.Content
	{side}
	{sideOffset}
	{align}
	bind:ref
	data-slot="dropdown-menu-content"
	data-shape={shape}
	class={[
		'z-modal box ta-l scroll-menu spring spring-snappy focus-none',
		surface,
		pad,
		widthClass,
		className
	]}
	{...restProps}
	{child}
	{children}
/>
