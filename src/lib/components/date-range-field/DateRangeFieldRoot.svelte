<script lang="ts">
	import {
		DateRangeField as BitsDateRangeField,
		type DateRangeFieldRootProps as BitsDateRangeFieldRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface DateRangeFieldRootProps extends Omit<BitsDateRangeFieldRootProps, 'class'> {
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		value = $bindable(),
		placeholder = $bindable(),
		ref = $bindable(null),
		gap = 'gap-xs',
		class: className,
		children,
		child,
		...restProps
	}: DateRangeFieldRootProps = $props();
</script>

<BitsDateRangeField.Root
	bind:value
	bind:placeholder
	bind:ref
	data-slot="date-range-field"
	class={['box wmax', gap, className]}
	{...restProps}
	{child}
	{children}
/>
