<script lang="ts">
	import {
		LinkPreview as BitsLinkPreview,
		type LinkPreviewContentProps as BitsLinkPreviewContentProps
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

	export interface LinkPreviewContentProps extends Omit<BitsLinkPreviewContentProps, 'class'> {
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
	}: LinkPreviewContentProps = $props();

	const widthClass = $derived(resolveWidthClass(width));
</script>

<BitsLinkPreview.Content
	{side}
	{sideOffset}
	{align}
	bind:ref
	data-slot="link-preview-content"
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
