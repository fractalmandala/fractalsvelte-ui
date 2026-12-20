<script lang="ts">
	import {
		Calendar as BitsCalendar,
		type CalendarMultipleRootProps as BitsCalendarMultipleRootProps,
		type CalendarRootProps as BitsCalendarRootProps,
		type CalendarSingleRootProps as BitsCalendarSingleRootProps
	} from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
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

	interface CalendarVisualProps {
		surface?: InlineSurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		width?: Width;
		class?: ClassValue;
	}

	type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

	export type CalendarRootProps = DistributiveOmit<BitsCalendarRootProps, 'class'> &
		CalendarVisualProps;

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
	}: CalendarRootProps = $props();

	const widthClass = $derived(width ? resolveWidthClass(width) : 'wmax');
</script>

{#if restProps.type === 'multiple'}
	<BitsCalendar.Root
		{...(restProps as Omit<BitsCalendarMultipleRootProps, 'value' | 'placeholder' | 'class'>)}
		type="multiple"
		bind:value={
			() => (Array.isArray(value) ? value : []),
			(next) => {
				value = next;
			}
		}
		bind:placeholder
		bind:ref
		data-slot="calendar"
		data-shape={shape}
		class={['box ta-l', surface, pad, gap, widthClass, className]}
		{child}
		{children}
	/>
{:else}
	<BitsCalendar.Root
		{...(restProps as Omit<BitsCalendarSingleRootProps, 'value' | 'placeholder' | 'class'>)}
		type="single"
		bind:value={
			() => (Array.isArray(value) ? undefined : (value as DateValue | undefined)),
			(next) => {
				value = next;
			}
		}
		bind:placeholder
		bind:ref
		data-slot="calendar"
		data-shape={shape}
		class={['box ta-l', surface, pad, gap, widthClass, className]}
		{child}
		{children}
	/>
{/if}
