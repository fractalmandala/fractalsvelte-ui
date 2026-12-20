<script lang="ts">
	import { TimeField as BitsTimeField, type TimeFieldSegmentProps as BitsTimeFieldSegmentProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface TimeFieldSegmentProps extends Omit<BitsTimeFieldSegmentProps, 'class'> {
		class?: ClassValue;
	}

	let {
		part,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: TimeFieldSegmentProps = $props();

	const toneClass = $derived(part === 'literal' ? 'text-muted' : 'px-xs text-primary');
</script>

<BitsTimeField.Segment
	{part}
	bind:ref
	data-slot="time-field-segment"
	class={['inline-block mincurved tabular-nums text-sm select-none focus-ring', toneClass, className]}
	{...restProps}
	{child}
	{children}
/>
