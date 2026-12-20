<script lang="ts">
	import { DateField as BitsDateField, type DateFieldSegmentProps as BitsDateFieldSegmentProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface DateFieldSegmentProps extends Omit<BitsDateFieldSegmentProps, 'class'> {
		class?: ClassValue;
	}

	let {
		part,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: DateFieldSegmentProps = $props();

	const toneClass = $derived(part === 'literal' ? 'text-muted' : 'px-xs text-primary');
</script>

<BitsDateField.Segment
	{part}
	bind:ref
	data-slot="date-field-segment"
	class={['inline-block mincurved tabular-nums text-sm select-none focus-ring', toneClass, className]}
	{...restProps}
	{child}
	{children}
/>
