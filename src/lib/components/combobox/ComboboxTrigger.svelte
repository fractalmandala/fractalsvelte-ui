<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronsUpDown } from '@fractaldesign/icons/lucide';
	import {
		Combobox as BitsCombobox,
		type ComboboxTriggerProps as BitsComboboxTriggerProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface ComboboxTriggerProps
		extends Omit<BitsComboboxTriggerProps, 'class'>,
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
	}: ComboboxTriggerProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

{#if child}
	<BitsCombobox.Trigger
		{type}
		bind:ref
		data-slot="combobox-trigger"
		class={classes}
		{...attrs}
		{...restProps}
		{child}
	>
		{@render children?.()}
	</BitsCombobox.Trigger>
{:else}
	<BitsCombobox.Trigger
		{type}
		bind:ref
		data-slot="combobox-trigger"
		class={classes}
		{...attrs}
		{...restProps}
	>
		{#if children}
			{@render children()}
		{:else}
			<Icon icon={luChevronsUpDown} size={15} />
		{/if}
	</BitsCombobox.Trigger>
{/if}
