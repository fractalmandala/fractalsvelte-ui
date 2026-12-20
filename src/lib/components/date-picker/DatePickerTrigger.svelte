<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCalendar } from '@fractaldesign/icons/lucide';
	import { DatePicker as BitsDatePicker, type DatePickerTriggerProps as BitsDatePickerTriggerProps } from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface DatePickerTriggerProps
		extends Omit<BitsDatePickerTriggerProps, 'class'>,
			Omit<ButtonVisualProps, 'pending'> {}

	let {
		variant = 'ghost',
		size = 'h-bs',
		shape = 'mincurved',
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
	}: DatePickerTriggerProps = $props();

	const classes = $derived(
		buildButtonClasses({ iconOnly: iconOnly || !children, pad, gap, textColor, class: className })
	);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsDatePicker.Trigger
	{type}
	bind:ref
	data-slot="date-picker-trigger"
	aria-label={restProps['aria-label'] ?? (!children ? 'Open calendar' : undefined)}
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
</BitsDatePicker.Trigger>
