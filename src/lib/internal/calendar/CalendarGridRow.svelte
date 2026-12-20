<script lang="ts">
	import { Calendar as BitsCalendar, type CalendarGridRowProps as BitsCalendarGridRowProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CalendarGridRowProps extends Omit<BitsCalendarGridRowProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CalendarGridRowProps = $props();
</script>

<BitsCalendar.GridRow
	bind:ref
	data-slot="calendar-grid-row"
	class={className}
	{...restProps}
	{child}
	{children}
/>
