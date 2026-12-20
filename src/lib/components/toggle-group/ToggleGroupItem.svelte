<script lang="ts">
	import {
		ToggleGroup as BitsToggleGroup,
		type ToggleGroupItemProps as BitsToggleGroupItemProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface ToggleGroupItemProps
		extends Omit<BitsToggleGroupItemProps, 'class'>,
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
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ToggleGroupItemProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsToggleGroup.Item
	bind:ref
	data-slot="toggle-group-item"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
	{children}
/>
