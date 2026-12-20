<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronLeft } from '@fractaldesign/icons/lucide';
	import { Calendar as BitsCalendar, type CalendarPrevButtonProps as BitsCalendarPrevButtonProps } from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../button-props.js';

	export interface CalendarPrevButtonProps
		extends Omit<BitsCalendarPrevButtonProps, 'class'>,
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
	}: CalendarPrevButtonProps = $props();

	const classes = $derived(
		buildButtonClasses({ iconOnly: iconOnly || !children, pad, gap, textColor, class: className })
	);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsCalendar.PrevButton
	{type}
	bind:ref
	data-slot="calendar-prev"
	aria-label={restProps['aria-label'] ?? (!children ? 'Previous month' : undefined)}
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luChevronLeft} size={15} />
	{/if}
</BitsCalendar.PrevButton>
