<script lang="ts">
	import ToggleGroupItem, { type ToggleGroupItemProps } from '../toggle-group/ToggleGroupItem.svelte';
	import type { ControlShape, Size, TextSize, Variant } from '../../tokens.js';

	export interface SegmentedControlItemProps extends ToggleGroupItemProps {}

	let {
		variant = 'ghost',
		size = 'h-bs',
		shape = 'modern',
		textSize = 'text-sm',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: SegmentedControlItemProps = $props();
</script>

<ToggleGroupItem
	bind:ref
	{variant}
	{size}
	{shape}
	{textSize}
	class={className}
	{children}
	{child}
	{...restProps}
/>
