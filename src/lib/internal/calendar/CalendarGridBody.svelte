<script lang="ts">
	import { Calendar as BitsCalendar, type CalendarGridBodyProps as BitsCalendarGridBodyProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CalendarGridBodyProps extends Omit<BitsCalendarGridBodyProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CalendarGridBodyProps = $props();
</script>

<BitsCalendar.GridBody
	bind:ref
	data-slot="calendar-grid-body"
	class={className}
	{...restProps}
	{child}
	{children}
/>
