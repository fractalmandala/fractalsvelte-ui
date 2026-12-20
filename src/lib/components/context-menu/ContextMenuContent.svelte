<script lang="ts">
	import {
		ContextMenu as BitsContextMenu,
		type ContextMenuContentProps as BitsContextMenuContentProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import {
		defaultContainerShape,
		defaultOverlaySurface,
		resolveWidthClass,
		type ContainerShape,
		type OverlaySurface,
		type Pad,
		type Width
	} from '../../tokens.js';

	export interface ContextMenuContentProps extends Omit<BitsContextMenuContentProps, 'class'> {
		surface?: OverlaySurface;
		shape?: ContainerShape;
		pad?: Pad;
		width?: Width;
		class?: ClassValue;
	}

	let {
		surface = defaultOverlaySurface,
		shape = defaultContainerShape,
		pad = 'pad-xs',
		width = 'width-xs',
		sideOffset = 4,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ContextMenuContentProps = $props();

	const widthClass = $derived(resolveWidthClass(width));
</script>

<BitsContextMenu.Content
	{sideOffset}
	bind:ref
	data-slot="context-menu-content"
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
