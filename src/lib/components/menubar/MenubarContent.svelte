<script lang="ts">
	import {
		Menubar as BitsMenubar,
		type MenubarContentProps as BitsMenubarContentProps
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

	export interface MenubarContentProps extends Omit<BitsMenubarContentProps, 'class'> {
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
	}: MenubarContentProps = $props();

	const widthClass = $derived(resolveWidthClass(width));
</script>

<BitsMenubar.Content
	{side}
	{sideOffset}
	{align}
	bind:ref
	data-slot="menubar-content"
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
