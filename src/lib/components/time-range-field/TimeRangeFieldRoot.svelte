<script lang="ts">
	import { TimeRangeField as BitsTimeRangeField, type TimeRangeFieldRootProps as BitsTimeRangeFieldRootProps, type TimeValue } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export type TimeRangeFieldRootProps = Omit<BitsTimeRangeFieldRootProps<TimeValue>, 'class'> & { gap?: Gap; class?: ClassValue };

	let {
		value = $bindable(),
		placeholder = $bindable(),
		ref = $bindable(null),
		gap = 'gap-xs',
		class: className,
		child,
		children,
		...restProps
	}: TimeRangeFieldRootProps = $props();
</script>

<BitsTimeRangeField.Root
	bind:value
	bind:placeholder
	bind:ref
	data-slot="time-range-field"
	class={['box wmax', gap, className]}
	{...restProps}
	{child}
	{children}
/>
