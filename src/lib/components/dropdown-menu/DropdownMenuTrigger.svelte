<script lang="ts">
	import {
		DropdownMenu as BitsDropdownMenu,
		type DropdownMenuTriggerProps as BitsDropdownMenuTriggerProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface DropdownMenuTriggerProps
		extends Omit<BitsDropdownMenuTriggerProps, 'class'>,
			Omit<ButtonVisualProps, 'pending'> {}

	let {
		variant = 'outline',
		size,
		shape,
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = false,
		type = 'button',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: DropdownMenuTriggerProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsDropdownMenu.Trigger
	{type}
	bind:ref
	data-slot="dropdown-menu-trigger"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsDropdownMenu.Trigger>
