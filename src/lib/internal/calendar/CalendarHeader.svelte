<script lang="ts">
	import { Calendar as BitsCalendar, type CalendarHeaderProps as BitsCalendarHeaderProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface CalendarHeaderProps extends Omit<BitsCalendarHeaderProps, 'class'> {
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CalendarHeaderProps = $props();
</script>

<BitsCalendar.Header
	bind:ref
	data-slot="calendar-header"

	class={['row ycenter xbetween wfull', gap, className]}
	{...restProps}
	{child}
	{children}
/>
