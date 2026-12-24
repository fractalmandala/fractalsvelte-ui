<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuContentProps as BitsMenuContentProps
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

	export interface MenuContentProps extends Omit<BitsMenuContentProps, 'class'> {
		surface?: OverlaySurface;
		shape?: ContainerShape;
		pad?: Pad;
		width?: Width;
		side?: Side;
		sideOffset?: number;
		align?: Align;
		loop?: boolean;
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
		loop = true,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MenuContentProps = $props();

	const widthClass = $derived(resolveWidthClass(width));
</script>

<BitsMenu.Content
	{side}
	{sideOffset}
	{align}
	{loop}
	bind:ref
	data-slot="menu-content"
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
