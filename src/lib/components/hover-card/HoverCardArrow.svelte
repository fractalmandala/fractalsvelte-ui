<script lang="ts">
	import {
		Popover as BitsPopover,
		type PopoverArrowProps as BitsPopoverArrowProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';

	export interface HoverCardArrowProps extends Omit<BitsPopoverArrowProps, 'class'> {
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textColor = 'text-inverse',
		width = 12,
		height = 6,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: HoverCardArrowProps = $props();
</script>

<BitsPopover.Arrow
	{width}
	{height}
	bind:ref
	data-slot="hover-card-arrow"
	class={[textColor, className]}
	{...restProps}
	{child}
	{children}
/>
