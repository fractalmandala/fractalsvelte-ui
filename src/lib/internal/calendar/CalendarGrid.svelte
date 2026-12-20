<script lang="ts">
	import { Calendar as BitsCalendar, type CalendarGridProps as BitsCalendarGridProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CalendarGridProps extends Omit<BitsCalendarGridProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CalendarGridProps = $props();
</script>

<BitsCalendar.Grid
	bind:ref
	data-slot="calendar-grid"
	class={['wmax select-none', className]}
	{...restProps}
	{child}
	{children}
/>
