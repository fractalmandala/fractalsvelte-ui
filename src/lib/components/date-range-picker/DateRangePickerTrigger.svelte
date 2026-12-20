<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCalendar } from '@fractaldesign/icons/lucide';
	import { DateRangePicker as BitsDateRangePicker, type DateRangePickerTriggerProps as BitsDateRangePickerTriggerProps } from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface DateRangePickerTriggerProps
		extends Omit<BitsDateRangePickerTriggerProps, 'class'>,
			Omit<ButtonVisualProps, 'pending'> {}

	let {
		variant = 'outline',
		size = 'h-lg',
		shape = 'modern',
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = false,
		type = 'button',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: DateRangePickerTriggerProps = $props();

	const classes = $derived(
		buildButtonClasses({ iconOnly: iconOnly || !children, pad, gap, textColor, class: className })
	);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsDateRangePicker.Trigger
	{type}
	bind:ref
	data-slot="date-range-picker-trigger"
	aria-label={restProps['aria-label'] ?? (!children ? 'Open date range calendar' : undefined)}
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luCalendar} size={15} />
	{/if}
</BitsDateRangePicker.Trigger>
