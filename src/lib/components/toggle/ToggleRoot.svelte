<script lang="ts">
	import { Toggle as BitsToggle, type ToggleRootProps as BitsToggleRootProps } from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface ToggleRootProps
		extends Omit<BitsToggleRootProps, 'class'>,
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
		pressed = $bindable(false),
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ToggleRootProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsToggle.Root
	bind:pressed
	bind:ref
	data-slot="toggle"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
	{children}
/>
