<script lang="ts">
	import { Calendar as BitsCalendar, type CalendarGridHeadProps as BitsCalendarGridHeadProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CalendarGridHeadProps extends Omit<BitsCalendarGridHeadProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CalendarGridHeadProps = $props();
</script>

<BitsCalendar.GridHead
	bind:ref
	data-slot="calendar-grid-head"
	class={className}
	{...restProps}
	{child}
	{children}
/>
