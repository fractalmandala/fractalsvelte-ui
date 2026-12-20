<script lang="ts">
	import {
		DateRangePicker as BitsDateRangePicker,
		type DateRangePickerRootProps as BitsDateRangePickerRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface DateRangePickerRootProps extends Omit<BitsDateRangePickerRootProps, 'class'> {
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		value = $bindable(),
		placeholder = $bindable(),
		open = $bindable(false),
		ref = $bindable(null),
		gap = 'gap-xs',
		class: className,
		children,
		child,
		...restProps
	}: DateRangePickerRootProps = $props();
</script>

<BitsDateRangePicker.Root
	bind:value
	bind:placeholder
	bind:open
	bind:ref
	data-slot="date-range-picker"
	class={['box wmax', gap, className]}
	{...restProps}
	{child}
	{children}
/>
