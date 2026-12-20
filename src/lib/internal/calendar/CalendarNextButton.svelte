<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronRight } from '@fractaldesign/icons/lucide';
	import { Calendar as BitsCalendar, type CalendarNextButtonProps as BitsCalendarNextButtonProps } from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../button-props.js';

	export interface CalendarNextButtonProps
		extends Omit<BitsCalendarNextButtonProps, 'class'>,
			Omit<ButtonVisualProps, 'pending'> {}

	let {
		variant = 'outline',
		size = 'h-lg',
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
	}: CalendarNextButtonProps = $props();

	const classes = $derived(
		buildButtonClasses({ iconOnly: iconOnly || !children, pad, gap, textColor, class: className })
	);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsCalendar.NextButton
	{type}
	bind:ref
	data-slot="calendar-next"
	aria-label={restProps['aria-label'] ?? (!children ? 'Next month' : undefined)}
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luChevronRight} size={15} />
	{/if}
</BitsCalendar.NextButton>
