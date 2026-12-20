<script lang="ts">
	import {
		DatePicker as BitsDatePicker,
		type DatePickerContentProps as BitsDatePickerContentProps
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

	export interface DatePickerContentProps extends Omit<BitsDatePickerContentProps, 'class'> {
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
		width,
		gap = 'gap-sm',
		side = 'bottom',
		sideOffset = 8,
		align = 'start',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: DatePickerContentProps = $props();

	const widthClass = $derived(width ? resolveWidthClass(width) : undefined);
</script>

<BitsDatePicker.Content
	{side}
	{sideOffset}
	{align}
	bind:ref
	data-slot="date-picker-content"
	data-shape={shape}
	class={['z-modal box ta-l spring spring-snappy focus-none', surface, pad, gap, widthClass, className]}
	{...restProps}
	{child}
	{children}
/>
