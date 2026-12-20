<script lang="ts">
	import {
		RangeCalendar as BitsRangeCalendar,
		type RangeCalendarRootProps as BitsRangeCalendarRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import {
		defaultContainerShape,
		resolveWidthClass,
		type ContainerShape,
		type Gap,
		type InlineSurface,
		type Pad,
		type Width
	} from '../../tokens.js';

	export interface RangeCalendarRootProps extends Omit<BitsRangeCalendarRootProps, 'class'> {
		surface?: InlineSurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		width?: Width;
		class?: ClassValue;
	}

	let {
		value = $bindable(),
		placeholder = $bindable(),
		ref = $bindable(null),
		surface = 'elevated',
		shape = defaultContainerShape,
		pad = 'pad-md',
		gap = 'gap-sm',
		width,
		class: className,
		children,
		child,
		...restProps
	}: RangeCalendarRootProps = $props();

	const widthClass = $derived(width ? resolveWidthClass(width) : 'wmax');
</script>

<BitsRangeCalendar.Root
	bind:value
	bind:placeholder
	bind:ref
	data-slot="range-calendar"
	data-shape={shape}
	class={['box ta-l', surface, pad, gap, widthClass, className]}
	{...restProps}
	{child}
	{children}
/>
