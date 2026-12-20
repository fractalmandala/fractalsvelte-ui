<script lang="ts">
	import {
		Select as BitsListbox,
		type SelectContentProps as BitsListboxContentProps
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

	export interface ListboxContentProps extends Omit<BitsListboxContentProps, 'class'> {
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
	}: ListboxContentProps = $props();

	const widthClass = $derived(resolveWidthClass(width));
</script>

<BitsListbox.Content
	{side}
	{sideOffset}
	{align}
	bind:ref
	data-slot="listbox-content"
	data-shape={shape}
	class={[
		'z-modal box ta-l overflow-hidden spring spring-snappy focus-none',
		surface,
		pad,
		widthClass,
		className
	]}
	{...restProps}
	{child}
	{children}
/>
