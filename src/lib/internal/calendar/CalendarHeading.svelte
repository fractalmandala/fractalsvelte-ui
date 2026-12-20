<script lang="ts">
	import { Calendar as BitsCalendar, type CalendarHeadingProps as BitsCalendarHeadingProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface CalendarHeadingProps extends Omit<BitsCalendarHeadingProps, 'class'> {
		textSize?: TextSize;
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textSize = 'text-sm',
		textColor = 'text-primary',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CalendarHeadingProps = $props();
</script>

<BitsCalendar.Heading
	bind:ref
	data-slot="calendar-heading"
	data-text-size={textSize}
	class={['weight-600 select-none', textColor, className]}
	{...restProps}
	{child}
	{children}
/>
