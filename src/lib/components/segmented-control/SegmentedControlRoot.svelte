<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import ToggleGroupRoot from '../toggle-group/ToggleGroupRoot.svelte';
	import type { Gap, Orientation } from '../../tokens.js';

	export interface SegmentedControlRootProps {
		value?: string;
		onValueChange?: (value: string) => void;
		orientation?: Orientation;
		disabled?: boolean;
		loop?: boolean;
		rovingFocus?: boolean;
		gap?: Gap;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		value = $bindable(''),
		onValueChange,
		orientation = 'horizontal',
		disabled = false,
		loop = true,
		rovingFocus = true,
		gap = 'gap-xs',
		ref = $bindable(null),
		class: className,
		children
	}: SegmentedControlRootProps = $props();
</script>

<ToggleGroupRoot
	type="single"
	bind:value
	{orientation}
	{disabled}
	{loop}
	{rovingFocus}
	{gap}
	bind:ref
	{onValueChange}
	class={[
		orientation === 'vertical' ? 'box ytop' : 'row ycenter',
		'wmax shrink-0 pad-xs mincurved bg-panel border-subtle',
		className
	]}
>
	{@render children?.()}
</ToggleGroupRoot>
